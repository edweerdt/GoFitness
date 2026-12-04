/**
 * @jest-environment jsdom
 */
// Security- en regressietests voor GOF-73:
// - Firestore & Storage security rules invarianten + firebase.json
// - Anonieme auth-isolatie in FriendsManager en app UI
// - PII-minimalisatie (geen email in users/{uid}, opruimen legacy email)
// - friendCodes/{code} lookup zonder users-collection scan
// - Deterministische friendRequests ID's en atomaire WriteBatch accept/remove
const fs = require('fs');
const path = require('path');
const { FriendsManager, FRIEND_CODE_REGEX } = require('./friends');
const { app, store } = require('./app');

// In-memory mock Firestore die subcollecties, batches en doc-operaties bijhoudt
function createMockFirestore(initialDocs = {}) {
    const docs = new Map(Object.entries(initialDocs));
    const queriesCalled = [];
    const writes = [];
    const batchCommits = [];

    const makeDocRef = (docPath) => ({
        _path: docPath,
        get: jest.fn(async () => {
            const exists = docs.has(docPath);
            const data = exists ? { ...docs.get(docPath) } : undefined;
            return { exists, id: docPath.split('/').pop(), data: () => data };
        }),
        set: jest.fn(async (data, opts) => {
            writes.push({ op: 'set', path: docPath, data, opts });
            if (opts && opts.merge && docs.has(docPath)) {
                docs.set(docPath, { ...docs.get(docPath), ...data });
            } else {
                docs.set(docPath, { ...data });
            }
        }),
        update: jest.fn(async (updates) => {
            writes.push({ op: 'update', path: docPath, data: updates });
            const cur = { ...(docs.get(docPath) || {}) };
            for (const [k, v] of Object.entries(updates)) {
                if (v && v.__deleteField) delete cur[k];
                else cur[k] = v;
            }
            docs.set(docPath, cur);
        }),
        delete: jest.fn(async () => {
            writes.push({ op: 'delete', path: docPath });
            docs.delete(docPath);
        }),
        collection: (sub) => makeCollectionRef(`${docPath}/${sub}`)
    });

    const makeCollectionRef = (colPath) => ({
        _path: colPath,
        doc: (id) => makeDocRef(`${colPath}/${id}`),
        where: jest.fn((...args) => {
            queriesCalled.push({ colPath, where: args });
            return {
                where: jest.fn().mockReturnThis(),
                limit: jest.fn().mockReturnThis(),
                get: jest.fn(async () => ({ empty: true, docs: [] })),
                onSnapshot: jest.fn(() => () => {})
            };
        }),
        add: jest.fn(async (data) => {
            writes.push({ op: 'add', path: colPath, data });
        }),
        onSnapshot: jest.fn(() => () => {})
    });

    const db = {
        _docs: docs,
        _writes: writes,
        _queriesCalled: queriesCalled,
        _batchCommits: batchCommits,
        collection: (name) => makeCollectionRef(name),
        batch: jest.fn(() => {
            const ops = [];
            return {
                set: (ref, data) => ops.push({ op: 'set', path: ref._path, data }),
                update: (ref, data) => ops.push({ op: 'update', path: ref._path, data }),
                delete: (ref) => ops.push({ op: 'delete', path: ref._path }),
                commit: jest.fn(async () => {
                    batchCommits.push([...ops]);
                    for (const item of ops) {
                        if (item.op === 'set') docs.set(item.path, { ...item.data });
                        else if (item.op === 'delete') docs.delete(item.path);
                    }
                })
            };
        })
    };

    return db;
}

