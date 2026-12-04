// friends.js — Vriendensysteem & Spiergroep Statistieken via Firebase
// Beheert inloggen, vriendverzoeken, vriendenlijst en het uitwisselen van spiergroep-maxima.

const FRIEND_CODE_REGEX = /^GF-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;

const FriendsManager = {
    user: null,
    userProfile: null,
    friends: [],
    requests: [],
    selectedFriendUid: null,
    selectedFriendStats: null,
    store: null,
    app: null,
    unsubscribers: [],

    // Alleen echte (niet-anonieme) accounts mogen het vriendensysteem gebruiken.
    // Anonieme sessies zijn uitsluitend bedoeld voor het delen van schema's.
    isSignedInUser(user = this.user) {
        return Boolean(user && !user.isAnonymous);
    },

    _serverTimestamp() {
        return (typeof firebase !== 'undefined' && firebase.firestore && firebase.firestore.FieldValue)
            ? firebase.firestore.FieldValue.serverTimestamp()
            : new Date().toISOString();
    },

    _sanitizePhotoUrl(url) {
        const clean = typeof url === 'string' ? url.trim() : '';
        return clean.startsWith('https://') ? clean.slice(0, 500) : '';
    },

    _notifyError(message, err) {
        if (err) console.error(message, err);
        if (this.app && typeof this.app.showToast === 'function') {
            this.app.showToast(message, 'error');
        }
    },

    init(deps) {
        this.store = deps.store;
        this.app = deps.app;

        const auth = getAuth();
        if (!auth) return;

        auth.onAuthStateChanged(async (user) => {
            if (this.isSignedInUser(user)) {
                this.user = user;
                try {
                    await this.ensureUserProfile();
                    await this.pushStats();
                    this.listenToRequests();
                    this.listenToFriends();
                } catch (e) {
                    console.error("Fout bij laden Firebase profiel:", e);
                }
            } else {
                this.user = null;
                this.cleanup();
            }
            if (this.app && this.app.currentView === 'friends') {
                this.app.renderFriends();
            }
        });
    },

    cleanup() {
        this.unsubscribers.forEach(unsub => { try { unsub(); } catch(e){} });
        this.unsubscribers = [];
        this.userProfile = null;
        this.friends = [];
        this.requests = [];
        this.selectedFriendUid = null;
        this.selectedFriendStats = null;
    },

    async signIn() {
        const auth = getAuth();
        if (!auth) throw new Error("Firebase Auth is niet geïnitialiseerd.");
        const provider = new firebase.auth.GoogleAuthProvider();
        try {
            await auth.signInWithPopup(provider);
        } catch (e) {
            console.error("Inloggen met Google mislukt:", e);
            if (this.app) this.app.showToast("Inloggen mislukt: " + e.message, "error");
        }
    },

    async signOut() {
        const auth = getAuth();
        if (auth) await auth.signOut();
    },

    // Genereert een cryptografisch veilige, niet-raadbare vrienden-code (bijv. GF-7K9M-2X8P-W4N3)
    generateFriendCode() {
        const charset = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // 32 duidelijke, niet-verwarrende tekens
        const bytes = new Uint8Array(12);
        if (typeof window !== 'undefined' && window.crypto && window.crypto.getRandomValues) {
            window.crypto.getRandomValues(bytes);
        } else {
            for (let i = 0; i < 12; i++) bytes[i] = Math.floor(Math.random() * 256);
        }
        let raw = '';
        for (let i = 0; i < 12; i++) {
            raw += charset[bytes[i] % charset.length];
        }
        return `GF-${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8, 12)}`;
    },

    // Houdt de losse `friendCodes/{code}` opzoek-index in sync zodat `users`
    // nooit doorzoekbaar hoeft te zijn (allow list: if false).
    async syncFriendCodeIndex(friendCode, oldFriendCode = null) {
        const db = getDb();
        if (!db || !this.isSignedInUser() || !friendCode || !FRIEND_CODE_REGEX.test(friendCode)) return;

        const displayName = ((this.userProfile && this.userProfile.displayName) || this.user.displayName || 'Sporter').slice(0, 80);
        const photoURL = this._sanitizePhotoUrl((this.userProfile && this.userProfile.photoURL) || this.user.photoURL);

        await db.collection('friendCodes').doc(friendCode).set({
            uid: this.user.uid,
            displayName: displayName,
            photoURL: photoURL,
            updatedAt: this._serverTimestamp()
        });

        if (oldFriendCode && oldFriendCode !== friendCode && FRIEND_CODE_REGEX.test(oldFriendCode)) {
            try {
                const oldRef = db.collection('friendCodes').doc(oldFriendCode);
                const oldSnap = await oldRef.get();
                if (oldSnap && oldSnap.exists && oldSnap.data() && oldSnap.data().uid === this.user.uid) {
                    await oldRef.delete();
                }
            } catch (e) { /* oude index-entry bestond mogelijk niet */ }
        }
    },

    async ensureUserProfile() {
        const db = getDb();
        if (!db || !this.isSignedInUser()) return;

        const userRef = db.collection('users').doc(this.user.uid);
        const doc = await userRef.get();

        if (!doc.exists) {
            const friendCode = this.generateFriendCode();
            const newProfile = {
                uid: this.user.uid,
                displayName: (this.user.displayName || 'Sporter').slice(0, 80),
                photoURL: this._sanitizePhotoUrl(this.user.photoURL),
                friendCode: friendCode,
                createdAt: this._serverTimestamp(),
                lastActive: this._serverTimestamp()
            };
            await userRef.set(newProfile, { merge: true });
            this.userProfile = newProfile;
            await this.syncFriendCodeIndex(friendCode);
        } else {
            this.userProfile = doc.data();
            const updates = { lastActive: this._serverTimestamp() };
            let oldFriendCode = null;

            // Zorg dat friendCode altijd de nieuwe lange cryptografische variant gebruikt (GF-XXXX-YYYY-ZZZZ)
            if (!this.userProfile.friendCode || !FRIEND_CODE_REGEX.test(this.userProfile.friendCode)) {
                oldFriendCode = this.userProfile.friendCode || null;
                const newFriendCode = this.generateFriendCode();
                updates.friendCode = newFriendCode;
                this.userProfile.friendCode = newFriendCode;
            }

            // Ruim eventueel legacy email-veld direct op uit Firestore (PII minimalisatie)
            if ('email' in this.userProfile && typeof firebase !== 'undefined' && firebase.firestore && firebase.firestore.FieldValue && typeof firebase.firestore.FieldValue.delete === 'function') {
                updates.email = firebase.firestore.FieldValue.delete();
                delete this.userProfile.email;
            }

            await userRef.update(updates);
            await this.syncFriendCodeIndex(this.userProfile.friendCode, oldFriendCode);
        }
    },

    // Berekent per-oefening maxima per spiergroep en pusht naar Firestore
    async pushStats() {
        const db = getDb();
        if (!db || !this.isSignedInUser() || !this.app) return;

        const exercisesByGroup = this.app.calculateExerciseMaxesByMuscleGroup();
        const totalWorkouts = this.store.logs ? this.store.logs.length : 0;
        const weekStreak = this.app.calculateStreak ? this.app.calculateStreak() : 0;

        // Format: { muscleGroups: { chest: { exercises: [...] }, back: { exercises: [...] } } }
        const muscleGroups = {};
        for (const mg in exercisesByGroup) {
            muscleGroups[mg] = { exercises: exercisesByGroup[mg] };
        }

        const statsData = {
            lastUpdated: new Date().toISOString(),
            totalWorkouts: totalWorkouts,
            weekStreak: weekStreak,
            muscleGroups: muscleGroups
        };

        await db.collection('users').doc(this.user.uid).update({
            stats: statsData,
            lastActive: this._serverTimestamp()
        });

        if (this.userProfile) {
            this.userProfile.stats = statsData;
        }
    },

    // Luister naar binnenkomende vriendverzoeken
    listenToRequests() {
        const db = getDb();
        if (!db || !this.isSignedInUser()) return;

        const unsub = db.collection('friendRequests')
            .where('toUid', '==', this.user.uid)
            .where('status', '==', 'pending')
            .onSnapshot(snapshot => {
                this.requests = [];
                snapshot.forEach(doc => {
                    this.requests.push({ id: doc.id, ...doc.data() });
                });
                if (this.app && this.app.currentView === 'friends') {
                    this.app.renderFriends();
                }
            }, err => console.warn("Requests listener error:", err));

        this.unsubscribers.push(unsub);
    },

    // Luister naar de vriendenlijst van de gebruiker
    listenToFriends() {
        const db = getDb();
        if (!db || !this.isSignedInUser()) return;

        const unsub = db.collection('users').doc(this.user.uid).collection('friends')
            .onSnapshot(async snapshot => {
                const friendDocs = [];
                snapshot.forEach(doc => friendDocs.push({ uid: doc.id, ...doc.data() }));

                // Voor elke geaccepteerde vriend het profiel (met de meest recente stats) ophalen
                const friendsWithStats = await Promise.all(friendDocs.map(async f => {
                    try {
                        const userDoc = await db.collection('users').doc(f.uid).get();
                        if (userDoc.exists) {
                            const uData = userDoc.data();
                            return {
                                ...f,
                                displayName: uData.displayName || f.displayName,
                                photoURL: uData.photoURL || f.photoURL,
                                friendCode: uData.friendCode || f.friendCode,
                                stats: uData.stats || null,
                                lastActive: uData.lastActive || null
                            };
                        }
                    } catch (e) {}
                    return f;
                }));

                this.friends = friendsWithStats;

                // Als er nog geen vriend geselecteerd is maar er zijn wel vrienden, selecteer de eerste
                if (!this.selectedFriendUid && this.friends.length > 0) {
                    this.selectedFriendUid = this.friends[0].uid;
                }

                if (this.app && this.app.currentView === 'friends') {
                    this.app.renderFriends();
                }
            }, err => console.warn("Friends listener error:", err));

        this.unsubscribers.push(unsub);
    },

    // Stuur een vriendverzoek via een vrienden-code
    async sendFriendRequest(friendCodeInput) {
        const db = getDb();
        if (!db || !this.isSignedInUser()) throw new Error("Je moet ingelogd zijn met Google.");

        const rawInput = (friendCodeInput || '').trim().toUpperCase();
        if (!rawInput) throw new Error("Vul een geldige vrienden-code in.");

        // Formatteer flexibel: verwerk 'GF7K9M2X8PW4N3', '7K9M2X8PW4N3', of 'GF-7K9M-2X8P-W4N3'
        const cleanChars = rawInput.replace(/[^A-Z0-9]/g, '');
        let targetCode = rawInput;
        if (cleanChars.startsWith('GF') && cleanChars.length === 14) {
            const body = cleanChars.slice(2);
            targetCode = `GF-${body.slice(0,4)}-${body.slice(4,8)}-${body.slice(8,12)}`;
        } else if (cleanChars.length === 12) {
            targetCode = `GF-${cleanChars.slice(0,4)}-${cleanChars.slice(4,8)}-${cleanChars.slice(8,12)}`;
        }

        if (!FRIEND_CODE_REGEX.test(targetCode)) {
            throw new Error("Ongeldige vrienden-code. Gebruik het formaat GF-XXXX-XXXX-XXXX.");
        }

        if (this.userProfile && (this.userProfile.friendCode === targetCode || this.userProfile.friendCode === rawInput)) {
            throw new Error("Je kunt niet jezelf als vriend toevoegen.");
        }

        // Directe lookup op exacte code via `friendCodes`-index (nooit de hele `users`-collectie bevragen)
        const codeDoc = await db.collection('friendCodes').doc(targetCode).get();
        if (!codeDoc.exists) {
            throw new Error(`Geen gebruiker gevonden met code '${targetCode}'. Controleer de code.`);
        }

        const targetUser = codeDoc.data();
        if (!targetUser || !targetUser.uid) {
            throw new Error(`Geen gebruiker gevonden met code '${targetCode}'. Controleer de code.`);
        }

        if (targetUser.uid === this.user.uid) {
            throw new Error("Je kunt niet jezelf als vriend toevoegen.");
        }

        const targetName = (targetUser.displayName || 'Sporter').slice(0, 80);

        // Controleer of jullie al vrienden zijn
        const existingFriendDoc = await db.collection('users').doc(this.user.uid).collection('friends').doc(targetUser.uid).get();
        if (existingFriendDoc.exists) {
            throw new Error(`Je bent al vrienden met ${targetName}.`);
        }

        // Deterministisch requestId `{fromUid}_{toUid}` voorkomt duplicaten en maakt
        // server-side validatie bij het accepteren van de vriendschap mogelijk.
        const requestId = `${this.user.uid}_${targetUser.uid}`;
        const reqRef = db.collection('friendRequests').doc(requestId);
        const existingReqDoc = await reqRef.get();
        if (existingReqDoc.exists) {
            const existingData = existingReqDoc.data();
            if (existingData && existingData.status === 'pending') {
                throw new Error(`Er loopt al een verzoek naar ${targetName}.`);
            }
            // Ruim eventueel verouderd (bijv. eerder geaccepteerd) document op vóór heraanmaak
            await reqRef.delete();
        }

        // Controleer of de andere partij al een openstaand verzoek naar jou heeft gestuurd
        const reverseReqDoc = await db.collection('friendRequests').doc(`${targetUser.uid}_${this.user.uid}`).get();
        if (reverseReqDoc.exists && reverseReqDoc.data() && reverseReqDoc.data().status === 'pending') {
            throw new Error(`${targetName} heeft jou al een vriendverzoek gestuurd. Accepteer het verzoek hierboven.`);
        }

        const myName = ((this.userProfile && this.userProfile.displayName) || this.user.displayName || 'Sporter').slice(0, 80);
        const myPhoto = this._sanitizePhotoUrl((this.userProfile && this.userProfile.photoURL) || this.user.photoURL);
        const myFriendCode = ((this.userProfile && this.userProfile.friendCode) || '').slice(0, 32);

        await reqRef.set({
            fromUid: this.user.uid,
            fromName: myName,
            fromPhoto: myPhoto,
            fromFriendCode: myFriendCode,
            toUid: targetUser.uid,
            toName: targetName,
            status: 'pending',
            createdAt: this._serverTimestamp()
        });

        return targetName;
    },

    // Accepteer een vriendverzoek atomair via een WriteBatch
    async acceptFriendRequest(requestId) {
        const db = getDb();
        if (!db || !this.isSignedInUser() || !requestId) return;

        try {
            const reqRef = db.collection('friendRequests').doc(requestId);
            const reqDoc = await reqRef.get();
            if (!reqDoc.exists) return;

            const reqData = reqDoc.data();
            const fromUid = reqData && reqData.fromUid;
            if (!fromUid || reqData.toUid !== this.user.uid || reqData.status !== 'pending') return;

            const expectedRequestId = `${fromUid}_${this.user.uid}`;
            if (requestId !== expectedRequestId) {
                this._notifyError('Dit oude vriendverzoek is verlopen. Vraag je vriend om opnieuw een verzoek te sturen.');
                return;
            }

            const since = this._serverTimestamp();
            const myFriendRef = db.collection('users').doc(this.user.uid).collection('friends').doc(fromUid);
            const theirFriendRef = db.collection('users').doc(fromUid).collection('friends').doc(this.user.uid);

            const myFriendData = {
                uid: fromUid,
                displayName: (reqData.fromName || 'Vriend').slice(0, 80),
                photoURL: this._sanitizePhotoUrl(reqData.fromPhoto),
                friendCode: (reqData.fromFriendCode || '').slice(0, 32),
                since: since
            };
            const theirFriendData = {
                uid: this.user.uid,
                displayName: ((this.userProfile && this.userProfile.displayName) || this.user.displayName || 'Vriend').slice(0, 80),
                photoURL: this._sanitizePhotoUrl((this.userProfile && this.userProfile.photoURL) || this.user.photoURL),
                friendCode: ((this.userProfile && this.userProfile.friendCode) || '').slice(0, 32),
                since: since
            };

            // Atomair: beide vriendschapsdocumenten aanmaken + verzoek verwijderen in één batch,
            // zodat Firestore rules kunnen afdwingen dat alleen een bestaand pending verzoek
            // mag worden omgezet in een wederzijdse vriendschap.
            const batch = db.batch();
            batch.set(myFriendRef, myFriendData);
            batch.set(theirFriendRef, theirFriendData);
            batch.delete(reqRef);
            await batch.commit();
        } catch (e) {
            this._notifyError('Kon vriendverzoek niet accepteren. Probeer het opnieuw.', e);
        }
    },

    // Weiger een vriendverzoek
    async rejectFriendRequest(requestId) {
        const db = getDb();
        if (!db || !this.isSignedInUser() || !requestId) return;
        try {
            await db.collection('friendRequests').doc(requestId).delete();
        } catch (e) {
            this._notifyError('Kon vriendverzoek niet weigeren. Probeer het opnieuw.', e);
        }
    },

    // Verwijder een vriend (wederzijds)
    async removeFriend(friendUid) {
        const db = getDb();
        if (!db || !this.isSignedInUser() || !friendUid) return;

        try {
            const myFriendRef = db.collection('users').doc(this.user.uid).collection('friends').doc(friendUid);
            const theirFriendRef = db.collection('users').doc(friendUid).collection('friends').doc(this.user.uid);

            if (typeof db.batch === 'function') {
                const batch = db.batch();
                batch.delete(myFriendRef);
                batch.delete(theirFriendRef);
                await batch.commit();
            } else {
                await myFriendRef.delete();
                await theirFriendRef.delete();
            }

            if (this.selectedFriendUid === friendUid) {
                this.selectedFriendUid = this.friends.length > 0 ? this.friends[0].uid : null;
            }
        } catch (e) {
            this._notifyError('Kon vriend niet verwijderen. Probeer het opnieuw.', e);
        }
    }
};

// Export voor testen (Node/jest); in de browser is FriendsManager een top-level binding
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { FriendsManager, FRIEND_CODE_REGEX };
}