describe('GOF-73: FriendsManager security hardening', () => {
    let db;

    beforeEach(() => {
        db = createMockFirestore();
        global.getDb = jest.fn(() => db);
        global.firebase = {
            firestore: {
                FieldValue: {
                    serverTimestamp: () => '__SERVER_TS__',
                    delete: () => ({ __deleteField: true })
                }
            }
        };
        FriendsManager.cleanup();
        FriendsManager.user = null;
        FriendsManager.store = store;
        FriendsManager.app = {
            currentView: 'friends',
            renderFriends: jest.fn(),
            showToast: jest.fn(),
            calculateExerciseMaxesByMuscleGroup: jest.fn(() => ({})),
            calculateStreak: jest.fn(() => 0)
        };
    });

    afterEach(() => {
        FriendsManager.cleanup();
        FriendsManager.user = null;
        delete global.getDb;
        delete global.getAuth;
        delete global.firebase;
        delete global.FriendsManager;
    });

    describe('Anonieme auth-isolatie', () => {
        it('negeert anonieme Firebase sessies in FriendsManager.init en maakt geen profiel aan', async () => {
            let authCallback = null;
            global.getAuth = jest.fn(() => ({
                onAuthStateChanged: (cb) => { authCallback = cb; }
            }));

            FriendsManager.init({ store, app: FriendsManager.app });
            expect(typeof authCallback).toBe('function');

            await authCallback({ uid: 'anon-uid-1', isAnonymous: true, displayName: null });

            expect(FriendsManager.user).toBeNull();
            expect(FriendsManager.userProfile).toBeNull();
            expect(db._docs.size).toBe(0);
            expect(db._writes.length).toBe(0);
            expect(FriendsManager.app.renderFriends).toHaveBeenCalled();
        });

        it('weigert vriendverzoeken en profieloperaties voor anonieme gebruikers', async () => {
            FriendsManager.user = { uid: 'anon-uid-2', isAnonymous: true };
            await FriendsManager.ensureUserProfile();
            await FriendsManager.pushStats();
            expect(db._writes.length).toBe(0);

            await expect(FriendsManager.sendFriendRequest('GF-7K9M-2X8P-W4N3'))
                .rejects.toThrow('Je moet ingelogd zijn met Google.');
        });

        it('toont Google-inlogscherm in app.renderFriends en blokkeert pushFriendStats voor anonieme sessies', () => {
            document.body.innerHTML = '<div id="friends-container"></div>';
            const pushStats = jest.fn().mockResolvedValue();
            global.FriendsManager = {
                user: { uid: 'anon-uid-3', isAnonymous: true },
                userProfile: null,
                friends: [],
                requests: [],
                pushStats
            };

            app.renderFriends();
            expect(document.getElementById('friends-container').textContent).toContain('Inloggen met Google');

            app._lastPushedStatsSignature = null;
            app.pushFriendStats();
            expect(pushStats).not.toHaveBeenCalled();
        });
    });

    describe('PII-minimalisatie en friendCodes-index', () => {
        it('slaat geen email op bij nieuw profiel en synchroniseert friendCodes/{code}', async () => {
            FriendsManager.user = {
                uid: 'alice',
                isAnonymous: false,
                displayName: 'Alice',
                email: 'alice@example.com',
                photoURL: 'https://example.com/alice.png'
            };

            await FriendsManager.ensureUserProfile();

            const userDoc = db._docs.get('users/alice');
            expect(userDoc).toBeDefined();
            expect(userDoc.email).toBeUndefined();
            expect(FRIEND_CODE_REGEX.test(userDoc.friendCode)).toBe(true);

            const codeDoc = db._docs.get(`friendCodes/${userDoc.friendCode}`);
            expect(codeDoc).toEqual({
                uid: 'alice',
                displayName: 'Alice',
                photoURL: 'https://example.com/alice.png',
                updatedAt: '__SERVER_TS__'
            });
            expect(codeDoc.email).toBeUndefined();
            expect(codeDoc.stats).toBeUndefined();
        });

        it('verwijdert legacy email-veld en migreert oude korte friendCode bij bestaand profiel', async () => {
            db = createMockFirestore({
                'users/alice': {
                    uid: 'alice',
                    displayName: 'Alice',
                    email: 'legacy@example.com',
                    photoURL: '',
                    friendCode: 'SHORT123'
                }
            });
            global.getDb = jest.fn(() => db);
            FriendsManager.user = { uid: 'alice', isAnonymous: false, displayName: 'Alice' };

            await FriendsManager.ensureUserProfile();

            const updated = db._docs.get('users/alice');
            expect('email' in updated).toBe(false);
            expect(FRIEND_CODE_REGEX.test(updated.friendCode)).toBe(true);
            expect(db._docs.get(`friendCodes/${updated.friendCode}`)).toMatchObject({
                uid: 'alice',
                displayName: 'Alice'
            });
        });
    });

    describe('sendFriendRequest via friendCodes en deterministische IDs', () => {
        it('zoekt op via friendCodes/{code} zonder users-query en schrijft friendRequests/{fromUid}_{toUid}', async () => {
            db = createMockFirestore({
                'friendCodes/GF-7K9M-2X8P-W4N3': {
                    uid: 'bob',
                    displayName: 'Bob',
                    photoURL: ''
                }
            });
            global.getDb = jest.fn(() => db);
            FriendsManager.user = { uid: 'alice', isAnonymous: false, displayName: 'Alice', photoURL: '' };
            FriendsManager.userProfile = { uid: 'alice', displayName: 'Alice', photoURL: '', friendCode: 'GF-2222-3333-4444' };

            const targetName = await FriendsManager.sendFriendRequest('gf7k9m2x8pw4n3');

            expect(targetName).toBe('Bob');
            // Mag NOOIT de users-collectie queryen
            expect(db._queriesCalled.filter(q => q.colPath === 'users').length).toBe(0);

            const reqDoc = db._docs.get('friendRequests/alice_bob');
            expect(reqDoc).toMatchObject({
                fromUid: 'alice',
                fromName: 'Alice',
                fromFriendCode: 'GF-2222-3333-4444',
                toUid: 'bob',
                toName: 'Bob',
                status: 'pending'
            });
        });

        it('weigert ongeldige code, zelf-toevoegen, dubbel verzoek en omgekeerd openstaand verzoek', async () => {
            db = createMockFirestore({
                'friendCodes/GF-2222-3333-4444': { uid: 'alice', displayName: 'Alice', photoURL: '' },
                'friendCodes/GF-7K9M-2X8P-W4N3': { uid: 'bob', displayName: 'Bob', photoURL: '' },
                'friendCodes/GF-AAAA-BBBB-CCCC': { uid: 'charlie', displayName: 'Charlie', photoURL: '' },
                'friendRequests/alice_bob': { fromUid: 'alice', toUid: 'bob', status: 'pending' },
                'friendRequests/charlie_alice': { fromUid: 'charlie', toUid: 'alice', status: 'pending' }
            });
            global.getDb = jest.fn(() => db);
            FriendsManager.user = { uid: 'alice', isAnonymous: false, displayName: 'Alice' };
            FriendsManager.userProfile = { uid: 'alice', displayName: 'Alice', friendCode: 'GF-2222-3333-4444' };

            await expect(FriendsManager.sendFriendRequest('INVALID')).rejects.toThrow('Ongeldige vrienden-code');
            await expect(FriendsManager.sendFriendRequest('GF-2222-3333-4444')).rejects.toThrow('niet jezelf');
            await expect(FriendsManager.sendFriendRequest('GF-7K9M-2X8P-W4N3')).rejects.toThrow('loopt al een verzoek');
            await expect(FriendsManager.sendFriendRequest('GF-AAAA-BBBB-CCCC')).rejects.toThrow('heeft jou al een vriendverzoek gestuurd');
        });
    });

    describe('acceptFriendRequest en removeFriend atomaire WriteBatch', () => {
        it('accepteert vriendverzoek atomair in één batch zonder vooraf users/{fromUid} te lezen', async () => {
            db = createMockFirestore({
                'friendRequests/alice_bob': {
                    fromUid: 'alice',
                    fromName: 'Alice',
                    fromPhoto: 'https://example.com/a.png',
                    fromFriendCode: 'GF-2222-3333-4444',
                    toUid: 'bob',
                    toName: 'Bob',
                    status: 'pending'
                }
            });
            global.getDb = jest.fn(() => db);
            FriendsManager.user = { uid: 'bob', isAnonymous: false, displayName: 'Bob', photoURL: 'https://example.com/b.png' };
            FriendsManager.userProfile = { uid: 'bob', displayName: 'Bob', photoURL: 'https://example.com/b.png', friendCode: 'GF-7K9M-2X8P-W4N3' };

            await FriendsManager.acceptFriendRequest('alice_bob');

            expect(db._batchCommits.length).toBe(1);
            expect(db._batchCommits[0].map(o => `${o.op}:${o.path}`)).toEqual([
                'set:users/bob/friends/alice',
                'set:users/alice/friends/bob',
                'delete:friendRequests/alice_bob'
            ]);
            expect(db._docs.has('friendRequests/alice_bob')).toBe(false);
            expect(db._docs.get('users/bob/friends/alice')).toMatchObject({
                uid: 'alice',
                displayName: 'Alice',
                friendCode: 'GF-2222-3333-4444'
            });
            expect(db._docs.get('users/alice/friends/bob')).toMatchObject({
                uid: 'bob',
                displayName: 'Bob',
                friendCode: 'GF-7K9M-2X8P-W4N3'
            });
        });

        it('negeert acceptFriendRequest als gebruiker niet de ontvanger (toUid) is', async () => {
            db = createMockFirestore({
                'friendRequests/alice_bob': {
                    fromUid: 'alice',
                    toUid: 'bob',
                    status: 'pending'
                }
            });
            global.getDb = jest.fn(() => db);
            FriendsManager.user = { uid: 'eve', isAnonymous: false, displayName: 'Eve' };

            await FriendsManager.acceptFriendRequest('alice_bob');
            expect(db._batchCommits.length).toBe(0);
            expect(db._docs.has('friendRequests/alice_bob')).toBe(true);
        });

        it('toont een duidelijke foutmelding bij verouderd random-ID verzoek en bij Firestore-fouten', async () => {
            db = createMockFirestore({
                'friendRequests/legacyAutoId123': {
                    fromUid: 'alice',
                    fromName: 'Alice',
                    toUid: 'bob',
                    status: 'pending'
                }
            });
            global.getDb = jest.fn(() => db);
            FriendsManager.user = { uid: 'bob', isAnonymous: false, displayName: 'Bob' };

            await FriendsManager.acceptFriendRequest('legacyAutoId123');
            expect(db._batchCommits.length).toBe(0);
            expect(FriendsManager.app.showToast).toHaveBeenCalledWith(
                expect.stringContaining('oude vriendverzoek is verlopen'),
                'error'
            );
        });

        it('filtert niet-https photoURL waarden (http/javascript/data) weg naar lege string', () => {
            expect(FriendsManager._sanitizePhotoUrl('https://lh3.googleusercontent.com/avatar.png'))
                .toBe('https://lh3.googleusercontent.com/avatar.png');
            expect(FriendsManager._sanitizePhotoUrl('http://evil.example/pixel.png')).toBe('');
            expect(FriendsManager._sanitizePhotoUrl('javascript:alert(1)')).toBe('');
            expect(FriendsManager._sanitizePhotoUrl('data:image/svg+xml,<svg/>')).toBe('');
        });

        it('verwijdert vriendschap wederzijds in één atomaire batch', async () => {
            db = createMockFirestore({
                'users/alice/friends/bob': { uid: 'bob' },
                'users/bob/friends/alice': { uid: 'alice' }
            });
            global.getDb = jest.fn(() => db);
            FriendsManager.user = { uid: 'alice', isAnonymous: false };
            FriendsManager.selectedFriendUid = 'bob';
            FriendsManager.friends = [];

            await FriendsManager.removeFriend('bob');

            expect(db._batchCommits.length).toBe(1);
            expect(db._docs.has('users/alice/friends/bob')).toBe(false);
            expect(db._docs.has('users/bob/friends/alice')).toBe(false);
            expect(FriendsManager.selectedFriendUid).toBeNull();
        });
    });

    describe('publishPlanToCloud eigenaarschap-check', () => {
        it('genereert een nieuwe deelcode wanneer de oude plan.shareCode van een andere ownerUid is', async () => {
            db = createMockFirestore({
                'shared_plans/GF-AAAA-BBBB': {
                    ownerUid: 'oude-anon-uid',
                    name: 'Oud Schema',
                    plan: { name: 'Oud' }
                }
            });
            global.getDb = jest.fn(() => db);
            global.getAuth = jest.fn(() => ({
                currentUser: { uid: 'nieuwe-google-uid' }
            }));

            const plan = {
                id: 'p-own-check',
                name: 'Mijn Schema',
                shareCode: 'GF-AAAA-BBBB',
                sessions: [{ name: 'S1', exercises: [{ name: 'Squat', sets: 3 }] }]
            };

            const newCode = await app.publishPlanToCloud(plan);
            expect(newCode).toMatch(/^GF-[A-Z0-9]{4}-[A-Z0-9]{4}$/);
            expect(newCode).not.toBe('GF-AAAA-BBBB');
            expect(db._docs.get('shared_plans/GF-AAAA-BBBB').ownerUid).toBe('oude-anon-uid');
            expect(db._docs.get(`shared_plans/${newCode}`).ownerUid).toBe('nieuwe-google-uid');
        });

        it('stopt direct zonder Firestore-calls als Firebase Auth aanwezig is maar anonieme login mislukt', async () => {
            const mockCollection = jest.fn();
            global.getDb = jest.fn(() => ({ collection: mockCollection }));
            global.getAuth = jest.fn(() => ({
                currentUser: null,
                signInAnonymously: jest.fn().mockRejectedValue(new Error('auth/operation-not-allowed'))
            }));

            const plan = {
                id: 'p-auth-fail',
                name: 'Test Schema',
                sessions: [{ name: 'S1', exercises: [{ name: 'Squat', sets: 3 }] }]
            };

            const code = await app.publishPlanToCloud(plan);
            expect(code).toBeNull();
            expect(mockCollection).not.toHaveBeenCalled();
        });
    });
});

describe('GOF-73: Firebase security rules & configuratie invarianten', () => {
    const root = __dirname;
    const firestoreRules = fs.readFileSync(path.join(root, 'firestore.rules'), 'utf8');
    const storageRules = fs.readFileSync(path.join(root, 'storage.rules'), 'utf8');
    const firebaseConfigJson = JSON.parse(fs.readFileSync(path.join(root, 'firebase.json'), 'utf8'));

    it('koppelt firestore.rules en storage.rules via firebase.json', () => {
        expect(firebaseConfigJson.firestore.rules).toBe('firestore.rules');
        expect(firebaseConfigJson.storage.rules).toBe('storage.rules');
    });

    it('blokkeert alle toegang in storage.rules (default-deny)', () => {
        expect(storageRules).toContain("rules_version = '2';");
        expect(storageRules).toContain('service firebase.storage');
        expect(storageRules).toContain('allow read, write: if false;');
    });

    it('verbiedt collectie-listing op users, friendCodes en shared_plans', () => {
        const listFalseMatches = firestoreRules.match(/allow list:\s*if false;/g) || [];
        expect(listFalseMatches.length).toBeGreaterThanOrEqual(3);
        expect(firestoreRules).not.toMatch(/match \/users\/\{uid\}[\s\S]*?allow read:\s*if signedIn\(\);/);
        expect(firestoreRules).not.toMatch(/match \/shared_plans\/\{code\}[\s\S]*?allow read:\s*if true;/);
    });

    it('sluit anonieme auth uit van het vriendensysteem en schermt users af tot eigenaar + vrienden', () => {
        expect(firestoreRules).toContain("request.auth.token.firebase.sign_in_provider != 'anonymous'");
        expect(firestoreRules).toContain('allow get: if isSelf(uid) || isFriendOf(uid);');
        expect(firestoreRules).toContain("!('email' in request.resource.data)");
    });

    it('vereist een atomaire pending friendRequest bij het aanmaken van een vriendschap', () => {
        expect(firestoreRules).toContain('function isAcceptingPendingRequest(senderUid, receiverUid)');
        expect(firestoreRules).toContain('!existsAfter(reqPath)');
        expect(firestoreRules).toContain('existsAfter(receiverFriendPath)');
        expect(firestoreRules).toContain('existsAfter(senderFriendPath)');
        expect(firestoreRules).not.toMatch(/match \/friends\/\{friendUid\}[\s\S]*?allow create,\s*delete:\s*if isSelf\(uid\)\s*\|\|\s*isSelf\(friendUid\);/);
    });

    it('handhaaft expiresAt en payload-validatie op shared_plans create & update en default-deny onderaan', () => {
        expect(firestoreRules).toContain('resource.data.expiresAt > request.time');
        expect(firestoreRules).toContain('data.createdAt is timestamp');
        expect(firestoreRules).toContain('data.expiresAt is timestamp');
        expect(firestoreRules).toContain('data.expiresAt > request.time');
        expect(firestoreRules).toContain("duration.value(31, 'd')");
        const payloadValidations = firestoreRules.match(/validSharedPlanPayload\(request\.resource\.data\)/g) || [];
        expect(payloadValidations.length).toBe(2);
        expect(firestoreRules).toMatch(/match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;\s*\}/);
    });

    it('bindt friendCodes 1-op-1 aan users/{uid}.friendCode, verbiedt friend-updates en valideert https photoURL & stats', () => {
        const ownsMatches = firestoreRules.match(/ownsActiveFriendCode\(code\)/g) || [];
        expect(ownsMatches.length).toBeGreaterThanOrEqual(3); // definitie + create + update
        expect(firestoreRules).toContain('allow update: if false;');
        expect(firestoreRules).toContain("data[field].matches('^https://.*')");
        expect(firestoreRules).toContain('function validUserStats(data)');
        expect(firestoreRules).toContain("requestId[0 : uidLen + 1] == request.auth.uid + '_'");
    });
});
