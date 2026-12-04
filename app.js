// app.js

const DEFAULT_EXERCISES = [
    { id: 'def_bench_press', name: 'Barbell Bench Press', muscleGroups: ['chest', 'triceps', 'shoulders'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'compound', alternatives: ['Bench Press', 'Barbell Bench Press', 'Flat Bench Press', 'Flat Barbell Bench Press'] },
    { id: 'def_incline_bench_press', name: 'Incline Bench Press', muscleGroups: ['chest', 'shoulders', 'triceps'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'compound', alternatives: ['Incline Bench Press', 'Incline Barbell Bench Press'] },
    { id: 'def_incline_db_press', name: 'Incline Dumbbell Press', muscleGroups: ['chest', 'shoulders', 'triceps'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'compound', alternatives: ['Incline Dumbbell Press', 'Incline DB Press'] },
    { id: 'def_chest_fly', name: 'Dumbbell Chest Fly', muscleGroups: ['chest'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'isolation', alternatives: ['Dumbbell Chest Fly', 'Dumbbell Fly', 'DB Fly'] },
    { id: 'def_pushup', name: 'Push-Up', muscleGroups: ['chest', 'triceps', 'core'], exerciseType: 'bodyweight_reps', trackMetrics: ['reps'], category: 'bodyweight', alternatives: ['Pushup', 'Push-ups', 'Pushups', 'Push up', 'Push ups', 'Incline Push-ups', 'Incline Push-up'] },
    { id: 'def_dip', name: 'Chest / Tricep Dips', muscleGroups: ['chest', 'triceps'], exerciseType: 'bodyweight_reps', trackMetrics: ['weight', 'reps'], category: 'bodyweight', alternatives: ['Chest Dips', 'Tricep Dips', 'Dip', 'Dips', 'Chest Dip', 'Tricep Dip', 'Assisted Dips'] },
    { id: 'def_overhead_press', name: 'Overhead Press (OHP)', muscleGroups: ['shoulders', 'triceps'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'compound', alternatives: ['Overhead Press', 'OHP', 'Military Press', 'Barbell Overhead Press'] },
    { id: 'def_db_shoulder_press', name: 'Dumbbell Shoulder Press', muscleGroups: ['shoulders', 'triceps'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'compound', alternatives: ['Dumbbell Shoulder Press', 'DB Shoulder Press', 'Seated DB Shoulder Press', 'Seated Dumbbell Shoulder Press'] },
    { id: 'def_lateral_raise', name: 'Dumbbell Lateral Raise', muscleGroups: ['shoulders'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'isolation', alternatives: ['Dumbbell Lateral Raise', 'Lateral Raise', 'Side Lateral Raise'] },
    { id: 'def_barbell_squat', name: 'Barbell Back Squat', muscleGroups: ['legs', 'glutes'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'compound', alternatives: ['Barbell Back Squat', 'Barbell Squat', 'Back Squat', 'Squat'] },
    { id: 'def_goblet_squat', name: 'Goblet Squat', muscleGroups: ['legs', 'glutes'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'compound', alternatives: ['Goblet Squat', 'DB Goblet Squat'] },
    { id: 'def_leg_press', name: 'Leg Press', muscleGroups: ['legs', 'glutes'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'compound', alternatives: ['Leg Press', '45 Degree Leg Press', 'Seated Leg Press'] },
    { id: 'def_walking_lunges', name: 'Walking Lunges', muscleGroups: ['legs', 'glutes', 'core'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'compound', alternatives: ['Walking Lunges', 'Walking Lunge', 'Static Lunges', 'Split Squats'] },
    { id: 'def_db_romanian_deadlift', name: 'Dumbbell Romanian Deadlift (DB RDL)', muscleGroups: ['legs', 'glutes', 'back'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'compound', alternatives: ['Dumbbell Romanian Deadlift', 'Dumbbell Romanian Deadlift (DB RDL)', 'DB RDL', 'DB Romanian Deadlift', 'Dumbbell RDL'] },
    { id: 'def_romanian_deadlift', name: 'Romanian Deadlift (RDL)', muscleGroups: ['legs', 'glutes', 'back'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'compound', alternatives: ['Romanian Deadlift', 'Romanian Deadlift (RDL)', 'Barbell Romanian Deadlift', 'RDL', 'Barbell RDL', 'Stiff-Leg Deadlift', 'Dumbbell Romanian Deadlift'] },
    { id: 'def_bulgarian_split_squat', name: 'Bulgarian Split Squat', muscleGroups: ['legs', 'glutes'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'compound', alternatives: ['Bulgarian Split Squat', 'Split Squat', 'Rear Foot Elevated Split Squat'] },
    { id: 'def_leg_extension', name: 'Leg Extension', muscleGroups: ['legs'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'isolation', alternatives: ['Leg Extension', 'Seated Leg Extension'] },
    { id: 'def_leg_curl', name: 'Lying Leg Curl', muscleGroups: ['legs'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'isolation', alternatives: ['Lying Leg Curl', 'Hamstring Curl'] },
    { id: 'def_seated_leg_curl', name: 'Seated Leg Curl', muscleGroups: ['hamstrings', 'legs'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'isolation', alternatives: ['Seated Leg Curl', 'Seated Hamstring Curl'] },
    { id: 'def_deadlift', name: 'Conventional Deadlift', muscleGroups: ['back', 'legs', 'glutes'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'compound', alternatives: ['Conventional Deadlift', 'Deadlift', 'Barbell Deadlift', 'Sumo Deadlift'] },
    { id: 'def_barbell_row', name: 'Barbell Bent Over Row', muscleGroups: ['back', 'biceps'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'compound', alternatives: ['Barbell Bent Over Row', 'Bent Over Row', 'Barbell Row'] },
    { id: 'def_lat_pulldown', name: 'Lat Pulldown', muscleGroups: ['back', 'biceps'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'compound', alternatives: ['Lat Pulldown', 'Wide-Grip Lat Pulldown'] },
    { id: 'def_close_grip_lat_pulldown', name: 'Close-Grip Lat Pulldown', muscleGroups: ['back', 'biceps'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'compound', alternatives: ['Close-Grip Lat Pulldown', 'V-Bar Lat Pulldown', 'Neutral Grip Lat Pulldown'] },
    { id: 'def_pullup', name: 'Pull-Up / Chin-Up', muscleGroups: ['back', 'biceps'], exerciseType: 'bodyweight_reps', trackMetrics: ['weight', 'reps'], category: 'bodyweight', alternatives: ['Pull-Up', 'Chin-Up', 'Pullup', 'Chinup', 'Pull-ups', 'Pullups', 'Chinups', 'Assisted Pull-up', 'Assisted Chin-up'] },
    { id: 'def_bicep_curl', name: 'Dumbbell Bicep Curl', muscleGroups: ['biceps'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'isolation', alternatives: ['Dumbbell Bicep Curl', 'Dumbbell Bicep Curls', 'Biceps Curl', 'Bicep Curls', 'Bicep Curl', 'DB Curl', 'DB Curls'] },
    { id: 'def_incline_bicep_curl', name: 'Incline Dumbbell Curl', muscleGroups: ['biceps'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'isolation', alternatives: ['Incline Dumbbell Curl', 'Incline Dumbbell Biceps Curl', 'Incline DB Curl', 'Incline Bicep Curl', 'Incline Biceps Curl', 'Incline Curl'] },
    { id: 'def_hammer_curl', name: 'Hammer Curl', muscleGroups: ['biceps', 'forearms'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'isolation', alternatives: ['Hammer Curl', 'Dumbbell Hammer Curl', 'DB Hammer Curl', 'Hammer Curls'] },
    { id: 'def_tricep_pushdown', name: 'Tricep Cable Pushdown', muscleGroups: ['triceps'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'isolation', alternatives: ['Tricep Cable Pushdown', 'Tricep Pushdown', 'Cable Tricep Pushdown', 'Triceps Rope Pushdown'] },
    { id: 'def_seated_cable_row', name: 'Seated Cable Row', muscleGroups: ['back', 'biceps'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'compound', alternatives: ['Cable Row', 'Seated Cable Row', 'Seated Row', 'Seated Cable Row Machine'] },
    { id: 'def_chest_supported_row', name: 'Chest Supported Row', muscleGroups: ['back', 'rear_shoulders', 'biceps'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'compound', alternatives: ['Chest Supported Row', 'Incline DB Row', 'Incline Dumbbell Row', 'Chest Supported T-Bar Row'] },
    { id: 'def_cable_fly', name: 'Cable Fly', muscleGroups: ['chest'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'isolation', alternatives: ['Cable Fly', 'Cable Crossover', 'Standing Cable Fly', 'Cable Chest Fly'] },
    { id: 'def_plank', name: 'Plank Hold', muscleGroups: ['core'], exerciseType: 'duration', trackMetrics: ['duration_seconds'], category: 'isometric', alternatives: ['Plank', 'Plank Hold', 'Plank (buikspieren)', 'Plank Buikspieren'] },
    { id: 'def_side_plank', name: 'Side Plank', muscleGroups: ['core', 'obliques'], exerciseType: 'duration', trackMetrics: ['duration_seconds'], category: 'isometric', alternatives: ['Side Plank', 'Side Plank Hold'] },
    { id: 'def_running', name: 'Hardlopen', muscleGroups: ['legs'], exerciseType: 'duration', trackMetrics: ['duration_seconds'], category: 'cardio' },
    // Geëxtraheerd uit training logs
    { id: 'def_cable_crunch', name: 'Cable Crunch', muscleGroups: ['core'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'isolation' },
    { id: 'def_knee_raise_db', name: 'Dumbbell Hanging Knee Raise', muscleGroups: ['core'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'isolation' },
    { id: 'def_ab_wheel_rollout', name: 'Ab Wheel Rollout', muscleGroups: ['core'], exerciseType: 'bodyweight_reps', trackMetrics: ['reps'], category: 'bodyweight' },
    { id: 'def_hollow_body_hold', name: 'Hollow Body Hold', muscleGroups: ['core'], exerciseType: 'duration', trackMetrics: ['duration_seconds'], category: 'isometric' },
    { id: 'def_toes_to_bar', name: 'Toes-to-Bar', muscleGroups: ['core'], exerciseType: 'bodyweight_reps', trackMetrics: ['reps'], category: 'bodyweight' },
    { id: 'def_pec_deck_fly', name: 'Pec Deck Fly Machine', muscleGroups: ['chest'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'isolation' },
    { id: 'def_dumbbell_bench_press', name: 'Dumbbell Bench Press', muscleGroups: ['chest', 'triceps', 'shoulders'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'compound', alternatives: ['Dumbbell Bench Press', 'DB Bench Press', 'Flat Dumbbell Press', 'Flat DB Press', 'Flat Dumbbell Bench Press', 'Dumbbell Press', 'DB Press'] },
    { id: 'def_single_arm_db_press', name: 'Single-Arm Dumbbell Bench Press', muscleGroups: ['chest', 'triceps', 'core'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'compound', alternatives: ['Single-Arm Dumbbell Bench Press', 'Single-Arm DB Bench Press', 'Single Arm Dumbbell Bench Press', 'One-Arm Dumbbell Bench Press', 'Single-Arm DB Press'] },
    { id: 'def_hip_thrust', name: 'Barbell Hip Thrust', muscleGroups: ['glutes', 'legs'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'compound' },
    { id: 'def_single_leg_press', name: 'Single-Leg Press Machine', muscleGroups: ['legs', 'glutes'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'compound' },
    { id: 'def_hip_abductor', name: 'Hip Abductor Machine', muscleGroups: ['glutes'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'isolation' },
    { id: 'def_hammer_pullup', name: 'Neutral Grip Pull-Up (Hammer Grip)', muscleGroups: ['back', 'biceps'], exerciseType: 'bodyweight_reps', trackMetrics: ['weight', 'reps'], category: 'bodyweight' },
    { id: 'def_row_machine', name: 'Row Machine (Roeimachine)', muscleGroups: ['back', 'biceps', 'legs', 'cardio'], exerciseType: 'duration', trackMetrics: ['duration_seconds', 'level'], category: 'cardio', defaultSets: 1 },
    { id: 'def_single_arm_db_row', name: 'Single-Arm Dumbbell Row', muscleGroups: ['back', 'biceps'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'compound' },
    { id: 'def_kb_wrist_flip', name: 'Kettlebell Wrist Flip', muscleGroups: ['arms'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'isolation' },
    { id: 'def_hand_gripper', name: 'Hand Gripper (Handknijper)', muscleGroups: ['arms'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'isolation' },
    { id: 'def_bent_over_tricep_ext', name: 'Bent-Over Triceps Extension', muscleGroups: ['triceps'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'isolation' },
    { id: 'def_squat_clean', name: 'Barbell Squat Clean', muscleGroups: ['legs', 'glutes', 'shoulders', 'back'], exerciseType: 'weight_reps', trackMetrics: ['weight', 'reps'], category: 'compound' },
    { id: 'def_tongue_twister', name: 'Tongue Twister', muscleGroups: ['overig'], exerciseType: 'bodyweight_reps', trackMetrics: ['reps'], category: 'bodyweight', defaultSets: 3, defaultReps: 80, alternatives: ['Tong Twister', 'Tongtwister'] }
];

function normalizeExerciseName(str) {
    if (!str) return '';
    let s = String(str).toLowerCase().trim();
    s = s.replace(/dumbell/g, 'dumbbell').replace(/dumbel/g, 'dumbbell');
    s = s.replace(/\bpush-?ups?\b/g, 'pushup')
         .replace(/\bpull-?ups?\b/g, 'pullup')
         .replace(/\bchin-?ups?\b/g, 'chinup');
    s = s.replace(/\bdb\b/g, 'dumbbell').replace(/\bbb\b/g, 'barbell').replace(/\bkb\b/g, 'kettlebell').replace(/\bohp\b/g, 'overhead press').replace(/\brdl\b/g, 'romanian deadlift');
    // [^()] i.p.v. [^)]: anders is dit kwadratisch op lange reeksen '(' (CodeQL ReDoS)
    s = s.replace(/\([^()]*\)/g, ' ');
    s = s.replace(/[^a-z0-9]/gi, ' ').replace(/\s+/g, ' ').trim();
    s = s.split(' ').map(w => (w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w)).join(' ');
    return s;
}

function getExerciseEquipment(str) {
    if (!str) return null;
    const s = ' ' + String(str).toLowerCase().replace(/[^a-z0-9]/g, ' ') + ' ';
    if (s.includes(' dumbbell ') || s.includes(' db ') || s.includes(' dumbell ')) return 'dumbbell';
    if (s.includes(' barbell ') || s.includes(' bb ')) return 'barbell';
    if (s.includes(' cable ') || s.includes(' kabel ')) return 'cable';
    if (s.includes(' kettlebell ') || s.includes(' kb ')) return 'kettlebell';
    if (s.includes(' machine ') || s.includes(' apparatus ') || s.includes(' pec deck ') || s.includes(' roeimachine ') || s.includes(' leg press ')) return 'machine';
    return null;
}

function getExerciseModality(str) {
    if (!str) return {};
    const s = String(str).toLowerCase();
    return {
        isSingleArm: s.includes('single arm') || s.includes('single-arm') || s.includes('one arm') || s.includes('one-arm'),
        isSingleLeg: s.includes('single leg') || s.includes('single-leg') || s.includes('one leg') || s.includes('one-leg'),
        isIncline: s.includes('incline') || s.includes('schuin'),
        isDecline: s.includes('decline'),
        isFlat: s.includes('flat') || s.includes('vlak'),
        isSeated: s.includes('seated') || s.includes('zittend'),
        isLying: s.includes('lying') || s.includes('liggend'),
        isStanding: s.includes('standing') || s.includes('staand')
    };
}

function hasConflictingExerciseModality(strA, strB) {
    if (!strA || !strB) return false;
    const eqA = getExerciseEquipment(strA);
    const eqB = getExerciseEquipment(strB);
    if (eqA && eqB && eqA !== eqB) return true;

    const modA = getExerciseModality(strA);
    const modB = getExerciseModality(strB);

    if (modA.isSingleArm !== modB.isSingleArm) return true;
    if (modA.isSingleLeg !== modB.isSingleLeg) return true;
    if (modA.isIncline && (modB.isDecline || modB.isFlat)) return true;
    if (modB.isIncline && (modA.isDecline || modA.isFlat)) return true;
    if (modA.isSeated && modB.isLying) return true;
    if (modB.isSeated && modA.isLying) return true;

    return false;
}

const CANONICAL_INDEX = new Map();
DEFAULT_EXERCISES.forEach(ex => {
    const key = normalizeExerciseName(ex.name);
    if (key && !CANONICAL_INDEX.has(key)) {
        CANONICAL_INDEX.set(key, { id: ex.id, name: ex.name });
    }
    if (Array.isArray(ex.alternatives)) {
        ex.alternatives.forEach(alt => {
            const altKey = normalizeExerciseName(alt);
            if (altKey && !CANONICAL_INDEX.has(altKey)) {
                CANONICAL_INDEX.set(altKey, { id: ex.id, name: ex.name });
            }
        });
    }
});

const PRESET_PLANS = [
    {
        id: "preset_beginner_gym_mix",
        planId: "beginner-gym-bodyweight-mix-v2",
        schemaVersion: "2.0",
        name: "Beginner Gym + Lichaamsgewicht Mix",
        description: "Gebalanceerd 2-daags full body schema voor beginners (3x per week in A-B-A / B-A-B rotatie). Combineert effectieve gym-oefeningen met lichaamsgewicht voor optimale basiskracht en mobiliteit.",
        author: "GoFitness Coach",
        version: "2.1.0",
        targetAudience: "beginner",
        level: "Beginner",
        goal: "Basiskracht en trainingsroutine opbouwen",
        schedule: {
            frequencyType: "sessions_per_week",
            targetSessionsPerWeek: 3,
            defaultSessionOrder: ["full-body-a", "full-body-b"],
            recommendedPattern: "A-B-A, volgende week B-A-B",
            minRecoveryHours: 48,
            estimatedWeeklyMinutes: 135
        },
        progressionGlobalRules: {
            primaryMethod: "double_progression",
            description: "Verhoog eerst herhalingen binnen de weergegeven range met goed gevoel en vorm. Pas zodra het maximale aantal herhalingen in alle sets gehaald is, verhoog je het gewicht met een kleine stap."
        },
        recoveryRules: {
            minGlobalRecoveryHours: 48,
            muscleGroupRecoveryHours: {
                chest: 48,
                back: 48,
                legs: 48,
                glutes: 48,
                shoulders: 48,
                biceps: 48,
                triceps: 48,
                core: 24
            }
        },
        equipment: ["Leg press of squat rack", "Bench / chest press", "Lat pulldown / pull-up bar", "Cable row / seated row", "Dumbbells", "Mat"],
        sessions: [
            {
                id: "full-body-a",
                sessionId: "full-body-a",
                name: "Full Body A",
                description: "Basissessie met nadruk op grote bewegingen, rugwerk, schouders en biceps.",
                estimatedDurationMinutes: 45,
                exercises: [
                    { id: "a-leg-press-or-squat", name: "Leg Press of Squat", sets: 3, repsMin: 8, repsMax: 12, restSeconds: 90, exerciseType: "weight_reps", category: "compound", muscleGroups: ["legs", "glutes"] },
                    { id: "a-bench-press-or-chest-press", name: "Bench Press of Chest Press Machine", sets: 3, repsMin: 8, repsMax: 12, restSeconds: 90, exerciseType: "weight_reps", category: "compound", muscleGroups: ["chest", "triceps", "shoulders"] },
                    { id: "a-lat-pulldown-or-assisted-pullup", name: "Lat Pulldown of Assisted Pull-up", sets: 3, repsMin: 8, repsMax: 12, restSeconds: 90, exerciseType: "weight_reps", category: "compound", muscleGroups: ["back", "biceps"] },
                    { id: "a-seated-row", name: "Seated Row", sets: 2, repsMin: 10, repsMax: 12, restSeconds: 75, exerciseType: "weight_reps", category: "compound", muscleGroups: ["back", "rear_shoulders", "biceps"] },
                    { id: "a-pushups", name: "Push-up", sets: 2, repsMin: 8, repsMax: 15, restSeconds: 60, exerciseType: "bodyweight_reps", category: "bodyweight", muscleGroups: ["chest", "triceps", "shoulders"] },
                    { id: "a-dumbbell-shoulder-press", name: "Dumbbell Shoulder Press", sets: 2, repsMin: 8, repsMax: 12, restSeconds: 75, exerciseType: "weight_reps", category: "compound", muscleGroups: ["shoulders", "triceps"] },
                    { id: "a-plank", name: "Plank", sets: 3, durationSecondsMin: 20, durationSecondsMax: 40, restSeconds: 45, exerciseType: "duration", category: "isometric", muscleGroups: ["core"] },
                    { id: "a-dumbbell-bicep-curls", name: "Dumbbell Bicep Curl", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 60, exerciseType: "weight_reps", category: "isolation", muscleGroups: ["biceps"] }
                ]
            },
            {
                id: "full-body-b",
                sessionId: "full-body-b",
                name: "Full Body B",
                description: "Lichte variatie voor afwisseling, benen, lunges en biceps.",
                estimatedDurationMinutes: 45,
                exercises: [
                    { id: "b-db-rdl", name: "Dumbbell Romanian Deadlift (DB RDL)", sets: 3, repsMin: 8, repsMax: 12, restSeconds: 90, exerciseType: "weight_reps", category: "compound", muscleGroups: ["legs", "glutes", "back"] },
                    { id: "b-walking-lunges", name: "Walking Lunge of Bulgarian Split Squat", sets: 2, repsMin: 10, repsMax: 12, restSeconds: 75, exerciseType: "weight_reps", category: "compound", muscleGroups: ["legs", "glutes"] },
                    { id: "b-incline-db-press", name: "Incline Dumbbell Press of Incline Machine Press", sets: 3, repsMin: 8, repsMax: 12, restSeconds: 90, exerciseType: "weight_reps", category: "compound", muscleGroups: ["chest", "shoulders", "triceps"] },
                    { id: "b-lat-pulldown", name: "Lat Pulldown of Assisted Pull-up", sets: 3, repsMin: 8, repsMax: 12, restSeconds: 90, exerciseType: "weight_reps", category: "compound", muscleGroups: ["back", "biceps"] },
                    { id: "b-db-lateral-raises", name: "Dumbbell Lateral Raise of Cable Lateral Raise", sets: 3, repsMin: 12, repsMax: 15, restSeconds: 60, exerciseType: "weight_reps", category: "isolation", muscleGroups: ["shoulders"] },
                    { id: "b-face-pulls", name: "Face Pull", sets: 3, repsMin: 12, repsMax: 15, restSeconds: 60, exerciseType: "weight_reps", category: "isolation", muscleGroups: ["rear_shoulders", "upper_back"] },
                    { id: "b-dead-bug", name: "Dead Bug of Bird Dog", sets: 2, repsMin: 10, repsMax: 12, restSeconds: 45, exerciseType: "bodyweight_reps", category: "core", muscleGroups: ["core"] },
                    { id: "b-tricep-dips", name: "Chest / Tricep Dips of Triceps Rope Pushdown", sets: 2, repsMin: 10, repsMax: 12, restSeconds: 60, exerciseType: "weight_reps", category: "isolation", muscleGroups: ["triceps"] }
                ]
            }
        ]
    },
    {
        id: "preset_home_bodyweight",
        planId: "home-bodyweight-starter",
        schemaVersion: "2.0",
        name: "Full Body Thuis & Lichaamsgewicht",
        description: "Effectieve full body training zonder dat je gewichten of apparaten nodig hebt. Ideaal om thuis te starten met krachttraining en een stabiele routine op te bouwen.",
        author: "GoFitness Coach",
        version: "2.0.0",
        targetAudience: "beginner",
        level: "Beginner",
        goal: "Basiskracht en conditie thuis opbouwen",
        schedule: {
            frequencyType: "sessions_per_week",
            targetSessionsPerWeek: 3,
            defaultSessionOrder: ["home-full-body-1", "home-full-body-2"],
            recommendedPattern: "3x per week met minstens 1 rustdag ertussen",
            minRecoveryHours: 48,
            estimatedWeeklyMinutes: 105
        },
        progressionGlobalRules: {
            primaryMethod: "double_progression",
            description: "Bouw eerst het aantal herhalingen en hold-tijd op met een goede uitvoering voordat je naar zwaardere varianten gaat."
        },
        recoveryRules: {
            minGlobalRecoveryHours: 48,
            muscleGroupRecoveryHours: {
                chest: 48,
                back: 48,
                legs: 48,
                core: 24,
                shoulders: 48
            }
        },
        equipment: ["Eigen lichaamsgewicht", "Mat"],
        sessions: [
            {
                id: "home-full-body-1",
                sessionId: "home-full-body-1",
                name: "Thuis Sessie A (Benen & Borst Focus)",
                description: "Krachttraining voor benen, borst, triceps en core met lichaamsgewicht.",
                estimatedDurationMinutes: 35,
                exercises: [
                    { id: "home-squats", name: "Barbell Back Squat", alternatives: ["Bodyweight Squat", "Air Squat"], sets: 3, repsMin: 12, repsMax: 20, restSeconds: 60, exerciseType: "bodyweight_reps", category: "bodyweight", muscleGroups: ["legs", "glutes"] },
                    { id: "home-pushups", name: "Push-Up", sets: 3, repsMin: 8, repsMax: 15, restSeconds: 60, exerciseType: "bodyweight_reps", category: "bodyweight", muscleGroups: ["chest", "triceps", "shoulders"] },
                    { id: "home-lunges", name: "Bulgarian Split Squat", alternatives: ["Walking Lunges", "Bodyweight Lunges"], sets: 3, repsMin: 10, repsMax: 15, restSeconds: 60, exerciseType: "bodyweight_reps", category: "bodyweight", muscleGroups: ["legs", "glutes"] },
                    { id: "home-plank", name: "Plank", sets: 3, durationSecondsMin: 30, durationSecondsMax: 60, restSeconds: 45, exerciseType: "duration", category: "isometric", muscleGroups: ["core"] },
                    { id: "home-dips", name: "Chest / Tricep Dips", alternatives: ["Chair Dips", "Bench Dips"], sets: 3, repsMin: 8, repsMax: 12, restSeconds: 60, exerciseType: "bodyweight_reps", trackMetrics: ["weight", "reps"], category: "bodyweight", muscleGroups: ["triceps", "chest"] }
                ]
            },
            {
                id: "home-full-body-2",
                sessionId: "home-full-body-2",
                name: "Thuis Sessie B (Rug, Schouders & Core)",
                description: "Balans, schouderstabiliteit en corekracht zonder gewichten.",
                estimatedDurationMinutes: 35,
                exercises: [
                    { id: "home-pullup-row", name: "Pull-Up / Chin-Up", alternatives: ["Doorframe Row", "Towel Row", "Inverted Row"], sets: 3, repsMin: 8, repsMax: 12, restSeconds: 60, exerciseType: "bodyweight_reps", trackMetrics: ["weight", "reps"], category: "bodyweight", muscleGroups: ["back", "biceps"] },
                    { id: "home-glute-bridge", name: "Conventional Deadlift", alternatives: ["Glute Bridge", "Single-Leg Glute Bridge"], sets: 3, repsMin: 12, repsMax: 20, restSeconds: 45, exerciseType: "bodyweight_reps", category: "bodyweight", muscleGroups: ["glutes", "legs"] },
                    { id: "home-pike-pushups", name: "Overhead Press (OHP)", alternatives: ["Pike Push-Up", "Elevated Pike Push-Up"], sets: 3, repsMin: 6, repsMax: 12, restSeconds: 60, exerciseType: "bodyweight_reps", category: "bodyweight", muscleGroups: ["shoulders", "triceps"] },
                    { id: "home-side-plank", name: "Plank", alternatives: ["Side Plank"], sets: 2, durationSecondsMin: 20, durationSecondsMax: 45, restSeconds: 45, exerciseType: "duration", category: "isometric", muscleGroups: ["core"] }
                ]
            }
        ]
    },
    {
        id: "preset_upper_lower_split",
        planId: "upper-lower-4day-split",
        schemaVersion: "2.0",
        name: "Upper / Lower Split (4 Dagen)",
        description: "Klassieke en effectieve 4-daagse split voor wie 4 keer per week wil trainen. Afwisseling tussen Bovenlichaam en Onderlichaam voor maximale progressie en optimaal herstel.",
        author: "GoFitness Coach",
        version: "2.0.0",
        targetAudience: "intermediate",
        level: "Gemiddeld",
        goal: "Spiermassa en krachtopbouw",
        schedule: {
            frequencyType: "sessions_per_week",
            targetSessionsPerWeek: 4,
            defaultSessionOrder: ["upper-a", "lower-a", "upper-b", "lower-b"],
            recommendedPattern: "Ma: Upper A, Di: Lower A, Do: Upper B, Vr: Lower B",
            minRecoveryHours: 48,
            estimatedWeeklyMinutes: 180
        },
        progressionGlobalRules: {
            primaryMethod: "double_progression",
            description: "Hanteer progressive overload: probeer wekelijks herhalingen of gewicht te verhogen binnen de range."
        },
        recoveryRules: {
            minGlobalRecoveryHours: 48,
            muscleGroupRecoveryHours: {
                chest: 48,
                back: 48,
                legs: 48,
                glutes: 48,
                shoulders: 48,
                biceps: 48,
                triceps: 48,
                core: 24
            }
        },
        equipment: ["Barbell", "Dumbbells", "Kabelstation", "Machines"],
        sessions: [
            {
                id: "upper-a",
                sessionId: "upper-a",
                name: "Upper Body A (Krachttraining)",
                description: "Zware compound bewegingen voor borst, rug, schouders en armen.",
                estimatedDurationMinutes: 45,
                exercises: [
                    { id: "u-a-bench", name: "Barbell Bench Press", sets: 4, repsMin: 6, repsMax: 10, restSeconds: 90, exerciseType: "weight_reps", category: "compound", muscleGroups: ["chest", "triceps", "shoulders"] },
                    { id: "u-a-row", name: "Barbell Bent Over Row", sets: 4, repsMin: 6, repsMax: 10, restSeconds: 90, exerciseType: "weight_reps", category: "compound", muscleGroups: ["back", "biceps"] },
                    { id: "u-a-ohp", name: "Overhead Press (OHP)", sets: 3, repsMin: 8, repsMax: 10, restSeconds: 90, exerciseType: "weight_reps", category: "compound", muscleGroups: ["shoulders", "triceps"] },
                    { id: "u-a-pulldown", name: "Lat Pulldown", sets: 3, repsMin: 8, repsMax: 12, restSeconds: 75, exerciseType: "weight_reps", category: "compound", muscleGroups: ["back", "biceps"] },
                    { id: "u-a-curls", name: "Dumbbell Bicep Curl", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 60, exerciseType: "weight_reps", category: "isolation", muscleGroups: ["biceps"] },
                    { id: "u-a-dips", name: "Chest / Tricep Dips", sets: 3, repsMin: 8, repsMax: 12, restSeconds: 60, exerciseType: "bodyweight_reps", trackMetrics: ["weight", "reps"], category: "bodyweight", muscleGroups: ["triceps", "chest"] }
                ]
            },
            {
                id: "lower-a",
                sessionId: "lower-a",
                name: "Lower Body A (Squat Focus)",
                description: "Focus op quadriceps, hamstrings, glutes en core.",
                estimatedDurationMinutes: 45,
                exercises: [
                    { id: "l-a-squat", name: "Barbell Back Squat", sets: 4, repsMin: 6, repsMax: 10, restSeconds: 120, exerciseType: "weight_reps", category: "compound", muscleGroups: ["legs", "glutes"] },
                    { id: "l-a-rdl", name: "Romanian Deadlift (RDL)", sets: 3, repsMin: 8, repsMax: 12, restSeconds: 90, exerciseType: "weight_reps", category: "compound", muscleGroups: ["legs", "glutes", "back"] },
                    { id: "l-a-legpress", name: "Leg Press", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 75, exerciseType: "weight_reps", category: "compound", muscleGroups: ["legs", "glutes"] },
                    { id: "l-a-legcurl", name: "Lying Leg Curl", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 60, exerciseType: "weight_reps", category: "isolation", muscleGroups: ["legs"] },
                    { id: "l-a-plank", name: "Plank", sets: 3, durationSecondsMin: 30, durationSecondsMax: 60, restSeconds: 45, exerciseType: "duration", category: "isometric", muscleGroups: ["core"] }
                ]
            },
            {
                id: "upper-b",
                sessionId: "upper-b",
                name: "Upper Body B (Hypertrofie)",
                description: "Hogere herhalingen voor maximale spiergroei en schouderdefinitie.",
                estimatedDurationMinutes: 45,
                exercises: [
                    { id: "u-b-incline", name: "Incline Dumbbell Press", sets: 4, repsMin: 8, repsMax: 12, restSeconds: 90, exerciseType: "weight_reps", category: "compound", muscleGroups: ["chest", "shoulders", "triceps"] },
                    { id: "u-b-pullup", name: "Pull-Up / Chin-Up", sets: 3, repsMin: 6, repsMax: 12, restSeconds: 90, exerciseType: "bodyweight_reps", trackMetrics: ["weight", "reps"], category: "bodyweight", muscleGroups: ["back", "biceps"] },
                    { id: "u-b-latraise", name: "Dumbbell Lateral Raise", sets: 4, repsMin: 12, repsMax: 15, restSeconds: 60, exerciseType: "weight_reps", category: "isolation", muscleGroups: ["shoulders"] },
                    { id: "u-b-cable-row", name: "Seated Row", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 75, exerciseType: "weight_reps", category: "compound", muscleGroups: ["back", "biceps"] },
                    { id: "u-b-fly", name: "Dumbbell Chest Fly", sets: 3, repsMin: 12, repsMax: 15, restSeconds: 60, exerciseType: "weight_reps", category: "isolation", muscleGroups: ["chest"] }
                ]
            },
            {
                id: "lower-b",
                sessionId: "lower-b",
                name: "Lower Body B (Deadlift Focus)",
                description: "Posterior chain focus met deadlifts en split squats.",
                estimatedDurationMinutes: 45,
                exercises: [
                    { id: "l-b-deadlift", name: "Conventional Deadlift", sets: 3, repsMin: 5, repsMax: 8, restSeconds: 120, exerciseType: "weight_reps", category: "compound", muscleGroups: ["back", "legs", "glutes"] },
                    { id: "l-b-splitsquat", name: "Bulgarian Split Squat", sets: 3, repsMin: 8, repsMax: 12, restSeconds: 90, exerciseType: "weight_reps", category: "compound", muscleGroups: ["legs", "glutes"] },
                    { id: "l-b-legext", name: "Leg Extension", sets: 3, repsMin: 10, repsMax: 15, restSeconds: 60, exerciseType: "weight_reps", category: "isolation", muscleGroups: ["legs"] },
                    { id: "l-b-legcurl", name: "Lying Leg Curl", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 60, exerciseType: "weight_reps", category: "isolation", muscleGroups: ["legs"] },
                    { id: "l-b-core", name: "Dead Bug of Bird Dog", sets: 3, repsMin: 10, repsMax: 12, restSeconds: 45, exerciseType: "bodyweight_reps", category: "core", muscleGroups: ["core"] }
                ]
            }
        ]
    }
];

const COLOR_PALETTES = [
    { id: 'limoengroen', name: 'Limoengroen', color: '#a3e635', colorLight: '#16a34a' },
    { id: 'blauw', name: 'Blauw', color: '#3b82f6', colorLight: '#2563eb' },
    { id: 'oranje', name: 'Oranje', color: '#ff5722', colorLight: '#ea580c' },
    { id: 'paars', name: 'Paars', color: '#c084fc', colorLight: '#9333ea' },
    { id: 'zachtroze', name: 'Zachtroze', color: '#fb7185', colorLight: '#e11d48' },
    { id: 'rood', name: 'Rood', color: '#ef4444', colorLight: '#b91c1c' },
    { id: 'smaragdgroen', name: 'Smaragdgroen', color: '#10b981', colorLight: '#059669' },
    { id: 'amber', name: 'Amber', color: '#f59e0b', colorLight: '#d97706' },
    { id: 'cyaan', name: 'Cyaan', color: '#06b6d4', colorLight: '#0891b2' },
    { id: 'monochroom', name: 'Monochroom', color: '#e2e8f0', colorLight: '#0f172a' }
];

class DataStore {
    constructor() {
        // Only load if localStorage is defined (useful for testing environments)
        if (typeof localStorage !== 'undefined') {
            this.load();
        } else {
            this.plans = [];
            this.activePlanId = null;
            this.logs = [];
            this.activeWorkoutState = null;
            this.theme = 'auto';
            this.palette = 'blauw';
            this.holdTimerDelaySeconds = 3;
            this.deleted = { plans: [], logs: [] };
            this.customExercises = [];
            this.exerciseNotes = {};
            this.smartRecovery = { lastRefeedDate: null, lastDeloadDate: null, lastDietBreakDate: null };
        }
    }
    invalidateCache() {
        this._cachedLibrary = null;
        this._cachedLibraryState = null;
        // Versieteller: lookup-caches in app (log-matches) worden hierop gecontroleerd
        this._logsVersion = (this._logsVersion || 0) + 1;
        try {
            if (typeof app !== 'undefined' && app) {
                app._canonicalKeyCache = new Map();
                app._canonicalNameCache = new Map();
            }
        } catch (e) {}
    }
    // Vingerafdruk van de bronnen van de bibliotheek. save()/load() legen de cache
    // al; dit vangt daarnaast directe vervanging van store.plans of
    // store.customExercises (zoals tests doen) zonder save().
    _libraryState() {
        let exCount = 0;
        if (Array.isArray(this.plans)) {
            for (const p of this.plans) {
                if (!p || !Array.isArray(p.sessions)) continue;
                for (const s of p.sessions) exCount += (s && Array.isArray(s.exercises)) ? s.exercises.length : 0;
            }
        }
        return {
            plans: this.plans,
            plansLen: Array.isArray(this.plans) ? this.plans.length : -1,
            custom: this.customExercises,
            customLen: Array.isArray(this.customExercises) ? this.customExercises.length : -1,
            exCount
        };
    }
    _libraryStateEquals(a, b) {
        return !!a && !!b && a.plans === b.plans && a.plansLen === b.plansLen
            && a.custom === b.custom && a.customLen === b.customLen && a.exCount === b.exCount;
    }
    resolveCanonicalExercise(name) {
        if (!name) return null;
        const raw = String(name).trim();
        if (!raw) return null;

        const norm = normalizeExerciseName(raw);
        if (CANONICAL_INDEX.has(norm)) {
            return CANONICAL_INDEX.get(norm);
        }

        const stripEquipment = s => s.replace(/\b(dumbbell|barbell|cable|machine|seated|lying|standing|single arm)\b/g, '').replace(/\s+/g, ' ').trim();
        const normCore = stripEquipment(norm);
        if (normCore.length > 3) {
            for (const [key, val] of CANONICAL_INDEX.entries()) {
                if (stripEquipment(key) === normCore && !hasConflictingExerciseModality(raw, key) && !hasConflictingExerciseModality(raw, val.name)) {
                    return val;
                }
            }
        }

        if (this.customExercises) {
            const foundCustom = this.customExercises.find(c => c.name && normalizeExerciseName(c.name) === norm);
            if (foundCustom) {
                return { id: foundCustom.id, name: foundCustom.name };
            }
        }

        return null;
    }
    load() {
        this.plans = this.safeParse('plans', []);
        this.activePlanId = localStorage.getItem('activePlanId') || null;
        this.logs = this.safeParse('logs', []);
        this.activeWorkoutState = this.safeParse('activeWorkoutState', null);
        this.theme = localStorage.getItem('theme') || 'auto';
        this.palette = localStorage.getItem('palette') || 'blauw';
        this.holdTimerDelaySeconds = (typeof localStorage !== 'undefined' && localStorage.getItem('holdTimerDelaySeconds')) ? (parseInt(localStorage.getItem('holdTimerDelaySeconds'), 10) || 3) : 3;
        this.customExercises = this.safeParse('customExercises', []);
        this.exerciseNotes = this.safeParse('exerciseNotes', {});
        this.smartRecovery = this.safeParse('smartRecovery', { lastRefeedDate: null, lastDeloadDate: null, lastDietBreakDate: null });
        // Tombstones: ids van verwijderde items, zodat cloud-sync ze niet terugbrengt
        this.deleted = this.safeParse('deleted', { plans: [], logs: [] });
        this.sortLogs();
        this.sanitizeLogPlanIds();
        this.invalidateCache();
    }
    getExerciseNote(exerciseKeyOrName) {
        if (!exerciseKeyOrName || !this.exerciseNotes || typeof this.exerciseNotes !== 'object') return '';
        const key = String(exerciseKeyOrName).trim().toLowerCase();
        return this.exerciseNotes[key] || '';
    }
    setExerciseNote(exerciseKeyOrName, noteText) {
        if (!exerciseKeyOrName) return;
        if (!this.exerciseNotes || typeof this.exerciseNotes !== 'object') this.exerciseNotes = {};
        const key = String(exerciseKeyOrName).trim().toLowerCase();
        const trimmed = String(noteText || '').trim();
        if (trimmed) {
            this.exerciseNotes[key] = trimmed;
        } else {
            delete this.exerciseNotes[key];
        }
        this.save();
    }
    setColorPalette(paletteId) {
        const valid = COLOR_PALETTES.some(p => p.id === paletteId);
        if (valid) {
            this.palette = paletteId;
            this.save();
        }
    }
    setTheme(themeMode) {
        const validModes = ['auto', 'light', 'dark'];
        if (validModes.includes(themeMode)) {
            this.theme = themeMode;
            this.save();
        }
    }
    setHoldTimerDelaySeconds(val) {
        const parsed = parseInt(val, 10);
        this.holdTimerDelaySeconds = (!isNaN(parsed) && parsed >= 0) ? parsed : 3;
        this.save();
    }
    sanitizeLogPlanIds() {
        if (this.plans) {
            this.plans.forEach(p => {
                const planMin = (p.schedule && p.schedule.minRecoveryHours !== undefined)
                    ? Number(p.schedule.minRecoveryHours)
                    : (p.minRecoveryHours !== undefined ? Number(p.minRecoveryHours) : null);
                if (planMin !== null && !isNaN(planMin) && planMin >= 0) {
                    if (p.recoveryRules) {
                        if (p.recoveryRules.minGlobalRecoveryHours > planMin) {
                            p.recoveryRules.minGlobalRecoveryHours = planMin;
                        }
                        if (p.recoveryRules.muscleGroupRecoveryHours) {
                            Object.keys(p.recoveryRules.muscleGroupRecoveryHours).forEach(mg => {
                                if (p.recoveryRules.muscleGroupRecoveryHours[mg] > planMin) {
                                    p.recoveryRules.muscleGroupRecoveryHours[mg] = planMin;
                                }
                            });
                        }
                    }
                }
                if (p.sessions) {
                    p.sessions.forEach(s => {
                        if (s.exercises) {
                            s.exercises.forEach(e => {
                                if (e.name && !e.canonicalId) {
                                    const matched = this.resolveCanonicalExercise(e.name);
                                    if (matched) {
                                        e.canonicalId = matched.id;
                                        if (!e.id || e.id.startsWith('ex_')) e.id = matched.id;
                                    }
                                }
                            });
                        }
                    });
                }
            });
        }
        if (!this.plans || !this.logs) return;
        this.logs.forEach(log => {
            if (log.planId && !this.plans.some(p => p.id === log.planId)) {
                const matchedPlan = this.plans.find(p => 
                    (p.planId && p.planId === log.planId) ||
                    (log.planName && p.name && log.planName.toLowerCase().trim() === p.name.toLowerCase().trim())
                );
                if (matchedPlan) {
                    log.planId = matchedPlan.id;
                }
            }
        });
    }
    safeParse(key, fallback) {
        // Corrupte data in localStorage mag de app niet laten crashen bij het opstarten
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
            console.warn(`Kon '${key}' niet lezen uit localStorage, standaardwaarde gebruikt.`, e);
            localStorage.removeItem(key);
            return fallback;
        }
    }
    save() {
        try {
            localStorage.setItem('plans', JSON.stringify(this.plans));
            if(this.activePlanId) {
                localStorage.setItem('activePlanId', this.activePlanId);
            } else {
                // Anders blijft een verwijderd actief plan na een reload terugkomen
                localStorage.removeItem('activePlanId');
            }
            localStorage.setItem('logs', JSON.stringify(this.logs));
            localStorage.setItem('theme', this.theme);
            localStorage.setItem('palette', this.palette || 'blauw');
            localStorage.setItem('holdTimerDelaySeconds', String(this.holdTimerDelaySeconds || 3));
            localStorage.setItem('customExercises', JSON.stringify(this.customExercises || []));
            localStorage.setItem('exerciseNotes', JSON.stringify(this.exerciseNotes || {}));
            localStorage.setItem('smartRecovery', JSON.stringify(this.smartRecovery || {}));
            localStorage.setItem('deleted', JSON.stringify(this.deleted));
            this.invalidateCache();
            return true;
        } catch (e) {
            console.error('Opslaan naar localStorage mislukt:', e);
            if (typeof app !== 'undefined' && app.showToast) {
                app.showToast('⚠️ Opslag vol! Data kon niet worden opgeslagen.', 'error');
            }
            return false;
        }
    }
    // Onthoudt een verwijdering zodat sync die op andere devices ook doorvoert
    recordDeletion(type, id) {
        if (!this.deleted[type]) this.deleted[type] = [];
        if (!this.deleted[type].includes(id)) this.deleted[type].push(id);
        // Begrens de lijst zodat localStorage niet volloopt
        if (this.deleted[type].length > 500) this.deleted[type] = this.deleted[type].slice(-500);
    }
    // Tijdstempel voor cloud-sync: zonder updatedAt kan de merge niet zien welke
    // versie van een plan de nieuwste is, en wint altijd de lokale kant
    touchPlan(plan) {
        if (plan && typeof plan === 'object') plan.updatedAt = new Date().toISOString();
        return plan;
    }
    savePlans() {
        return this.save();
    }
    // "Vorige keer", PR-detectie en achievements lezen de logs op array-volgorde;
    // die moet dus chronologisch zijn, ook na een datumcorrectie, merge of restore
    sortLogs() {
        this._logsVersion = (this._logsVersion || 0) + 1;
        if (!Array.isArray(this.logs)) return;
        const t = l => {
            const v = l && (l.date || l.endTime);
            const ms = v ? new Date(v).getTime() : NaN;
            return isNaN(ms) ? 0 : ms;
        };
        this.logs.sort((a, b) => t(a) - t(b));
    }
    saveActiveWorkoutState(state) {
        this.activeWorkoutState = state;
        try {
            if(state) {
                localStorage.setItem('activeWorkoutState', JSON.stringify(state));
            } else {
                localStorage.removeItem('activeWorkoutState');
            }
        } catch (e) {
            console.error('Workout-state opslaan mislukt:', e);
            if (typeof app !== 'undefined' && app.showToast) {
                app.showToast('⚠️ Opslag vol! Workout-voortgang kon niet worden bewaard.', 'error');
            }
        }
    }
    getActivePlan() {
        return this.plans.find(p => p.id === this.activePlanId) || null;
    }
    saveCustomPlan(planData, existingPlanId = null) {
        if (!planData || typeof planData !== 'object') planData = {};
        if (!this.plans) this.plans = [];

        // Niks is een vereiste voor het opslaan: veilige vergevingsgezinde fallbacks
        const name = (planData.name && String(planData.name).trim()) ? String(planData.name).trim() : 'Mijn Schema';
        const description = planData.description ? String(planData.description).trim() : '';
        const level = planData.level || 'Beginner';
        const goal = planData.goal ? String(planData.goal).trim() : '';

        const sched = planData.schedule || {};
        const targetSessions = Math.max(1, parseInt(sched.targetSessionsPerWeek || planData.targetSessionsPerWeek, 10) || 3);
        const minRecovery = Math.max(0, parseInt(sched.minRecoveryHours || planData.minRecoveryHours, 10) || 48);

        let inputSessions = Array.isArray(planData.sessions) ? planData.sessions : [];
        if (inputSessions.length === 0) {
            inputSessions = [{
                id: 'session_' + Date.now(),
                name: 'Sessie 1',
                exercises: []
            }];
        }

        const cleanedSessions = inputSessions.map((s, sIdx) => {
            const sName = (s && s.name && String(s.name).trim()) ? String(s.name).trim() : `Sessie ${sIdx + 1}`;
            const sId = (s && (s.id || s.sessionId)) ? (s.id || s.sessionId) : ('session_' + Date.now() + '_' + (sIdx + 1));
            const rawExs = (s && Array.isArray(s.exercises)) ? s.exercises : [];
            const cleanedExs = rawExs.map((ex, exIdx) => {
                const exName = (ex && ex.name && String(ex.name).trim()) ? String(ex.name).trim() : `Oefening ${exIdx + 1}`;
                const sets = Math.max(1, parseInt(ex.sets, 10) || 3);
                const reps = (ex && ex.reps !== undefined && ex.reps !== null && String(ex.reps).trim() !== '') ? String(ex.reps).trim() : '8-12';
                const restSeconds = Math.max(0, parseInt(ex.restSeconds, 10) || 60);

                let trackMetrics = ex.trackMetrics;
                if (!trackMetrics || !Array.isArray(trackMetrics)) {
                    if (ex.exerciseType === 'duration') {
                        trackMetrics = (typeof app !== 'undefined' && app.isCardioRowMachineName && app.isCardioRowMachineName(exName))
                            ? ['duration_seconds', 'level']
                            : ['duration_seconds'];
                    } else if (ex.exerciseType === 'bodyweight_reps') {
                        const resolved = (typeof app !== 'undefined' && app.resolveExerciseMetrics) ? app.resolveExerciseMetrics(exName) : null;
                        trackMetrics = (resolved && resolved.trackMetrics && resolved.trackMetrics.includes('weight'))
                            ? ['weight', 'reps']
                            : ['reps'];
                    } else {
                        trackMetrics = ['weight', 'reps'];
                    }
                }

                return {
                    id: ex.id || ('ex_' + Date.now() + '_' + (exIdx + 1)),
                    order: exIdx + 1,
                    name: exName,
                    sets: sets,
                    reps: reps,
                    restSeconds: restSeconds,
                    exerciseType: ex.exerciseType || 'weight_reps',
                    trackMetrics: trackMetrics,
                    category: ex.category || 'compound',
                    muscleGroups: Array.isArray(ex.muscleGroups) ? [...ex.muscleGroups] : [],
                    alternatives: Array.isArray(ex.alternatives) ? [...ex.alternatives] : []
                };
            });

            return {
                id: sId,
                sessionId: sId,
                name: sName,
                description: s.description || '',
                exercises: cleanedExs
            };
        });

        let targetPlan = null;
        if (existingPlanId) {
            targetPlan = this.plans.find(p => p.id === existingPlanId);
        }

        if (targetPlan) {
            targetPlan.name = name;
            targetPlan.description = description;
            targetPlan.level = level;
            targetPlan.goal = goal;
            targetPlan.minRecoveryHours = minRecovery;
            targetPlan.schedule = {
                ...(targetPlan.schedule || {}),
                frequencyType: 'sessions_per_week',
                targetSessionsPerWeek: targetSessions,
                minRecoveryHours: minRecovery,
                defaultSessionOrder: cleanedSessions.map(s => s.id)
            };
            if (targetPlan.recoveryRules) {
                targetPlan.recoveryRules.minGlobalRecoveryHours = minRecovery;
                if (targetPlan.recoveryRules.muscleGroupRecoveryHours) {
                    Object.keys(targetPlan.recoveryRules.muscleGroupRecoveryHours).forEach(mg => {
                        if (targetPlan.recoveryRules.muscleGroupRecoveryHours[mg] > minRecovery) {
                            targetPlan.recoveryRules.muscleGroupRecoveryHours[mg] = minRecovery;
                        }
                    });
                }
            }
            targetPlan.sessions = cleanedSessions;
            this.touchPlan(targetPlan);
        } else {
            targetPlan = {
                id: this.generateId('plan'),
                planId: 'plan_' + Date.now(),
                schemaVersion: '2.0',
                author: 'Eigen',
                name: name,
                description: description,
                level: level,
                goal: goal,
                minRecoveryHours: minRecovery,
                schedule: {
                    frequencyType: 'sessions_per_week',
                    targetSessionsPerWeek: targetSessions,
                    minRecoveryHours: minRecovery,
                    defaultSessionOrder: cleanedSessions.map(s => s.id)
                },
                sessions: cleanedSessions
            };
            if (planData.recoveryRules) {
                targetPlan.recoveryRules = JSON.parse(JSON.stringify(planData.recoveryRules));
                targetPlan.recoveryRules.minGlobalRecoveryHours = minRecovery;
                if (targetPlan.recoveryRules.muscleGroupRecoveryHours) {
                    Object.keys(targetPlan.recoveryRules.muscleGroupRecoveryHours).forEach(mg => {
                        if (targetPlan.recoveryRules.muscleGroupRecoveryHours[mg] > minRecovery) {
                            targetPlan.recoveryRules.muscleGroupRecoveryHours[mg] = minRecovery;
                        }
                    });
                }
            }
            this.touchPlan(targetPlan);
            this.plans.push(targetPlan);
        }

        this.savePlans();
        return targetPlan;
    }
    // Uniek over devices heen: sync merget op id, dus een botsing zou data laten verdwijnen
    generateId(prefix) {
        return prefix + '_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
    }
    getExerciseLibrary() {
        // De bibliotheek werd per render (soms per log-oefening) opnieuw opgebouwd,
        // inclusief een regex-scan per plan-oefening. Nu gecachet tot de bron wijzigt.
        const state = this._libraryState();
        if (this._cachedLibrary && this._libraryStateEquals(this._cachedLibraryState, state)) {
            return [...this._cachedLibrary];
        }
        const list = this._buildExerciseLibrary();
        this._cachedLibrary = list;
        this._cachedLibraryState = state;
        return [...list];
    }
    _buildExerciseLibrary() {
        const list = [...DEFAULT_EXERCISES];
        const existingIds = new Set(list.map(ex => ex.id));

        if (this.customExercises) {
            this.customExercises.forEach(c => {
                const cKey = normalizeExerciseName(c.name);
                const idx = list.findIndex(item => normalizeExerciseName(item.name) === cKey);
                if (idx !== -1) {
                    list[idx] = { ...list[idx], ...c };
                } else if (!existingIds.has(c.id)) {
                    list.push(c);
                    existingIds.add(c.id);
                }
            });
        }

        if (this.plans) {
            this.plans.forEach(p => {
                if (p.sessions) {
                    p.sessions.forEach(s => {
                        if (s.exercises) {
                            s.exercises.forEach(e => {
                                if (e.name) {
                                    const matched = this.resolveCanonicalExercise(e.name);
                                    const exId = (matched && matched.id) || e.canonicalId || e.id || ('plan_ex_' + normalizeExerciseName(e.name));
                                    if (exId && !existingIds.has(exId)) {
                                        list.push({
                                            id: exId,
                                            name: (matched && matched.name) || e.name,
                                            muscleGroups: e.muscleGroups || [],
                                            exerciseType: e.exerciseType || (e.durationSeconds ? 'duration' : 'weight_reps'),
                                            trackMetrics: e.trackMetrics || (e.durationSeconds ? ['duration_seconds'] : ['weight', 'reps']),
                                            category: e.category || 'compound',
                                            fromPlan: true
                                        });
                                        existingIds.add(exId);
                                    }
                                }
                            });
                        }
                    });
                }
            });
        }

        return list;
    }
    addCustomExercise(exData) {
        if (!exData.name || !exData.name.trim()) throw new Error("Oefeningnaam is verplicht.");
        const id = 'custom_ex_' + Date.now();
        const trimmedName = exData.name.trim();
        let trackMetrics = exData.trackMetrics;
        if (!trackMetrics) {
            if (exData.exerciseType === 'duration') {
                trackMetrics = (typeof app !== 'undefined' && app.isCardioRowMachineName && app.isCardioRowMachineName(trimmedName))
                    ? ['duration_seconds', 'level']
                    : ['duration_seconds'];
            } else if (exData.exerciseType === 'bodyweight_reps') {
                trackMetrics = (typeof app !== 'undefined' && app.isWeightSupportedBodyweightName && app.isWeightSupportedBodyweightName(trimmedName))
                    ? ['weight', 'reps']
                    : ['reps'];
            } else {
                trackMetrics = ['weight', 'reps'];
            }
        }
        const newEx = {
            id,
            name: trimmedName,
            muscleGroups: exData.muscleGroups || [],
            exerciseType: exData.exerciseType || 'weight_reps',
            trackMetrics,
            category: exData.category || 'custom',
            alternatives: exData.alternatives || [],
            isCustom: true
        };
        if (!this.customExercises) this.customExercises = [];
        this.customExercises.push(newEx);
        this.save();
        return newEx;
    }
    updateCustomExercise(id, exData) {
        if (!this.customExercises) this.customExercises = [];
        const idx = this.customExercises.findIndex(c => c.id === id);
        if (idx === -1) throw new Error("Oefening niet gevonden.");
        this.customExercises[idx] = {
            ...this.customExercises[idx],
            name: exData.name ? exData.name.trim() : this.customExercises[idx].name,
            muscleGroups: exData.muscleGroups || this.customExercises[idx].muscleGroups,
            exerciseType: exData.exerciseType || this.customExercises[idx].exerciseType,
            trackMetrics: exData.trackMetrics || this.customExercises[idx].trackMetrics,
            category: exData.category || this.customExercises[idx].category,
            alternatives: exData.alternatives !== undefined ? exData.alternatives : (this.customExercises[idx].alternatives || [])
        };
        this.save();
        return this.customExercises[idx];
    }
    deleteCustomExercise(id) {
        if (!this.customExercises) this.customExercises = [];
        this.recordDeletion('customExercises', id);
        this.customExercises = this.customExercises.filter(c => c.id !== id);
        this.save();
    }
    static validatePlanSchema(data) {
        if (!data || typeof data !== 'object' || Array.isArray(data)) {
            throw new Error("Ongeldig formaat. Het schema moet een JSON-object zijn.");
        }
        if (!data.name || typeof data.name !== 'string' || !data.name.trim()) {
            throw new Error("Ongeldig formaat: Schema-naam ('name') is verplicht.");
        }
        if (!data.sessions || !Array.isArray(data.sessions) || data.sessions.length === 0) {
            throw new Error("Ongeldig formaat: Het schema moet minstens één sessie ('sessions') bevatten.");
        }

        data.sessions.forEach((s, sIdx) => {
            if (!s || typeof s !== 'object' || Array.isArray(s)) {
                throw new Error(`Ongeldige sessie op positie ${sIdx + 1}: moet een object zijn.`);
            }
            const sessionName = (typeof s.name === 'string' && s.name.trim()) ? s.name.trim() : (s.id || s.sessionId || `Sessie ${sIdx + 1}`);
            if (!s.name || typeof s.name !== 'string' || !s.name.trim()) {
                throw new Error(`Ongeldige sessie #${sIdx + 1}: Sessienaam ('name') is verplicht.`);
            }
            if (!s.exercises || !Array.isArray(s.exercises) || s.exercises.length === 0) {
                throw new Error(`Ongeldige sessie '${sessionName}': Moet minstens één oefening ('exercises') bevatten.`);
            }

            s.exercises.forEach((ex, exIdx) => {
                if (!ex || typeof ex !== 'object' || Array.isArray(ex)) {
                    throw new Error(`Ongeldige oefening op positie ${exIdx + 1} in sessie '${sessionName}': moet een object zijn.`);
                }
                const exName = (typeof ex.name === 'string' && ex.name.trim()) ? ex.name.trim() : `Oefening ${exIdx + 1}`;
                if (!ex.name || typeof ex.name !== 'string' || !ex.name.trim()) {
                    throw new Error(`Ongeldige oefening #${exIdx + 1} in sessie '${sessionName}': Oefeningnaam ('name') is verplicht.`);
                }
                const setsNum = Number(ex.sets);
                if (ex.sets === undefined || ex.sets === null || !Number.isInteger(setsNum) || setsNum <= 0) {
                    throw new Error(`Ongeldige oefening '${exName}' in sessie '${sessionName}': Aantal sets ('sets') moet een getal groter dan 0 zijn (geheel getal).`);
                }
            });
        });

        return true;
    }

    importPlan(planData) {
        DataStore.validatePlanSchema(planData);

        // Zoek of dit schema al bestaat (op id, planId, of naam)
        const existingIndex = this.plans.findIndex(p => 
            (planData.id && p.id === planData.id) ||
            (planData.planId && (p.planId === planData.planId || p.id === planData.planId)) ||
            (p.name && planData.name && p.name.toLowerCase().trim() === planData.name.toLowerCase().trim())
        );

        if (existingIndex !== -1) {
            // Behoud het bestaande plan.id zodat de historie/logs 100% gekoppeld blijven!
            planData.id = this.plans[existingIndex].id;
        } else if (!planData.id) {
            planData.id = this.generateId('plan');
        }

        // Normalize top-level rich schema fields
        if (!planData.schemaVersion) planData.schemaVersion = "1.0";
        if (!planData.schedule) planData.schedule = {};
        if (planData.targetSessionsPerWeek && !planData.schedule.targetSessionsPerWeek) {
            planData.schedule.targetSessionsPerWeek = planData.targetSessionsPerWeek;
        }
        if (planData.minRecoveryHours && !planData.schedule.minRecoveryHours) {
            planData.schedule.minRecoveryHours = planData.minRecoveryHours;
        }
        if (!planData.recoveryRules) planData.recoveryRules = {};
        if (!planData.successMilestones) planData.successMilestones = [];

        // Give ids to sessions and exercises if they don't have one
        planData.sessions.forEach(s => {
            if (!s.id && !s.sessionId) s.id = 'sess_' + Math.random().toString(36).slice(2, 11);
            else if (s.sessionId) s.id = s.sessionId;

            // Sessies zonder oefeningen (de preview laat ze door) mogen de import niet breken
            if (!Array.isArray(s.exercises)) s.exercises = [];

            s.exercises.forEach(e => {
                if (e.name && typeof app !== 'undefined' && app && app.getCanonicalExerciseKey) {
                    const canonicalKey = app.getCanonicalExerciseKey(e.name);
                    if (canonicalKey && canonicalKey.startsWith('def_')) {
                        e.canonicalId = canonicalKey;
                        if (!e.id && !e.exerciseId) e.id = canonicalKey;
                    }
                }
                // Validatie accepteert "3" als string; Array("3") zou 1 set geven i.p.v. 3
                if (e.sets !== undefined && e.sets !== null) e.sets = Number(e.sets);
                if (!e.id && !e.exerciseId) e.id = 'ex_' + Math.random().toString(36).slice(2, 11);
                else if (e.exerciseId && !e.id) e.id = e.exerciseId;
            });
        });

        this.touchPlan(planData);
        if (existingIndex !== -1) {
            this.plans[existingIndex] = planData;
        } else {
            this.plans.push(planData);
        }

        this.activePlanId = planData.id;
        this.save();
    }
    saveWorkoutLog(log) {
        this.logs.push({ ...log, id: this.generateId('log'), date: new Date().toISOString() });
        this.sortLogs();
        this.save();
    }
    restoreBackup(backup) {
        this.plans = backup.plans;
        this.logs = backup.logs;
        // Handgemaakte of oude backups normaliseren zodat het renderen niet breekt
        this.plans.forEach(p => {
            if (!Array.isArray(p.sessions)) p.sessions = [];
            p.sessions.forEach(s => {
                if (s && !Array.isArray(s.exercises)) s.exercises = [];
            });
        });
        this.sortLogs();
        // De backup bevat geen activePlanId; kies een geldig plan als het huidige niet (meer) bestaat
        if (!this.plans.find(p => p.id === this.activePlanId)) {
            this.activePlanId = this.plans.length > 0 ? this.plans[0].id : null;
        }
        // Tombstones wissen, anders zou sync zojuist herstelde items direct weer verwijderen
        this.deleted = { plans: [], logs: [] };
        this.save();
    }
}

const store = new DataStore();

// --- VEILIG RENDEREN ---

// Resultaat van html`` dat bij hergebruik in een volgende template als HTML geldt
class HtmlString {
    constructor(value) { this.value = value; }
    toString() { return this.value; }
}

// Markeert een string expliciet als bedoelde HTML (spaarzaam gebruiken,
// alleen voor output die zelf al veilig is opgebouwd)
const rawHtml = value => new HtmlString(String(value));

// Tagged template die alle interpolaties automatisch escapet, zodat vergeten
// escaping structureel onmogelijk wordt. Geneste html``-resultaten en arrays
// daarvan worden wel als HTML ingevoegd.
function html(strings, ...values) {
    const escape = str => String(str).replace(/[&<>'"]/g, tag => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    }[tag] || tag));
    const render = v => {
        if (v === null || v === undefined) return '';
        if (v instanceof HtmlString) return v.value;
        if (Array.isArray(v)) return v.map(render).join('');
        return escape(v);
    };
    return new HtmlString(strings.reduce((out, s, i) => (i === 0 ? s : out + render(values[i - 1]) + s), ''));
}

const _MUSCLE_META = (typeof MUSCLE_META !== 'undefined')
    ? MUSCLE_META
    : (typeof require !== 'undefined' ? (function() { try { return require('./muscleIcons').MUSCLE_META; } catch(e) { return {}; } })() : {});

const app = {
    MUSCLE_META: _MUSCLE_META,

    getMuscleMeta(key) {
        const k = String(key || '').toLowerCase().trim();
        const fallbackName = k ? (k.charAt(0).toUpperCase() + k.slice(1).replace(/_/g, ' ')) : 'Overig';
        const source = (this.MUSCLE_META && Object.keys(this.MUSCLE_META).length > 0) ? this.MUSCLE_META : _MUSCLE_META;
        return (source && source[k]) || { name: fallbackName, color: '#a78bfa', icon: 'fitness_center', svg: '' };
    },

    getMuscleIconHtml(key, size = 20) {
        const meta = this.getMuscleMeta(key);
        if (meta && meta.svg) {
            return meta.svg;
        }
        const iconName = (meta && meta.icon) ? meta.icon : 'fitness_center';
        return `<span class="material-icons-round" style="font-size:${size}px;">${iconName}</span>`;
    },

    currentView: 'home',
    activeWorkout: null,

    init() {
        if (store.activeWorkoutState) {
            const state = store.activeWorkoutState;
            // Een corrupte of verouderde workout-state mag de app niet onbruikbaar maken
            if (state && typeof state === 'object' && state.session && Array.isArray(state.exercises)) {
                this.activeWorkout = state;
                if (this.activeWorkout.startTime) {
                    this.activeWorkout.startTime = new Date(this.activeWorkout.startTime);
                }
            } else {
                console.warn('Ongeldige actieve workout-state genegeerd en gewist.');
                store.saveActiveWorkoutState(null);
            }
        }

        this.applyTheme();
        this.historyViewMode = this.getSavedHistoryViewMode();

        // Wake lock vervalt zodra de app naar de achtergrond gaat; vraag opnieuw aan
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'hidden') { this.flushActiveWorkoutSave(); this.flushPendingLogDeletes(); }
            if (document.visibilityState === 'visible' && this.activeWorkout && this.currentView === 'workout') {
                this.requestWakeLock();
                this.updateSessionTimer();
                if (this.restTimer) this.syncRestTimerTick();
            }
        });
        if (typeof window !== 'undefined') {
            window.addEventListener('pagehide', () => { this.flushActiveWorkoutSave(); this.flushPendingLogDeletes(); });
        }

        this.setupNavigation();
        this.setupKeyboardShortcuts();
        this.setupModalSheetInteractions();
        this.updateQrScanAvailability();
        this.renderHome();
        this.renderPlans();
        this.renderProgress();
        this.renderAchievements();

        // 1-Klik deellink detectie bij opstarten en bij hash-wijziging
        if (typeof window !== 'undefined') {
            this.checkUrlForImportedPlan();
            window.addEventListener('hashchange', () => this.checkUrlForImportedPlan());
        }
    },

    toggleTheme() {
        const themes = ['auto', 'light', 'dark'];
        const currentIdx = themes.indexOf(store.theme);
        store.theme = themes[(currentIdx + 1) % themes.length];
        store.save();
        this.applyTheme();
    },

    showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const iconName = type === 'success' ? 'check_circle' : 'error_outline';
        const iconColor = type === 'success' ? 'var(--status-green)' : 'var(--status-red)';

        toast.innerHTML = html`
            <span class="material-icons-round" style="color: ${iconColor};">${iconName}</span>
            <div style="flex: 1; font-weight: 500; font-size: 0.9rem;">${message}</div>
        `;

        container.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'fadeOut 0.3s ease forwards';
            setTimeout(() => {
                if (container.contains(toast)) {
                    container.removeChild(toast);
                }
            }, 300);
        }, 3000);
    },

    showThemeModal() {
        const modal = document.getElementById('modal-theme');
        if (!modal) return;
        this.renderThemeModalContent();
        modal.classList.remove('hidden');
    },

    hideThemeModal() {
        const modal = document.getElementById('modal-theme');
        if (!modal) return;
        modal.classList.add('hidden');
    },

    selectThemeMode(mode) {
        if (store && store.setTheme) {
            store.setTheme(mode);
        } else if (store) {
            store.theme = mode;
            store.save();
        }
        this.applyTheme();
    },

    selectColorPalette(paletteId) {
        if (store && store.setColorPalette) {
            store.setColorPalette(paletteId);
        } else if (store) {
            store.palette = paletteId;
            store.save();
        }
        this.applyTheme();
    },

    renderThemeModalContent() {
        if (typeof document === 'undefined') return;

        const modeContainer = document.getElementById('theme-mode-selector');
        if (modeContainer) {
            const currentTheme = (store && store.theme) ? store.theme : 'auto';
            const modes = [
                { id: 'auto', name: 'Systeem', icon: 'brightness_auto' },
                { id: 'light', name: 'Licht', icon: 'light_mode' },
                { id: 'dark', name: 'Donker', icon: 'dark_mode' }
            ];

            modeContainer.innerHTML = modes.map(m => `
                <button type="button" class="theme-mode-btn ${currentTheme === m.id ? 'active' : ''}" onclick="app.selectThemeMode('${m.id}')">
                    <span class="material-icons-round" style="font-size: 1.1rem;">${m.icon}</span>
                    <span>${m.name}</span>
                </button>
            `).join('');
        }

        const paletteContainer = document.getElementById('theme-palette-grid');
        if (paletteContainer) {
            const currentPalette = (store && store.palette) ? store.palette : 'blauw';
            const isLight = document.documentElement && document.documentElement.classList.contains('theme-light');

            paletteContainer.innerHTML = COLOR_PALETTES.map(p => {
                const isActive = p.id === currentPalette;
                const swatchColor = isLight ? (p.colorLight || p.color) : p.color;
                return `
                    <button type="button" class="theme-palette-item ${isActive ? 'active' : ''}" onclick="app.selectColorPalette('${p.id}')">
                        <span class="palette-swatch-circle" style="background-color: ${swatchColor};">
                            ${isActive ? '<span class="material-icons-round palette-check-icon">check</span>' : ''}
                        </span>
                        <span class="palette-name">${p.name}</span>
                    </button>
                `;
            }).join('');
        }
    },

    applyTheme() {
        if (typeof document === 'undefined' || !document.documentElement) return;
        const root = document.documentElement;
        const btns = document.querySelectorAll('.theme-toggle-btn');
        
        if (root.classList) {
            root.classList.remove('theme-light', 'theme-dark');
        }
        
        let iconName = 'brightness_auto';
        if (store.theme === 'light') {
            if (root.classList) root.classList.add('theme-light');
            iconName = 'light_mode';
        } else if (store.theme === 'dark') {
            if (root.classList) root.classList.add('theme-dark');
            iconName = 'dark_mode';
        }

        // Color palette
        const currentPalette = (store && store.palette) ? store.palette : 'blauw';
        if (root.setAttribute) {
            root.setAttribute('data-palette', currentPalette);
        }
        if (root.classList) {
            const toRemove = [];
            root.classList.forEach(cls => {
                if (typeof cls === 'string' && cls.startsWith('palette-')) toRemove.push(cls);
            });
            toRemove.forEach(cls => root.classList.remove(cls));
            root.classList.add(`palette-${currentPalette}`);
        }

        if (btns) {
            btns.forEach(btn => {
                const icon = btn ? btn.querySelector('.material-icons-round') : null;
                if (icon && icon.textContent !== 'palette') icon.textContent = iconName;
            });
        }

        this.renderThemeModalContent();
    },

    showSmartRecoveryModal(type = null) {
        const modal = document.getElementById('modal-smart-recovery');
        if (!modal) return;
        
        const suggestion = (typeof this.getSmartRecoverySuggestion === 'function') ? this.getSmartRecoverySuggestion() : null;
        const initialType = type || (suggestion ? suggestion.id : 'refeed');
        this.currentSmartRecoveryTab = initialType;

        this.renderSmartRecoveryContent(initialType);
        modal.classList.remove('hidden');
    },

    hideSmartRecoveryModal() {
        const modal = document.getElementById('modal-smart-recovery');
        if (!modal) return;
        modal.classList.add('hidden');
    },

    switchSmartRecoveryTab(type) {
        this.currentSmartRecoveryTab = type;
        this.renderSmartRecoveryContent(type);
    },

    markSmartRecoveryApplied(type = null) {
        const targetType = type || this.currentSmartRecoveryTab || 'refeed';
        store.smartRecovery = store.smartRecovery || {};
        const nowIso = new Date().toISOString();
        
        let label = 'Refeed';
        if (targetType === 'refeed') {
            store.smartRecovery.lastRefeedDate = nowIso;
            label = 'Koolhydraat-Refeed';
        } else if (targetType === 'deload') {
            store.smartRecovery.lastDeloadDate = nowIso;
            label = 'Deload / Rustperiode';
        } else if (targetType === 'diet_break') {
            store.smartRecovery.lastDietBreakDate = nowIso;
            label = 'Volledige Diet Break';
        }
        
        store.save();
        if (typeof this.showToast === 'function') {
            this.showToast(`${label} gemarkeerd als toegepast!`, 'success');
        }
        this.hideSmartRecoveryModal();
        if (typeof this.renderHome === 'function') {
            this.renderHome();
        }
    },

    renderSmartRecoveryContent(activeType = 'refeed') {
        const type = activeType || 'refeed';
        const bodyEl = document.getElementById('smart-recovery-modal-body');
        if (!bodyEl) return;

        // Active state op tab-knoppen
        ['refeed', 'deload', 'diet_break'].forEach(t => {
            const btn = document.getElementById(`tab-btn-${t}`);
            if (btn) {
                const isActive = (t === type);
                btn.className = `smart-recovery-tab-btn ${isActive ? 'active' : ''}`;
                btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
            }
        });

        const SMART_INFO = {
            refeed: {
                id: 'refeed',
                title: 'Koolhydraat-Refeed (1–2 dagen)',
                pillTitle: 'Koolhydraat-Refeed',
                badgeText: 'Koolhydraat-Refeed',
                icon: 'restaurant',
                frequency: 'Eens per 10 tot 14 dagen',
                duration: '1–2 dagen',
                guideline: 'Calorieën opvoeren tot onderhoud of licht surplus. Koolhydraten fors omhoog, eiwit gelijk, vetten zo laag mogelijk houden (onder de 40–50 g).',
                keyAdvice: 'Benut de komende dagen je maximale spierglycogeen door direct weer zwaar en progressief te trainen binnen je geplande calorietekort.',
                shortSummary: 'Calorieën opvoeren tot onderhoud; koolhydraten fors omhoog, vetten laag houden.',
                bioBenefits: [
                    {
                        icon: 'bolt',
                        title: 'Maximale glycogeensupercompensatie',
                        desc: 'Koolhydraten vullen de lege glycogeenvoorraden in spieren en lever maximaal aan, waardoor je spieren voller ogen en direct meer hydratatie vasthouden.'
                    },
                    {
                        icon: 'fitness_center',
                        title: 'Acute prestatiepiek in training',
                        desc: 'Je centrale zenuwstelsel herstelt en de komende 2 tot 4 trainingen kun je aanzienlijk zwaarder tillen, meer herhalingen produceren en een krachtigere pomp verwachten.'
                    },
                    {
                        icon: 'trending_up',
                        title: 'Tijdelijke leptine- & stofwisselingsimpuls',
                        desc: 'Een kortstondige energiepiek geeft leptine en schildklierhormoon een positieve prikkel zonder vetopslag (mits vetten strikt laag blijven).'
                    }
                ]
            },
            deload: {
                id: 'deload',
                title: 'Deload / Rustperiode',
                pillTitle: 'Deload / Rustperiode',
                badgeText: 'Deload / Rustperiode',
                icon: 'spa',
                frequency: 'Eens per 6 tot 8 weken',
                duration: '3 tot 5 dagen rust of 50% minder sets',
                guideline: '3 tot 5 dagen volledige rust of een week trainen met 50% minder sets.',
                keyAdvice: 'Vier dagen rust geeft pezen en aanhechtingen de kans microtrauma te herstellen die bij continu doortrainen chronisch kunnen worden.',
                shortSummary: '3 tot 5 dagen volledige rust of een week trainen met 50% minder sets.',
                bioBenefits: [
                    {
                        icon: 'healing',
                        title: 'Volledig herstel van bindweefsel',
                        desc: 'Pezen, ligamenten en gewrichtskapsels herstellen trager dan spierweefsel. Vier dagen rust geeft microtrauma de kans te helen voordat het chronisch wordt.'
                    },
                    {
                        icon: 'battery_charging_full',
                        title: 'Ontlading van het centrale zenuwstelsel (CNS)',
                        desc: 'Wekenlang zwaar trainen cumuleert systemische vermoeidheid. Neurale ontlasting herstelt je slaapkwaliteit, hormonale balans en trainingslust.'
                    },
                    {
                        icon: 'auto_graph',
                        title: 'Supercompensatie voor nieuw trainingsblok',
                        desc: 'Spieradaptatie en krachtgroei manifesteren zich tijdens herstel. Na een deload start je je nieuwe trainingscyclus met maximale responsiviteit.'
                    }
                ]
            },
            diet_break: {
                id: 'diet_break',
                title: 'Volledige Diet Break',
                pillTitle: 'Diet Break',
                badgeText: 'Diet Break',
                icon: 'lunch_dining',
                frequency: 'Eens per 8 tot 12 weken',
                duration: '7 tot 10 dagen',
                guideline: '7 tot 10 dagen aaneengesloten eten op exact onderhoud met een normale macroverdeling.',
                keyAdvice: 'Zorgt voor een acute energiepiek waardoor stresshormonen verlagen en het lichaam weer bereid is vet los te laten in de daaropvolgende dagen.',
                shortSummary: '7 tot 10 dagen aaneengesloten eten op exact onderhoud met normale macroverdeling.',
                bioBenefits: [
                    {
                        icon: 'sync_alt',
                        title: 'Hormonale en metabole reset',
                        desc: 'Een langdurig calorietekort verlaagt leptine en schildklierhormoon (T₃) en drijft cortisol op. Eten op onderhoud brengt deze hormonen weer in ruststand.'
                    },
                    {
                        icon: 'water_drop',
                        title: 'Doorbreken van gewichtsplateaus',
                        desc: 'Door lagere cortisolspiegels verdwijnt stress-gerelateerde vochtretentie en is het lichaam na de break weer bereid vet efficiënt los te laten.'
                    },
                    {
                        icon: 'psychology',
                        title: 'Psychologische ontlasting & therapietrouw',
                        desc: 'Even op adem komen en ontspannen eten voorkomt dieetmoeheid, herstelt je discipline en maakt langetermijnresultaat haalbaar.'
                    }
                ]
            }
        };

        const info = SMART_INFO[type] || SMART_INFO.refeed;

        const modalTitle = document.getElementById('smart-recovery-modal-title');
        if (modalTitle) modalTitle.textContent = info.title;

        const modalIcon = document.getElementById('smart-recovery-modal-icon');
        if (modalIcon) modalIcon.textContent = info.icon;

        const markBtn = document.getElementById('btn-mark-recovery-applied');
        if (markBtn) {
            markBtn.textContent = '✓ Check';
            markBtn.setAttribute('aria-label', `Markeer ${info.pillTitle} als toegepast`);
        }

        // Bepaal status
        const nowTime = new Date().getTime();
        const smartRec = (store && store.smartRecovery) ? store.smartRecovery : {};
        let lastDate = null;
        if (type === 'refeed') lastDate = smartRec.lastRefeedDate;
        else if (type === 'deload') lastDate = smartRec.lastDeloadDate;
        else if (type === 'diet_break') lastDate = smartRec.lastDietBreakDate;

        let statusHtml = '';
        if (lastDate) {
            const daysAgo = Math.max(0, Math.floor((nowTime - new Date(lastDate).getTime()) / (1000 * 60 * 60 * 24)));
            const daysAgoText = daysAgo === 0 ? 'vandaag' : `${daysAgo} dagen geleden`;
            const dateFmt = new Date(lastDate).toLocaleDateString('nl-NL', { day: 'numeric', month: 'short', year: 'numeric' });
            statusHtml = `<div class="text-xs text-muted" style="display: flex; align-items: center; gap: 6px;">
                <span class="material-icons-round" style="font-size: 1rem; color: var(--status-green);">check_circle</span>
                <span>Laatst toegepast: <strong>${dateFmt}</strong> (${daysAgoText})</span>
            </div>`;
        } else {
            statusHtml = `<div class="text-xs text-muted" style="display: flex; align-items: center; gap: 6px;">
                <span class="material-icons-round" style="font-size: 1rem;">schedule</span>
                <span>Nog niet eerder gemarkeerd in deze trainingscyclus.</span>
            </div>`;
        }

        const suggestion = (typeof this.getSmartRecoverySuggestion === 'function') ? this.getSmartRecoverySuggestion() : null;
        const isCurrentSuggestion = suggestion && suggestion.id === type;

        const bioItemsHtml = (info.bioBenefits || []).map(b => `
            <div class="smart-recovery-bio-item">
                <span class="material-icons-round smart-recovery-bio-icon">${b.icon}</span>
                <div class="smart-recovery-bio-content">
                    <strong>${b.title}:</strong>${b.desc}
                </div>
            </div>
        `).join('');

        const cycleItemsHtml = ['refeed', 'deload', 'diet_break'].map(k => {
            const item = SMART_INFO[k];
            const isActive = (k === type);
            return `
                <button type="button" class="smart-recovery-cycle-item ${isActive ? 'active' : ''}" onclick="app.switchSmartRecoveryTab('${item.id}')" aria-label="Bekijk ${item.pillTitle}">
                    <div class="smart-recovery-cycle-header">
                        <div class="smart-recovery-cycle-title">
                            <span class="material-icons-round smart-recovery-cycle-icon">${item.icon}</span>
                            <span>${item.pillTitle}</span>
                        </div>
                        <span class="smart-recovery-cycle-freq">${item.frequency}</span>
                    </div>
                    <div class="smart-recovery-cycle-desc">
                        ${item.shortSummary}
                    </div>
                </button>
            `;
        }).join('');

        bodyEl.innerHTML = `
            <div class="smart-recovery-info-card" style="display: flex; flex-direction: column; gap: 8px;">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; flex-wrap: wrap;">
                    <div>
                        <div style="font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.5px; color: var(--text-muted); font-weight: 600;">Frequentie &amp; Duur</div>
                        <div style="font-size: 0.95rem; font-weight: 600; color: var(--text-primary); margin-top: 2px;">${info.frequency} • ${info.duration}</div>
                    </div>
                    ${isCurrentSuggestion ? '<span class="smart-recovery-tag recommended"><span class="material-icons-round" style="font-size: 0.85rem;">bolt</span> Nu aanbevolen</span>' : ''}
                </div>
                ${statusHtml}
            </div>

            <div class="smart-recovery-info-card">
                <div style="font-weight: 600; font-size: 0.9rem; color: var(--text-primary); margin-bottom: 6px; display: flex; align-items: center; gap: 6px;">
                    <span class="material-icons-round text-accent" style="font-size: 1.1rem;">tune</span>
                    <span>Invulling van deze periode</span>
                </div>
                <div class="text-sm" style="color: var(--text-primary); line-height: 1.45;">
                    ${info.guideline}
                </div>
                <div class="text-xs text-muted mt-2" style="font-style: italic; line-height: 1.4;">
                    💡 ${info.keyAdvice}
                </div>
            </div>

            <div class="smart-recovery-info-card">
                <div style="font-weight: 600; font-size: 0.9rem; color: var(--text-primary); margin-bottom: 8px; display: flex; align-items: center; gap: 6px;">
                    <span class="material-icons-round text-accent" style="font-size: 1.1rem;">psychology</span>
                    <span>Wat je hier fysiologisch uithaalt (en waarom het werkt)</span>
                </div>
                <div class="smart-recovery-bio-list">
                    ${bioItemsHtml}
                </div>
            </div>

            <div class="smart-recovery-info-card">
                <div style="font-weight: 600; font-size: 0.88rem; color: var(--text-primary); margin-bottom: 6px; display: flex; align-items: center; gap: 6px;">
                    <span class="material-icons-round text-accent" style="font-size: 1.1rem;">format_list_bulleted</span>
                    <span>Cyclusoverzicht trainingsleer</span>
                </div>
                <div class="smart-recovery-cycle-list">
                    ${cycleItemsHtml}
                </div>
            </div>
        `;
    },

    navigate(viewId) {
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

        // DOM-tolerant: ontbrekende elementen (bijv. in tests) mogen navigatie niet breken
        const viewEl = document.getElementById(`view-${viewId}`);
        if (viewEl) viewEl.classList.add('active');
        document.querySelectorAll('.nav-item').forEach(n => n.removeAttribute('aria-current'));
        const navBtn = document.querySelector(`.nav-item[data-target="${viewId}"]`);
        if(navBtn) {
            navBtn.classList.add('active');
            navBtn.setAttribute('aria-current', 'page');
        }

        const bottomNav = document.getElementById('bottom-nav');
        if (bottomNav) {
            if (viewId === 'workout' || viewId === 'guide') {
                bottomNav.classList.add('hidden');
            } else {
                bottomNav.classList.remove('hidden');
            }
        }

        this.currentView = viewId;
        // De rusttimer en sessietimer zijn puur UI van de workout-view; buiten die view niet laten doortikken
        if (viewId !== 'workout' && viewId !== 'guide') {
            if (this.restTimer) this.stopRestTimer();
            if (this.sessionTimerInterval) this.stopSessionTimer();
        }

        if(viewId === 'home') this.renderHome();
        if(viewId === 'plans') this.renderPlans();
        if(viewId === 'progress') this.renderProgress();
        if(viewId === 'friends') this.renderFriends();
        if(viewId === 'achievements') this.renderAchievements();
        if(viewId === 'guide') this.initSessionGuide();
    },

    // Escape sluit de bovenste open modal via zijn eigen annuleer-/sluitknop
    // (data-modal-close), zodat de bijbehorende state netjes wordt opgeruimd
    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            if (e.key !== 'Escape') return;
            if (this.closeHistoryMenus()) { e.preventDefault(); return; }
            if (this.closeTopmostModal()) e.preventDefault();
        });
    },

    closeTopmostModal() {
        const open = [...document.querySelectorAll('.modal-overlay:not(.hidden)')];
        if (open.length === 0) return false;
        const z = el => {
            const v = parseInt((typeof getComputedStyle === 'function' ? getComputedStyle(el).zIndex : '') || el.style.zIndex, 10);
            return isNaN(v) ? 0 : v;
        };
        // Hoogste z-index bovenop; bij gelijke z-index de laatste in de DOM
        const top = open.reduce((best, el) => (z(el) >= z(best) ? el : best), open[0]);
        const closeBtn = top.querySelector('[data-modal-close]');
        if (closeBtn) closeBtn.click();
        else top.classList.add('hidden');
        return true;
    },

    triggerHaptic(pattern = 15) {
        try {
            if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
                navigator.vibrate(pattern);
            }
        } catch (e) {
            // Haptische feedback niet ondersteund of genegeerd door het besturingssysteem
        }
    },

    scrollModalInputIntoView(inputEl) {
        if (!inputEl || typeof inputEl.scrollIntoView !== 'function') return;
        const scrollFn = () => {
            try {
                inputEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            } catch (err) {
                inputEl.scrollIntoView();
            }
        };
        scrollFn();
        if (typeof setTimeout === 'function') {
            setTimeout(scrollFn, 180);
        }
    },

    _modalSheetInteractionsBound: false,
    _sheetTouchState: null,

    setupModalSheetInteractions() {
        if (typeof document === 'undefined' || this._modalSheetInteractionsBound) return;
        this._modalSheetInteractionsBound = true;

        // 1. Backdrop-tap sluit de bovenste open modal
        document.addEventListener('click', (e) => {
            if (!e || !e.target || !e.target.classList) return;
            if (e.target.classList.contains('modal-overlay') && !e.target.classList.contains('hidden')) {
                this.closeTopmostModal();
            }
        });

        // 2. Swipe-down op een bottom-sheet (.modal-content) sluit de modal wanneer die bovenaan staat
        document.addEventListener('touchstart', (e) => {
            if (!e || !e.target || typeof e.target.closest !== 'function' || !e.touches || e.touches.length !== 1) {
                this._sheetTouchState = null;
                return;
            }
            const tag = (e.target.tagName || '').toUpperCase();
            if (tag === 'INPUT' && e.target.type === 'range') {
                this._sheetTouchState = null;
                return;
            }
            const sheet = e.target.closest('.modal-content');
            if (!sheet) {
                this._sheetTouchState = null;
                return;
            }
            const overlay = sheet.closest('.modal-overlay');
            if (!overlay || overlay.classList.contains('hidden')) {
                this._sheetTouchState = null;
                return;
            }

            let canPullDown = (sheet.scrollTop || 0) <= 0;
            let node = e.target;
            while (canPullDown && node && node !== sheet && node !== document.body) {
                if (node.scrollTop && node.scrollTop > 0) {
                    canPullDown = false;
                    break;
                }
                node = node.parentElement;
            }
            if (!canPullDown) {
                this._sheetTouchState = null;
                return;
            }

            this._sheetTouchState = {
                sheet,
                startY: e.touches[0].clientY,
                startX: e.touches[0].clientX,
                deltaY: 0,
                deltaX: 0
            };
        }, { passive: true });

        document.addEventListener('touchmove', (e) => {
            if (!this._sheetTouchState || !e.touches || e.touches.length !== 1) return;
            const deltaY = e.touches[0].clientY - this._sheetTouchState.startY;
            const deltaX = Math.abs(e.touches[0].clientX - this._sheetTouchState.startX);
            this._sheetTouchState.deltaY = deltaY;
            this._sheetTouchState.deltaX = deltaX;

            if (deltaY > 0 && deltaY > deltaX && (this._sheetTouchState.sheet.scrollTop || 0) <= 0) {
                if (this._sheetTouchState.sheet.style) {
                    this._sheetTouchState.sheet.style.transform = `translateY(${Math.min(deltaY * 0.55, 160)}px)`;
                }
            }
        }, { passive: true });

        const endSwipe = () => {
            if (!this._sheetTouchState) return;
            const state = this._sheetTouchState;
            this._sheetTouchState = null;
            if (state.sheet && state.sheet.style) {
                state.sheet.style.transform = '';
            }
            if (state.deltaY > 70 && state.deltaY > state.deltaX && (state.sheet.scrollTop || 0) <= 0) {
                this.closeTopmostModal();
            }
        };

        document.addEventListener('touchend', endSwipe, { passive: true });
        document.addEventListener('touchcancel', endSwipe, { passive: true });

        // 3. Mobiel toetsenbord ergonomie: scroll gefocuste invoervelden in modals automatisch in beeld
        document.addEventListener('focusin', (e) => {
            const target = e && e.target;
            if (!target || typeof target.closest !== 'function') return;
            const tag = (target.tagName || '').toUpperCase();
            if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') return;
            if (!target.closest('.modal-content')) return;
            this.scrollModalInputIntoView(target);
        });
    },

    // QR scannen leunt op BarcodeDetector (Chromium/Android); iOS Safari heeft die
    // niet, dus daar verbergen we de knop in plaats van een dode functie te tonen
    isQrScanSupported() {
        return typeof window !== 'undefined' && 'BarcodeDetector' in window;
    },

    updateQrScanAvailability() {
        const supported = this.isQrScanSupported();
        document.querySelectorAll('[data-feature="qr-scan"]').forEach(btn => {
            btn.classList.toggle('hidden', !supported);
        });
    },

    // --- APP-UPDATES ---
    // De service worker activeert een nieuwe versie pas na SKIP_WAITING; de gebruiker
    // kiest zelf het moment, zodat een lopende training nooit stil herlaadt.
    _updateAccepted: false,
    _reloadPage() {
        if (typeof window !== 'undefined' && window.location) window.location.reload();
    },

    handleServiceWorkerRegistration(reg) {
        if (!reg || typeof navigator === 'undefined' || !navigator.serviceWorker) return;
        const hasController = () => !!navigator.serviceWorker.controller;
        if (reg.waiting && hasController()) this.showUpdateToast(reg);
        if (typeof reg.addEventListener === 'function') {
            reg.addEventListener('updatefound', () => {
                const worker = reg.installing;
                if (!worker || typeof worker.addEventListener !== 'function') return;
                worker.addEventListener('statechange', () => {
                    if (worker.state === 'installed' && hasController()) this.showUpdateToast(reg);
                });
            });
        }
        if (!this._controllerChangeBound && typeof navigator.serviceWorker.addEventListener === 'function') {
            this._controllerChangeBound = true;
            navigator.serviceWorker.addEventListener('controllerchange', () => {
                if (this._updateAccepted) this._reloadPage();
            });
        }
    },

    showUpdateToast(reg) {
        const container = document.getElementById('toast-container');
        if (!container || document.getElementById('update-toast')) return;
        const toast = document.createElement('div');
        toast.id = 'update-toast';
        toast.className = 'toast update';
        toast.innerHTML = `
            <span class="material-icons-round" style="color: var(--accent-color);" aria-hidden="true">system_update</span>
            <div style="flex: 1; font-weight: 500; font-size: 0.9rem;">Nieuwe versie beschikbaar</div>
            <button type="button" class="toast-action">Vernieuwen</button>
            <button type="button" class="toast-dismiss" aria-label="Later"><span class="material-icons-round" aria-hidden="true">close</span></button>
        `;
        toast.querySelector('.toast-action').addEventListener('click', () => this.applyUpdate(reg));
        toast.querySelector('.toast-dismiss').addEventListener('click', () => this.dismissUpdateToast());
        container.appendChild(toast);
    },

    dismissUpdateToast() {
        const toast = document.getElementById('update-toast');
        if (toast && toast.parentNode) toast.parentNode.removeChild(toast);
    },

    applyUpdate(reg) {
        this._updateAccepted = true;
        this.dismissUpdateToast();
        const waiting = reg && reg.waiting;
        if (waiting && typeof waiting.postMessage === 'function') {
            waiting.postMessage({ type: 'SKIP_WAITING' });
        } else {
            this._reloadPage();
        }
    },

    setupNavigation() {
        document.querySelectorAll('.nav-item').forEach(btn => {
            btn.addEventListener('click', () => {
                this.navigate(btn.dataset.target);
            });
        });
    },

    // --- LOGIC ---

    isLogForPlan(log, plan) {
        if (!log || !plan) return false;
        if (!log.planId && !log.planName) return true;

        const pId = plan.id || null;
        const pPlanId = plan.planId || null;
        const pName = plan.name ? plan.name.toLowerCase().trim() : null;

        if (log.planId && (log.planId === pId || log.planId === pPlanId)) return true;
        if (log.planName && pName && log.planName.toLowerCase().trim() === pName) return true;

        return false;
    },
    
    getRecoveryStatus(targetSession = null) {
        let hoursSinceLast = null;
        if (store.logs && store.logs.length > 0) {
            const validLogs = store.logs.filter(log => log && log.date);
            if (validLogs.length > 0) {
                const nowTime = new Date().getTime();
                const latestLog = validLogs.reduce((latest, current) => {
                    const currentDate = current.endTime ? new Date(current.endTime) : new Date(current.date);
                    const latestDate = latest.endTime ? new Date(latest.endTime) : new Date(latest.date);
                    return currentDate > latestDate ? current : latest;
                });
                const lastTrainingTime = latestLog.endTime ? new Date(latestLog.endTime) : new Date(latestLog.date);
                if (!isNaN(lastTrainingTime.getTime())) {
                    hoursSinceLast = Math.max(0, (nowTime - lastTrainingTime.getTime()) / (1000 * 60 * 60));
                }
            }
        }

        const plan = store.getActivePlan();
        if(!plan || store.logs.length === 0) return { status: 'green', text: 'Klaar om te trainen', hoursSinceLast };

        // Filter logs die bij het actieve plan horen (of legacy logs / matching op naam/id)
        const planLogs = store.logs.filter(log => this.isLogForPlan(log, plan) && log.date);
        if (planLogs.length === 0) return { status: 'green', text: 'Klaar om te trainen', hoursSinceLast };

        // Schema-instelling voor minimale hersteltijd (ingestelde uren in schema bewerken of plan)
        const rawMin = (plan.schedule && plan.schedule.minRecoveryHours !== undefined)
            ? plan.schedule.minRecoveryHours
            : (plan.minRecoveryHours !== undefined
                ? plan.minRecoveryHours
                : (plan.recoveryRules && plan.recoveryRules.minGlobalRecoveryHours !== undefined
                    ? plan.recoveryRules.minGlobalRecoveryHours
                    : 48));
        const parsedMin = Number(rawMin);
        const minHours = (!isNaN(parsedMin) && parsedMin >= 0) ? parsedMin : 48;
        const now = new Date();

        // Herstelregels per spiergroep, genormaliseerd op sleutel
        const mgRules = {};
        if (plan.recoveryRules && plan.recoveryRules.muscleGroupRecoveryHours) {
            Object.entries(plan.recoveryRules.muscleGroupRecoveryHours).forEach(([k, v]) => {
                mgRules[this.normalizeMuscleGroup(k)] = v;
            });
        }

        // Per spiergroep: wanneer voor het laatst getraind (binnen dit plan)?
        const lastTrained = {};
        planLogs.forEach(log => {
            if (!log.date || !log.exercises) return;
            const logTime = log.endTime ? new Date(log.endTime) : new Date(log.date);
            const t = logTime.getTime();
            log.exercises.forEach(ex => {
                const groups = (ex.muscleGroups && ex.muscleGroups.length > 0) ? ex.muscleGroups : this.guessMuscleGroupsFromName(ex.name);
                groups.forEach(mg => {
                    const g = this.normalizeMuscleGroup(mg);
                    if (!lastTrained[g] || t > lastTrained[g]) lastTrained[g] = t;
                });
            });
        });

        // Spiergroepen die de eerstvolgende (doelsessie of aanbevolen) sessie traint
        let sessionToCheck = targetSession;
        if (!sessionToCheck && plan.sessions && plan.sessions.length > 0) {
            const rec = this.getRecommendedSession();
            if (rec && rec.session) sessionToCheck = rec.session;
        }

        const nextGroups = [];
        if (sessionToCheck && sessionToCheck.exercises) {
            sessionToCheck.exercises.forEach(ex => {
                const groups = (ex.muscleGroups && ex.muscleGroups.length > 0) ? ex.muscleGroups : this.guessMuscleGroupsFromName(ex.name);
                groups.forEach(mg => {
                    const g = this.normalizeMuscleGroup(mg);
                    if (!nextGroups.includes(g)) nextGroups.push(g);
                });
            });
        }

        // Spiergroep-specifiek stoplicht: alleen de spiergroepen die de volgende sessie
        // traint tellen mee. "Benen gisteren, push vandaag" mag dus gewoon groen zijn.
        // Let op: De ingestelde hersteltijd van het schema (minHours) fungeert altijd als bovengrens.
        // Individuele spiergroepen mogen sneller herstellen (bijv. core), maar nooit een langere
        // hersteltijd vereisen dan het schema voorschrijft (GOF-53).
        if (nextGroups.length > 0 && Object.keys(lastTrained).length > 0) {
            let worstRatio = Infinity;
            nextGroups.forEach(g => {
                if (!lastTrained[g]) return; // nooit getraind -> hersteld
                const hoursSince = (now - lastTrained[g]) / (1000 * 60 * 60);
                let required = minHours;
                if (mgRules[g] !== undefined && mgRules[g] !== null && !isNaN(Number(mgRules[g]))) {
                    required = Math.min(Number(mgRules[g]), minHours);
                }
                if (required <= 0) {
                    worstRatio = Infinity;
                } else {
                    worstRatio = Math.min(worstRatio, hoursSince / required);
                }
            });
            if (worstRatio === Infinity || worstRatio >= 1) return { status: 'green', text: 'Klaar om te trainen', hoursSinceLast };
            if (worstRatio < 0.5) return { status: 'red', text: 'Beter rusten', hoursSinceLast };
            return { status: 'orange', text: 'Rustig aan', hoursSinceLast };
        }

        // Fallback zonder spiergroep-data: algemene rusttijd sinds de laatste sessie van DIT plan
        const sortedLogs = [...planLogs].sort((a, b) => {
            const dateB = b.endTime ? new Date(b.endTime) : new Date(b.date);
            const dateA = a.endTime ? new Date(a.endTime) : new Date(a.date);
            return dateB - dateA;
        });
        const lastLog = sortedLogs[0];
        const lastLogTime = lastLog.endTime ? new Date(lastLog.endTime) : new Date(lastLog.date);
        const hoursSinceLastPlanLog = (now - lastLogTime) / (1000 * 60 * 60);

        if(hoursSinceLastPlanLog < (minHours * 0.5)) return { status: 'red', text: 'Beter rusten', hoursSinceLast };
        if(hoursSinceLastPlanLog < minHours) return { status: 'orange', text: 'Rustig aan', hoursSinceLast };
        return { status: 'green', text: 'Volledig hersteld', hoursSinceLast };
    },

    getSmartRecoverySuggestion(now = new Date()) {
        if (!store || !store.logs || store.logs.length === 0) return null;
        const validLogs = store.logs.filter(l => l && l.date);
        if (validLogs.length === 0) return null;

        // Sorteer logs chronologisch oplopend
        const sortedLogs = [...validLogs].sort((a, b) => new Date(a.date) - new Date(b.date));

        // Bepaal het begin van het actieve trainingsblok (aaneengesloten trainingsperiode)
        // Als er tussen twee opeenvolgende logs een gat van > 14 dagen zit, begon het huidige blok na het gat.
        let blockStart = new Date(sortedLogs[sortedLogs.length - 1].date);
        for (let i = sortedLogs.length - 1; i >= 0; i--) {
            const currentDate = new Date(sortedLogs[i].date);
            if (i < sortedLogs.length - 1) {
                const nextDate = new Date(sortedLogs[i + 1].date);
                const gapDays = (nextDate.getTime() - currentDate.getTime()) / (1000 * 60 * 60 * 24);
                if (gapDays > 21) {
                    break;
                }
            }
            blockStart = currentDate;
        }

        const nowTime = now.getTime();
        // Aantal dagen actief in deze trainingscyclus (minimaal 1)
        const cycleDays = Math.max(1, Math.floor((nowTime - blockStart.getTime()) / (1000 * 60 * 60 * 24)) + 1);

        const smartRec = (store && store.smartRecovery) ? store.smartRecovery : {};

        // Bepaal het aantal dagen sinds de laatste markering (of sinds start cyclus)
        const daysSinceDietBreak = smartRec.lastDietBreakDate
            ? Math.max(0, Math.floor((nowTime - new Date(smartRec.lastDietBreakDate).getTime()) / (1000 * 60 * 60 * 24)))
            : cycleDays;

        const daysSinceDeload = smartRec.lastDeloadDate
            ? Math.max(0, Math.floor((nowTime - new Date(smartRec.lastDeloadDate).getTime()) / (1000 * 60 * 60 * 24)))
            : cycleDays;

        const daysSinceRefeed = smartRec.lastRefeedDate
            ? Math.max(0, Math.floor((nowTime - new Date(smartRec.lastRefeedDate).getTime()) / (1000 * 60 * 60 * 24)))
            : cycleDays;

        // Fysiologische richtlijnen volgens GOF-47:
        // 1. Volledige Diet Break: eens per 8 tot 12 weken (vanaf 56 dagen)
        if (daysSinceDietBreak >= 56) {
            return {
                id: 'diet_break',
                title: 'Diet Break',
                fullTitle: 'Volledige Diet Break',
                frequency: 'Eens per 8 tot 12 weken',
                duration: '7 tot 10 dagen',
                daysSince: daysSinceDietBreak,
                cycleDays
            };
        }

        // 2. Deload / Rustperiode: eens per 6 tot 8 weken (vanaf 42 dagen)
        if (daysSinceDeload >= 42) {
            return {
                id: 'deload',
                title: 'Deload / Rustperiode',
                fullTitle: 'Deload / Rustperiode',
                frequency: 'Eens per 6 tot 8 weken',
                duration: '3 tot 5 dagen rust of 50% minder sets',
                daysSince: daysSinceDeload,
                cycleDays
            };
        }

        // 3. Koolhydraat-Refeed: eens per 10 tot 14 dagen (vanaf 10 dagen)
        if (daysSinceRefeed >= 10) {
            return {
                id: 'refeed',
                title: 'Koolhydraat-Refeed',
                fullTitle: 'Koolhydraat-Refeed (1–2 dagen)',
                frequency: 'Eens per 10 tot 14 dagen',
                duration: '1–2 dagen',
                daysSince: daysSinceRefeed,
                cycleDays
            };
        }

        return null;
    },

    getRecommendedSession() {
        const plan = store.getActivePlan();
        if(!plan || !plan.sessions || plan.sessions.length === 0) return null;
        
        let orderedSessions = [...plan.sessions];

        // Use defaultSessionOrder from rich schema if available
        if (plan.schedule && plan.schedule.defaultSessionOrder && plan.schedule.defaultSessionOrder.length > 0) {
            const mapped = plan.schedule.defaultSessionOrder.map(id => plan.sessions.find(s => s.id === id || s.sessionId === id)).filter(Boolean);
            if (mapped.length > 0) orderedSessions = mapped;
        } else {
            // Sort by dayOrderHint if available
            orderedSessions.sort((a, b) => (a.dayOrderHint || 99) - (b.dayOrderHint || 99));
        }

        const planLogs = store.logs.filter(l => this.isLogForPlan(l, plan));
        
        if (planLogs.length === 0) {
            return {
                session: orderedSessions[0],
                reason: `Dit is de volgende in je schema (${plan.name || 'Schema'}).`
            };
        }

        // Sorteer logs op datum (meest recente bovenaan)
        const sortedLogs = [...planLogs].sort((a, b) => new Date(b.date) - new Date(a.date));
        const lastLog = sortedLogs[0];

        // Vind de positie van de laatst voltooide sessie in orderedSessions
        const lastIndex = orderedSessions.findIndex(s => 
            (s.id && s.id === lastLog.sessionId) || 
            (s.sessionId && s.sessionId === lastLog.sessionId)
        );

        if (lastIndex === -1) {
            // Fallback als de laatst gedane sessie niet (meer) in de lijst voorkomt
            return {
                session: orderedSessions[0],
                reason: `Dit is de volgende in je schema (${plan.name || 'Schema'}).`
            };
        }

        const nextIndex = (lastIndex + 1) % orderedSessions.length;
        const nextSession = orderedSessions[nextIndex];

        const isCycleStart = (nextIndex === 0);
        const reason = isCycleStart
            ? `Je hebt alle sessies gehad, we beginnen weer vooraan.`
            : `Dit is de volgende in je schema (${plan.name || 'Schema'}).`;

        return {
            session: nextSession,
            reason: reason
        };
    },

    // --- UTILS ---

    normalizeMuscleGroup(mg) {
        const key = String(mg || '').toLowerCase().trim();
        const aliases = {
            biceps: 'biceps', triceps: 'triceps', forearms: 'arms',
            rear_shoulders: 'shoulders', obliques: 'core',
            quads: 'legs', hamstrings: 'legs', calves: 'legs',
            abs: 'core', lats: 'back', traps: 'back'
        };
        return aliases[key] || key;
    },

    // Fallback voor oude logs zonder muscleGroups: raad spiergroepen op basis van de oefennaam
    guessMuscleGroupsFromName(name) {
        const n = String(name || '').toLowerCase();
        const groups = [];
        if (n.includes('press') || n.includes('push') || n.includes('fly') || n.includes('dip')) {
            if (n.includes('leg')) groups.push('legs');
            else if (n.includes('shoulder') || n.includes('overhead') || n.includes('pike')) groups.push('shoulders');
            else groups.push('chest');
        }
        if (n.includes('pull') || n.includes('row') || n.includes('chin') || n.includes('deadlift') || n.includes('rdl')) groups.push('back');
        if (n.includes('squat') || n.includes('lunge') || n.includes('romanian') || n.includes('rdl') || (n.includes('extension') && n.includes('leg')) || (n.includes('curl') && n.includes('leg'))) groups.push('legs');
        if (n.includes('thrust') || n.includes('bridge') || n.includes('kickback') || n.includes('romanian') || n.includes('rdl')) groups.push('glutes');
        if (n.includes('plank') || n.includes('crunch') || (n.includes('raise') && n.includes('leg'))) groups.push('core');
        if (n.includes('curl') && !n.includes('leg')) groups.push('biceps');
        if ((n.includes('tricep') || n.includes('pushdown') || n.includes('skull') || (n.includes('extension') && !n.includes('leg')))) groups.push('triceps');
        if (groups.length === 0 && (n.includes('arm') || n.includes('forearm'))) groups.push('arms');
        return [...new Set(groups)];
    },

    escapeHTML(str) {
        if (typeof str !== 'string') return str;
        return str.replace(/[&<>'"]/g,
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    },

    // Waarde veilig meegeven als JS-argument in een inline handler-attribuut,
    // bijv. onclick="app.foo(${app.jsArg(x)})". escapeHTML alleen is daar niet
    // genoeg: de HTML-parser decodeert &#39; terug naar ' voordat de JS-parser
    // de string leest, dus een naam met een quote breekt uit de string (XSS).
    // JSON.stringify maakt eerst een geldige JS-stringliteral, escapeHTML maakt
    // die daarna veilig voor het attribuut.
    jsArg(value) {
        const str = (value === null || value === undefined) ? '' : String(value);
        return this.escapeHTML(JSON.stringify(str));
    },

    formatClickableExerciseName(nameStr) {
        if (!nameStr || typeof nameStr !== 'string') return this.escapeHTML(String(nameStr || ''));

        // Splitst op ' of ', ' / ', ' OR ', ',' om individuele oefeningen afzonderlijk klikbaar te maken
        // Whitespace eerst samenvouwen; separator-regex zonder onbegrensde \s+ (CodeQL ReDoS)
        const parts = nameStr.replace(/\s+/g, ' ').split(/( of | ?\/ ?| or | ?, ?)/i);
        return parts.map(part => {
            const trimmed = part.trim();
            const lower = trimmed.toLowerCase();
            if (lower === 'of' || lower === '/' || lower === 'or' || lower === ',') {
                return `<span class="text-muted" style="font-weight:normal; margin:0 2px;">${this.escapeHTML(part)}</span>`;
            }
            if (!trimmed) return '';

            // Naam als data-attribuut meegeven i.p.v. in een inline JS-string:
            // een naam met een quote kan dan nooit uit de string breken (XSS)
            const safeName = this.escapeHTML(trimmed);
            return `<span class="exercise-search-target" data-exercise-name="${safeName}" onclick="app.triggerExerciseSearch(this.dataset.exerciseName, event, this)" title="Zoek uitvoering van ${safeName}">${safeName}</span>`;
        }).join('');
    },

    triggerExerciseSearch(term, event, el) {
        if (event) {
            event.stopPropagation();
        }

        // 1. Programmatische tekstselectie voor de native browser/PWA zoekbalk onderin op mobiel
        if (el && typeof window !== 'undefined' && window.getSelection && document.createRange) {
            try {
                const selection = window.getSelection();
                const range = document.createRange();
                range.selectNodeContents(el);
                selection.removeAllRanges();
                selection.addRange(range);
            } catch (e) {}
        }

        // 2. Open zoekopdracht op Google in browser tab
        if (typeof window !== 'undefined' && window.open) {
            const query = encodeURIComponent(term);
            window.open(`https://www.google.com/search?q=${query}`, '_blank');
        }
    },

    formatWarmupType(type) {
        if (!type) return '';
        const cleanType = String(type).trim().toLowerCase();
        const typeMap = {
            'cardio': 'Cardio',
            'activation': 'Activatie',
            'mobility': 'Mobiliteit',
            'dynamic_stretch': 'Dynamisch rekken',
            'dynamic': 'Dynamisch',
            'stretch': 'Stretchen',
            'stretching': 'Stretchen',
            'static_stretch': 'Statisch rekken',
            'core': 'Core',
            'strength': 'Kracht',
            'potentiation': 'Potentiatie',
            'warmup': 'Opwarming',
            'opwarming': 'Opwarming'
        };
        if (typeMap[cleanType]) return typeMap[cleanType];
        return cleanType.replace(/[_-]/g, ' ').replace(/^\w/, c => c.toUpperCase());
    },

    getWarmupTypeBadgeStyle(type) {
        const cleanType = String(type || '').trim().toLowerCase();
        switch (cleanType) {
            case 'cardio':
                return 'background:rgba(59, 130, 246, 0.15); color:var(--accent-color);';
            case 'activation':
            case 'activatie':
            case 'potentiation':
                return 'background:rgba(16, 185, 129, 0.15); color:var(--status-green);';
            case 'mobility':
            case 'mobiliteit':
            case 'dynamic_stretch':
            case 'dynamic':
            case 'stretch':
            case 'stretching':
            case 'static_stretch':
                return 'background:rgba(245, 158, 11, 0.15); color:var(--status-orange);';
            default:
                return 'background:rgba(255, 255, 255, 0.08); color:var(--text-muted);';
        }
    },

    formatDurationText(mins, secs, rawDuration) {
        if (mins !== undefined && mins !== null && mins !== '') {
            const m = Number(mins);
            if (!isNaN(m)) {
                return m === 1 ? '1 minuut' : `${m} minuten`;
            }
            return `${mins} min`;
        }
        if (secs !== undefined && secs !== null && secs !== '') {
            const s = Number(secs);
            if (!isNaN(s)) {
                if (s >= 60 && s % 60 === 0) {
                    const m = s / 60;
                    return m === 1 ? '1 minuut' : `${m} minuten`;
                }
                return s === 1 ? '1 seconde' : `${s} seconden`;
            }
            return `${secs} sec`;
        }
        if (rawDuration !== undefined && rawDuration !== null && rawDuration !== '') {
            if (typeof rawDuration === 'number') {
                return rawDuration === 1 ? '1 minuut' : `${rawDuration} minuten`;
            }
            return String(rawDuration);
        }
        return '';
    },

    formatWarmupStepSentence(step) {
        if (typeof step === 'string') {
            return this.escapeHTML(step);
        }
        if (!step || typeof step !== 'object') {
            return '';
        }

        const name = step.name || step.title || step.exercise || '';
        const durationText = this.formatDurationText(step.durationMinutes, step.durationSeconds, step.duration);
        
        let notesText = '';
        if (step.notes) {
            if (Array.isArray(step.notes)) {
                notesText = step.notes.filter(Boolean).join(', ');
            } else if (typeof step.notes === 'string') {
                notesText = step.notes.trim();
            }
        } else if (step.description && typeof step.description === 'string' && step.description !== name) {
            notesText = step.description.trim();
        }

        let setsRepsText = '';
        if (step.sets && step.reps) {
            setsRepsText = `${step.sets} sets van ${step.reps} reps`;
        } else if (step.sets) {
            setsRepsText = `${step.sets} sets`;
        } else if (step.reps) {
            setsRepsText = `${step.reps} reps`;
        }

        const safeName = name ? `<strong>${this.escapeHTML(name)}</strong>` : '';
        let cleanNotes = notesText;
        if (cleanNotes.startsWith('(') && cleanNotes.endsWith(')')) {
            cleanNotes = cleanNotes.slice(1, -1).trim();
        }
        const safeNotes = this.escapeHTML(cleanNotes);
        const safeSetsReps = this.escapeHTML(setsRepsText);

        // Helper to format notes naturally in sentence
        const formatNotesPart = (text) => {
            if (!text) return '';
            const lower = text.toLowerCase();
            if (lower.startsWith('op ') || lower.startsWith('in ') || lower.startsWith('met ') || lower.startsWith('aan ') || lower.startsWith('voor ') || lower.startsWith('van ')) {
                return ` ${text.charAt(0).toLowerCase() + text.slice(1)}`;
            }
            return ` (${text})`;
        };

        // Case: No name, but notes or description
        if (!name) {
            if (durationText && safeNotes) {
                return `${this.escapeHTML(durationText)} – ${safeNotes}`;
            }
            return safeNotes || (durationText ? this.escapeHTML(durationText) : '');
        }

        // Case: Name + duration + notes
        if (durationText && safeNotes) {
            return `${safeName} gedurende ${this.escapeHTML(durationText)}${formatNotesPart(safeNotes)}.`;
        }

        // Case: Name + sets/reps + notes
        if (safeSetsReps && safeNotes) {
            return `${safeName} (${safeSetsReps}): ${safeNotes}.`;
        }

        // Case: Name + duration (no notes)
        if (durationText) {
            return `${safeName} gedurende ${this.escapeHTML(durationText)}.`;
        }

        // Case: Name + sets/reps (no notes, no duration)
        if (safeSetsReps) {
            return `${safeName} (${safeSetsReps}).`;
        }

        // Case: Name + notes (no duration)
        if (safeNotes) {
            return `${safeName}${formatNotesPart(safeNotes)}.`;
        }

        // Case: Only name
        return `${safeName}.`;
    },

    formatWarmupHTML(warmup) {
        if (!warmup) return '';

        if (typeof warmup === 'string') {
            const trimmed = warmup.trim();
            if (!trimmed) return '';
            return `
                <div class="glass-panel" style="padding: 14px 16px; margin-bottom: 12px; border-left: 3px solid var(--accent-color);">
                    <div style="display:flex; align-items:center; gap:6px; font-weight:600; font-size:0.85rem; color:var(--text-primary); text-transform:uppercase; letter-spacing:0.5px; margin-bottom: 6px;">
                        <span class="material-icons-round" style="color:var(--accent-color); font-size:1.15rem; vertical-align:middle;">whatshot</span>
                        <span>Warm-up</span>
                    </div>
                    <div class="text-sm text-muted" style="line-height:1.45;">${this.escapeHTML(trimmed)}</div>
                </div>
            `;
        }

        let totalDuration = '';
        if (warmup.durationMinutes) {
            totalDuration = `${warmup.durationMinutes} min`;
        } else if (warmup.duration) {
            totalDuration = typeof warmup.duration === 'number' ? `${warmup.duration} min` : String(warmup.duration);
        } else if (warmup.durationSeconds) {
            totalDuration = warmup.durationSeconds >= 60 ? `${Math.round(warmup.durationSeconds / 60)} min` : `${warmup.durationSeconds} sec`;
        }

        let steps = [];
        if (Array.isArray(warmup)) {
            steps = warmup;
        } else if (Array.isArray(warmup.steps)) {
            steps = warmup.steps;
        }

        // Sum durations from steps if totalDuration is not explicitly set
        if (!totalDuration && steps.length > 0) {
            let totalMins = 0;
            let hasMins = false;
            steps.forEach(s => {
                if (s && typeof s === 'object') {
                    if (s.durationMinutes) {
                        totalMins += Number(s.durationMinutes) || 0;
                        hasMins = true;
                    } else if (s.durationSeconds) {
                        totalMins += (Number(s.durationSeconds) || 0) / 60;
                        hasMins = true;
                    }
                }
            });
            if (hasMins && totalMins > 0) {
                totalDuration = `${Math.round(totalMins)} min`;
            }
        }

        const totalTimeBadge = totalDuration ? `
            <span style="font-size:0.75rem; font-weight:600; color:var(--accent-color); background:rgba(59, 130, 246, 0.12); padding:2px 8px; border-radius:12px; flex-shrink:0;">
                ${this.escapeHTML(totalDuration)}
            </span>
        ` : '';

        let topNotesHtml = '';
        if (warmup.notes && typeof warmup.notes === 'string') {
            topNotesHtml = `<div class="text-sm text-muted" style="margin-bottom: 8px;">${this.escapeHTML(warmup.notes)}</div>`;
        } else if (warmup.description && typeof warmup.description === 'string') {
            topNotesHtml = `<div class="text-sm text-muted" style="margin-bottom: 8px;">${this.escapeHTML(warmup.description)}</div>`;
        }

        let stepsHtml = '';
        if (steps.length > 0) {
            // Check if any step has a type badge and determine uniform badge width (GOF-34)
            const hasAnyBadges = steps.some(s => s && typeof s === 'object' && s.type);
            let badgeWidth = 78;
            if (hasAnyBadges) {
                let maxLen = 0;
                steps.forEach(s => {
                    if (s && typeof s === 'object' && s.type) {
                        const label = this.formatWarmupType(s.type);
                        if (label.length > maxLen) maxLen = label.length;
                    }
                });
                if (maxLen > 9) {
                    badgeWidth = Math.max(78, Math.round(maxLen * 7.2 + 16));
                }
            }

            stepsHtml = steps.map((step, idx) => {
                if (typeof step === 'string') {
                    return `
                        <div style="padding: 6px 0; ${idx > 0 || topNotesHtml ? 'border-top: 1px solid rgba(255,255,255,0.05);' : ''} font-size:0.875rem; line-height:1.45; color:var(--text-primary);">
                            ${this.escapeHTML(step)}
                        </div>
                    `;
                }
                const typeLabel = this.formatWarmupType(step.type);
                const typeBadgeStyle = this.getWarmupTypeBadgeStyle(step.type);
                const typeBadge = typeLabel ? `
                    <span class="status-badge warmup-badge" style="width:${badgeWidth}px !important; min-width:${badgeWidth}px !important; max-width:${badgeWidth}px !important; justify-content:center !important; text-align:center; padding:2px 6px; font-size:0.7rem; font-weight:600; border-radius:4px; flex-shrink:0; text-transform:none; box-sizing:border-box; ${typeBadgeStyle}">
                        ${this.escapeHTML(typeLabel)}
                    </span>
                ` : (hasAnyBadges ? `
                    <span class="warmup-badge-placeholder" style="width:${badgeWidth}px; min-width:${badgeWidth}px; max-width:${badgeWidth}px; flex-shrink:0; display:inline-block;"></span>
                ` : '');

                const sentence = this.formatWarmupStepSentence(step);

                return `
                    <div style="display:flex; align-items:baseline; gap:8px; padding: 6px 0; ${idx > 0 || topNotesHtml ? 'border-top: 1px solid rgba(255,255,255,0.05);' : ''} font-size:0.875rem; line-height:1.45; color:var(--text-primary);">
                        ${typeBadge}
                        <div style="flex:1;">
                            ${sentence}
                        </div>
                    </div>
                `;
            }).join('');
        } else if (!topNotesHtml) {
            if (typeof warmup === 'object' && Object.keys(warmup).length === 0) {
                return '';
            }
            stepsHtml = `<div class="text-sm text-muted">${this.escapeHTML(JSON.stringify(warmup))}</div>`;
        }

        return `
            <div class="glass-panel" style="padding: 14px 16px; margin-bottom: 12px; border-left: 3px solid var(--accent-color);">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 6px;">
                    <div style="display:flex; align-items:center; gap:6px; font-weight:600; font-size:0.85rem; color:var(--text-primary); text-transform:uppercase; letter-spacing:0.5px;">
                        <span class="material-icons-round" style="color:var(--accent-color); font-size:1.15rem; vertical-align:middle;">whatshot</span>
                        <span>Warm-up</span>
                    </div>
                    ${totalTimeBadge}
                </div>
                ${topNotesHtml}
                <div class="flex-col">
                    ${stepsHtml}
                </div>
            </div>
        `;
    },

    // --- RENDERING ---

    formatRichField(value, label = null) {
        if (value === null || value === undefined) return '';

        if (label && String(label).trim().toLowerCase().replace(/[-_]/g, '') === 'warmup') {
            return this.formatWarmupHTML(value);
        }

        const safeLabel = this.escapeHTML(label);
        let labelHtml = safeLabel ? `<strong>${safeLabel}:</strong> ` : '';
        let headerHtml = safeLabel ? `<div style="font-weight:600; font-size:0.85rem; color:var(--text-primary); margin-top:8px;">${safeLabel}</div>` : '';

        if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
            const safeValue = this.escapeHTML(String(value));
            return `<div class="text-sm text-muted mt-1">${labelHtml}${safeValue}</div>`;
        }

        if (Array.isArray(value)) {
            if (value.length === 0) return '';
            let html = headerHtml + `<ul class="text-sm text-muted mt-1" style="list-style-type: disc; padding-left: 20px; margin-bottom: 8px;">`;
            value.forEach(item => {
                let formattedItem = this.formatRichField(item);
                if (typeof item === 'string' || typeof item === 'number' || typeof item === 'boolean') {
                    formattedItem = formattedItem.replace(/^<div[^>]*>/, '').replace(/<\/div>$/, '');
                }
                html += `<li>${formattedItem}</li>`;
            });
            html += `</ul>`;
            return html;
        }

        if (typeof value === 'object') {
            const keys = Object.keys(value);
            if (keys.length === 0) return '';
            let html = headerHtml + `<div class="text-sm text-muted mt-1" style="margin-bottom: 8px; padding-left: 8px; border-left: 2px solid var(--border-color);">`;
            keys.forEach(key => {
                html += this.formatRichField(value[key], key);
            });
            html += `</div>`;
            return html;
        }

        return '';
    },

    dismissOnboarding() {
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem('gof_onboarding_dismissed', '1');
        }
        this.renderHome();
    },

    guidePreviousView: 'home',
    guideDemoWeight: 85,
    guideDemoBar: 20,
    guideDemoTimerSeconds: 90,
    guideDemoTimerInterval: null,
    guideDemoTimerRunning: false,
    guideSpotlights: {
        'plate-calc': {
            title: 'Plate Calculator',
            desc: 'Bepaal makkelijk welke schijven je nodig hebt.',
            bullets: [
                '<strong>Automatische detectie:</strong> Verschijnt vanzelf bij alle halter-oefeningen zoals Bench Press, Squat, Deadlift, Overhead Press en RDL.',
                '<strong>Keuze uit stangen:</strong> Ondersteunt standaard 20 kg Olympische stangen, 15 kg stangen en 10 kg EZ-bars.',
                '<strong>Kleurgecodeerde schijven:</strong> Officiële Olympische kleuren: 25 kg (rood), 20 kg (blauw), 15 kg (geel), 10 kg (groen), 5 kg (wit), 2.5 kg (donkergrijs) en 1.25 kg (lichtgrijs).'
            ]
        },
        'timer': {
            title: 'Rusttimer',
            desc: 'Houdt automatisch je rusttijd bij tussen sets.',
            bullets: [
                '<strong>Start vanzelf:</strong> Zodra je een set afvinkt, begint de rusttijd die hoort bij de oefening (bijv. 90 seconden).',
                '<strong>Snelle knoppen:</strong> Druk op -15s als je haast hebt, +30s als je een zware set deed, of Skip om direct door te gaan.',
                '<strong>Haptische trilling:</strong> Je telefoon trilt zachtjes zodra je rusttijd voorbij is.'
            ]
        },
        'swap': {
            title: 'Oefening Wisselen',
            desc: 'Vervang een oefening wanneer een apparaat in gebruik is.',
            bullets: [
                '<strong>Slimme alternatieven:</strong> Tik op "Wissel" om direct een lijst te openen met oefeningen die dezelfde spiergroep trainen.',
                '<strong>Behoud van sets &amp; gewichten:</strong> Je actieve trainingsopbouw blijft intact.',
                '<strong>Filters:</strong> Zoek en filter ook op materiaal (zoals dumbbells, kabels of lichaamsgewicht).'
            ]
        },
        'note': {
            title: 'Sticky Notes',
            desc: 'Sla instellingen per oefening op en zie ze bij elke sessie direct terug.',
            bullets: [
                '<strong>Direct bewerken:</strong> Tik op "Notitie" of klik op een bestaande notitiestrip om hem aan te passen.',
                '<strong>Permanent bewaard:</strong> De notitie blijft gekoppeld aan de oefening en komt bij elke volgende training automatisch terug.',
                '<strong>Voorbeelden:</strong> Ideaal voor "Stoelhoogte stand 4" of "Incline stand 2".'
            ]
        },
        'overload': {
            title: 'Progressive Overload',
            desc: 'Automatisch advies op basis van je vorige prestaties.',
            bullets: [
                '<strong>Vorige sessie analyse:</strong> De app kijkt wat je de vorige keer hebt gelogd.',
                '<strong>Automatische suggestie:</strong> Haalde je overal het maximale aantal herhalingen? Dan stelt de app voor om het gewicht te verhogen.'
            ]
        },
        'hold': {
            title: 'Hold Timer',
            desc: 'Tijdregistratie voor isometrische oefeningen zoals planks en wall-sits.',
            bullets: [
                '<strong>Startvertraging:</strong> Kies voor 1, 2, 3 of 5 seconden vertraging zodat je eerst rustig kunt gaan liggen.',
                '<strong>De stopwatch:</strong> kleurt geel als je binnen 10s van je record bent, en groen zodra je je record breekt!',
                '<strong>Stop &amp; Auto-fill:</strong> Tik op Stop en de behaalde seconden worden automatisch in je set ingevuld.'
            ]
        },
        'reorder': {
            title: 'Volgorde Verschuiven &amp; Verwijderen',
            desc: 'Pas de volgorde van je oefeningen tijdens de training aan.',
            bullets: [
                '<strong>Pijltjes omhoog/omlaag:</strong> Verplaats een oefening naar later in de training als het apparaat bezet is.',
                '<strong>Verwijderen:</strong> Verwijder een oefening uit de huidige sessie zonder je vaste schema aan te tasten.',
                '<strong>Oefening toevoegen (+):</strong> Voeg onderaan eenvoudig een extra oefening toe aan je training.'
            ]
        },
        'recap': {
            title: 'Workout Recap',
            desc: 'Overzicht van je trainingsresultaten bij het afronden.',
            bullets: [
                '<strong>Totaal Tonnage:</strong> Zie hoeveel kilo je in totaal hebt getild.',
                '<strong>PR Overzicht:</strong> Alle persoonlijke records en overloads overzichtelijk onder elkaar.',
                '<strong>Historie:</strong> Wordt direct opgeslagen en is terug te vinden in je trainingslogboek.'
            ]
        }
    },

    openSessionGuide(sourceView = 'home') {
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem('gof_session_guide_viewed', '1');
        }
        this.guidePreviousView = sourceView || this.currentView || 'home';
        const modal = document.getElementById('modal-session-guide');
        if (modal) modal.classList.remove('hidden');

        this.navigate('guide');
        try {
            if (typeof window !== 'undefined' && typeof window.scrollTo === 'function' && typeof process === 'undefined') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        } catch (e) {}
        if (document.getElementById('home-onboarding-container')) {
            this.renderHomeOnboarding();
        }
    },

    closeSessionGuide() {
        if (this.guideDemoTimerInterval) {
            clearInterval(this.guideDemoTimerInterval);
            this.guideDemoTimerInterval = null;
            this.guideDemoTimerRunning = false;
        }
        const modal = document.getElementById('modal-session-guide');
        if (modal) modal.classList.add('hidden');

        const targetView = this.guidePreviousView || (this.activeWorkoutSession ? 'workout' : 'home');
        this.navigate(targetView);
        if (targetView === 'home' && document.getElementById('home-onboarding-container')) {
            this.renderHomeOnboarding();
        }
    },

    showSessionGuideModal(sourceView = 'home') {
        this.openSessionGuide(sourceView);
    },

    hideSessionGuideModal() {
        this.closeSessionGuide();
    },

    initSessionGuide() {
        this.filterGuideCategory('all');
        this.showGuideSpotlight('plate-calc');
        this.calcGuideDemoPlates();
        this.renderGuideDemoTimer();
    },

    showGuideSpotlight(key, triggerBtn = null) {
        const data = (this.guideSpotlights && this.guideSpotlights[key]) || (this.guideSpotlights && this.guideSpotlights['plate-calc']);
        if (!data) return;

        const titleEl = document.getElementById('guide-spotlight-title');
        const descEl = document.getElementById('guide-spotlight-desc');
        const bulletsEl = document.getElementById('guide-spotlight-bullets');

        if (titleEl) titleEl.innerHTML = data.title;
        if (descEl) descEl.innerHTML = data.desc;
        if (bulletsEl) {
            bulletsEl.innerHTML = data.bullets.map(b => `
                <li style="margin-bottom: 8px; line-height: 1.45; font-size: 0.88rem; color: var(--text-primary);">
                    ${b}
                </li>
            `).join('');
        }

        document.querySelectorAll('.guide-spot-pill').forEach(btn => {
            btn.classList.remove('active');
        });
        if (triggerBtn) {
            triggerBtn.classList.add('active');
        } else {
            const matchBtn = Array.from(document.querySelectorAll('.guide-spot-pill')).find(b => {
                const onclickAttr = b.getAttribute('onclick') || '';
                return onclickAttr.includes(`'${key}'`);
            });
            if (matchBtn) matchBtn.classList.add('active');
        }
    },

    filterGuideCategory(category) {
        document.querySelectorAll('.guide-cat-btn').forEach(btn => {
            const btnCat = btn.getAttribute('data-cat');
            if (btnCat === category) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        const cards = document.querySelectorAll('#guide-feature-cards .guide-feature-card');
        cards.forEach(card => {
            const cat = card.getAttribute('data-category');
            if (category === 'all' || cat === category) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    },

    setGuideDemoWeight(kg) {
        this.guideDemoWeight = kg;
        const input = document.getElementById('guide-plate-input');
        if (input) input.value = kg;
        this.calcGuideDemoPlates();
    },

    setGuideDemoBar(kg) {
        this.guideDemoBar = kg;
        ['20', '15', '10'].forEach(b => {
            const btn = document.getElementById(`guide-bar-${b}`);
            if (btn) {
                if (parseInt(b, 10) === kg) {
                    btn.className = 'btn-primary';
                } else {
                    btn.className = 'btn-secondary';
                }
            }
        });
        this.calcGuideDemoPlates();
    },

    calcGuideDemoPlates() {
        const input = document.getElementById('guide-plate-input');
        const total = Math.max(0, parseFloat(input ? input.value : this.guideDemoWeight) || 0);
        const barWeight = this.guideDemoBar || 20;
        const net = Math.max(0, total - barWeight);
        const perSide = Math.round((net / 2) * 100) / 100;

        const perSideEl = document.getElementById('guide-plates-perside-text');
        if (perSideEl) perSideEl.textContent = `${perSide} kg / kant`;

        const container = document.getElementById('guide-plates-badges-row');
        if (!container) return;
        container.innerHTML = '';

        if (perSide <= 0) {
            container.innerHTML = `<span class="text-xs text-muted" style="font-style: italic;">Alleen de lege stang (${barWeight} kg)</span>`;
            return;
        }

        const OLYMPIC_PLATES = [
            { weight: 25, cls: 'plate-badge-25', label: '25' },
            { weight: 20, cls: 'plate-badge-20', label: '20' },
            { weight: 15, cls: 'plate-badge-15', label: '15' },
            { weight: 10, cls: 'plate-badge-10', label: '10' },
            { weight: 5,  cls: 'plate-badge-5',  label: '5' },
            { weight: 2.5, cls: 'plate-badge-2_5', label: '2.5' },
            { weight: 1.25, cls: 'plate-badge-1_25', label: '1.25' }
        ];

        let rem = perSide;
        const plateList = [];
        for (const p of OLYMPIC_PLATES) {
            const count = Math.floor((rem + 0.001) / p.weight);
            if (count > 0) {
                for (let i = 0; i < count; i++) {
                    plateList.push(p);
                }
                rem = Math.round((rem - count * p.weight) * 100) / 100;
            }
        }

        if (plateList.length === 0) {
            container.innerHTML = '<span class="text-xs text-muted" style="font-style: italic;">Geen passende schijven</span>';
            return;
        }

        plateList.forEach(p => {
            const badge = document.createElement('span');
            badge.className = `status-badge ${p.cls}`;
            badge.style.padding = '3px 8px';
            badge.style.fontWeight = '700';
            badge.style.fontFamily = 'monospace';
            badge.style.fontSize = '0.78rem';
            badge.textContent = `${p.label}kg`;
            container.appendChild(badge);
        });
    },

    renderGuideDemoTimer() {
        const displayEl = document.getElementById('guide-timer-display');
        if (!displayEl) return;
        const totalSec = Math.max(0, this.guideDemoTimerSeconds ?? 90);
        const mins = Math.floor(totalSec / 60);
        const secs = totalSec % 60;
        displayEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    },

    toggleGuideDemoTimer() {
        const btn = document.getElementById('btn-guide-timer-toggle');
        const statusEl = document.getElementById('guide-timer-status');

        if (this.guideDemoTimerInterval) {
            clearInterval(this.guideDemoTimerInterval);
            this.guideDemoTimerInterval = null;
            this.guideDemoTimerRunning = false;
            if (btn) btn.textContent = 'Hervat';
            if (statusEl) statusEl.textContent = 'Gepauzeerd';
        } else {
            if ((this.guideDemoTimerSeconds ?? 90) <= 0) {
                this.guideDemoTimerSeconds = 90;
            }
            this.guideDemoTimerRunning = true;
            if (btn) btn.textContent = 'Pauzeer';
            if (statusEl) statusEl.textContent = 'Rusttijd loopt...';

            this.guideDemoTimerInterval = setInterval(() => {
                if ((this.guideDemoTimerSeconds ?? 90) > 0) {
                    this.guideDemoTimerSeconds--;
                    this.renderGuideDemoTimer();
                } else {
                    clearInterval(this.guideDemoTimerInterval);
                    this.guideDemoTimerInterval = null;
                    this.guideDemoTimerRunning = false;
                    if (btn) btn.textContent = 'Start';
                    if (statusEl) statusEl.textContent = '⚡ Tijd voor je volgende set!';
                }
            }, 1000);
        }
    },

    adjustGuideDemoTimer(secondsDelta) {
        this.guideDemoTimerSeconds = Math.max(0, (this.guideDemoTimerSeconds ?? 90) + secondsDelta);
        this.renderGuideDemoTimer();
    },

    resetGuideDemoTimer() {
        if (this.guideDemoTimerInterval) {
            clearInterval(this.guideDemoTimerInterval);
            this.guideDemoTimerInterval = null;
            this.guideDemoTimerRunning = false;
        }
        this.guideDemoTimerSeconds = 90;
        this.renderGuideDemoTimer();
        const btn = document.getElementById('btn-guide-timer-toggle');
        const statusEl = document.getElementById('guide-timer-status');
        if (btn) btn.textContent = 'Start';
        if (statusEl) statusEl.textContent = 'Start zodra je een set afvinkt';
    },

    renderHomeOnboarding() {
        const container = document.getElementById('home-onboarding-container');
        if (!container) return;

        const isDismissed = (typeof localStorage !== 'undefined' && localStorage.getItem('gof_onboarding_dismissed') === '1');
        const hasLogs = store.logs && store.logs.length > 0;
        const isSyncUser = (typeof localStorage !== 'undefined' && localStorage.getItem('sync_enabled') === '1');
        const hasPlans = store.plans && store.plans.length > 0;

        // Bestaande actieve gebruikers of gebruikers die de gids gesloten hebben zien niets
        if (isDismissed || hasLogs) {
            container.innerHTML = '';
            container.classList.add('hidden');
            return;
        }

        // Terugkerende cloud-sync gebruiker wiens sessie verlopen is of nog moet syncen
        if (isSyncUser && !hasPlans) {
            container.classList.remove('hidden');
            container.innerHTML = `
                <div class="glass-panel mb-4" style="border: 1px solid var(--accent-color); padding: 14px 16px; background: rgba(37, 99, 235, 0.08);">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                        <div style="display:flex; align-items:center; gap:10px;">
                            <span class="material-icons-round text-accent" style="font-size:1.5rem;">cloud_sync</span>
                            <div>
                                <div style="font-weight:600; font-size:0.95rem; color:var(--text-primary);">Welkom terug!</div>
                                <div class="text-sm text-muted">Log in met Google om je schema's en trainingen te synchroniseren.</div>
                            </div>
                        </div>
                        <button class="btn-primary" style="padding:6px 12px; font-size:0.85rem; white-space:nowrap;" onclick="if(typeof CloudSync !== 'undefined') CloudSync.signIn();">
                            Inloggen
                        </button>
                    </div>
                </div>
            `;
            return;
        }

        // Nieuwe gebruiker: toon de duidelijke 4-stappen New User Journey met de Sessie Gids als detail-stap
        const activePlan = store.getActivePlan();
        const step1Done = hasPlans;
        const isGuideViewed = (typeof localStorage !== 'undefined' && localStorage.getItem('gof_session_guide_viewed') === '1');
        const step2Done = isGuideViewed;
        const step3Done = hasLogs;
        const step4Done = hasLogs;

        container.classList.remove('hidden');
        container.innerHTML = `
            <div class="glass-panel mb-4 onboarding-card" style="border: 1px solid var(--border-color); padding: 16px; position: relative;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; margin-bottom: 14px;">
                    <p style="margin: 0; font-size: 0.95rem; line-height: 1.45; color: var(--text-primary); font-weight: 500; flex: 1;">
                        Kies een schema, log eenvoudig je gewichten en herhalingen, en train op basis van slim spierherstel.
                    </p>
                    <button class="icon-btn" onclick="app.dismissOnboarding()" title="Verberg introductie" aria-label="Verberg introductie" style="width: 28px; height: 28px; min-width: 28px; padding: 0; color: var(--text-muted);">
                        <span class="material-icons-round" style="font-size: 1.15rem;">close</span>
                    </button>
                </div>

                <div class="onboarding-steps flex-col gap-3">
                    <!-- Stap 1: Schema kiezen -->
                    <div class="onboarding-step ${step1Done ? 'done' : 'active'}" style="display: flex; align-items: flex-start; gap: 10px; background: rgba(0,0,0,0.02); padding: 10px 12px; border-radius: 10px; border: 1px solid ${step1Done ? 'rgba(52, 211, 153, 0.2)' : 'var(--border-color)'};">
                        <span class="material-icons-round" style="font-size: 1.25rem; color: ${step1Done ? 'var(--status-green)' : 'var(--accent-color)'}; flex-shrink: 0; margin-top: 1px;">
                            ${step1Done ? 'check_circle' : 'looks_one'}
                        </span>
                        <div style="flex: 1; min-width: 0;">
                            <div style="font-weight: 600; font-size: 0.88rem; color: var(--text-primary); display: flex; justify-content: space-between; align-items: center; gap: 6px;">
                                <span>Kies je schema</span>
                                ${step1Done ? '<span class="status-badge green" style="padding: 1px 6px; font-size: 0.65rem;">Actief</span>' : ''}
                            </div>
                            <div class="text-sm text-muted" style="font-size: 0.8rem; margin-top: 2px;">
                                ${step1Done ? `Gekozen: <strong>${this.escapeHTML(activePlan ? activePlan.name : store.plans[0].name)}</strong>` : 'Selecteer een startschema uit de bibliotheek of start direct met de beginnersmix.'}
                            </div>
                            ${!step1Done ? `
                                <div style="margin-top: 8px; display: flex; gap: 8px; flex-wrap: wrap;">
                                    <button class="btn-primary" style="padding: 5px 12px; font-size: 0.8rem;" onclick="app.loadPresetPlan('preset_beginner_gym_mix', false);">
                                        ⚡ Kies Beginnersmix
                                    </button>
                                    <button class="btn-secondary" style="padding: 5px 12px; font-size: 0.8rem;" onclick="app.navigate('plans');">
                                        Bekijk alle schema's
                                    </button>
                                </div>
                            ` : ''}
                        </div>
                    </div>

                    <!-- Stap 2: Bekijk de Sessie Gids (Extra Detail Stap) -->
                    <div class="onboarding-step ${step2Done ? 'done' : 'active'}" style="display: flex; align-items: flex-start; gap: 10px; background: rgba(0,0,0,0.02); padding: 10px 12px; border-radius: 10px; border: 1px solid ${step2Done ? 'rgba(52, 211, 153, 0.2)' : 'var(--border-color)'};">
                        <span class="material-icons-round" style="font-size: 1.25rem; color: ${step2Done ? 'var(--status-green)' : 'var(--accent-color)'}; flex-shrink: 0; margin-top: 1px;">
                            ${step2Done ? 'check_circle' : 'looks_two'}
                        </span>
                        <div style="flex: 1; min-width: 0;">
                            <div style="font-weight: 600; font-size: 0.88rem; color: var(--text-primary); display: flex; justify-content: space-between; align-items: center; gap: 6px;">
                                <span>Bekijk hoe een sessie werkt</span>
                                ${step2Done ? '<span class="status-badge green" style="padding: 1px 6px; font-size: 0.65rem;">Gelezen</span>' : ''}
                            </div>
                            <div class="text-sm text-muted" style="font-size: 0.8rem; margin-top: 2px;">
                                Handige functies tijdens je training: sets loggen, rusttimers, Plate Calculator en oefeningen wisselen.
                            </div>
                            <div style="margin-top: 8px;">
                                <button class="btn-secondary" style="padding: 5px 12px; font-size: 0.8rem; display: inline-flex; align-items: center; gap: 6px;" onclick="app.openSessionGuide('home');">
                                    <span class="material-icons-round" style="font-size: 1rem;">menu_book</span>
                                    <span>${step2Done ? 'Gids opnieuw bekijken' : 'Open Sessie Gids'}</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Stap 3: Doe je eerste training -->
                    <div class="onboarding-step ${step3Done ? 'done' : (step1Done ? 'active' : 'pending')}" style="display: flex; align-items: flex-start; gap: 10px; background: rgba(0,0,0,0.02); padding: 10px 12px; border-radius: 10px; border: 1px solid ${step3Done ? 'rgba(52, 211, 153, 0.2)' : 'var(--border-color)'}; ${!step1Done ? 'opacity: 0.6;' : ''}">
                        <span class="material-icons-round" style="font-size: 1.25rem; color: ${step3Done ? 'var(--status-green)' : (step1Done ? 'var(--accent-color)' : 'var(--text-muted)')}; flex-shrink: 0; margin-top: 1px;">
                            ${step3Done ? 'check_circle' : 'looks_3'}
                        </span>
                        <div style="flex: 1; min-width: 0;">
                            <div style="font-weight: 600; font-size: 0.88rem; color: var(--text-primary);">
                                Doe je eerste training
                            </div>
                            <div class="text-sm text-muted" style="font-size: 0.8rem; margin-top: 2px;">
                                ${step3Done ? 'Eerste sessie succesvol afgerond! 🎉' : 'Tik hieronder op Start Nu en vul na elke set je gewicht en herhalingen in.'}
                            </div>
                        </div>
                    </div>

                    <!-- Stap 4: Volg je herstel & progressie -->
                    <div class="onboarding-step ${step4Done ? 'done' : 'pending'}" style="display: flex; align-items: flex-start; gap: 10px; background: rgba(0,0,0,0.02); padding: 10px 12px; border-radius: 10px; border: 1px solid var(--border-color); ${!step3Done ? 'opacity: 0.6;' : ''}">
                        <span class="material-icons-round" style="font-size: 1.25rem; color: ${step4Done ? 'var(--status-green)' : 'var(--text-muted)'}; flex-shrink: 0; margin-top: 1px;">
                            ${step4Done ? 'check_circle' : 'looks_4'}
                        </span>
                        <div style="flex: 1; min-width: 0;">
                            <div style="font-weight: 600; font-size: 0.88rem; color: var(--text-primary);">
                                Volg je herstel &amp; progressie
                            </div>
                            <div class="text-sm text-muted" style="font-size: 0.8rem; margin-top: 2px;">
                                ${step4Done ? 'Bekijk het stoplicht bovenaan voor je hersteltijd of check het tabblad Statistieken.' : 'Het stoplicht berekent na je training automatisch wanneer je spieren klaar zijn voor de volgende sessie.'}
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Terugkerende gebruiker escape-hatch -->
                ${(!hasPlans && !hasLogs) ? `
                    <div style="margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px; font-size: 0.78rem;" class="text-muted">
                        <span>Al eerder GoFitness gebruikt?</span>
                        <div style="display: flex; gap: 10px;">
                            <button type="button" style="background: none; border: none; padding: 0; color: var(--accent-color); font-size: inherit; cursor: pointer; text-decoration: underline;" onclick="if(typeof CloudSync !== 'undefined') CloudSync.signIn();">
                                Log in met Google Drive
                            </button>
                            <span>•</span>
                            <button type="button" style="background: none; border: none; padding: 0; color: var(--accent-color); font-size: inherit; cursor: pointer; text-decoration: underline;" onclick="document.getElementById('restore-file').click();">
                                Herstel backup
                            </button>
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
    },

    isHomeSessionPreviewOpen: false,
    isHomeAdaptDrawerOpen: false,

    toggleHomeAdaptDrawer() {
        this.isHomeAdaptDrawerOpen = !this.isHomeAdaptDrawerOpen;
        const drawer = document.getElementById('home-adapt-drawer');
        const btn = document.getElementById('btn-toggle-home-adapt');
        const icon = document.getElementById('home-adapt-toggle-icon');
        if (drawer) {
            drawer.classList.toggle('hidden', !this.isHomeAdaptDrawerOpen);
        }
        if (btn) {
            btn.classList.toggle('active', this.isHomeAdaptDrawerOpen);
            btn.setAttribute('aria-expanded', this.isHomeAdaptDrawerOpen ? 'true' : 'false');
        }
        if (icon) {
            icon.textContent = this.isHomeAdaptDrawerOpen ? 'expand_less' : 'expand_more';
        }
    },

    toggleHomeSessionPreview() {
        this.isHomeSessionPreviewOpen = !this.isHomeSessionPreviewOpen;
        const listEl = document.getElementById('home-snapshot-list');
        const btnEl = document.getElementById('btn-toggle-session-snapshot');
        const arrowEl = document.getElementById('home-snapshot-arrow');
        const toggleLabelEl = document.getElementById('home-snapshot-toggle-label');
        if (listEl) {
            listEl.classList.toggle('hidden', !this.isHomeSessionPreviewOpen);
        }
        if (btnEl) {
            btnEl.setAttribute('aria-expanded', this.isHomeSessionPreviewOpen ? 'true' : 'false');
        }
        if (arrowEl) {
            arrowEl.textContent = this.isHomeSessionPreviewOpen ? 'expand_less' : 'expand_more';
        }
        if (toggleLabelEl) {
            toggleLabelEl.innerHTML = this.isHomeSessionPreviewOpen
                ? 'Inklappen <span class="material-icons-round" style="font-size:16px; vertical-align:middle;" aria-hidden="true">expand_less</span>'
                : 'Oefeningen <span class="material-icons-round" style="font-size:16px; vertical-align:middle;" aria-hidden="true">expand_more</span>';
        }
    },

    renderHomeSessionSnapshot(session) {
        const snapshotEl = document.getElementById('home-session-snapshot');
        const btnEl = document.getElementById('btn-toggle-session-snapshot');
        const metaEl = document.getElementById('home-snapshot-meta');
        const toggleLabelEl = document.getElementById('home-snapshot-toggle-label');
        const listEl = document.getElementById('home-snapshot-list');
        if (!snapshotEl) return;

        const exercises = (session && Array.isArray(session.exercises)) ? session.exercises.filter(Boolean) : [];
        if (exercises.length === 0) {
            snapshotEl.classList.add('hidden');
            if (listEl) {
                listEl.innerHTML = '';
                listEl.classList.add('hidden');
            }
            return;
        }

        snapshotEl.classList.remove('hidden');

        const exCount = exercises.length;
        let estMins = Number(session.estimatedMinutes || session.durationMinutes) || 0;
        if (!(estMins > 0)) {
            const totalSets = exercises.reduce((sum, ex) => sum + (parseInt(ex && ex.sets, 10) || 3), 0);
            const warmupMins = session.warmup ? 5 : 0;
            estMins = Math.max(15, Math.round((totalSets * 2.2 + warmupMins) / 5) * 5);
        }

        const uniqueMuscles = [];
        exercises.forEach(ex => {
            let label = this.getExerciseMuscleLabel ? this.getExerciseMuscleLabel(ex) : '';
            if (!label && ex && ex.name && this.guessMuscleGroupsFromName) {
                const guessed = this.guessMuscleGroupsFromName(ex.name);
                if (guessed && guessed.length > 0 && this.getExerciseMuscleLabel) {
                    label = this.getExerciseMuscleLabel({ muscleGroups: guessed });
                }
            }
            if (label && !uniqueMuscles.includes(label)) {
                uniqueMuscles.push(label);
            }
        });

        const exCountText = `${exCount} ${exCount === 1 ? 'oefening' : 'oefeningen'}`;
        const durationText = `~${estMins} min`;
        const musclesText = uniqueMuscles.slice(0, 4).join(', ');

        if (metaEl) {
            if (btnEl && btnEl.contains(metaEl)) {
                // Legacy / Unit test DOM format where button wraps meta span
                const parts = [exCountText];
                if (musclesText) parts.push(musclesText);
                parts.push(durationText);
                metaEl.textContent = parts.join(' • ');
            } else {
                // GOF-70: Metadata regel (spiergroepen + geschatte tijd achteraan) + uitklapbare oefeningenknop zonder dubbele teller of halter-icoon
                metaEl.innerHTML = `
                    <div class="home-snapshot-meta-line">
                        ${musclesText ? `<span class="chip-pill">${this.escapeHTML(musclesText)}</span> • ` : ''}<span class="chip-pill">${durationText}</span>
                    </div>
                    <button type="button" id="btn-toggle-session-snapshot" class="chip-pill-interactive home-exercises-toggle-btn" onclick="app.toggleHomeSessionPreview()" aria-expanded="${this.isHomeSessionPreviewOpen ? 'true' : 'false'}" title="Klik om oefeningen te bekijken of verbergen">
                        <span id="home-snapshot-count">${exCountText}</span>
                        <span class="material-icons-round chip-arrow" id="home-snapshot-arrow" style="font-size:16px;" aria-hidden="true">${this.isHomeSessionPreviewOpen ? 'expand_less' : 'expand_more'}</span>
                    </button>
                `;
            }
        }

        if (listEl) {
            listEl.innerHTML = '';
            exercises.forEach((ex, idx) => {
                const rawName = (ex && (ex.chosenVariation || ex.name)) ? String(ex.chosenVariation || ex.name) : 'Oefening';
                const sets = (ex && ex.sets) ? ex.sets : 3;
                let repPart = '';
                if (ex && ex.repsMin && ex.repsMax) repPart = `${ex.repsMin}-${ex.repsMax}`;
                else if (ex && ex.reps) repPart = String(ex.reps);
                else if (ex && ex.durationSecondsMin && ex.durationSecondsMax) repPart = `${ex.durationSecondsMin}-${ex.durationSecondsMax}s`;
                else if (ex && ex.durationSeconds) repPart = `${ex.durationSeconds}s`;
                else if (ex && ex.duration) repPart = String(ex.duration);
                const schemeText = repPart ? `${sets}×${repPart}` : `${sets} sets`;

                const row = document.createElement('div');
                row.className = 'home-snapshot-item';

                const nameSpan = document.createElement('span');
                nameSpan.className = 'home-snapshot-item-name';
                nameSpan.textContent = `${idx + 1}. ${rawName}`;

                const schemeSpan = document.createElement('span');
                schemeSpan.className = 'home-snapshot-item-scheme';
                schemeSpan.textContent = schemeText;

                row.appendChild(nameSpan);
                row.appendChild(schemeSpan);
                listEl.appendChild(row);
            });
            listEl.classList.toggle('hidden', !this.isHomeSessionPreviewOpen);
        }

        const currentBtnEl = document.getElementById('btn-toggle-session-snapshot');
        if (currentBtnEl) {
            currentBtnEl.setAttribute('aria-expanded', this.isHomeSessionPreviewOpen ? 'true' : 'false');
        }
        if (toggleLabelEl) {
            toggleLabelEl.innerHTML = this.isHomeSessionPreviewOpen
                ? 'Inklappen <span class="material-icons-round" style="font-size:16px; vertical-align:middle;" aria-hidden="true">expand_less</span>'
                : 'Oefeningen <span class="material-icons-round" style="font-size:16px; vertical-align:middle;" aria-hidden="true">expand_more</span>';
        }
    },

    renderHome() {
        const homeDateEl = document.getElementById('home-date');
        if (homeDateEl) {
            const dateOpt = { weekday: 'long', day: 'numeric', month: 'long' };
            homeDateEl.textContent = new Date().toLocaleDateString('nl-NL', dateOpt);
        }

        this.renderHomeOnboarding();

        const updateRecoveryBadge = (targetSession = null) => {
            const recStatus = this.getRecoveryStatus(targetSession);
            const suggestion = this.getSmartRecoverySuggestion ? this.getSmartRecoverySuggestion() : null;
            const badge = document.getElementById('recovery-status');
            if (badge) {
                const suggestionClass = suggestion ? ' has-suggestion' : '';
                const cellClass = badge.classList.contains('home-status-cell') ? ' home-status-cell' : '';
                badge.className = `status-badge ${recStatus.status}${suggestionClass}${cellClass}`;
                const iconEl = badge.querySelector('.status-badge-primary .material-icons-round') || badge.querySelector('.material-icons-round');
                if (iconEl) {
                    let icon = 'battery_charging_full';
                    if (recStatus.status === 'orange') icon = 'battery_3_bar';
                    if (recStatus.status === 'red') icon = 'battery_alert';
                    iconEl.textContent = icon;
                }
            }
            
            const recTextEl = document.getElementById('recovery-text');
            if (recTextEl) recTextEl.textContent = recStatus.text;

            const recHoursEl = document.getElementById('recovery-hours');
            if (recHoursEl) {
                if (recStatus.hoursSinceLast !== null && recStatus.hoursSinceLast !== undefined) {
                    const hours = Math.round(recStatus.hoursSinceLast);
                    const hoursText = hours < 1 ? '< 1u' : `${hours}u`;
                    recHoursEl.textContent = `${hoursText} geleden`;
                    recHoursEl.style.display = '';
                } else {
                    recHoursEl.textContent = '';
                    recHoursEl.style.display = 'none';
                }
            }

            const suggestionEl = document.getElementById('recovery-suggestion');
            const suggestionTextEl = document.getElementById('recovery-suggestion-text');
            if (suggestionEl) {
                if (suggestion) {
                    suggestionEl.classList.remove('hidden');
                    if (suggestionTextEl) {
                        suggestionTextEl.textContent = `Tijd voor: ${suggestion.title}`;
                    }
                    suggestionEl.setAttribute('aria-label', `Tijd voor: ${suggestion.title}. Klik voor toelichting.`);
                } else {
                    suggestionEl.classList.add('hidden');
                }
            }
        };

        updateRecoveryBadge();

        const btnStart = document.getElementById('btn-start-session');
        const pickerWrapper = document.getElementById('session-picker-wrapper');
        const sessionSelect = document.getElementById('home-session-select');
        const planNameEl = document.getElementById('home-plan-name');
        const cardTitleEl = document.getElementById('recommended-card-title');
        const heroTitleEl = document.getElementById('home-hero-session-title');
        const sessionNameEl = document.getElementById('recommended-session-name');
        const reasonEl = document.getElementById('recommended-reason');
        const quickAdaptBar = document.getElementById('home-quick-adapt-bar');
        const adaptToggleBtn = document.getElementById('btn-toggle-home-adapt');

        const setCardText = (title, name, reason) => {
            if (cardTitleEl) cardTitleEl.textContent = title;
            if (heroTitleEl) heroTitleEl.textContent = name;
            if (sessionNameEl) sessionNameEl.textContent = name;
            if (reasonEl) reasonEl.textContent = reason;
        };

        if (this.activeWorkout && this.activeWorkout.session) {
            if (pickerWrapper) pickerWrapper.classList.add('hidden');
            if (quickAdaptBar) quickAdaptBar.classList.add('hidden');
            if (adaptToggleBtn) adaptToggleBtn.classList.add('hidden');
            const choosePresetsBtn = document.getElementById('btn-home-presets');
            if (choosePresetsBtn) choosePresetsBtn.classList.add('hidden');

            const activePlan = store.getActivePlan();
            if (planNameEl) {
                planNameEl.textContent = (activePlan && activePlan.name) ? activePlan.name : "Vrije Training";
                planNameEl.classList.remove('hidden');
            }
            if (sessionNameEl) sessionNameEl.classList.remove('hidden');
            if (reasonEl) reasonEl.classList.remove('hidden');

            setCardText("Sessie in uitvoering", this.activeWorkout.session.name, "Je was al bezig met deze sessie. Pak hem weer op!");
            const activeSessionPreview = {
                ...this.activeWorkout.session,
                exercises: Array.isArray(this.activeWorkout.exercises) && this.activeWorkout.exercises.length > 0
                    ? this.activeWorkout.exercises
                    : (this.activeWorkout.session.exercises || [])
            };
            this.renderHomeSessionSnapshot(activeSessionPreview);
            if (btnStart) {
                btnStart.textContent = "Hervat Nu";
                btnStart.disabled = false;
                btnStart.onclick = () => this.openWorkoutView();
            }
        } else {
            const activePlan = store.getActivePlan();
            const recSession = this.getRecommendedSession();

            if (!activePlan && store.plans.length === 0) {
                if (pickerWrapper) pickerWrapper.classList.add('hidden');
                if (quickAdaptBar) quickAdaptBar.classList.add('hidden');
                if (adaptToggleBtn) adaptToggleBtn.classList.add('hidden');
                if (planNameEl) {
                    planNameEl.textContent = "Geen schema actief";
                    planNameEl.classList.remove('hidden');
                }
                if (sessionNameEl) sessionNameEl.classList.remove('hidden');
                if (reasonEl) reasonEl.classList.remove('hidden');

                setCardText(
                    "⚡ Direct Starten",
                    "Beginner Gym + Lichaamsgewicht Mix",
                    "Start direct met een 3-daagse Full Body beginnersschema (Full Body A & B) of kies een ander schema uit de preset bibliotheek."
                );
                const starterPreset = (typeof PRESET_PLANS !== 'undefined' && Array.isArray(PRESET_PLANS))
                    ? PRESET_PLANS.find(p => p.id === 'preset_beginner_gym_mix')
                    : null;
                const starterSession = (starterPreset && Array.isArray(starterPreset.sessions) && starterPreset.sessions.length > 0)
                    ? starterPreset.sessions[0]
                    : null;
                this.renderHomeSessionSnapshot(starterSession);
                if (btnStart) {
                    btnStart.textContent = "⚡ Start Beginnersschema";
                    btnStart.disabled = false;
                    btnStart.onclick = () => this.loadPresetPlan('preset_beginner_gym_mix', true);
                }
                let choosePresetsBtn = document.getElementById('btn-home-presets');
                if (!choosePresetsBtn && btnStart && btnStart.parentNode) {
                    choosePresetsBtn = document.createElement('button');
                    choosePresetsBtn.id = 'btn-home-presets';
                    choosePresetsBtn.className = 'btn-secondary mt-2 w-full';
                    choosePresetsBtn.innerHTML = '<span class="material-icons-round" style="font-size:1.1rem; vertical-align:middle; margin-right:4px;">auto_stories</span> Kies uit Preset Bibliotheek';
                    choosePresetsBtn.onclick = () => {
                        this.navigate('plans');
                        if (this.switchPlansSubTab) this.switchPlansSubTab('discover');
                        setTimeout(() => {
                            const pEl = document.getElementById('preset-plans-container');
                            if (pEl) pEl.scrollIntoView({ behavior: 'smooth' });
                        }, 100);
                    };
                    btnStart.parentNode.insertBefore(choosePresetsBtn, btnStart.nextSibling);
                } else if (choosePresetsBtn) {
                    choosePresetsBtn.classList.remove('hidden');
                }
            } else {
                const choosePresetsBtn = document.getElementById('btn-home-presets');
                if (choosePresetsBtn) choosePresetsBtn.classList.add('hidden');
                if (adaptToggleBtn) adaptToggleBtn.classList.remove('hidden');

                if (pickerWrapper && sessionSelect) {
                    pickerWrapper.classList.remove('hidden');
                    if (planNameEl) {
                        planNameEl.textContent = activePlan ? activePlan.name : "Schema";
                        planNameEl.classList.remove('hidden');
                    }

                    let optionsHtml = '';
                    if (activePlan && activePlan.sessions && activePlan.sessions.length > 0) {
                        optionsHtml += activePlan.sessions.map(s => {
                            const sId = s.id || s.sessionId;
                            const isRec = recSession && sId === (recSession.session.id || recSession.session.sessionId);
                            const label = isRec ? `${this.escapeHTML(s.name)} (Aanbevolen)` : this.escapeHTML(s.name);
                            return `<option value="${this.escapeHTML(sId)}"${isRec ? ' selected' : ''}>${label}</option>`;
                        }).join('');
                    }
                    optionsHtml += `<option value="custom_session"${(!activePlan || !activePlan.sessions || activePlan.sessions.length === 0) ? ' selected' : ''}>➕ Vrije Sessie</option>`;

                    sessionSelect.innerHTML = optionsHtml;

                    const updateCardForSelectedSession = () => {
                        const chosenVal = sessionSelect.value;
                        if (chosenVal === 'custom_session') {
                            updateRecoveryBadge(null);
                            setCardText("Vrije Sessie", "Vrije Sessie", "Start een blanco training zonder vaste oefeningen. Voeg tijdens het trainen oefeningen toe.");
                            if (sessionNameEl) sessionNameEl.classList.add('hidden');
                            if (reasonEl) reasonEl.classList.add('hidden');
                            this.renderHomeSessionSnapshot(null);
                            if (btnStart) {
                                btnStart.textContent = "Start Vrije Sessie";
                                btnStart.disabled = false;
                                btnStart.onclick = () => this.startCustomWorkout();
                            }
                            const bar = document.getElementById('home-quick-adapt-bar');
                            if (bar) bar.classList.add('hidden');
                        } else if (activePlan) {
                            const chosenSession = activePlan.sessions.find(s => (s.id || s.sessionId) === chosenVal);
                            if (!chosenSession) return;
                            updateRecoveryBadge(chosenSession);
                            const isRecChoice = recSession && (chosenSession.id || chosenSession.sessionId) === (recSession.session.id || recSession.session.sessionId);
                            setCardText(
                                isRecChoice ? "Aanbevolen Sessie" : "Gekozen Sessie",
                                chosenSession.name,
                                isRecChoice ? recSession.reason : `Handmatig gekozen uit schema (${activePlan.name}).`
                            );
                            if (sessionNameEl) sessionNameEl.classList.add('hidden');
                            if (reasonEl) reasonEl.classList.add('hidden');
                            this.renderHomeSessionSnapshot(chosenSession);
                            if (btnStart) {
                                btnStart.textContent = "Start Nu";
                                btnStart.disabled = false;
                                btnStart.onclick = () => this.startWorkout(chosenSession, activePlan);
                            }

                            let bar = document.getElementById('home-quick-adapt-bar');
                            if (!bar && btnStart && btnStart.parentNode) {
                                bar = document.createElement('div');
                                bar.id = 'home-quick-adapt-bar';
                                bar.className = 'quick-adapt-bar';
                                bar.innerHTML = `
                                    <button class="quick-adapt-btn" onclick="app.quickConvertAndStartSession('home')" title="Vervang apparaten automatisch door thuis-geschikte oefeningen">
                                        <span class="material-icons-round" style="font-size:1rem; color:#60a5fa;" aria-hidden="true">home</span> Thuis omzetten
                                    </button>
                                    <button class="quick-adapt-btn" onclick="app.quickConvertAndStartSession('axial')" title="Vervang zware rugbelasting automatisch door rugsparende alternatieven">
                                        <span class="material-icons-round" style="font-size:1rem; color:#34d399;" aria-hidden="true">shield</span> Rug ontlasten
                                    </button>
                                `;
                                btnStart.parentNode.insertBefore(bar, btnStart.nextSibling);
                            } else if (bar) {
                                bar.classList.remove('hidden');
                            }
                        }
                    };

                    sessionSelect.onchange = updateCardForSelectedSession;
                    updateCardForSelectedSession();
                } else {
                    setCardText("Vrije Sessie", "Vrije Sessie", "Start een blanco training zonder vaste oefeningen.");
                    this.renderHomeSessionSnapshot(recSession ? recSession.session : null);
                    if (btnStart) {
                        btnStart.textContent = "Start Vrije Sessie";
                        btnStart.disabled = false;
                        btnStart.onclick = () => this.startCustomWorkout();
                    }
                    const bar = document.getElementById('home-quick-adapt-bar');
                    if (bar) bar.classList.add('hidden');
                }
            }
        }

        // Stats & Geïntegreerde Status-kaart (GOF-70)
        const statCompletedEl = document.getElementById('stat-completed');
        if (statCompletedEl) statCompletedEl.textContent = store.logs.length;
        const statStreakEl = document.getElementById('stat-streak');
        if (statStreakEl) statStreakEl.textContent = this.calculateStreak();

        // Target sessions per week progress
        const plan = store.getActivePlan();
        const targetSessions = plan ? ((plan.schedule && plan.schedule.targetSessionsPerWeek) ? plan.schedule.targetSessionsPerWeek : plan.targetSessionsPerWeek) : null;
        const weeklyDisplayEl = document.getElementById('home-weekly-display');
        const weeklyLabelEl = document.getElementById('home-weekly-label');
        let existingProgress = document.getElementById('home-weekly-progress');
        if (plan && targetSessions) {
            const oneWeekAgo = new Date();
            oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
            const oneWeekAgoStr = oneWeekAgo.toISOString();
            const recentLogsCount = store.logs.filter(l => l.date > oneWeekAgoStr && this.isLogForPlan(l, plan)).length;

            const progressText = `${recentLogsCount}/${targetSessions} sessies deze week`;

            if (weeklyDisplayEl && weeklyLabelEl) {
                const safeRecentLogsCount = Number.isFinite(Number(recentLogsCount)) ? Number(recentLogsCount) : 0;
                const safeTargetSessions = Number.isFinite(Number(targetSessions)) ? Number(targetSessions) : 0;
                const safeTotalLogs = Number.isFinite(Number(store.logs.length)) ? Number(store.logs.length) : 0;

                weeklyDisplayEl.textContent = `${safeRecentLogsCount} / ${safeTargetSessions} sessies `;
                const hiddenCompletedEl = document.createElement('span');
                hiddenCompletedEl.id = 'stat-completed';
                hiddenCompletedEl.style.display = 'none';
                hiddenCompletedEl.textContent = String(safeTotalLogs);
                weeklyDisplayEl.appendChild(hiddenCompletedEl);

                weeklyLabelEl.textContent = `Weekdoel • ${safeTotalLogs} tot.`;
            }

            // Legacy fallback if .stats-mini is present in unit test DOM
            const statsMini = document.querySelector('.stats-mini');
            if (statsMini) {
                if (!existingProgress) {
                    existingProgress = document.createElement('div');
                    existingProgress.id = 'home-weekly-progress';
                    existingProgress.style.gridColumn = '1 / -1';
                    statsMini.appendChild(existingProgress);
                }
                existingProgress.innerHTML = `<div class="glass-panel text-center text-sm" style="padding: 8px;"><strong>Doel:</strong> ${this.escapeHTML(progressText)}</div>`;
            }
        } else {
            if (weeklyDisplayEl && weeklyLabelEl) {
                weeklyDisplayEl.innerHTML = `<span id="stat-completed">${store.logs.length}</span> sessies`;
                weeklyLabelEl.textContent = 'Voltooid';
            }
            if (existingProgress) {
                existingProgress.remove();
            }
        }
    },

    activePlansSubTab: 'mine',
    isPlansSyncDrawerOpen: false,

    switchPlansSubTab(tabName) {
        const validTabs = ['mine', 'discover', 'library'];
        const nextTab = validTabs.includes(tabName) ? tabName : 'mine';
        this.activePlansSubTab = nextTab;

        const subtabsEl = document.getElementById('plans-subtabs');
        if (subtabsEl) {
            subtabsEl.querySelectorAll('.ux-subtab-btn').forEach(btn => {
                const isActive = btn.getAttribute('data-subtab') === nextTab;
                btn.classList.toggle('active', isActive);
                btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
            });
        }

        const minePanel = document.getElementById('plans-tab-mine');
        const discoverPanel = document.getElementById('plans-tab-discover');
        const libraryPanel = document.getElementById('plans-tab-library');
        if (minePanel) minePanel.classList.toggle('hidden', nextTab !== 'mine');
        if (discoverPanel) discoverPanel.classList.toggle('hidden', nextTab !== 'discover');
        if (libraryPanel) libraryPanel.classList.toggle('hidden', nextTab !== 'library');

        if (nextTab === 'discover') {
            this.presetPlansExpanded = true;
            this.renderPresets();
            this.renderAIGenerator();
        } else if (nextTab === 'library') {
            this.renderExerciseLibrary();
        }
    },

    togglePlansSyncModal() {
        this.isPlansSyncDrawerOpen = !this.isPlansSyncDrawerOpen;
        const drawer = document.getElementById('plans-backup-sync-drawer');
        const btn = document.getElementById('btn-toggle-sync-drawer');
        if (drawer) {
            drawer.classList.toggle('hidden', !this.isPlansSyncDrawerOpen);
        }
        if (btn) {
            btn.setAttribute('aria-expanded', this.isPlansSyncDrawerOpen ? 'true' : 'false');
        }
    },

    renderPlans() {
        this.renderPresets();
        this.renderAIGenerator();

        const list = document.getElementById('plans-list');
        if (!list) return;
        list.innerHTML = '';

        // Vrije Sessie kaart altijd bovenaan tonen in Schema's view
        const customCard = document.createElement('div');
        customCard.className = 'glass-panel flex-col gap-2';
        customCard.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                    <h3 style="color:var(--text-primary); text-transform:none; font-size:1.1rem; line-height:1.2; margin:0;">➕ Vrije Sessie</h3>
                    <p class="text-sm text-muted mt-1">Start een blanco training zonder vaste oefeningen. Voeg losse oefeningen toe tijdens het trainen.</p>
                </div>
                <button class="btn-primary" style="padding:6px 14px; font-size:0.85rem; flex-shrink:0; margin-left:12px;" onclick="app.startCustomWorkout()">Start</button>
            </div>
        `;
        list.appendChild(customCard);

        if(store.plans.length === 0) {
            const emptyNote = document.createElement('p');
            emptyNote.className = 'text-muted mt-2';
            emptyNote.textContent = 'Nog geen eigen schema\'s geïmporteerd. Kies een schema uit de Preset Bibliotheek hieronder of importeer een bestand!';
            list.appendChild(emptyNote);
        } else {
            const sortedPlans = [...store.plans].sort((a, b) => {
                if (a.id === store.activePlanId) return -1;
                if (b.id === store.activePlanId) return 1;
                return 0;
            });
            sortedPlans.forEach(p => {
                const el = document.createElement('div');
                el.className = 'glass-panel flex-col gap-3';
                const isActive = store.activePlanId === p.id;
                
                const sched = p.schedule || {};
                const targetSessions = sched.targetSessionsPerWeek || p.targetSessionsPerWeek || '?';
                // Oude platte beschrijvingen hadden secties als "Herstelregels: ..." achteraan;
                // alleen knippen als zo'n kopje op een eigen regel begint, zodat een zin
                // die toevallig het woord 'mijlpalen' bevat niet wordt afgekapt
                let descriptionText = String(p.description || '');
                descriptionText = descriptionText.split(/\n\s*(?:Herstelregels|Voltooiingsregels|Mijlpalen)/i)[0].trim();
                const desc = descriptionText ? `<p class="text-sm mt-1" style="color:var(--text-primary); width:100%;">${this.escapeHTML(descriptionText)}</p>` : '';
                const recPattern = sched.recommendedPattern || p.recommendedPattern ?
                    `<div class="text-sm text-muted mt-1"><strong>Aanbevolen patroon:</strong> ${this.escapeHTML(String(sched.recommendedPattern || p.recommendedPattern))}</div>` : '';
                const recovery = sched.minRecoveryHours || p.minRecoveryHours ?
                    `<div class="text-sm text-muted"><strong>Herstel:</strong> Minimaal ${this.escapeHTML(String(sched.minRecoveryHours || p.minRecoveryHours))} uur</div>` : '';
                const weeklyMins = p.estimatedWeeklyMinutes ?
                    `<div class="text-sm text-muted"><strong>Geschatte tijd per week:</strong> ${this.escapeHTML(String(p.estimatedWeeklyMinutes))} min</div>` : '';
                const sessionOrder = p.defaultSessionOrder ?
                    `<div class="text-sm text-muted mt-1"><strong>Sessie volgorde:</strong> ${this.escapeHTML(p.defaultSessionOrder.join(', '))}</div>` :
                    (p.sessions ? `<div class="text-sm text-muted mt-1"><strong>Sessies:</strong> ${this.escapeHTML(p.sessions.map(s=>s.name).join(', '))}</div>` : '');

                const level = p.level ? `<span class="status-badge" style="padding:2px 6px; font-size:0.7rem; background:rgba(255,255,255,0.1); color:var(--text-muted);">${this.escapeHTML(String(p.level))}</span>` : '';
                const goal = p.goal ? `<div class="text-sm text-muted"><strong>Doel:</strong> ${this.escapeHTML(String(p.goal))}</div>` : '';
                const equipment = p.equipment && p.equipment.length > 0 ? `<div class="text-sm text-muted mt-1"><strong>Apparatuur:</strong> ${this.escapeHTML(p.equipment.join(', '))}</div>` : '';

                const scheduleInfo = this.formatRichField(p.schedule, 'Schema Regels');
                const progressionRules = this.formatRichField(p.progressionRules, 'Progressieregels');

                let sessionsListHtml = '';
                if (p.sessions && p.sessions.length > 0) {
                    const isSessionsHidden = !isActive;
                    sessionsListHtml = `
                        <div style="border-top: 1px solid rgba(255,255,255,0.05); padding-top: 8px;">
                            <div style="display:flex; justify-content:space-between; align-items:center; cursor:pointer; padding: 4px 0;" onclick="this.nextElementSibling.classList.toggle('hidden'); const chevron = this.querySelector('.chevron-icon'); if (chevron) chevron.textContent = this.nextElementSibling.classList.contains('hidden') ? 'expand_more' : 'expand_less';">
                                <div style="font-weight:600; font-size:0.8rem; color:var(--text-muted); text-transform:uppercase; display:flex; align-items:center; gap:6px;">
                                    Sessies in dit schema (${p.sessions.length})
                                </div>
                                <span class="material-icons-round text-muted chevron-icon" style="font-size:1.2rem;">${isSessionsHidden ? 'expand_more' : 'expand_less'}</span>
                            </div>
                            <div class="flex-col gap-2 ${isSessionsHidden ? 'hidden' : ''}" style="margin-top: 8px;">
                                ${p.sessions.map(s => {
                                    const exCount = (s.exercises || []).length;
                                    const exNames = (s.exercises || []).map(ex => this.formatClickableExerciseName(ex.name)).join(', ');
                                    return `
                                        <div style="background:rgba(0,0,0,0.03); padding:8px 12px; border-radius:8px;">
                                            <div style="display:flex; justify-content:space-between; align-items:center;">
                                                <div style="min-width:0; flex:1; margin-right:8px;">
                                                    <div style="font-weight:500; font-size:0.9rem; color:var(--text-primary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${this.escapeHTML(s.name)}</div>
                                                    <div class="text-sm text-muted">${exCount} ${exCount === 1 ? 'oefening' : 'oefeningen'}</div>
                                                </div>
                                                <button class="btn-secondary" style="padding:4px 10px; font-size:0.8rem; display:inline-flex; align-items:center; gap:4px; flex-shrink:0;" onclick="app.startWorkoutBySessionId(${this.jsArg(p.id)}, ${this.jsArg(s.id || s.sessionId)})" title="Start sessie">
                                                    <span class="material-icons-round" style="font-size:1rem;">play_arrow</span> Start
                                                </button>
                                            </div>
                                            <div class="mt-2 flex-col gap-1" style="border-top:1px solid rgba(255,255,255,0.04); padding-top:6px;">
                                                ${(s.exercises || []).map((ex, exIdx) => {
                                                    const safeExName = this.escapeHTML(ex.name);
                                                    return `
                                                        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.82rem; color:var(--text-primary); padding: 2px 0;">
                                                            <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; margin-right:8px;">• ${safeExName}</span>
                                                            <button class="btn-secondary" style="padding:1px 6px; font-size:0.7rem; display:inline-flex; align-items:center; gap:2px; flex-shrink:0;" onclick="app.openSubstitutionModalForPlan(${this.jsArg(p.id)}, ${this.jsArg(s.id || s.sessionId)}, ${exIdx})" title="Vervang in schema">
                                                                <span class="material-icons-round" style="font-size:0.75rem;">swap_horiz</span> Wissel
                                                            </button>
                                                        </div>
                                                    `;
                                                }).join('')}
                                            </div>
                                        </div>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `;
                }

                el.innerHTML = `
                    <div style="display:flex; flex-direction:column; gap:8px; width:100%;">
                        <div style="display:flex; justify-content:space-between; align-items:flex-start; width:100%; gap:8px;">
                            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; flex:1; min-width:0;">
                                <h3 style="color:var(--text-primary); text-transform:none; font-size:1rem; line-height:1.25; margin:0; overflow-wrap:break-word;">${this.escapeHTML(p.name)}</h3>
                                ${isActive ? '<span class="status-badge green" style="padding:2px 7px; font-size:0.68rem; white-space:nowrap;">Actief</span>' : ''}
                                ${level}
                            </div>
                            <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
                                <span class="material-icons-round" style="font-size:1.3rem; cursor:pointer; color:var(--text-muted);" onclick="app.openPlanEditor(${this.jsArg(p.id)})" title="Schema bewerken">edit</span>
                                <span class="material-icons-round" style="font-size:1.3rem; cursor:pointer; color:var(--text-muted);" onclick="app.sharePlan(${this.jsArg(p.id)})" title="Schema delen">ios_share</span>
                                <span class="material-icons-round" style="font-size:1.3rem; cursor:pointer; color:#ff5252;" onclick="app.showDeleteModal('plan', ${this.jsArg(p.id)})">delete_outline</span>
                            </div>
                        </div>
                        ${desc}
                    </div>
                    
                    <div style="background: rgba(0,0,0,0.03); padding: 8px 12px; border-radius: 8px; margin-top: 4px; cursor: pointer;" onclick="this.nextElementSibling.classList.toggle('hidden'); const chevron = this.querySelector('.chevron-icon'); if (chevron) chevron.textContent = this.nextElementSibling.classList.contains('hidden') ? 'expand_more' : 'expand_less';">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                            <div style="font-weight:600; font-size:0.85rem; color:var(--accent-color);">DETAILS</div>
                            <span class="material-icons-round text-muted chevron-icon" style="font-size:1.2rem;">expand_more</span>
                        </div>
                        <div class="text-sm text-muted mt-1"><strong>Frequentie:</strong> ${this.escapeHTML(String(targetSessions))}x per week (${p.sessions ? p.sessions.length : 0} unieke sessies)</div>
                        ${goal}
                    </div>

                    <div class="hidden" style="background: rgba(0,0,0,0.03); padding: 8px 12px; border-radius: 8px; margin-top: 4px; border-top: 1px solid rgba(255,255,255,0.05);">
                        ${equipment}
                        ${weeklyMins}
                        ${recovery}
                        ${scheduleInfo}
                        ${progressionRules}
                        ${recPattern}
                        ${sessionOrder}
                    </div>

                    ${sessionsListHtml}
                    
                    <div style="display:flex; gap:8px; margin-top:10px;">
                        <button class="btn-secondary flex-1" style="display:inline-flex; align-items:center; justify-content:center; gap:4px; font-size:0.85rem; padding:8px 12px;" onclick="app.openPlanEditor(${this.jsArg(p.id)})">
                            <span class="material-icons-round" style="font-size:1rem;">edit</span> Bewerken
                        </button>
                        ${!isActive ? `<button class="btn-secondary flex-1" onclick="app.setActivePlan(${this.jsArg(p.id)})">Maak Actief</button>` : ''}
                    </div>
                `;
                list.appendChild(el);
            });
        }

        this.renderExerciseLibrary();
    },

    // --- SCHEMA EDITOR & VRIJ SCHEMA LOGIC (GOF-52) ---

    openPlanEditor(planId = null, skipInit = false) {
        if (!skipInit) {
            this.editingPlanId = planId || null;
            if (planId && typeof store !== 'undefined' && store.plans) {
                const existing = store.plans.find(p => p.id === planId);
                if (existing) {
                    this.editingPlan = JSON.parse(JSON.stringify(existing));
                }
            }
            if (!this.editingPlan || !this.editingPlanId) {
                this.editingPlanId = null;
                this.editingPlan = {
                    id: null,
                    name: '',
                    description: '',
                    level: 'Beginner',
                    goal: '',
                    schedule: {
                        frequencyType: 'sessions_per_week',
                        targetSessionsPerWeek: 3,
                        minRecoveryHours: 48
                    },
                    sessions: [
                        {
                            id: 'session_' + Date.now(),
                            name: 'Sessie 1',
                            exercises: []
                        }
                    ]
                };
            }
        }

        const titleEl = document.getElementById('plan-editor-title');
        if (titleEl) {
            titleEl.textContent = this.editingPlanId ? 'Schema Bewerken' : 'Nieuw Schema';
        }

        const nameInput = document.getElementById('plan-edit-name');
        if (nameInput) nameInput.value = this.editingPlan.name || '';

        const descInput = document.getElementById('plan-edit-description');
        if (descInput) descInput.value = this.editingPlan.description || '';

        const levelInput = document.getElementById('plan-edit-level');
        if (levelInput) levelInput.value = this.editingPlan.level || 'Beginner';

        const goalInput = document.getElementById('plan-edit-goal');
        if (goalInput) goalInput.value = this.editingPlan.goal || '';

        const freqInput = document.getElementById('plan-edit-frequency');
        if (freqInput) {
            const freq = (this.editingPlan.schedule && this.editingPlan.schedule.targetSessionsPerWeek) || this.editingPlan.targetSessionsPerWeek || 3;
            freqInput.value = String(freq);
        }

        const recInput = document.getElementById('plan-edit-recovery');
        if (recInput) {
            const rec = (this.editingPlan.schedule && this.editingPlan.schedule.minRecoveryHours) || this.editingPlan.minRecoveryHours || 48;
            recInput.value = String(rec);
        }

        this.renderPlanEditorSessions();

        const modal = document.getElementById('modal-plan-editor');
        if (modal) modal.classList.remove('hidden');
    },

    hidePlanEditorModal() {
        const modal = document.getElementById('modal-plan-editor');
        if (modal) modal.classList.add('hidden');
        this.editingPlan = null;
        this.editingPlanId = null;
    },

    openSaveSessionAsPlanModal() {
        if (!this.activeWorkout) {
            this.showToast('Geen actieve training om als schema op te slaan.', 'error');
            return;
        }

        const session = this.activeWorkout.session || {};
        const sessionName = (session.name && session.name !== 'Vrije Sessie') ? session.name : 'Sessie 1';
        let planName = '';
        if (this.activeWorkout.planName && this.activeWorkout.planName !== 'Vrije Sessie' && this.activeWorkout.planName !== 'Overige Sessies') {
            planName = this.activeWorkout.planName;
        } else if (session.name && session.name !== 'Vrije Sessie') {
            planName = `${session.name} Schema`;
        } else {
            planName = 'Mijn Vrije Sessie Schema';
        }

        const exercises = (this.activeWorkout.exercises || []).map((ex, idx) => {
            const defaultSets = Math.max(1, parseInt(ex.sets, 10) || 3);
            let repsVal = '8-12';
            if (ex.reps) repsVal = String(ex.reps);
            else if (ex.repsMin && ex.repsMax) repsVal = `${ex.repsMin}-${ex.repsMax}`;
            else if (ex.actualReps && ex.actualReps.length > 0 && ex.actualReps[0]) repsVal = String(ex.actualReps[0]);

            return {
                id: ex.id || ('ex_' + Date.now() + '_' + idx),
                order: idx + 1,
                name: ex.name,
                sets: defaultSets,
                reps: repsVal,
                restSeconds: ex.restSeconds || 60,
                exerciseType: ex.exerciseType || 'weight_reps',
                trackMetrics: ex.trackMetrics || ['weight', 'reps'],
                muscleGroups: Array.isArray(ex.muscleGroups) ? [...ex.muscleGroups] : [],
                category: ex.category || 'compound',
                alternatives: Array.isArray(ex.alternatives) ? [...ex.alternatives] : []
            };
        });

        this.editingPlanId = null;
        this.editingPlan = {
            id: null,
            name: planName,
            description: 'Aangemaakt vanuit een trainingssessie.',
            level: 'Alle niveaus',
            goal: '',
            schedule: {
                frequencyType: 'sessions_per_week',
                targetSessionsPerWeek: 3,
                minRecoveryHours: 48
            },
            sessions: [
                {
                    id: 'session_' + Date.now(),
                    name: sessionName,
                    exercises: exercises
                }
            ]
        };

        this.openPlanEditor(null, true);
    },

    syncPlanEditorFromDOM() {
        if (!this.editingPlan) return;

        const nameInput = document.getElementById('plan-edit-name');
        if (nameInput) this.editingPlan.name = nameInput.value;

        const descInput = document.getElementById('plan-edit-description');
        if (descInput) this.editingPlan.description = descInput.value;

        const levelInput = document.getElementById('plan-edit-level');
        if (levelInput) this.editingPlan.level = levelInput.value;

        const goalInput = document.getElementById('plan-edit-goal');
        if (goalInput) this.editingPlan.goal = goalInput.value;

        if (!this.editingPlan.schedule) this.editingPlan.schedule = {};
        const freqInput = document.getElementById('plan-edit-frequency');
        if (freqInput) this.editingPlan.schedule.targetSessionsPerWeek = parseInt(freqInput.value, 10) || 3;

        const recInput = document.getElementById('plan-edit-recovery');
        if (recInput) this.editingPlan.schedule.minRecoveryHours = parseInt(recInput.value, 10) || 48;

        if (Array.isArray(this.editingPlan.sessions)) {
            this.editingPlan.sessions.forEach((session, sIdx) => {
                const sNameInput = document.querySelector(`.plan-session-name-input[data-session="${sIdx}"]`);
                if (sNameInput) session.name = sNameInput.value;

                if (Array.isArray(session.exercises)) {
                    session.exercises.forEach((ex, exIdx) => {
                        const setsInput = document.querySelector(`.plan-ex-sets[data-session="${sIdx}"][data-ex="${exIdx}"]`);
                        if (setsInput) ex.sets = Math.max(1, parseInt(setsInput.value, 10) || 1);

                        const repsInput = document.querySelector(`.plan-ex-reps[data-session="${sIdx}"][data-ex="${exIdx}"]`);
                        if (repsInput) ex.reps = repsInput.value;

                        const restInput = document.querySelector(`.plan-ex-rest[data-session="${sIdx}"][data-ex="${exIdx}"]`);
                        if (restInput) ex.restSeconds = Math.max(0, parseInt(restInput.value, 10) || 0);
                    });
                }
            });
        }
    },

    renderPlanEditorSessions() {
        const container = document.getElementById('plan-editor-sessions-list');
        if (!container || !this.editingPlan) return;
        container.textContent = ''; // Safely clear

        if (!Array.isArray(this.editingPlan.sessions) || this.editingPlan.sessions.length === 0) {
            this.editingPlan.sessions = [{
                id: 'session_' + Date.now(),
                name: 'Sessie 1',
                exercises: []
            }];
        }

        this.editingPlan.sessions.forEach((s, sIdx) => {
            const hasMultipleSessions = this.editingPlan.sessions.length > 1;
            const exercises = Array.isArray(s.exercises) ? s.exercises : [];

            const card = document.createElement('div');
            card.className = 'plan-editor-session-card';
            card.dataset.sessionIdx = String(sIdx);

            // Header
            const header = document.createElement('div');
            header.className = 'plan-editor-session-header';

            const headerLeft = document.createElement('div');
            headerLeft.style.cssText = 'flex:1; display:flex; align-items:center; gap:8px;';

            const icon = document.createElement('span');
            icon.className = 'material-icons-round text-accent';
            icon.style.fontSize = '1.2rem';
            icon.textContent = 'event_note';

            const nameInput = document.createElement('input');
            nameInput.type = 'text';
            nameInput.className = 'input-field plan-session-name-input';
            nameInput.dataset.session = String(sIdx);
            nameInput.value = s.name || '';
            nameInput.placeholder = `Sessienaam (bijv. Sessie ${sIdx + 1})`;
            nameInput.style.fontWeight = '600';

            headerLeft.appendChild(icon);
            headerLeft.appendChild(nameInput);
            header.appendChild(headerLeft);

            if (hasMultipleSessions) {
                const deleteSessionBtn = document.createElement('button');
                deleteSessionBtn.type = 'button';
                deleteSessionBtn.className = 'icon-btn';
                deleteSessionBtn.title = 'Sessie verwijderen';
                deleteSessionBtn.innerHTML = '<span class="material-icons-round" style="color:#ff5252; font-size:1.2rem;">delete_outline</span>';
                deleteSessionBtn.addEventListener('click', () => this.removeSessionFromPlanEditor(sIdx));
                header.appendChild(deleteSessionBtn);
            }
            card.appendChild(header);

            // Exercises container
            const exContainer = document.createElement('div');
            exContainer.className = 'flex-col gap-2 mt-2';

            if (exercises.length === 0) {
                const emptyMsg = document.createElement('div');
                emptyMsg.className = 'text-sm text-muted';
                emptyMsg.style.cssText = 'padding: 10px; text-align: center; background: rgba(0,0,0,0.02); border-radius: 8px;';
                emptyMsg.textContent = 'Nog geen oefeningen toegevoegd aan deze sessie.';
                exContainer.appendChild(emptyMsg);
            } else {
                exercises.forEach((ex, exIdx) => {
                    const isFirst = exIdx === 0;
                    const isLast = exIdx === exercises.length - 1;

                    const item = document.createElement('div');
                    item.className = 'plan-editor-ex-item';
                    item.dataset.session = String(sIdx);
                    item.dataset.ex = String(exIdx);

                    // Item Header
                    const itemHeader = document.createElement('div');
                    itemHeader.className = 'plan-editor-ex-header';

                    const itemTitle = document.createElement('div');
                    itemTitle.style.cssText = 'font-weight: 500; font-size: 0.9rem; color: var(--text-primary); display:flex; align-items:center; flex-wrap:wrap;';
                    const nameSpan = document.createElement('span');
                    nameSpan.textContent = ex.name || '';
                    itemTitle.appendChild(nameSpan);

                    if (Array.isArray(ex.muscleGroups) && ex.muscleGroups.length > 0) {
                        const muscleSpan = document.createElement('span');
                        muscleSpan.className = 'text-xs text-muted';
                        muscleSpan.style.marginLeft = '6px';
                        muscleSpan.textContent = `(${ex.muscleGroups.join(', ')})`;
                        itemTitle.appendChild(muscleSpan);
                    }
                    itemHeader.appendChild(itemTitle);

                    // Reorder group
                    const reorderGroup = document.createElement('div');
                    reorderGroup.className = 'plan-editor-reorder-group';

                    const upBtn = document.createElement('button');
                    upBtn.type = 'button';
                    upBtn.className = 'icon-btn';
                    upBtn.title = 'Omhoog';
                    if (isFirst) {
                        upBtn.disabled = true;
                        upBtn.style.opacity = '0.3';
                    } else {
                        upBtn.addEventListener('click', () => this.moveExerciseInPlanSession(sIdx, exIdx, -1));
                    }
                    upBtn.innerHTML = '<span class="material-icons-round" style="font-size:1.1rem;">arrow_upward</span>';
                    reorderGroup.appendChild(upBtn);

                    const downBtn = document.createElement('button');
                    downBtn.type = 'button';
                    downBtn.className = 'icon-btn';
                    downBtn.title = 'Omlaag';
                    if (isLast) {
                        downBtn.disabled = true;
                        downBtn.style.opacity = '0.3';
                    } else {
                        downBtn.addEventListener('click', () => this.moveExerciseInPlanSession(sIdx, exIdx, 1));
                    }
                    downBtn.innerHTML = '<span class="material-icons-round" style="font-size:1.1rem;">arrow_downward</span>';
                    reorderGroup.appendChild(downBtn);

                    const delBtn = document.createElement('button');
                    delBtn.type = 'button';
                    delBtn.className = 'icon-btn';
                    delBtn.title = 'Verwijderen';
                    delBtn.innerHTML = '<span class="material-icons-round" style="font-size:1.1rem; color:#ff5252;">delete_outline</span>';
                    delBtn.addEventListener('click', () => this.removeExerciseFromPlanSession(sIdx, exIdx));
                    reorderGroup.appendChild(delBtn);

                    itemHeader.appendChild(reorderGroup);
                    item.appendChild(itemHeader);

                    // Controls
                    const controls = document.createElement('div');
                    controls.className = 'plan-editor-ex-controls';

                    // Sets
                    const setsGroup = document.createElement('div');
                    setsGroup.className = 'plan-editor-control-group';
                    const setsLabel = document.createElement('label');
                    setsLabel.className = 'text-xs text-muted';
                    setsLabel.textContent = 'Sets:';
                    const setsInput = document.createElement('input');
                    setsInput.type = 'number';
                    setsInput.className = 'input-field plan-ex-sets';
                    setsInput.dataset.session = String(sIdx);
                    setsInput.dataset.ex = String(exIdx);
                    setsInput.value = String(parseInt(ex.sets, 10) || 3);
                    setsInput.min = '1';
                    setsInput.max = '20';
                    setsInput.style.cssText = 'width: 54px; text-align: center; padding: 4px 6px;';
                    setsGroup.appendChild(setsLabel);
                    setsGroup.appendChild(setsInput);
                    controls.appendChild(setsGroup);

                    // Reps
                    const repsGroup = document.createElement('div');
                    repsGroup.className = 'plan-editor-control-group';
                    const repsLabel = document.createElement('label');
                    repsLabel.className = 'text-xs text-muted';
                    repsLabel.textContent = 'Reps / Duur:';
                    const repsInput = document.createElement('input');
                    repsInput.type = 'text';
                    repsInput.className = 'input-field plan-ex-reps';
                    repsInput.dataset.session = String(sIdx);
                    repsInput.dataset.ex = String(exIdx);
                    repsInput.value = String(ex.reps !== undefined && ex.reps !== null ? ex.reps : '8-12');
                    repsInput.placeholder = '8-12';
                    repsInput.style.cssText = 'width: 75px; text-align: center; padding: 4px 6px;';
                    repsGroup.appendChild(repsLabel);
                    repsGroup.appendChild(repsInput);
                    controls.appendChild(repsGroup);

                    // Rest
                    const restGroup = document.createElement('div');
                    restGroup.className = 'plan-editor-control-group';
                    const restLabel = document.createElement('label');
                    restLabel.className = 'text-xs text-muted';
                    restLabel.textContent = 'Rust (s):';
                    const restInput = document.createElement('input');
                    restInput.type = 'number';
                    restInput.className = 'input-field plan-ex-rest';
                    restInput.dataset.session = String(sIdx);
                    restInput.dataset.ex = String(exIdx);
                    restInput.value = String(ex.restSeconds !== undefined ? (parseInt(ex.restSeconds, 10) || 0) : 60);
                    restInput.min = '0';
                    restInput.max = '600';
                    restInput.step = '5';
                    restInput.style.cssText = 'width: 60px; text-align: center; padding: 4px 6px;';
                    restGroup.appendChild(restLabel);
                    restGroup.appendChild(restInput);
                    controls.appendChild(restGroup);

                    item.appendChild(controls);
                    exContainer.appendChild(item);
                });
            }
            card.appendChild(exContainer);

            // Add exercise button
            const addExBtn = document.createElement('button');
            addExBtn.type = 'button';
            addExBtn.className = 'btn-secondary mt-2 w-full';
            addExBtn.style.cssText = 'display:inline-flex; align-items:center; justify-content:center; gap:6px; padding:7px 12px; font-size:0.85rem;';
            addExBtn.innerHTML = '<span class="material-icons-round" style="font-size:1rem;">add</span> Oefening toevoegen';
            addExBtn.addEventListener('click', () => this.showSelectExerciseForPlanModal(sIdx));
            card.appendChild(addExBtn);

            container.appendChild(card);
        });
    },

    addSessionToPlanEditor() {
        this.syncPlanEditorFromDOM();
        const nextNum = (this.editingPlan.sessions || []).length + 1;
        this.editingPlan.sessions.push({
            id: 'session_' + Date.now() + '_' + nextNum,
            name: 'Sessie ' + nextNum,
            exercises: []
        });
        this.renderPlanEditorSessions();
    },

    removeSessionFromPlanEditor(sessionIdx) {
        this.syncPlanEditorFromDOM();
        if (this.editingPlan && Array.isArray(this.editingPlan.sessions)) {
            this.editingPlan.sessions.splice(sessionIdx, 1);
            if (this.editingPlan.sessions.length === 0) {
                this.editingPlan.sessions.push({
                    id: 'session_' + Date.now(),
                    name: 'Sessie 1',
                    exercises: []
                });
            }
        }
        this.renderPlanEditorSessions();
    },

    addExerciseToPlanSession(sessionIdx, exerciseData, setsCount = null, defaultReps = null) {
        if (!this.editingPlan || !this.editingPlan.sessions || !this.editingPlan.sessions[sessionIdx]) return;
        const session = this.editingPlan.sessions[sessionIdx];
        if (!Array.isArray(session.exercises)) session.exercises = [];

        const sets = (setsCount !== null && setsCount !== undefined)
            ? Math.max(1, parseInt(setsCount, 10) || 3)
            : ((exerciseData && exerciseData.defaultSets !== undefined && exerciseData.defaultSets !== null) ? exerciseData.defaultSets : 3);
        const resolvedReps = (defaultReps !== null && defaultReps !== undefined && String(defaultReps).trim() !== '')
            ? String(defaultReps).trim()
            : ((exerciseData && exerciseData.defaultReps !== undefined && exerciseData.defaultReps !== null) ? String(exerciseData.defaultReps) : (exerciseData.reps || '8-12'));
        const resolvedMetrics = !exerciseData.trackMetrics ? this.resolveExerciseMetrics(exerciseData.name) : null;
        const exObj = {
            id: 'ex_' + Math.random().toString(36).slice(2, 11),
            order: session.exercises.length + 1,
            name: exerciseData.name,
            muscleGroups: exerciseData.muscleGroups || [],
            exerciseType: exerciseData.exerciseType || (resolvedMetrics ? resolvedMetrics.exerciseType : 'weight_reps'),
            trackMetrics: exerciseData.trackMetrics ? [...exerciseData.trackMetrics] : (exerciseData.exerciseType === 'duration' ? (this.isCardioRowMachineName(exerciseData.name) ? ['duration_seconds', 'level'] : ['duration_seconds']) : (exerciseData.exerciseType === 'bodyweight_reps' ? (this.isWeightSupportedBodyweightName(exerciseData.name) ? ['weight', 'reps'] : ['reps']) : ['weight', 'reps'])),
            category: exerciseData.category || 'compound',
            alternatives: exerciseData.alternatives || [],
            sets: sets,
            reps: resolvedReps,
            restSeconds: (exerciseData.category === 'isolation' ? 60 : 90)
        };

        session.exercises.push(exObj);
        this.renderPlanEditorSessions();
        this.showToast(`${exerciseData.name} toegevoegd aan schema!`, 'success');
    },

    removeExerciseFromPlanSession(sessionIdx, exIdx) {
        this.syncPlanEditorFromDOM();
        if (this.editingPlan && this.editingPlan.sessions && this.editingPlan.sessions[sessionIdx]) {
            const session = this.editingPlan.sessions[sessionIdx];
            if (Array.isArray(session.exercises)) {
                session.exercises.splice(exIdx, 1);
            }
        }
        this.renderPlanEditorSessions();
    },

    moveExerciseInPlanSession(sessionIdx, exIdx, direction) {
        this.syncPlanEditorFromDOM();
        if (this.editingPlan && this.editingPlan.sessions && this.editingPlan.sessions[sessionIdx]) {
            const exs = this.editingPlan.sessions[sessionIdx].exercises;
            if (Array.isArray(exs)) {
                const targetIdx = exIdx + direction;
                if (targetIdx >= 0 && targetIdx < exs.length) {
                    const temp = exs[exIdx];
                    exs[exIdx] = exs[targetIdx];
                    exs[targetIdx] = temp;
                }
            }
        }
        this.renderPlanEditorSessions();
    },

    savePlanFromEditor() {
        this.syncPlanEditorFromDOM();
        const savedPlan = store.saveCustomPlan(this.editingPlan, this.editingPlanId);

        // Als er een actieve sessie loopt die we zojuist hebben opgeslagen als schema, link de sessie aan dit schema
        if (this.activeWorkout && !this.editingPlanId) {
            this.activeWorkout.planId = savedPlan.id;
            this.activeWorkout.planName = savedPlan.name;
            store.saveActiveWorkoutState(this.activeWorkout);
        }

        // Als er nog geen actief schema was, maak dit direct het actieve schema
        if (!store.activePlanId) {
            store.activePlanId = savedPlan.id;
            store.save();
        }

        this.hidePlanEditorModal();
        this.renderPlans();
        this.renderHome();
        this.showToast(`Schema '${savedPlan.name}' succesvol opgeslagen!`, 'success');
    },

    renderPresets() {
        const container = document.getElementById('preset-plans-container');
        if (!container) return;

        const isExpanded = this._presetsExpanded !== undefined ? this._presetsExpanded : (store.plans.length === 0);

        container.innerHTML = `
            <div class="glass-panel">
                <div class="preset-section-header" onclick="app.togglePresetsExpanded()" style="display:flex; justify-content:space-between; align-items:center; cursor:pointer;">
                    <div>
                        <div style="display:flex; align-items:center; gap:8px;">
                            <h3 style="margin:0; text-transform:none; color:var(--text-primary); font-size:1.1rem;">Preset Bibliotheek</h3>
                            ${store.plans.length === 0 ? '<span class="status-badge green" style="padding:2px 8px; font-size:0.7rem;">⭐ Aanbevolen start</span>' : ''}
                        </div>
                        <p class="text-sm text-muted mt-1">Kant-en-klare, beproefde startschema's</p>
                    </div>
                    <span class="material-icons-round text-muted" style="font-size:1.3rem;">${isExpanded ? 'expand_less' : 'expand_more'}</span>
                </div>
                <div class="flex-col gap-3 mt-4 ${isExpanded ? '' : 'hidden'}" id="preset-plans-list">
                    ${PRESET_PLANS.map(p => {
                        const existing = store.plans.find(ep => ep.id === p.id || ep.planId === p.planId || (ep.name && ep.name.toLowerCase().trim() === p.name.toLowerCase().trim()));
                        const isActive = existing && store.activePlanId === existing.id;
                        const isAdded = !!existing;
                        const targetSessions = p.schedule ? p.schedule.targetSessionsPerWeek : null;

                        return `
                            <div style="background: rgba(0,0,0,0.03); border: 1px solid var(--border-color); border-radius: 12px; padding: 16px; display: flex; flex-direction: column; gap: 10px;">
                                <div style="display:flex; justify-content:space-between; align-items:flex-start; width:100%; gap:8px;">
                                    <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; flex:1; min-width:0;">
                                        <h4 style="color:var(--text-primary); font-size:1.05rem; line-height:1.2; margin:0; font-weight:600;">${this.escapeHTML(p.name)}</h4>
                                        ${p.level ? `<span class="status-badge" style="padding:2px 8px; font-size:0.7rem;">${this.escapeHTML(p.level)}</span>` : ''}
                                        ${targetSessions ? `<span class="status-badge" style="padding:2px 8px; font-size:0.7rem;">${targetSessions}x / week</span>` : ''}
                                    </div>
                                    <div style="display:flex; align-items:center; gap:8px; flex-shrink:0;">
                                        ${isActive ? '<span class="status-badge green" style="padding:4px 8px; font-size:0.7rem; white-space:nowrap;">Actief</span>' : ''}
                                    </div>
                                </div>

                                <p class="text-sm text-muted" style="line-height:1.4; margin:0;">${this.escapeHTML(p.description)}</p>

                                <div style="background: rgba(0,0,0,0.02); border-top: 1px solid var(--border-color); padding-top: 8px; margin-top: 2px;">
                                    <div style="font-weight:600; font-size:0.75rem; color:var(--text-muted); text-transform:uppercase; margin-bottom: 6px;">
                                        Sessies in dit schema (${p.sessions.length})
                                    </div>
                                    <div class="flex-col gap-2">
                                        ${p.sessions.map(s => {
                                            const exCount = (s.exercises || []).length;
                                            const exNames = (s.exercises || []).map(ex => this.escapeHTML(ex.name)).join(', ');
                                            return `
                                                <div style="display:flex; justify-content:space-between; align-items:center; background:var(--surface-color); border: 1px solid var(--border-color); padding:8px 12px; border-radius:8px;">
                                                    <div style="min-width:0; flex:1;">
                                                        <div style="font-weight:500; font-size:0.85rem; color:var(--text-primary);">${this.escapeHTML(s.name)}</div>
                                                        <div class="text-sm text-muted" style="font-size:0.75rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${exCount} ${exCount === 1 ? 'oefening' : 'oefeningen'}: ${exNames}</div>
                                                    </div>
                                                </div>
                                            `;
                                        }).join('')}
                                    </div>
                                </div>

                                ${!isActive ? `
                                    <div style="margin-top: 4px;">
                                        ${isAdded ? `
                                            <button class="btn-secondary w-full" style="padding:7px 14px; font-size:0.85rem;" onclick="app.setActivePlan(${this.jsArg(existing.id)})">
                                                Maak Actief
                                            </button>
                                        ` : `
                                            <button class="btn-primary w-full" style="padding:7px 14px; font-size:0.85rem; display:inline-flex; align-items:center; justify-content:center; gap:6px;" onclick="app.loadPresetPlan(${this.jsArg(p.id)})">
                                                <span class="material-icons-round" style="font-size:1.1rem;">add</span> Gebruik dit schema
                                            </button>
                                        `}
                                    </div>
                                ` : ''}
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    },

    togglePresetsExpanded() {
        const isCurrent = this._presetsExpanded !== undefined ? this._presetsExpanded : (store.plans.length === 0);
        this._presetsExpanded = !isCurrent;
        this.renderPresets();
    },

    renderAIGenerator() {
        const panel = document.getElementById('ai-generator-panel');
        if (!panel) return;

        panel.innerHTML = `
            <div class="glass-panel">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <div>
                        <h3 style="margin:0; text-transform:none; color:var(--text-primary); font-size:1.1rem;">AI Schema Assistent</h3>
                        <p class="text-sm text-muted mt-1">Genereer een persoonlijk schema op maat met ChatGPT of Claude</p>
                    </div>
                    <span class="status-badge green" style="padding:2px 8px; font-size:0.7rem; white-space:nowrap;">Schema v2.0</span>
                </div>

                <div class="actions-row mt-4">
                    <button class="btn-primary flex-1" onclick="app.copyAIPrompt()" style="display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:0.85rem; padding:8px 12px;">
                        <span class="material-icons-round" style="font-size:1.1rem;">content_copy</span> Kopieer AI Prompt
                    </button>
                    <button class="btn-secondary flex-1" onclick="app.downloadTemplateJSON()" style="display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:0.85rem; padding:8px 12px;">
                        <span class="material-icons-round" style="font-size:1.1rem;">download</span> Download Template
                    </button>
                </div>

                <div style="margin-top:12px; border-top:1px solid var(--border-color); padding-top:8px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; cursor:pointer;" onclick="this.nextElementSibling.classList.toggle('hidden'); const ic = this.querySelector('.ai-help-icon'); if(ic) ic.textContent = this.nextElementSibling.classList.contains('hidden') ? 'help_outline' : 'expand_less';">
                        <span class="text-sm text-accent" style="display:flex; align-items:center; gap:4px; font-weight:600;">
                            <span class="material-icons-round ai-help-icon" style="font-size:1.1rem;">help_outline</span> Hoe werkt dit in 3 stappen?
                        </span>
                        <span class="text-sm text-muted" style="font-size:0.75rem;">Uitleg</span>
                    </div>
                    <div class="text-sm text-muted mt-2 hidden" style="line-height:1.5; background:rgba(0,0,0,0.03); border:1px solid var(--border-color); padding:10px 14px; border-radius:8px;">
                        <ol style="margin-left:18px; display:flex; flex-direction:column; gap:6px;">
                            <li>Klik op <strong>Kopieer AI Prompt</strong> en open <a href="https://chatgpt.com" target="_blank" rel="noopener" style="color:var(--accent-color); text-decoration:underline;">ChatGPT</a> of <a href="https://claude.ai" target="_blank" rel="noopener" style="color:var(--accent-color); text-decoration:underline;">Claude</a>.</li>
                            <li>Plak de prompt en vul je eigen trainingswensen in (bijv. aantal dagen, blessures of apparatuur).</li>
                            <li>Kopieer de gegenereerde JSON code, kom terug naar GoFitness en klik bovenaan op <strong>Importeer</strong>!</li>
                        </ol>
                    </div>
                </div>
            </div>
        `;
    },

    loadPresetPlan(presetId, autoStartSession = false) {
        const preset = PRESET_PLANS.find(p => p.id === presetId || p.planId === presetId);
        if (!preset) {
            this.showToast("Preset schema niet gevonden.", "error");
            return null;
        }

        // Zoek of dit schema al aanwezig is
        let existingPlan = store.plans.find(p => 
            p.id === preset.id || 
            p.planId === preset.planId || 
            (p.name && preset.name && p.name.toLowerCase().trim() === preset.name.toLowerCase().trim())
        );

        if (!existingPlan) {
            // Clone preset en geef uniek ID
            const newPlan = JSON.parse(JSON.stringify(preset));
            newPlan.id = store.generateId('plan');
            store.touchPlan(newPlan);
            store.plans.push(newPlan);
            existingPlan = newPlan;
        }

        store.activePlanId = existingPlan.id;
        store.save();
        this.renderPlans();
        this.renderHome();

        if (autoStartSession && existingPlan.sessions && existingPlan.sessions.length > 0) {
            this.showToast(`Schema '${existingPlan.name}' geactiveerd!`, "success");
            this.startWorkout(existingPlan.sessions[0], existingPlan);
        } else {
            this.showToast(`Schema '${existingPlan.name}' toegevoegd en geactiveerd!`, "success");
        }

        return existingPlan;
    },

    getAIPromptText() {
        const lib = store.getExerciseLibrary();
        
        // Groepeer oefeningen overzichtelijk per categorie/spiergroep
        const exerciseLines = lib.map(ex => {
            const mg = Array.isArray(ex.muscleGroups) ? ex.muscleGroups.join(', ') : '';
            const type = ex.exerciseType || 'weight_reps';
            const cat = ex.category || 'compound';
            return `- "${ex.name}" [Type: ${type}, Categorie: ${cat}, Spiergroepen: ${mg || 'n.v.t.'}]`;
        }).join('\n');

        return `Je bent een professionele krachttraining coach en schema-expert. Maak een trainingsschema op maat dat 100% compatibel is met de GoFitness app.

GEBRUIKERSINFORMATIE / WENSEN:
- Trainingsdoel: Basiskracht en spiermassa opbouwen
- Frequentie: 3x per week (A-B-A / B-A-B rotatie of vaste dagen)
- Beschikbare apparatuur: Sportschool (halters, barbells, kabels en machines) en lichaamsgewicht
- Ervaringsniveau: Beginner tot gemiddeld
- Specifieke wensen/blessures: Geen (pas dit naar wens aan)

EISEN EN INSTRUCTIES VOOR DE UITVOER:
1. Lever UITSLUITEND een valide JSON-object op (geen inleidende tekst, geen markdown toelichting buiten de JSON codeblock, alleen pure JSON).
2. Gebruik exact de onderstaande GoFitness Schema v2.0 JSON structuur.
3. Koppel de oefeningen in de sessies bij voorkeur aan de onderstaande bestaande GoFitness Library oefeningen voor een naadloze match met PR-tracking en statistieken.

GOFITNESS OEFENINGENBIBLIOTHEEK (Gebruik bij voorkeur deze exacte namen):
${exerciseLines}

GOFITNESS SCHEMA v2.0 JSON STRUCTUUR:
{
  "schemaVersion": "2.0",
  "name": "Beginner Gym + Lichaamsgewicht Mix",
  "description": "Gebalanceerd 2-daags full body schema voor beginners (3x per week in A-B-A / B-A-B rotatie).",
  "level": "Beginner",
  "goal": "Basiskracht en trainingsroutine opbouwen",
  "targetAudience": "beginner",
  "schedule": {
    "frequencyType": "sessions_per_week",
    "targetSessionsPerWeek": 3,
    "defaultSessionOrder": ["full-body-a", "full-body-b"],
    "recommendedPattern": "A-B-A, volgende week B-A-B",
    "minRecoveryHours": 48
  },
  "progressionGlobalRules": {
    "primaryMethod": "double_progression",
    "description": "Verhoog eerst herhalingen binnen de range. Zodra maximale herhalingen in alle sets gehaald zijn, verhoog je het gewicht met een kleine stap."
  },
  "recoveryRules": {
    "minGlobalRecoveryHours": 48,
    "muscleGroupRecoveryHours": {
      "chest": 48,
      "back": 48,
      "legs": 48,
      "glutes": 48,
      "shoulders": 48,
      "biceps": 48,
      "triceps": 48,
      "core": 24
    }
  },
  "equipment": ["Leg Press", "Bench Press", "Dumbbells", "Lat Pulldown"],
  "sessions": [
    {
      "id": "full-body-a",
      "sessionId": "full-body-a",
      "name": "Full Body A",
      "description": "Basissessie met nadruk op grote bewegingen, rugwerk, schouders en biceps.",
      "exercises": [
        {
          "id": "a-leg-press-or-squat",
          "name": "Leg Press of Squat",
          "sets": 3,
          "repsMin": 8,
          "repsMax": 12,
          "restSeconds": 90,
          "exerciseType": "weight_reps",
          "category": "compound",
          "muscleGroups": ["legs", "glutes"]
        },
        {
          "id": "a-bench-press",
          "name": "Barbell Bench Press",
          "sets": 3,
          "repsMin": 8,
          "repsMax": 12,
          "restSeconds": 90,
          "exerciseType": "weight_reps",
          "category": "compound",
          "muscleGroups": ["chest", "triceps", "shoulders"]
        },
        {
          "id": "a-lat-pulldown",
          "name": "Lat Pulldown",
          "sets": 3,
          "repsMin": 8,
          "repsMax": 12,
          "restSeconds": 90,
          "exerciseType": "weight_reps",
          "category": "compound",
          "muscleGroups": ["back", "biceps"]
        },
        {
          "id": "a-pushups",
          "name": "Push-Up",
          "sets": 2,
          "repsMin": 8,
          "repsMax": 15,
          "restSeconds": 60,
          "exerciseType": "bodyweight_reps",
          "category": "bodyweight",
          "muscleGroups": ["chest", "triceps", "shoulders"]
        },
        {
          "id": "a-plank",
          "name": "Plank",
          "sets": 3,
          "durationSecondsMin": 20,
          "durationSecondsMax": 40,
          "restSeconds": 45,
          "exerciseType": "duration",
          "category": "isometric",
          "muscleGroups": ["core"]
        }
      ]
    }
  ]
}`;
    },

    async copyAIPrompt() {
        const text = this.getAIPromptText();
        try {
            if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(text);
                this.showToast("AI Prompt gekopieerd naar klembord!", "success");
                return;
            }
        } catch (e) {
            console.warn("Clipboard API error:", e);
        }

        // Fallback via textarea
        try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            this.showToast("AI Prompt gekopieerd naar klembord!", "success");
        } catch (err) {
            this.showToast("Kon prompt niet kopiëren.", "error");
        }
    },

    downloadTemplateJSON() {
        const template = PRESET_PLANS[0];
        const shareable = JSON.parse(JSON.stringify(template));
        delete shareable.id;
        const json = JSON.stringify(shareable, null, 2);
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(json);
        const dlAnchorElem = document.createElement('a');
        dlAnchorElem.setAttribute("href", dataStr);
        dlAnchorElem.setAttribute("download", "gofitness_schema_template.json");
        dlAnchorElem.click();
        this.showToast("Template JSON gedownload!", "success");
    },

    activeProgressSubTab: 'progress',

    switchProgressSubTab(tabName) {
        const validTabs = ['progress', 'muscles', 'history'];
        const nextTab = validTabs.includes(tabName) ? tabName : 'progress';
        this.activeProgressSubTab = nextTab;

        const subtabsEl = document.getElementById('progress-subtabs');
        if (subtabsEl) {
            subtabsEl.querySelectorAll('.ux-subtab-btn').forEach(btn => {
                const isActive = btn.getAttribute('data-subtab') === nextTab;
                btn.classList.toggle('active', isActive);
                btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
            });
        }

        const progressPanel = document.getElementById('progress-tab-progress');
        const musclesPanel = document.getElementById('progress-tab-muscles');
        const historyPanel = document.getElementById('progress-tab-history');
        if (progressPanel) progressPanel.classList.toggle('hidden', nextTab !== 'progress');
        if (musclesPanel) musclesPanel.classList.toggle('hidden', nextTab !== 'muscles');
        if (historyPanel) historyPanel.classList.toggle('hidden', nextTab !== 'history');
    },

    renderProgress() {
        const totalWorkouts = store.logs.length;
        let totalMinutes = 0;
        let totalExercises = 0;
        for (let i = 0; i < store.logs.length; i++) {
            const l = store.logs[i];
            totalMinutes += (l.duration || 45);
            totalExercises += (l.exercisesCompleted || 0);
        }
        
        const statsGrid = document.getElementById('full-stats-grid');
        if (statsGrid) {
            statsGrid.innerHTML = `
                <div class="stat-box glass-panel"><div class="stat-details"><span class="stat-value">${totalWorkouts}</span><span class="stat-label">Sessies</span></div></div>
                <div class="stat-box glass-panel"><div class="stat-details"><span class="stat-value">${this.calculateStreak()} wkn</span><span class="stat-label">Streak</span></div></div>
                <div class="stat-box glass-panel"><div class="stat-details"><span class="stat-value">${totalMinutes}</span><span class="stat-label">Minuten</span></div></div>
                <div class="stat-box glass-panel"><div class="stat-details"><span class="stat-value">${totalExercises}</span><span class="stat-label">Oefeningen</span></div></div>
            `;
        }
        this.renderExerciseProgress();
        this.renderMuscleStats();
        this.renderHistory();
    },

    // Bouwt per oefening een reeks (datum, max gewicht) uit de logs
    progressWeeks: 4,

    setProgressWeeks(val) {
        if (val === 'all') {
            this.progressWeeks = 'all';
        } else {
            let parsed = parseInt(val, 10);
            if (isNaN(parsed) || parsed < 1) parsed = 1;
            if (parsed > 999) parsed = 999;
            this.progressWeeks = parsed;
        }
        this.renderExerciseProgress();
    },

    adjustProgressWeeks(delta) {
        let current = typeof this.progressWeeks === 'number' ? this.progressWeeks : 4;
        current += delta;
        if (current < 1) current = 1;
        if (current > 999) current = 999;
        this.progressWeeks = current;
        this.renderExerciseProgress();
    },

    // Caches voor canonieke sleutels/namen. store.invalidateCache (save/load) leegt
    // ze; daarnaast worden ze gereset zodra store.customExercises direct vervangen is,
    // want resolveCanonicalExercise kijkt daar ook in.
    _canonicalCache(kind) {
        const custom = (typeof store !== 'undefined') ? store.customExercises : null;
        const customLen = Array.isArray(custom) ? custom.length : -1;
        if (this._canonicalCacheCustomRef !== custom || this._canonicalCacheCustomLen !== customLen
            || !(this._canonicalKeyCache instanceof Map) || !(this._canonicalNameCache instanceof Map)) {
            this._canonicalKeyCache = new Map();
            this._canonicalNameCache = new Map();
            this._canonicalCacheCustomRef = custom;
            this._canonicalCacheCustomLen = customLen;
        }
        return kind === 'name' ? this._canonicalNameCache : this._canonicalKeyCache;
    },

    hasConflictingExerciseModality(strA, strB) {
        return hasConflictingExerciseModality(strA, strB);
    },

    getCanonicalExerciseKey(name) {
        if (!name) return '';
        let raw = String(name).trim();
        if (!raw) return '';

        const cache = this._canonicalCache('key');
        if (cache.has(raw)) return cache.get(raw);

        const matched = (typeof store !== 'undefined' && store.resolveCanonicalExercise)
            ? store.resolveCanonicalExercise(raw)
            : null;
        const result = (matched && matched.id) ? matched.id : (normalizeExerciseName(raw) || raw.toLowerCase().trim());
        cache.set(raw, result);
        return result;
    },

    getCanonicalExerciseName(name) {
        if (!name) return '';
        let raw = String(name).trim();
        if (!raw) return '';

        const cache = this._canonicalCache('name');
        if (cache.has(raw)) return cache.get(raw);

        const matched = (typeof store !== 'undefined' && store.resolveCanonicalExercise)
            ? store.resolveCanonicalExercise(raw)
            : null;
        const result = (matched && matched.name) ? matched.name : raw;
        cache.set(raw, result);
        return result;
    },

    formatShortDate(dateStr) {
        if (!dateStr) return '';
        const t = this.parseLogDate ? this.parseLogDate(dateStr) : new Date(dateStr).getTime();
        if (!t || isNaN(t)) return '';
        const d = new Date(t);
        const now = new Date();
        const isSameYear = d.getFullYear() === now.getFullYear();
        const day = d.getDate();
        const months = ['jan.', 'feb.', 'mrt.', 'apr.', 'mei', 'jun.', 'jul.', 'aug.', 'sep.', 'okt.', 'nov.', 'dec.'];
        const monthStr = months[d.getMonth()];
        return isSameYear ? `${day} ${monthStr}` : `${day} ${monthStr} '${String(d.getFullYear()).slice(-2)}`;
    },

    parseLogDate(dateStr) {
        if (!dateStr) return 0;
        let t = new Date(dateStr).getTime();
        if (!isNaN(t) && t > 0) return t;
        const parts = String(dateStr).split(/[-/]/);
        if (parts.length === 3) {
            if (parts[0].length === 2 && parts[2].length === 4) {
                t = new Date(`${parts[2]}-${parts[1]}-${parts[0]}`).getTime();
                if (!isNaN(t)) return t;
            }
        }
        return 0;
    },

    getExerciseProgressSeries() {
        const series = {};
        const isAll = this.progressWeeks === 'all';
        const weeks = typeof this.progressWeeks === 'number' && this.progressWeeks >= 1 ? this.progressWeeks : 4;
        const now = Date.now();
        const cutoffTime = isAll ? 0 : (now - (weeks * 7 * 24 * 60 * 60 * 1000));

        store.logs.forEach(log => {
            if (!log.exercises || !log.date) return;
            const logTime = this.parseLogDate(log.date);
            if (!isAll && (logTime === 0 || logTime < cutoffTime)) return;

            log.exercises.forEach(ex => {
                const isHold = this.isHoldExercise(ex);
                const isBodyweightReps = ex.exerciseType === 'bodyweight_reps' || 
                    (ex.trackMetrics && ex.trackMetrics.includes('reps') && !ex.trackMetrics.includes('weight') && !isHold);

                let maxVal = 0;
                let bestSet = null;
                (ex.details || []).forEach(d => {
                    let val = 0;
                    if (isHold) {
                        val = parseFloat(d.durationSeconds) || parseInt(d.reps, 10) || 0;
                    } else if (isBodyweightReps) {
                        val = parseInt(d.reps, 10) || 0;
                    } else {
                        val = parseFloat(d.weight) || 0;
                    }

                    if (val > maxVal) {
                        maxVal = val;
                        bestSet = d;
                    }
                });
                if (maxVal <= 0) return;

                // Split combined names ("X of Y") so historical logs attribute data to each variation name
                const exNames = String(ex.name || '').replace(/\s+/g, ' ').split(/ of /i).map(s => s.trim()).filter(Boolean);

                exNames.forEach(displayName => {
                    const key = this.getCanonicalExerciseKey(displayName);
                    const canonicalName = this.getCanonicalExerciseName(displayName) || displayName;
                    const unit = isHold ? 'sec' : (isBodyweightReps ? 'reps' : 'kg');

                    if (!series[key]) {
                        series[key] = { 
                            name: canonicalName, 
                            unit: unit, 
                            isHold: isHold, 
                            isBodyweightReps: isBodyweightReps, 
                            points: [] 
                        };
                    }
                    series[key].points.push({ 
                        date: log.date, 
                        weight: maxVal, 
                        isBodyweight: (parseFloat(bestSet ? bestSet.weight : 0) || 0) === 0,
                        reps: parseInt(bestSet ? bestSet.reps : 0) || 0 
                    });
                });
            });
        });

        // Deduplicate series sharing the same canonical display name
        const mergedSeriesMap = {};
        Object.values(series).forEach(s => {
            const displayKey = (s.name || '').toLowerCase().trim();
            if (!displayKey) return;
            if (!mergedSeriesMap[displayKey]) {
                mergedSeriesMap[displayKey] = {
                    ...s,
                    points: [...s.points]
                };
            } else {
                mergedSeriesMap[displayKey].points.push(...s.points);
            }
        });

        // Punten op datumvolgorde
        return Object.values(mergedSeriesMap)
            .map(s => ({ ...s, points: [...s.points].sort((a, b) => (this.parseLogDate(a.date) - this.parseLogDate(b.date))) }));
    },

    // Epley-formule: geschat 1-rep-max op basis van gewicht en herhalingen
    estimate1RM(weight, reps) {
        if (!(weight > 0) || !(reps > 0)) return null;
        if (reps === 1) return weight;
        return weight * (1 + reps / 30);
    },

    buildSparklineSVG(points, unit = 'kg') {
        const w = 320, h = 96;
        if (points.length === 1) {
            const p = points[0];
            return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet" style="width:100%; height:auto; display:block; overflow:visible;">
                <circle cx="${w/2}" cy="${h/2}" r="4" fill="var(--accent-color)"/>
                <text x="${w/2}" y="${h/2 - 10}" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text-primary)">${this.escapeHTML(String(p.weight))} ${unit}</text>
            </svg>`;
        }

        const padX = 26, padTop = 20, padBottom = 14;
        const weights = points.map(p => p.weight);
        const min = Math.min(...weights);
        const max = Math.max(...weights);
        const range = (max - min) || 1;
        const step = points.length > 1 ? (w - padX * 2) / (points.length - 1) : 0;

        const coords = points.map((p, i) => {
            const x = padX + i * step;
            const y = h - padBottom - ((p.weight - min) / range) * (h - padTop - padBottom);
            return { x, y, weight: p.weight };
        });

        // Bepaal de minimale gap / stride tussen gelabelde punten zodat labels niet overlappen.
        // minLabelDistance is de minimale afstand in pixels tussen twee gelabelde punten.
        const minLabelDistance = 45;
        let stride = 1;
        if (points.length > 1 && step > 0) {
            while (stride * step < minLabelDistance && stride < points.length) {
                stride++;
            }
        }

        const labelIdx = [];
        for (let i = 0; i < points.length; i += stride) {
            labelIdx.push(i);
        }

        // Zorg ervoor dat het laatste datapunt altijd gelabeld is
        if (points.length > 1) {
            const lastIdx = points.length - 1;
            if (labelIdx[labelIdx.length - 1] !== lastIdx) {
                const prevIdx = labelIdx[labelIdx.length - 1];
                if (lastIdx - prevIdx < stride) {
                    labelIdx[labelIdx.length - 1] = lastIdx;
                } else {
                    labelIdx.push(lastIdx);
                }
            }
        }

        const line = `<polyline points="${coords.map(c => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ')}" fill="none" stroke="var(--accent-color)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;

        const dots = coords.map(c =>
            `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="3" fill="var(--accent-color)"/>`
        ).join('');

        const labels = labelIdx.map(i => {
            const c = coords[i];
            let anchor = 'middle';
            if (i === 0 && points.length > 1) anchor = 'start';
            else if (i === points.length - 1) anchor = 'end';
            const ly = c.y - 7;
            return `<text x="${c.x.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anchor}" font-size="12" font-weight="600" fill="var(--text-primary)">${this.escapeHTML(String(c.weight))}</text>`;
        }).join('');

        return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet" style="width:100%; height:auto; display:block; overflow:visible;">
            ${line}${dots}${labels}
        </svg>`;
    },

    renderExerciseProgress() {
        const container = document.getElementById('exercise-progress-list');
        if (!container) return;

        const inputEl = document.getElementById('progress-weeks-input');
        const allBtn = document.getElementById('btn-progress-all');

        if (this.progressWeeks === 'all') {
            if (inputEl) inputEl.value = '';
            if (allBtn) allBtn.classList.add('active');
        } else {
            if (inputEl) inputEl.value = this.progressWeeks || 4;
            if (allBtn) allBtn.classList.remove('active');
        }

        const series = this.getExerciseProgressSeries();
        if (series.length === 0) {
            const weeksText = this.progressWeeks === 'all' 
                ? 'het hele logboek' 
                : ((this.progressWeeks || 4) === 1 ? 'afgelopen week' : `afgelopen ${this.progressWeeks || 4} weken`);
            container.innerHTML = `<p class="text-muted text-sm text-center py-4">Geen trainingen met gewichten gelogd in ${weeksText}.</p>`;
            return;
        }

        // Sorteer op meest gelogde oefeningen
        series.sort((a, b) => b.points.length - a.points.length);

        let html = '';
        series.forEach(s => {
            const first = s.points[0].weight;
            const last = s.points[s.points.length - 1].weight;
            const diff = Math.round((last - first) * 10) / 10;
            const unitStr = s.unit ? ` ${s.unit}` : ' kg';
            let diffText = '';
            let diffColor = 'var(--text-muted)';
            if (s.points.length > 1) {
                diffText = diff === 0 ? 'gelijk' : (diff > 0 ? `+${diff}${unitStr}` : `${diff}${unitStr}`);
                diffColor = diff > 0 ? 'var(--status-green)' : (diff < 0 ? 'var(--status-red)' : 'var(--text-muted)');
            } else {
                diffText = '1 sessie';
            }

            // Bepaal all-time PR (Persoonlijk Record) voor deze oefening
            let prWeight = 0;
            let prReps = 0;
            let prBest1RM = 0;
            let prDuration = 0;
            const targetCanonKey = this.getCanonicalExerciseKey(s.name);
            const targetCanonName = this.getCanonicalExerciseName(s.name);

            if (typeof store !== 'undefined' && Array.isArray(store.logs)) {
                store.logs.forEach(log => {
                    if (!log || !log.exercises) return;
                    log.exercises.forEach(ex => {
                        if (!ex || !ex.name) return;
                        const exNames = String(ex.name || '').replace(/\s+/g, ' ').split(/ of /i).map(str => str.trim()).filter(Boolean);
                        exNames.forEach(displayName => {
                            const canonKey = this.getCanonicalExerciseKey(displayName);
                            const canonName = this.getCanonicalExerciseName(displayName);
                            if (canonKey === targetCanonKey || canonName === targetCanonName || displayName === s.name) {
                                (ex.details || []).forEach(d => {
                                    if (!d) return;
                                    if (s.isHold) {
                                        const sec = parseFloat(d.durationSeconds) || parseInt(d.reps, 10) || 0;
                                        if (sec > prDuration) prDuration = sec;
                                    } else if (s.isBodyweightReps) {
                                        const r = parseInt(d.reps, 10) || 0;
                                        if (r > prReps) prReps = r;
                                    } else {
                                        const w = parseFloat(d.weight) || 0;
                                        const r = parseInt(d.reps, 10) || 0;
                                        if (w > 0 || r > 0) {
                                            const est1RM = w > 0 ? (r === 1 ? w : w * (1 + r / 30)) : 0;
                                            if (est1RM > prBest1RM || (est1RM === prBest1RM && w > prWeight) || (w === 0 && r > prReps && prWeight === 0)) {
                                                prBest1RM = est1RM;
                                                prWeight = w;
                                                prReps = r;
                                            }
                                        }
                                    }
                                });
                            }
                        });
                    });
                });
            }

            // Fallback naar s.points indien nodig
            if (!prWeight && !prReps && !prDuration && s.points.length > 0) {
                s.points.forEach(p => {
                    if (s.isHold) {
                        if (p.weight > prDuration) prDuration = p.weight;
                    } else if (s.isBodyweightReps) {
                        if (p.weight > prReps) prReps = p.weight;
                    } else {
                        const est1RM = p.weight > 0 ? (p.reps === 1 ? p.weight : p.weight * (1 + p.reps / 30)) : 0;
                        if (est1RM > prBest1RM || p.weight > prWeight) {
                            prBest1RM = est1RM;
                            prWeight = p.weight;
                            prReps = p.reps;
                        }
                    }
                });
            }

            let prValueHtml = '';
            if (s.isHold && prDuration > 0) {
                prValueHtml = `
                    <div class="pr-display-row" style="display:flex; align-items:center; gap:6px; margin-top:4px;">
                        <span class="pr-crown-badge" title="Persoonlijk Record (PR)"><span class="pr-crown-text">PR</span></span>
                        <span class="pr-value" style="font-weight:700; font-size:calc(0.95rem - 4px); color:var(--text-primary);">${prDuration} sec</span>
                    </div>
                `;
            } else if (s.isBodyweightReps && prReps > 0) {
                prValueHtml = `
                    <div class="pr-display-row" style="display:flex; align-items:center; gap:6px; margin-top:4px;">
                        <span class="pr-crown-badge" title="Persoonlijk Record (PR)"><span class="pr-crown-text">PR</span></span>
                        <span class="pr-value" style="font-weight:700; font-size:calc(0.95rem - 4px); color:var(--text-primary);">${prReps} reps</span>
                    </div>
                `;
            } else if (prWeight > 0 || prReps > 0) {
                prValueHtml = `
                    <div class="pr-display-row" style="display:flex; align-items:center; gap:6px; margin-top:4px;">
                        <span class="pr-crown-badge" title="Persoonlijk Record (PR)"><span class="pr-crown-text">PR</span></span>
                        <div class="pr-value" style="font-size:calc(0.95rem - 4px); font-weight:700; color:var(--text-primary);">
                            ${prWeight > 0 ? `${prWeight} kg` : '0 kg'} ${prReps > 0 ? `<span class="text-xs font-normal text-muted">× ${prReps}</span>` : ''}
                        </div>
                    </div>
                `;
            }

            let rmHtml = '';
            if (!s.isHold && s.unit === 'kg') {
                let best1RM = 0;
                s.points.forEach(p => {
                    const est = this.estimate1RM(p.weight, p.reps);
                    if (est && est > best1RM) best1RM = est;
                });
                if (best1RM > 0) {
                    rmHtml = `<span>Geschat 1RM: ${Math.round(best1RM)} kg</span>`;
                }
            }

            html += `
                <div class="glass-panel progress-card" style="padding: 16px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                        <div style="font-weight:600; font-size:0.95rem; color:var(--text-primary);">${this.escapeHTML(String(s.name))}</div>
                        <div class="text-sm" style="color:${diffColor}; font-weight:600; white-space:nowrap;">${diffText}</div>
                    </div>
                    ${prValueHtml}
                    <div class="mt-3 mb-2">${this.buildSparklineSVG(s.points, s.unit || 'kg')}</div>
                    <div class="text-sm text-muted" style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; font-size:0.75rem;">
                        <span>${s.points.length} sessie${s.points.length > 1 ? 's' : ''}</span>
                        ${rmHtml}
                        <span>Laatst: ${last}${unitStr}</span>
                    </div>
                </div>
            `;
        });
        container.innerHTML = html;
    },

    renderMuscleStats() {
        const grid = document.getElementById('muscle-stats-grid');
        if (!grid) return;

        const stats = {};

        // Build a fallback map from all plans
        const fallbackMap = {};
        store.plans.forEach(plan => {
            if (plan.sessions) {
                plan.sessions.forEach(session => {
                    if (session.exercises) {
                        session.exercises.forEach(ex => {
                            if (ex.muscleGroups && ex.muscleGroups.length > 0) {
                                fallbackMap[ex.name] = ex.muscleGroups;
                            }
                        });
                    }
                });
            }
        });

        // Loop over all logs
        store.logs.forEach(log => {
            const sessionMuscles = new Set();
            
            if (log.exercises) {
                log.exercises.forEach(ex => {
                    let muscles = ex.muscleGroups;
                    if (!muscles || muscles.length === 0) {
                        muscles = fallbackMap[ex.name] || ['overig'];
                    }
                    // Normaliseren zodat synoniemen en subgroepen samen tellen
                    muscles = [...new Set(muscles.map(m => this.normalizeMuscleGroup(m)))];
                    const primaryMuscle = muscles[0];

                    muscles.forEach(m => {
                        sessionMuscles.add(m);
                        if (!stats[m]) stats[m] = { sessions: 0, reps: 0, maxWeight: 0, maxReps: 0 };
                        
                        if (ex.details) {
                            ex.details.forEach(detail => {
                                const reps = parseInt(detail.reps) || 0;
                                const weight = parseFloat(detail.weight) || 0;
                                
                                stats[m].reps += reps;
                                if (reps > stats[m].maxReps) stats[m].maxReps = reps;
                                // Max weight alleen toekennen aan de primaire spiergroep van de oefening
                                if (m === primaryMuscle && weight > stats[m].maxWeight) {
                                    stats[m].maxWeight = weight;
                                }
                            });
                        }
                    });
                });
            }

            // Increment session count for each muscle trained in this log
            sessionMuscles.forEach(m => {
                if (!stats[m]) stats[m] = { sessions: 0, reps: 0, maxWeight: 0, maxReps: 0 };
                stats[m].sessions++;
            });
        });

        // Generate HTML (GOF-70 Variant 1: Visuele Horizontale Balken)
        const muscleKeys = Object.keys(stats).sort((a, b) => stats[b].sessions - stats[a].sessions);
        
        if (muscleKeys.length === 0) {
            grid.innerHTML = '<p class="text-muted text-sm">Nog geen spiergroep-data beschikbaar.</p>';
            return;
        }

        const maxSessions = Math.max(1, ...muscleKeys.map(k => stats[k].sessions || 0));

        let html = '';
        muscleKeys.forEach(m => {
            const data = stats[m];
            const meta = this.getMuscleMeta(m);
            const maxWeightDisplay = data.maxWeight > 0 ? `${data.maxWeight} kg` : '-';
            const barWidthPct = Math.max(6, Math.min(100, Math.round(((data.sessions || 0) / maxSessions) * 100)));
            const sessionLabel = `${data.sessions} sessie${data.sessions === 1 ? '' : 's'}`;
            
            html += `
                <div class="glass-panel muscle-bar-card">
                    <div class="muscle-bar-top">
                        <div class="muscle-bar-title-group">
                            <div class="stat-icon-wrapper" style="width:32px; height:32px; padding:4px; border-radius:9px; display:grid; place-items:center; background:rgba(255,255,255,0.05); color:${meta.color};">
                                ${this.getMuscleIconHtml(m, 18)}
                            </div>
                            <div class="muscle-bar-name">${this.escapeHTML(meta.name)}</div>
                        </div>
                        <div class="muscle-bar-meta">${sessionLabel} • Max ${maxWeightDisplay} • ${data.reps} reps</div>
                    </div>
                    <div class="muscle-bar-track" role="progressbar" aria-valuenow="${barWidthPct}" aria-valuemin="0" aria-valuemax="100" aria-label="${this.escapeHTML(meta.name)} trainingsfrequentie">
                        <div class="muscle-bar-fill" style="width:${barWidthPct}%; background:${meta.color || 'var(--accent-color)'};"></div>
                    </div>
                </div>
            `;
        });

        grid.innerHTML = html;
    },

    renderAchievements() {
        const grid = document.getElementById('achievements-grid');
        if (!grid) return;
        
        const logs = store.logs;
        const totalWorkouts = logs.length;
        
        // Define all 22 achievements
        const allAchievements = [
            { id: 'first_step', title: 'De Eerste Stap', desc: '1e training voltooid!', icon: 'directions_walk', unlocked: false },
            { id: 'taste_it', title: 'De Smaak te Pakken', desc: '3 trainingen voltooid.', icon: 'local_fire_department', unlocked: false },
            { id: 'unstoppable', title: 'Niet Te Stoppen', desc: '10 trainingen voltooid.', icon: 'trending_up', unlocked: false },
            { id: 'century', title: '100 Club', desc: '100 trainingen in het logboek!', icon: 'military_tech', unlocked: false },
            { id: 'rhythm', title: 'Vast in het Ritme', desc: '4 weken op rij getraind.', icon: 'event_available', unlocked: false },
            { id: 'exorcist', title: 'Bankhanger Exorcist', desc: 'Getraind na >5 dagen rust.', icon: 'weekend', unlocked: false },
            { id: 'golden_path', title: 'De Gouden Middenweg', desc: 'Perfecte rust genomen.', icon: 'balance', unlocked: false },
            { id: 'chest', title: 'Borst Vooruit', desc: 'Focus op borstspieren.', icon: 'fitness_center', unlocked: false },
            { id: 'back', title: 'Vleugels Kweken', desc: 'Focus op rugspieren.', icon: 'flight_takeoff', unlocked: false },
            { id: 'shoulders', title: 'Bolder Schouders', desc: 'Focus op schouders.', icon: 'accessibility_new', unlocked: false },
            { id: 'legs', title: 'T-Rex Mode Geactiveerd', desc: 'Never skip leg day.', icon: 'cruelty_free', unlocked: false },
            { id: 'glutes', title: 'Perzik Power', desc: 'Bouwen aan bilspieren.', icon: 'sports_gymnastics', unlocked: false },
            { id: 'core', title: 'Wasbordje in de Maak', desc: 'Focus op core.', icon: 'grid_on', unlocked: false },
            { id: 'arms', title: 'Mouwenscheurder', desc: 'Focus op armen.', icon: 'sports_martial_arts', unlocked: false },
            { id: 'calisthenics', title: 'Zwaartekracht Ontkenner', desc: '>80% bodyweight sessie.', icon: 'sports_gymnastics', unlocked: false },
            { id: 'iron', title: 'Zwaar Metaal', desc: 'Puur krachtwerk sessie.', icon: 'fitness_center', unlocked: false },
            { id: 'oops', title: 'Oeps, ik deed het weer', desc: 'Twee workouts op 1 dag.', icon: 'looks_two', unlocked: false },
            { id: 'night', title: 'De Nachtbraker', desc: 'Trainen tussen 00:00 - 04:00.', icon: 'bedtime', unlocked: false },
            { id: 'bird', title: 'Vroege Vogel', desc: 'Trainen voor 06:00.', icon: 'wb_twilight', unlocked: false },
            { id: 'weekend', title: 'Weekend Warrior', desc: 'Zware workout in het weekend.', icon: 'celebration', unlocked: false },
            { id: 'flash', title: 'Flash', desc: 'Workout < 15 minuten.', icon: 'bolt', unlocked: false },
            { id: 'marathon', title: 'Marathon Strijder', desc: 'Workout > 90 minuten.', icon: 'timer', unlocked: false }
        ];

        // Evaluate logic (lookup op id i.p.v. een array-scan per conditie per log)
        const byId = new Map(allAchievements.map(a => [a.id, a]));
        const unlock = id => { const a = byId.get(id); if (a) a.unlocked = true; };
        if (totalWorkouts >= 1) unlock('first_step');
        if (totalWorkouts >= 3) unlock('taste_it');
        if (totalWorkouts >= 10) unlock('unstoppable');
        if (totalWorkouts >= 100) unlock('century');
        
        let lastDate = null;
        let datesMap = {};
        let weeksMap = {};

        logs.forEach(log => {
            const d = new Date(log.date);
            const dateString = d.toDateString();
            const hour = d.getHours();
            const dayOfWeek = d.getDay();
            
            datesMap[dateString] = (datesMap[dateString] || 0) + 1;
            if (datesMap[dateString] >= 2) unlock('oops');

            if (hour >= 0 && hour < 4) unlock('night');
            if (hour >= 4 && hour < 6) unlock('bird');
            if (dayOfWeek === 0 || dayOfWeek === 6) unlock('weekend');
            if (log.duration < 15) unlock('flash');
            if (log.duration > 90) unlock('marathon');

            if (lastDate) {
                const diffDays = (d - lastDate) / (1000 * 60 * 60 * 24);
                if (diffDays > 5) unlock('exorcist');
                if (diffDays > 1.5 && diffDays <= 2.5) unlock('golden_path');
            }

            // Weekstart (maandag) als sleutel, zodat de jaargrens geen rol speelt
            weeksMap[this.getWeekStart(d)] = true;

            lastDate = d;

            if (log.exercises && log.exercises.length > 0) {
                // Tel per spiergroep via de schema-metadata; alleen bij oude logs zonder
                // muscleGroups vallen we terug op naam-herkenning
                const groupCounts = {};
                let bwCount = 0, weightCount = 0;

                log.exercises.forEach(ex => {
                    const groups = (ex.muscleGroups && ex.muscleGroups.length > 0)
                        ? [...new Set(ex.muscleGroups.map(mg => this.normalizeMuscleGroup(mg)))]
                        : this.guessMuscleGroupsFromName(ex.name);
                    groups.forEach(g => groupCounts[g] = (groupCounts[g] || 0) + 1);

                    // Gewicht gelogd? Dan telt de oefening als krachtwerk, anders als bodyweight
                    const hasWeight = ex.details && ex.details.some(d => parseFloat(d.weight) > 0);
                    if (hasWeight) weightCount++;
                    else bwCount++;
                });

                if ((groupCounts['chest'] || 0) >= 3) unlock('chest');
                if ((groupCounts['back'] || 0) >= 3) unlock('back');
                if ((groupCounts['shoulders'] || 0) >= 3) unlock('shoulders');
                if ((groupCounts['legs'] || 0) >= 3) unlock('legs');
                if ((groupCounts['glutes'] || 0) >= 2) unlock('glutes');
                if ((groupCounts['core'] || 0) >= 3) unlock('core');
                if ((groupCounts['arms'] || 0) >= 3) unlock('arms');

                if (bwCount > weightCount && bwCount >= 3) unlock('calisthenics');
                if (weightCount > bwCount && weightCount >= 3) unlock('iron');
            }
        });

        // 4 weken op rij getraind: opeenvolgende weekstarts liggen exact 1 week uit elkaar
        const weekStarts = Object.keys(weeksMap).map(Number).sort((a, b) => a - b);
        let consecutiveWeeks = 1;
        for(let i=1; i<weekStarts.length; i++) {
            const expectedNext = new Date(weekStarts[i-1]);
            expectedNext.setDate(expectedNext.getDate() + 7);
            if (expectedNext.getTime() === weekStarts[i]) consecutiveWeeks++;
            else consecutiveWeeks = 1;
            if (consecutiveWeeks >= 4) unlock('rhythm');
        }

        // Render grid: behaalde badges eerst, daarna de nog te verdienen (vergrijsd)
        grid.innerHTML = '';
        grid.style.display = 'grid';

        const sortedAchievements = [...allAchievements].sort((a, b) => (b.unlocked ? 1 : 0) - (a.unlocked ? 1 : 0));

        sortedAchievements.forEach(ach => {
            const el = document.createElement('div');
            el.className = `glass-panel achievement ${ach.unlocked ? 'unlocked' : 'locked'}`;
            if (el.dataset) {
                el.dataset.achievementId = ach.id;
            } else {
                el.setAttribute('data-achievement-id', ach.id);
            }
            el.style.textAlign = 'center';
            el.style.padding = '16px';
            el.style.display = 'flex';
            el.style.flexDirection = 'column';
            el.style.alignItems = 'center';
            el.style.justifyContent = 'center';
            el.style.gap = '8px';

            el.innerHTML = `
                <div class="stat-icon-wrapper text-accent" style="width:48px; height:48px; margin: 0 auto; background:rgba(59, 130, 246, 0.2);">
                    <span class="material-icons-round">${ach.unlocked ? this.escapeHTML(ach.icon) : 'lock'}</span>
                </div>
                <div style="font-weight:600; font-size:0.85rem; line-height:1.2; margin-top:4px;">${this.escapeHTML(ach.title)}</div>
                <div class="text-sm text-muted" style="font-size:0.7rem; line-height:1.3;">${this.escapeHTML(ach.desc)}</div>
            `;
            grid.appendChild(el);
        });
    },

    formatLogTimeRange(log) {
        if (!log) return '';
        let startD, endD;
        if (log.startTime && log.endTime) {
            startD = new Date(log.startTime);
            endD = new Date(log.endTime);
        } else if (log.date) {
            endD = new Date(log.date);
            const durationMin = typeof log.duration === 'number' && log.duration >= 0 ? log.duration : 0;
            startD = new Date(endD.getTime() - durationMin * 60000);
        }
        if (!startD || !endD || isNaN(startD.getTime()) || isNaN(endD.getTime())) return '';
        const formatTime = d => d.toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });
        return `${formatTime(startD)} - ${formatTime(endD)}`;
    },

    // --- LOGBOEK & KALENDER (GOF-44) ---
    historyPageSize: 20,
    historyVisibleCount: 20,
    historyViewMode: 'list',
    calendarYear: new Date().getFullYear(),
    calendarMonth: new Date().getMonth(),
    calendarSelectedDate: null,

    getSavedHistoryViewMode() {
        try {
            if (typeof localStorage !== 'undefined') {
                const saved = localStorage.getItem('gofitness_history_view_mode');
                if (saved === 'calendar' || saved === 'list') return saved;
            }
        } catch (e) {}
        return 'list';
    },

    setHistoryViewMode(mode) {
        this.historyViewMode = mode === 'calendar' ? 'calendar' : 'list';
        try {
            if (typeof localStorage !== 'undefined') {
                localStorage.setItem('gofitness_history_view_mode', this.historyViewMode);
            }
        } catch (e) {}
        this.updateHistoryViewToggleUI();
        if (this.historyViewMode === 'calendar') {
            this.renderHistoryCalendar();
        } else {
            this.renderHistory();
        }
    },

    updateHistoryViewToggleUI() {
        if (typeof document === 'undefined') return;
        const btnList = document.getElementById('btn-history-view-list');
        const btnCal = document.getElementById('btn-history-view-calendar');
        const hList = document.getElementById('history-list');
        const hCal = document.getElementById('history-calendar');

        const isCal = this.historyViewMode === 'calendar';
        if (btnList) {
            btnList.classList.toggle('active', !isCal);
            btnList.setAttribute('aria-pressed', (!isCal).toString());
        }
        if (btnCal) {
            btnCal.classList.toggle('active', isCal);
            btnCal.setAttribute('aria-pressed', isCal.toString());
        }
        if (hList) {
            hList.classList.toggle('hidden', isCal);
        }
        if (hCal) {
            hCal.classList.toggle('hidden', !isCal);
        }
    },

    getLocalDateKey(d) {
        if (!d) return '';
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
    },

    changeCalendarMonth(delta) {
        this.calendarMonth += delta;
        if (this.calendarMonth < 0) {
            this.calendarMonth = 11;
            this.calendarYear--;
        } else if (this.calendarMonth > 11) {
            this.calendarMonth = 0;
            this.calendarYear++;
        }
        this.renderHistoryCalendar();
    },

    goToCalendarToday() {
        const now = new Date();
        this.calendarYear = now.getFullYear();
        this.calendarMonth = now.getMonth();
        this.calendarSelectedDate = this.getLocalDateKey(now);
        this.renderHistoryCalendar();
    },

    selectCalendarDate(dateKey) {
        this.calendarSelectedDate = dateKey;
        this.renderHistoryCalendar();
    },

    loadMoreHistory() {
        this.historyVisibleCount += this.historyPageSize;
        this.renderHistory();
    },

    // Stabiele kleur per schemanaam voor de chip op de kaart (hue 0-359)
    planChipHue(planName) {
        const s = String(planName || '');
        let h = 0;
        for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
        return h % 360;
    },

    // Duur-oefeningen (plank, roeimachine, ...) loggen seconden in het reps-veld;
    // die mogen niet meetellen als gewicht x herhalingen of in een 1RM-schatting
    isDurationLogExercise(ex) {
        if (!ex) return false;
        const name = ex.originalName || ex.name;
        if (typeof this.isHoldExercise === 'function' && this.isHoldExercise({ name })) return true;
        const t = typeof this.detectExerciseType === 'function' ? this.detectExerciseType(name) : null;
        return !!(t && t.exerciseType === 'duration');
    },

    formatVolume(kg) {
        return Math.round(kg).toLocaleString('nl-NL');
    },

    // Tijdgroepen voor het logboek: Deze week, Vorige week, daarna per maand.
    // Verwacht logs nieuwste-eerst; geeft groepen in dezelfde volgorde terug.
    groupHistoryLogs(logsDesc, now = new Date()) {
        const thisWeekStart = this.getWeekStart(now);
        const lastWeekStart = thisWeekStart - 7 * 86400000;
        const groups = [];
        const byKey = new Map();
        logsDesc.forEach(log => {
            const t = this.parseLogDate(log.date);
            let key, label;
            if (!t) {
                key = 'onbekend'; label = 'Onbekende datum';
            } else if (t >= thisWeekStart) {
                key = 'deze-week'; label = 'Deze week';
            } else if (t >= lastWeekStart) {
                key = 'vorige-week'; label = 'Vorige week';
            } else {
                const d = new Date(t);
                key = `${d.getFullYear()}-${d.getMonth()}`;
                const month = d.toLocaleDateString('nl-NL', { month: 'long', year: 'numeric' });
                label = month.charAt(0).toUpperCase() + month.slice(1);
            }
            if (!byKey.has(key)) {
                const g = { key, label, logs: [] };
                byKey.set(key, g);
                groups.push(g);
            }
            byKey.get(key).logs.push(log);
        });
        return groups;
    },

    // Eén chronologische pass over alle logs: per set of hij een PR was op dat moment
    // (alleen als er al eerdere data van die oefening was, net als in de workout-view),
    // het verschil met de vorige keer per set, en het totale volume per sessie.
    buildHistoryAnnotations() {
        const logsAsc = [...(store.logs || [])].sort((a, b) => this.parseLogDate(a.date) - this.parseLogDate(b.date));
        const max1RM = new Map();
        const maxReps = new Map();
        const lastDetails = new Map();
        const lastSessionVolume = new Map();
        const result = new Map();
        const num = v => { const n = parseFloat(v); return isNaN(n) ? 0 : n; };

        logsAsc.forEach(log => {
            let volume = 0;
            let prCount = 0;
            const exercises = (log.exercises || []).map(ex => {
                const key = this.getCanonicalExerciseKey(ex.name) || String(ex.name || '').toLowerCase();
                const isDuration = this.isDurationLogExercise(ex);
                const prev = lastDetails.get(key) || null;
                const prSets = new Set();
                const deltas = [];
                (ex.details || []).forEach((d, i) => {
                    const w = num(d && d.weight);
                    const r = num(d && d.reps);
                    if (!isDuration && w > 0 && r > 0) volume += w * r;

                    const had1RM = max1RM.get(key) || 0;
                    const hadReps = maxReps.get(key) || 0;
                    if (!isDuration && w > 0 && r > 0) {
                        const est = this.estimate1RM(w, r) || 0;
                        if (had1RM > 0 && est > had1RM + 0.01) prSets.add(i);
                        if (est > had1RM) max1RM.set(key, est);
                    } else if ((isDuration || w === 0) && r > 0) {
                        if (had1RM === 0 && hadReps > 0 && r > hadReps) prSets.add(i);
                        if (r > hadReps) maxReps.set(key, r);
                    }

                    const p = prev && prev[i];
                    if (p) {
                        const pw = num(p.weight), pr = num(p.reps);
                        if (w > 0 && pw > 0 && w !== pw) deltas.push({ kind: 'kg', value: Math.round((w - pw) * 10) / 10 });
                        else if (w === 0 && pw === 0 && r > 0 && pr > 0 && r !== pr) deltas.push({ kind: 'reps', value: r - pr });
                        else deltas.push(null);
                    } else {
                        deltas.push(null);
                    }
                });
                // Eén PR per oefening tellen: "7 PR" op drie oefeningen leest als ruis
                if (prSets.size > 0) prCount += 1;

                // Trend per oefening t.o.v. de vorige keer: volume (kg x reps), of reps bij bodyweight
                const sums = details => (details || []).reduce((acc, d) => {
                    const w = num(d && d.weight), r = num(d && d.reps);
                    if (!isDuration && w > 0 && r > 0) acc.volume += w * r;
                    else if ((isDuration || w === 0) && r > 0) acc.reps += r;
                    return acc;
                }, { volume: 0, reps: 0 });
                let trend = null;
                if (prev) {
                    const cur = sums(ex.details), was = sums(prev);
                    if (cur.volume > 0 && was.volume > 0) trend = { kind: 'kg', value: Math.round(cur.volume - was.volume) };
                    else if (cur.volume === 0 && was.volume === 0 && cur.reps > 0 && was.reps > 0) trend = { kind: 'reps', value: cur.reps - was.reps };
                }

                if (Array.isArray(ex.details) && ex.details.length > 0) lastDetails.set(key, ex.details);
                return { prSets, deltas, trend };
            });

            // Volume-delta t.o.v. de vorige keer dat deze sessie (zelfde schema + naam) gedaan is
            const sessionKey = (log.planId || log.planName || '') + '|' + (log.sessionName || '');
            const prevVolume = lastSessionVolume.get(sessionKey);
            const volumeDelta = (prevVolume !== undefined && prevVolume > 0 && volume > 0) ? Math.round(volume - prevVolume) : null;
            const volumePct = volumeDelta !== null ? Math.round(((volume - prevVolume) / prevVolume) * 100) : null;
            if (volume > 0) lastSessionVolume.set(sessionKey, volume);

            result.set(log.id, { volume, prCount, volumeDelta, volumePct, prevVolume: prevVolume !== undefined ? prevVolume : null, exercises });
        });
        return result;
    },

    // --- LOGBOEK: acties, undo en herhalen ---
    pendingLogDeletes: new Map(),
    _historyMenuListenerBound: false,

    ensureHistoryMenuListener() {
        if (this._historyMenuListenerBound || typeof document === 'undefined') return;
        this._historyMenuListenerBound = true;
        document.addEventListener('click', (e) => {
            if (e.target && e.target.closest && e.target.closest('.history-menu-wrap')) return;
            this.closeHistoryMenus();
        });
    },

    closeHistoryMenus() {
        let closed = false;
        document.querySelectorAll('.history-menu:not(.hidden)').forEach(menu => {
            menu.classList.add('hidden');
            const btn = menu.parentElement ? menu.parentElement.querySelector('.history-menu-btn') : null;
            if (btn) btn.setAttribute('aria-expanded', 'false');
            closed = true;
        });
        return closed;
    },

    toggleHistoryMenu(btn) {
        if (!btn) return;
        const wrap = btn.closest('.history-menu-wrap');
        const menu = wrap ? wrap.querySelector('.history-menu') : null;
        if (!menu) return;
        const willOpen = menu.classList.contains('hidden');
        this.closeHistoryMenus();
        if (willOpen) {
            menu.classList.remove('hidden');
            btn.setAttribute('aria-expanded', 'true');
            const first = menu.querySelector('[role="menuitem"]');
            if (first && typeof first.focus === 'function') first.focus();
        }
    },

    // Toast met een actieknop (bijv. "Ongedaan maken"); blijft langer staan dan een gewone toast
    showActionToast(message, actionLabel, onAction, durationMs = 6000) {
        const container = document.getElementById('toast-container');
        if (!container) return null;
        const toast = document.createElement('div');
        toast.className = 'toast action-toast';
        toast.innerHTML = html`
            <div style="flex: 1; font-weight: 500; font-size: 0.9rem;">${message}</div>
            <button type="button" class="toast-action">${actionLabel}</button>
        `;
        const remove = () => { if (container.contains(toast)) container.removeChild(toast); };
        toast.querySelector('.toast-action').addEventListener('click', () => { remove(); if (typeof onAction === 'function') onAction(); });
        container.appendChild(toast);
        toast._timer = setTimeout(remove, durationMs);
        toast.remove = remove;
        return toast;
    },

    // Verwijderen met undo: de sessie verdwijnt direct uit het logboek, maar wordt
    // pas na de undo-periode echt verwijderd (incl. tombstone voor sync). Zo kan een
    // teruggedraaide verwijdering nooit al als tombstone naar de cloud zijn.
    deleteLogWithUndo(logId) {
        if (!logId || this.pendingLogDeletes.has(logId)) return;
        const log = store.logs.find(l => l.id === logId);
        if (!log) return;
        const timer = setTimeout(() => this.finalizeLogDelete(logId), 6000);
        this.pendingLogDeletes.set(logId, { timer, toast: null });
        this.renderHistory();
        const toast = this.showActionToast(`Sessie '${log.sessionName || 'Sessie'}' verwijderd.`, 'Ongedaan maken', () => this.undoLogDelete(logId), 6000);
        const pending = this.pendingLogDeletes.get(logId);
        if (pending) pending.toast = toast;
    },

    undoLogDelete(logId) {
        const pending = this.pendingLogDeletes.get(logId);
        if (!pending) return;
        clearTimeout(pending.timer);
        if (pending.toast && pending.toast.remove) pending.toast.remove();
        this.pendingLogDeletes.delete(logId);
        this.renderHistory();
        this.showToast('Verwijderen ongedaan gemaakt.', 'success');
    },

    finalizeLogDelete(logId) {
        const pending = this.pendingLogDeletes.get(logId);
        if (pending) {
            clearTimeout(pending.timer);
            if (pending.toast && pending.toast.remove) pending.toast.remove();
            this.pendingLogDeletes.delete(logId);
        }
        if (!store.logs.some(l => l.id === logId)) return;
        store.recordDeletion('logs', logId);
        store.logs = store.logs.filter(l => l.id !== logId);
        store.save();
        this.renderProgress();
        this.renderHome();
        this.pushFriendStats();
    },

    // Bij het verlaten van de app mag een lopende undo-periode geen verwijdering kwijtraken
    flushPendingLogDeletes() {
        [...this.pendingLogDeletes.keys()].forEach(id => this.finalizeLogDelete(id));
    },

    // Bouwt een workout-oefening uit een gelogde oefening (voor "Herhalen" zonder schema)
    buildExerciseFromLog(logEx) {
        const isNonEmpty = v => v !== null && v !== undefined && String(v).trim() !== '';
        const num = v => { const n = parseFloat(v); return isNaN(n) ? 0 : n; };
        const details = Array.isArray(logEx.details) ? logEx.details : [];
        const hasWeight = details.some(d => num(d && d.weight) > 0);
        const hasLevel = details.some(d => isNonEmpty(d && d.level));
        const lookupName = logEx.chosenVariation || logEx.originalName || logEx.name;
        const resolved = this.resolveExerciseMetrics(lookupName);
        let trackMetrics = [...resolved.trackMetrics];
        if (hasWeight && resolved.exerciseType !== 'duration' && !trackMetrics.includes('weight')) {
            trackMetrics = ['weight', ...trackMetrics];
        } else if (!hasWeight && details.length > 0 && resolved.exerciseType === 'weight_reps' && !this.isKnownWeightedExercise(lookupName)) {
            trackMetrics = ['reps'];
        }
        if (hasLevel && !trackMetrics.includes('level')) trackMetrics.push('level');

        const firstReps = details.find(d => isNonEmpty(d && d.reps));
        const exObj = {
            id: 'ex_' + Math.random().toString(36).slice(2, 11),
            name: logEx.originalName || logEx.name,
            muscleGroups: logEx.muscleGroups || [],
            exerciseType: resolved.exerciseType,
            category: resolved.category,
            trackMetrics,
            sets: Math.max(parseInt(logEx.totalSets, 10) || 0, details.length, 1)
        };
        if (logEx.chosenVariation) exObj.chosenVariation = logEx.chosenVariation;
        if (firstReps) exObj.reps = String(firstReps.reps);
        return exObj;
    },

    // Zet de gewichten (en standen) van een gelogde sessie als startpunt in de actieve workout
    prefillWorkoutFromLog(log) {
        if (!this.activeWorkout || !Array.isArray(this.activeWorkout.exercises)) return;
        const isNonEmpty = v => v !== null && v !== undefined && String(v).trim() !== '';
        const logExercises = (log.exercises || []).filter(e => e && e.name);
        const keyOf = e => this.getCanonicalExerciseKey(e.chosenVariation || e.name);
        const used = new Set();
        this.activeWorkout.exercises.forEach((ex, idx) => {
            let match = logExercises[idx] && !used.has(idx) && keyOf(logExercises[idx]) === keyOf(ex) ? logExercises[idx] : null;
            if (!match) {
                const j = logExercises.findIndex((le, k) => !used.has(k) && keyOf(le) === keyOf(ex));
                if (j !== -1) match = logExercises[j];
            }
            if (!match) return;
            used.add(logExercises.indexOf(match));
            const details = Array.isArray(match.details) ? match.details : [];
            if (!Array.isArray(ex.weights)) ex.weights = Array(ex.sets || 0).fill('');
            details.forEach((d, i) => {
                if (i >= (ex.sets || 0)) return;
                if (isNonEmpty(d && d.weight) && parseFloat(d.weight) > 0) ex.weights[i] = String(d.weight);
                if (isNonEmpty(d && d.level)) {
                    if (!Array.isArray(ex.levels)) ex.levels = Array(ex.sets || 0).fill('');
                    ex.levels[i] = String(d.level);
                }
            });
            if (match.chosenVariation && !ex.chosenVariation) ex.chosenVariation = match.chosenVariation;
        });
    },

    // "Herhaal deze sessie": start een workout met dezelfde oefeningen en de gewichten
    // van toen als startpunt. Bestaat de sessie nog in het schema, dan gebruiken we die
    // definitie (alternatieven, rep-ranges); anders wordt hij uit het log opgebouwd.
    repeatLoggedSession(logId) {
        const log = store.logs.find(l => l.id === logId);
        if (!log) return;
        if (this.activeWorkout) {
            this.showToast('Rond eerst je huidige training af of annuleer die.', 'error');
            return;
        }
        const logExercises = (log.exercises || []).filter(e => e && e.name);
        if (logExercises.length === 0) {
            this.showToast('Deze sessie heeft geen oefeningen om te herhalen.', 'error');
            return;
        }

        const plan = log.planId ? store.plans.find(p => p.id === log.planId) : null;
        const planSession = (plan && Array.isArray(plan.sessions))
            ? plan.sessions.find(s => (s.id || s.sessionId) === log.sessionId)
            : null;

        if (planSession && Array.isArray(planSession.exercises) && planSession.exercises.length > 0) {
            this.startWorkout(planSession, plan);
        } else {
            const session = {
                id: 'repeat_' + Date.now(),
                name: log.sessionName || 'Sessie',
                exercises: logExercises.map(ex => this.buildExerciseFromLog(ex))
            };
            const repeatPlan = plan || { id: log.planId || 'custom_plan', name: log.planName || 'Overige Sessies' };
            this.startWorkout(session, repeatPlan);
        }

        this.prefillWorkoutFromLog(log);
        store.saveActiveWorkoutState(this.activeWorkout);
        if (document.getElementById('workout-exercise-list')) this.renderWorkoutExercises();
        this.showToast(`Sessie '${log.sessionName || 'Sessie'}' gestart met de gewichten van de vorige keer.`, 'success');
    },

    createHistoryCardElement(log, ann = null) {
        if (!ann) {
            const annotations = this.buildHistoryAnnotations();
            ann = annotations.get(log.id) || { volume: 0, prCount: 0, volumeDelta: null, volumePct: null, prevVolume: null, exercises: [] };
        }
        const isNonEmpty = val => val !== null && val !== undefined && String(val).trim() !== '';
        const fmt = v => (isNonEmpty(v) ? String(v).replace('.', ',') : '');
        const dateStr = new Date(log.date).toLocaleDateString('nl-NL', { weekday: 'short', day: 'numeric', month: 'short' });
        const timeRange = this.formatLogTimeRange(log);
        const planName = log.planName || 'Overige Sessies';
        const exercises = log.exercises || [];

        const metaParts = [];
        if (log.duration != null) metaParts.push(`${log.duration} min`);
        metaParts.push(`${exercises.length || log.exercisesCompleted || 0} oefening${(exercises.length || log.exercisesCompleted || 0) === 1 ? '' : 'en'}`);
        const doneSets = exercises.reduce((n, ex) => n + ((ex.details || []).length || ex.setsCompleted || 0), 0);
        const totalSets = exercises.reduce((n, ex) => n + Math.max(ex.totalSets || 0, (ex.details || []).length || ex.setsCompleted || 0), 0);
        if (totalSets > 0) metaParts.push(`${doneSets}/${totalSets} sets`);

        // Set-strip: per oefening een stipje per set. Gedaan = neutraal grijs,
        // gemist = open rondje, PR = accentkleur van het palet met een ring, zodat
        // het onderscheid in elk kleurpalet door vorm én kleur zichtbaar is.
        const strip = exercises.map((ex, exIdx) => {
            const done = (ex.details || []).length || ex.setsCompleted || 0;
            const total = Math.max(ex.totalSets || 0, done);
            const exAnn = ann.exercises[exIdx] || { prSets: new Set() };
            const dots = [];
            for (let i = 0; i < total; i++) {
                const cls = i < done ? (exAnn.prSets.has(i) ? 'set-dot done pr' : 'set-dot done') : 'set-dot missed';
                dots.push(html`<span class="${cls}"></span>`);
            }
            return html`<span class="set-strip-ex" title="${ex.name}: ${done}/${total} sets${exAnn.prSets.size > 0 ? ', PR' : ''}">${dots}</span>`;
        });

        // Detail: tabel per oefening met PR-markering en verschil met de vorige keer
        const anyLevel = exercises.some(ex => (ex.details || []).some(d => isNonEmpty(d && d.level)));
        const detailParts = exercises.length > 0 ? exercises.map((ex, exIdx) => {
            const exAnn = ann.exercises[exIdx] || { prSets: new Set(), deltas: [] };
            const details = ex.details || [];
            const rows = details.map((d, i) => {
                const delta = exAnn.deltas[i];
                const deltaHtml = delta
                    ? html`<span class="set-delta ${delta.value > 0 ? 'up' : 'down'}">${delta.value > 0 ? '+' : ''}${fmt(delta.value)}${delta.kind === 'reps' ? ' r' : ''}</span>`
                    : '';
                const prHtml = exAnn.prSets.has(i) ? html`<span class="pr-crown-badge" title="Persoonlijk Record (PR)"><span class="pr-crown-text">PR</span></span>` : '';
                const isBare = !isNonEmpty(d.weight) && !isNonEmpty(d.reps) && !isNonEmpty(d.level);
                return html`
                    <tr class="${exAnn.prSets.has(i) ? 'is-pr' : ''}">
                        <td class="set-col">${d.setNumber || i + 1} ${prHtml}</td>
                        <td class="num">${isBare ? rawHtml('<span class="text-muted">afgevinkt</span>') : fmt(d.weight)} ${!isBare ? deltaHtml : ''}</td>
                        <td class="num">${fmt(d.reps)}</td>
                        ${anyLevel ? html`<td class="num">${fmt(d.level)}</td>` : ''}
                    </tr>`;
            });
            return html`
                <div class="history-exercise">
                    <div class="history-exercise-title">${ex.name} <span class="text-muted">(${ex.setsCompleted != null ? ex.setsCompleted : details.length}/${ex.totalSets != null ? ex.totalSets : details.length} sets)</span>
                        ${exAnn.trend ? html`<span class="ex-trend ${exAnn.trend.value > 0 ? 'up' : (exAnn.trend.value < 0 ? 'down' : 'flat')}" title="Verschil met de vorige keer"><span class="material-icons-round" aria-hidden="true">${exAnn.trend.value > 0 ? 'trending_up' : (exAnn.trend.value < 0 ? 'trending_down' : 'trending_flat')}</span>${exAnn.trend.value > 0 ? '+' : ''}${exAnn.trend.value === 0 ? 'gelijk' : (exAnn.trend.kind === 'kg' ? this.formatVolume(exAnn.trend.value) + ' kg' : exAnn.trend.value + ' reps')}</span>` : ''}
                    </div>
                    ${rows.length > 0 ? html`
                        <table class="history-set-table">
                            <thead><tr><th>Set</th><th class="num">kg</th><th class="num">reps</th>${anyLevel ? html`<th class="num">stand</th>` : ''}</tr></thead>
                            <tbody>${rows}</tbody>
                        </table>` : html`<div class="text-sm text-muted">Afgevinkt, geen details</div>`}
                </div>`;
        }) : [html`<div class="text-sm text-muted mt-2">Afgevinkt, geen details (oude sessie).</div>`];

        const idArg = rawHtml(this.jsArg(log.id));
        const menu = html`
            <div class="history-menu-wrap">
                <button type="button" class="icon-btn history-menu-btn" aria-label="Acties voor deze sessie" aria-haspopup="menu" aria-expanded="false" onclick="event.stopPropagation(); app.toggleHistoryMenu(this)"><span class="material-icons-round" aria-hidden="true">more_vert</span></button>
                <div class="history-menu hidden" role="menu">
                    ${exercises.length > 0 ? html`<button type="button" role="menuitem" class="history-menu-item" onclick="event.stopPropagation(); app.closeHistoryMenus(); app.showEditLogModal(${idArg})"><span class="material-icons-round" aria-hidden="true">edit_note</span><span class="history-menu-label">Bewerken</span></button>` : ''}
                    ${exercises.length > 0 ? html`<button type="button" role="menuitem" class="history-menu-item" onclick="event.stopPropagation(); app.closeHistoryMenus(); app.repeatLoggedSession(${idArg})"><span class="material-icons-round" aria-hidden="true">replay</span><span class="history-menu-label">Herhalen</span></button>` : ''}
                    <button type="button" role="menuitem" class="history-menu-item" onclick="event.stopPropagation(); app.closeHistoryMenus(); app.openShareLogModal(${idArg})"><span class="material-icons-round" aria-hidden="true">share</span><span>Delen</span></button>
                    <button type="button" role="menuitem" class="history-menu-item danger" onclick="event.stopPropagation(); app.closeHistoryMenus(); app.deleteLogWithUndo(${idArg})"><span class="material-icons-round" aria-hidden="true">delete_outline</span><span class="history-menu-label">Verwijderen</span></button>
                </div>
            </div>`;

        const el = document.createElement('div');
        el.className = 'glass-panel history-card';
        el.innerHTML = html`
            <div class="history-card-head" role="button" tabindex="0" aria-expanded="false"
                 onclick="const d=this.nextElementSibling; d.classList.toggle('hidden'); this.setAttribute('aria-expanded', d.classList.contains('hidden') ? 'false' : 'true');"
                 onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}">
                <div class="history-card-main">
                    <div class="history-title-row">
                        <span class="history-session-name">${log.sessionName || 'Sessie'}</span>
                        <span class="plan-chip" style="--chip-h:${this.planChipHue(planName)}">${planName}</span>
                    </div>
                    <div class="history-meta text-sm text-muted">
                        <span>${dateStr}${timeRange ? ` · ${timeRange}` : ''}</span>
                        <span>${metaParts.join(' · ')}</span>
                        ${ann.volumePct !== null && ann.volumePct !== undefined ? html`<span class="volume-delta ${ann.volumePct > 0 ? 'up' : (ann.volumePct < 0 ? 'down' : 'flat')}" title="Trainingsvolume (gewicht x herhalingen) ten opzichte van de vorige keer dat je deze sessie deed">${ann.volumePct > 0 ? '+' : ''}${ann.volumePct === 0 ? 'gelijk' : ann.volumePct + '%'}</span>` : ''}
                        ${ann.prCount > 0 ? html`<span class="pr-crown-badge" title="${ann.prCount} persoonlijke record${ann.prCount === 1 ? '' : 's'}"><span class="pr-crown-text">${ann.prCount} PR</span></span>` : ''}
                    </div>
                    ${strip.length > 0 ? html`<div class="set-strip" aria-hidden="true">${strip}</div>` : ''}
                </div>
                <div class="history-card-actions">
                    <button type="button" class="icon-btn history-share-btn" aria-label="Sessie delen" title="Sessie delen" onclick="event.stopPropagation(); app.openShareLogModal(${idArg})"><span class="material-icons-round" aria-hidden="true">share</span></button>
                    ${menu}
                    <span class="material-icons-round text-muted history-chevron" aria-hidden="true">expand_more</span>
                </div>
            </div>
            <div class="hidden history-details">
                ${ann.volume > 0 ? html`<div class="history-volume text-sm text-muted">Volume <strong>${this.formatVolume(ann.volume)} kg</strong> (gewicht x herhalingen, opgeteld)${ann.prevVolume ? ` · vorige keer ${this.formatVolume(ann.prevVolume)} kg` : ''}</div>` : ''}
                ${detailParts}
            </div>
        `;
        return el;
    },

    renderHistory() {
        this.updateHistoryViewToggleUI();
        if (this.historyViewMode === 'calendar') {
            this.renderHistoryCalendar();
            return;
        }

        const hList = document.getElementById('history-list');
        if (!hList) return;
        hList.innerHTML = '';

        if (store.logs.length === 0) {
            hList.innerHTML = '<p class="text-muted">Nog geen sessies afgerond.</p>';
            return;
        }

        this.ensureHistoryMenuListener();
        const annotations = this.buildHistoryAnnotations();
        const logsDesc = [...store.logs]
            .filter(l => l && !this.pendingLogDeletes.has(l.id))
            .sort((a, b) => this.parseLogDate(b.date) - this.parseLogDate(a.date));
        const visible = logsDesc.slice(0, this.historyVisibleCount);
        const groups = this.groupHistoryLogs(visible);

        // Groepskoppen plakken onder de sticky top-nav van de view
        const topNav = document.querySelector('#view-progress .top-nav');
        const stickyTop = topNav && topNav.offsetHeight ? topNav.offsetHeight : 0;

        groups.forEach(group => {
            const header = document.createElement('div');
            header.className = 'history-group-header';
            header.style.top = stickyTop + 'px';
            header.innerHTML = html`<span>${group.label}</span><span class="history-group-count">${group.logs.length}</span>`;
            hList.appendChild(header);

            group.logs.forEach(log => {
                const ann = annotations.get(log.id) || { volume: 0, prCount: 0, volumeDelta: null, volumePct: null, prevVolume: null, exercises: [] };
                const el = this.createHistoryCardElement(log, ann);
                hList.appendChild(el);
            });
        });

        const remaining = logsDesc.length - visible.length;
        if (remaining > 0) {
            const more = document.createElement('button');
            more.className = 'btn-secondary w-full mt-3 history-load-more';
            more.textContent = `Eerdere sessies laden (${remaining} resterend)`;
            more.onclick = () => this.loadMoreHistory();
            hList.appendChild(more);
        }
    },

    renderHistoryCalendar() {
        this.updateHistoryViewToggleUI();
        const hCal = document.getElementById('history-calendar');
        if (!hCal) return;
        hCal.innerHTML = '';

        if (!store.logs || store.logs.length === 0) {
            hCal.innerHTML = '<p class="text-muted">Nog geen sessies afgerond.</p>';
            return;
        }

        this.ensureHistoryMenuListener();
        const annotations = this.buildHistoryAnnotations();
        const activeLogs = store.logs.filter(l => l && !this.pendingLogDeletes.has(l.id));

        const logsByDate = new Map();
        let monthSessionCount = 0;
        let monthVolume = 0;
        let monthPrCount = 0;

        activeLogs.forEach(log => {
            const t = this.parseLogDate(log.date);
            if (!t) return;
            const d = new Date(t);
            const dateKey = this.getLocalDateKey(d);

            if (!logsByDate.has(dateKey)) {
                logsByDate.set(dateKey, []);
            }
            logsByDate.get(dateKey).push(log);

            if (d.getFullYear() === this.calendarYear && d.getMonth() === this.calendarMonth) {
                monthSessionCount++;
                const ann = annotations.get(log.id);
                if (ann) {
                    if (ann.volume) monthVolume += ann.volume;
                    if (ann.prCount) monthPrCount += ann.prCount;
                }
            }
        });

        logsByDate.forEach(list => {
            list.sort((a, b) => this.parseLogDate(b.date) - this.parseLogDate(a.date));
        });

        const now = new Date();
        const todayKey = this.getLocalDateKey(now);

        // Bepaal de geselecteerde datum
        if (!this.calendarSelectedDate || !this.calendarSelectedDate.startsWith(`${this.calendarYear}-${String(this.calendarMonth + 1).padStart(2, '0')}`)) {
            if (now.getFullYear() === this.calendarYear && now.getMonth() === this.calendarMonth) {
                this.calendarSelectedDate = todayKey;
            } else {
                // Zoek de meest recente datum met een log in deze maand
                const datesInMonth = Array.from(logsByDate.keys())
                    .filter(k => k.startsWith(`${this.calendarYear}-${String(this.calendarMonth + 1).padStart(2, '0')}`))
                    .sort();
                if (datesInMonth.length > 0) {
                    this.calendarSelectedDate = datesInMonth[datesInMonth.length - 1];
                } else {
                    this.calendarSelectedDate = `${this.calendarYear}-${String(this.calendarMonth + 1).padStart(2, '0')}-01`;
                }
            }
        }

        const monthNames = [
            'Januari', 'Februari', 'Maart', 'April', 'Mei', 'Juni',
            'Juli', 'Augustus', 'September', 'Oktober', 'November', 'December'
        ];

        // Berekening dagen en offsets (Maandag = start)
        const firstDay = new Date(this.calendarYear, this.calendarMonth, 1);
        let startDay = firstDay.getDay() - 1;
        if (startDay === -1) startDay = 6;

        const totalDays = new Date(this.calendarYear, this.calendarMonth + 1, 0).getDate();
        const prevMonthDays = new Date(this.calendarYear, this.calendarMonth, 0).getDate();

        const dayCells = [];

        // Vorige maand opvulling
        for (let i = startDay - 1; i >= 0; i--) {
            const dayNum = prevMonthDays - i;
            dayCells.push(html`<div class="calendar-day-cell other-month" aria-hidden="true"><span class="day-num">${dayNum}</span></div>`);
        }

        // Huidige maand dagen
        for (let d = 1; d <= totalDays; d++) {
            const dateObj = new Date(this.calendarYear, this.calendarMonth, d);
            const dateKey = this.getLocalDateKey(dateObj);
            const dayLogs = logsByDate.get(dateKey) || [];
            const hasLog = dayLogs.length > 0;
            const isToday = (dateKey === todayKey);
            const isSelected = (dateKey === this.calendarSelectedDate);
            const hasPr = dayLogs.some(l => {
                const a = annotations.get(l.id);
                return a && a.prCount > 0;
            });

            let cellClass = 'calendar-day-cell';
            if (isSelected) cellClass += ' selected';
            if (hasLog) cellClass += ' has-log';
            if (isToday) cellClass += ' today';

            const indicators = [];
            if (hasLog) {
                indicators.push(html`<span class="calendar-workout-dot" title="${dayLogs.length} sessie(s)"></span>`);
                if (hasPr) {
                    indicators.push(html`<span class="calendar-pr-crown-icon" title="PR behaald">👑</span>`);
                }
            }

            const safeKey = rawHtml(this.jsArg(dateKey));
            dayCells.push(html`
                <div class="${cellClass}" role="button" tabindex="0"
                     aria-label="${d} ${monthNames[this.calendarMonth]}${hasLog ? `, ${dayLogs.length} sessie(s)` : ''}"
                     onclick="app.selectCalendarDate(${safeKey})"
                     onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}">
                    <span class="day-num">${d}</span>
                    <div class="day-indicators">${indicators}</div>
                </div>
            `);
        }

        // Volgende maand opvulling
        const totalRendered = startDay + totalDays;
        const padRemaining = (7 - (totalRendered % 7)) % 7;
        for (let i = 1; i <= padRemaining; i++) {
            dayCells.push(html`<div class="calendar-day-cell other-month" aria-hidden="true"><span class="day-num">${i}</span></div>`);
        }

        // Selected date formatting
        let selectedDateFormatted = 'Geselecteerde dag';
        const selParts = (this.calendarSelectedDate || '').split('-');
        if (selParts.length === 3) {
            const selD = new Date(parseInt(selParts[0], 10), parseInt(selParts[1], 10) - 1, parseInt(selParts[2], 10));
            const formatted = selD.toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' });
            selectedDateFormatted = formatted.charAt(0).toUpperCase() + formatted.slice(1);
        }

        const selectedLogs = logsByDate.get(this.calendarSelectedDate) || [];

        const calWrapper = document.createElement('div');
        calWrapper.className = 'calendar-wrapper';
        calWrapper.innerHTML = html`
            <div class="calendar-card glass-panel">
                <div class="calendar-nav-bar">
                    <button type="button" class="icon-btn calendar-nav-btn" onclick="app.changeCalendarMonth(-1)" aria-label="Vorige maand" title="Vorige maand">
                        <span class="material-icons-round" aria-hidden="true">chevron_left</span>
                    </button>
                    <div class="calendar-month-title-wrap">
                        <h4 class="calendar-month-title">${monthNames[this.calendarMonth]} ${this.calendarYear}</h4>
                        <button type="button" class="calendar-today-btn" onclick="app.goToCalendarToday()" title="Ga naar vandaag">Vandaag</button>
                    </div>
                    <button type="button" class="icon-btn calendar-nav-btn" onclick="app.changeCalendarMonth(1)" aria-label="Volgende maand" title="Volgende maand">
                        <span class="material-icons-round" aria-hidden="true">chevron_right</span>
                    </button>
                </div>

                <div class="calendar-stats-bar">
                    <div class="calendar-stat-pill">
                        <span class="material-icons-round text-accent" aria-hidden="true">fitness_center</span>
                        <span><strong>${monthSessionCount}</strong> ${monthSessionCount === 1 ? 'sessie' : 'sessies'}</span>
                    </div>
                    ${monthVolume > 0 ? html`
                    <div class="calendar-stat-pill">
                        <span class="material-icons-round text-accent" aria-hidden="true">scale</span>
                        <span><strong>${this.formatVolume(monthVolume)}</strong> kg</span>
                    </div>` : ''}
                    ${monthPrCount > 0 ? html`
                    <div class="calendar-stat-pill pr">
                        <span class="calendar-pr-crown-icon" aria-hidden="true">👑</span>
                        <span><strong>${monthPrCount}</strong> PR${monthPrCount === 1 ? '' : "'s"}</span>
                    </div>` : ''}
                </div>

                <div class="calendar-weekdays" aria-hidden="true">
                    <span>Ma</span><span>Di</span><span>Wo</span><span>Do</span><span>Vr</span><span>Za</span><span>Zo</span>
                </div>

                <div class="calendar-grid">
                    ${dayCells}
                </div>
            </div>

            <div class="calendar-day-section mt-4">
                <div class="calendar-day-section-header">
                    <h4 class="calendar-day-title">${selectedDateFormatted}</h4>
                    <span class="calendar-day-badge ${selectedLogs.length > 0 ? 'completed' : 'rest'}">
                        ${selectedLogs.length > 0 ? `${selectedLogs.length} ${selectedLogs.length === 1 ? 'sessie' : 'sessies'}` : 'Rustdag'}
                    </span>
                </div>
                <div id="calendar-day-cards" class="flex-col gap-3 mt-2"></div>
            </div>
        `;

        hCal.appendChild(calWrapper);

        const dayCardsContainer = calWrapper.querySelector('#calendar-day-cards');
        if (selectedLogs.length > 0) {
            selectedLogs.forEach(log => {
                const ann = annotations.get(log.id) || { volume: 0, prCount: 0, volumeDelta: null, volumePct: null, prevVolume: null, exercises: [] };
                const el = this.createHistoryCardElement(log, ann);
                dayCardsContainer.appendChild(el);
            });
        } else {
            const restEl = document.createElement('div');
            restEl.className = 'glass-panel calendar-rest-card';
            restEl.innerHTML = html`
                <div class="calendar-rest-icon"><span class="material-icons-round" aria-hidden="true">bedtime</span></div>
                <div class="calendar-rest-title">Rustdag</div>
                <div class="text-sm text-muted mt-1">Geen trainingssessie gelogd op deze dag.</div>
            `;
            dayCardsContainer.appendChild(restEl);
        }
    },

    setActivePlan(id) {
        store.activePlanId = id;
        store.save();
        this.renderPlans();
    },

    showDeleteModal(type, id) {
        this.itemToDelete = { type, id };
        document.getElementById(`modal-delete-${type}`).classList.remove('hidden');
    },

    hideDeleteModal(type) {
        this.itemToDelete = null;
        document.getElementById(`modal-delete-${type}`).classList.add('hidden');
    },

    confirmDelete(type) {
        if (!this.itemToDelete || this.itemToDelete.type !== type) return;

        if (type === 'plan') {
            store.recordDeletion('plans', this.itemToDelete.id);
            store.plans = store.plans.filter(p => p.id !== this.itemToDelete.id);
            if (store.activePlanId === this.itemToDelete.id) {
                store.activePlanId = null;
            }
            store.save();
            this.hideDeleteModal('plan');
            this.renderPlans();
            this.renderHome();
        } else if (type === 'log') {
            store.recordDeletion('logs', this.itemToDelete.id);
            store.logs = store.logs.filter(l => l.id !== this.itemToDelete.id);
            store.save();
            this.hideDeleteModal('log');
            this.renderProgress();
            this.renderHome();
            this.pushFriendStats();
        } else if (type === 'exercise') {
            store.deleteCustomExercise(this.itemToDelete.id);
            this.hideDeleteModal('exercise');
            this.renderExerciseLibrary();
            this.showToast('Oefening verwijderd.', 'success');
        }
    },

    // --- CUSTOM EXERCISES & VRIJE SESSIE LOGIC ---

    startCustomWorkout() {
        const customSession = {
            id: 'custom_session_' + Date.now(),
            name: 'Vrije Sessie',
            exercises: []
        };
        const customPlan = {
            id: 'custom_plan',
            name: 'Vrije Sessie'
        };
        this.startWorkout(customSession, customPlan);
    },

    isCardioRowMachineName(name) {
        const n = String(name || '').toLowerCase().trim();
        if (!n) return false;
        if (n.includes('seated row') || n.includes('seated cable row') || n.includes('low row') || n.includes('chest supported row') || n.includes('t-bar row') || n.includes('cable row')) {
            return false;
        }
        return n.includes('row machine') || n.includes('roeimachine') || n.includes('rower') || n.includes('concept2');
    },

    hasWeightedEquipmentKeyword(name) {
        const n = ' ' + String(name || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ') + ' ';
        return /\b(cable|kabel|dumbbell|dumbell|db|barbell|bb|kettlebell|kb|machine|pec deck|leg press|lat pulldown|smith|weighted|assisted|rope|ez bar|trap bar|plate|schijf|halter)\b/.test(n);
    },

    isWeightSupportedBodyweightName(name) {
        const n = String(name || '').toLowerCase().trim();
        if (!n || n.includes('inverted row')) return false;
        return /\b(pull-?ups?|chin-?ups?|dips?)\b/.test(n);
    },

    isKnownWeightedExercise(name, dbEx = null) {
        const rawName = String(name || '').trim();
        if (!rawName || this.isCardioRowMachineName(rawName)) return false;

        const norm = typeof normalizeExerciseName === 'function' ? normalizeExerciseName(rawName) : rawName.toLowerCase();
        const defMatch = DEFAULT_EXERCISES.find(d =>
            normalizeExerciseName(d.name) === norm ||
            (Array.isArray(d.alternatives) && d.alternatives.some(a => normalizeExerciseName(a) === norm))
        );
        if (defMatch && Array.isArray(defMatch.trackMetrics)) {
            return defMatch.trackMetrics.includes('weight');
        }

        let resolvedDbEx = dbEx;
        if (!resolvedDbEx && this.substitutionEngine && typeof this.substitutionEngine.getExercise === 'function') {
            resolvedDbEx = this.substitutionEngine.getExercise(rawName);
        }
        if (resolvedDbEx && Array.isArray(resolvedDbEx.required_equipment) && resolvedDbEx.required_equipment.length > 0) {
            const hasBodyweightOnly = resolvedDbEx.required_equipment.some(g =>
                Array.isArray(g) && g.length > 0 && g.every(eq => ['bodyweight', 'mat', 'box', 'ab_wheel', 'trx', 'pullup_bar', 'dip_station'].includes(eq))
            );
            if (!hasBodyweightOnly) return true;
        }

        if (this.hasWeightedEquipmentKeyword(rawName)) return true;
        if (this.isWeightSupportedBodyweightName(rawName)) return true;
        return false;
    },

    resolveExerciseMetrics(name, dbEx = null) {
        const rawName = String(name || '').trim();
        const norm = typeof normalizeExerciseName === 'function' ? normalizeExerciseName(rawName) : rawName.toLowerCase();

        // 1. Respecteer expliciete custom exercise instellingen van de gebruiker
        if (typeof store !== 'undefined' && store && Array.isArray(store.customExercises)) {
            const customMatch = store.customExercises.find(c => c && c.name && normalizeExerciseName(c.name) === norm);
            if (customMatch && Array.isArray(customMatch.trackMetrics) && customMatch.trackMetrics.length > 0) {
                return {
                    exerciseType: customMatch.exerciseType || 'weight_reps',
                    trackMetrics: [...customMatch.trackMetrics],
                    category: customMatch.category || 'custom'
                };
            }
        }

        // 2. Match tegen DEFAULT_EXERCISES (naam of alias)
        const defMatch = DEFAULT_EXERCISES.find(d =>
            normalizeExerciseName(d.name) === norm ||
            (Array.isArray(d.alternatives) && d.alternatives.some(a => normalizeExerciseName(a) === norm))
        );
        if (defMatch && Array.isArray(defMatch.trackMetrics) && defMatch.trackMetrics.length > 0) {
            return {
                exerciseType: defMatch.exerciseType || 'weight_reps',
                trackMetrics: [...defMatch.trackMetrics],
                category: defMatch.category || 'compound'
            };
        }

        // 3. Gebruik SubstitutionEngine / EXERCISE_DATABASE + naamdetectie
        let resolvedDbEx = dbEx;
        if (!resolvedDbEx && this.substitutionEngine && typeof this.substitutionEngine.getExercise === 'function' && rawName) {
            resolvedDbEx = this.substitutionEngine.getExercise(rawName);
        }

        const detected = this.detectExerciseType(rawName);

        if (detected.exerciseType === 'duration') {
            const tm = this.isCardioRowMachineName(rawName) ? ['duration_seconds', 'level'] : ['duration_seconds'];
            return { exerciseType: 'duration', trackMetrics: tm, category: detected.category };
        }

        if (resolvedDbEx) {
            const reqGroups = Array.isArray(resolvedDbEx.required_equipment) ? resolvedDbEx.required_equipment : [];
            const hasBodyweightOnlyOption = reqGroups.some(group =>
                Array.isArray(group) && group.length > 0 && group.every(eq => ['bodyweight', 'mat', 'box', 'ab_wheel', 'trx', 'pullup_bar', 'dip_station'].includes(eq))
            );
            const hasWeightedEquipmentOption = reqGroups.some(group =>
                Array.isArray(group) && group.some(eq => !['bodyweight', 'mat', 'box', 'ab_wheel', 'bench', 'trx', 'pullup_bar', 'dip_station', 'resistance_band', 'back_extension_bench'].includes(eq))
            );
            const rawCat = resolvedDbEx.type ? String(resolvedDbEx.type).toLowerCase() : detected.category;
            const cat = rawCat === 'isolatie' ? 'isolation' : (rawCat || detected.category);

            if (hasWeightedEquipmentOption && !hasBodyweightOnlyOption) {
                return {
                    exerciseType: 'weight_reps',
                    trackMetrics: ['weight', 'reps'],
                    category: cat
                };
            }
            if (this.isWeightSupportedBodyweightName(rawName)) {
                return {
                    exerciseType: 'bodyweight_reps',
                    trackMetrics: ['weight', 'reps'],
                    category: 'bodyweight'
                };
            }
            if (hasWeightedEquipmentOption) {
                return {
                    exerciseType: 'weight_reps',
                    trackMetrics: ['weight', 'reps'],
                    category: cat
                };
            }
        }

        if (detected.exerciseType === 'bodyweight_reps') {
            return {
                exerciseType: 'bodyweight_reps',
                trackMetrics: this.isWeightSupportedBodyweightName(rawName) ? ['weight', 'reps'] : ['reps'],
                category: detected.category
            };
        }

        return {
            exerciseType: detected.exerciseType,
            trackMetrics: ['weight', 'reps'],
            category: detected.category
        };
    },

    getEffectiveTrackMetrics(ex) {
        if (!ex) return ['weight', 'reps'];
        const isHold = this.isHoldExercise(ex);
        const activeName = this.getActiveExerciseName ? this.getActiveExerciseName(ex) : (ex.chosenVariation || ex.name || '');

        let metrics;
        if (Array.isArray(ex.trackMetrics) && ex.trackMetrics.length > 0) {
            metrics = [...ex.trackMetrics];
        } else if (isHold || ex.exerciseType === 'duration') {
            metrics = ['duration_seconds'];
        } else if (ex.exerciseType === 'bodyweight_reps') {
            metrics = this.isWeightSupportedBodyweightName(activeName) ? ['weight', 'reps'] : ['reps'];
        } else {
            metrics = ['weight', 'reps'];
        }

        if (this.isCardioRowMachineName(activeName) && !metrics.includes('level') && !metrics.includes('stand')) {
            metrics.push('level');
        }

        // Self-heal: als een oefening zonder 'weight' staat opgeslagen (bijv. na eerdere swap vanaf
        // een bodyweight-oefening of 'Herhalen' zonder ingevuld gewicht), maar aantoonbaar een
        // gewicht-/apparaat-oefening is (en niet expliciet als custom bodyweight overschreven), herstel 'weight'.
        if (!isHold && !metrics.includes('weight') && activeName) {
            const norm = typeof normalizeExerciseName === 'function' ? normalizeExerciseName(activeName) : activeName.toLowerCase();
            const customOverride = (typeof store !== 'undefined' && store && Array.isArray(store.customExercises))
                ? store.customExercises.find(c => c && c.name && normalizeExerciseName(c.name) === norm)
                : null;
            const customExplicitlyNoWeight = !!(customOverride && Array.isArray(customOverride.trackMetrics) && !customOverride.trackMetrics.includes('weight'));

            if (!customExplicitlyNoWeight && this.isKnownWeightedExercise(activeName)) {
                metrics = ['weight', ...metrics];
            }
        }

        return metrics;
    },

    detectExerciseType(name) {
        const n = String(name || '').toLowerCase().trim();
        if (!n) return { exerciseType: 'weight_reps', category: 'compound' };

        if (n.includes('seated row') || n.includes('seated cable row') || n.includes('low row') || n.includes('chest supported row') || n.includes('t-bar row') || n.includes('cable row')) {
            return { exerciseType: 'weight_reps', category: 'compound' };
        }
        if (this.isCardioRowMachineName(n)) {
            return { exerciseType: 'duration', category: 'cardio' };
        }
        if (n.includes('plank') || n.includes('hold') || n.includes('wall sit') || n.includes('statisch') || n.includes('l-sit') || n.includes('hollow body') || n.includes('dead bug')) {
            return { exerciseType: 'duration', category: 'isometric' };
        }
        if (n.includes('hardlopen') || n.includes('running') || n.includes('fietsen') || n.includes('roeien') || n.includes('treadmill') || n.includes('crosstrainer') || n.includes('wandelen')) {
            return { exerciseType: 'duration', category: 'cardio' };
        }
        if (this.hasWeightedEquipmentKeyword(n)) {
            if (n.includes('curl') || n.includes('raise') || n.includes('fly') || n.includes('extension') || n.includes('kickback') || n.includes('pushdown') || n.includes('crunch')) {
                return { exerciseType: 'weight_reps', category: 'isolation' };
            }
            return { exerciseType: 'weight_reps', category: 'compound' };
        }
        if (n.includes('pull-up') || n.includes('chin-up') || n.includes('push-up') || n.includes('dip') || n.includes('crunch') || n.includes('leg raise') || n.includes('bodyweight') || n.includes('tong twister') || n.includes('tongue twister')) {
            return { exerciseType: 'bodyweight_reps', category: 'bodyweight' };
        }
        if (n.includes('curl') || n.includes('raise') || n.includes('fly') || n.includes('extension') || n.includes('kickback') || n.includes('pushdown')) {
            return { exerciseType: 'weight_reps', category: 'isolation' };
        }
        return { exerciseType: 'weight_reps', category: 'compound' };
    },

    handleExerciseNameInput(val) {
        if (this.isTypeManuallySelected) return;

        const detected = this.detectExerciseType(val);
        const typeSelect = document.getElementById('new-ex-type');
        const catSelect = document.getElementById('new-ex-category');
        const hintEl = document.getElementById('new-ex-type-hint');

        if (typeSelect && detected.exerciseType) {
            typeSelect.value = detected.exerciseType;
        }
        if (catSelect && detected.category) {
            catSelect.value = detected.category;
        }
        if (hintEl && val.trim()) {
            const selectedText = typeSelect.options[typeSelect.selectedIndex] ? typeSelect.options[typeSelect.selectedIndex].text.split(' (')[0] : '';
            hintEl.textContent = `💡 Automatisch herkend als: ${selectedText}`;
        } else if (hintEl) {
            hintEl.textContent = '';
        }
    },

    markTypeManuallySelected() {
        this.isTypeManuallySelected = true;
        const hintEl = document.getElementById('new-ex-type-hint');
        if (hintEl) hintEl.textContent = '✏️ Handmatig ingesteld';
    },

    renderExerciseLibrary() {
        const list = document.getElementById('exercise-library-list');
        if (!list) return;

        const searchInput = document.getElementById('library-search');
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

        const allExercises = store.getExerciseLibrary();
        const filtered = allExercises.filter(ex => {
            if (!query) return true;
            const nameMatch = ex.name.toLowerCase().includes(query);
            const muscleMatch = (ex.muscleGroups || []).some(m => m.toLowerCase().includes(query));
            const typeMatch = (ex.exerciseType || '').toLowerCase().includes(query) || (ex.category || '').toLowerCase().includes(query);
            return nameMatch || muscleMatch || typeMatch;
        });

        if (filtered.length === 0) {
            list.innerHTML = '<p class="text-muted text-sm py-2">Geen oefeningen gevonden.</p>';
            return;
        }

        list.innerHTML = filtered.map(ex => {
            const safeName = this.escapeHTML(ex.name);
            const safeId = this.escapeHTML(ex.id);
            const musclesStr = (ex.muscleGroups || []).map(m => this.escapeHTML(m)).join(', ') || 'Algemeen';
            const typeBadge = ex.exerciseType === 'duration' ? 'Tijd / Sec' : (ex.exerciseType === 'bodyweight_reps' ? 'Lichaamsgewicht' : 'Gewicht & Reps');
            const altsStr = (ex.alternatives || ex.optionalAlternatives || []).map(a => this.escapeHTML(a)).join(', ');
            const altsHtml = altsStr ? `<div class="text-sm text-muted" style="font-size:0.75rem; opacity:0.8; margin-top:2px;">Alternatieven: ${altsStr}</div>` : '';
            
            let actions = `
                <div style="display:flex; align-items:center; gap:6px;">
                    <span class="material-icons-round" style="font-size:1.2rem; cursor:pointer; color:var(--text-muted);" onclick="app.showAddExerciseModal(${this.jsArg(ex.id)})" title="Bewerken">edit</span>
                    ${ex.isCustom ? `<span class="material-icons-round" style="font-size:1.2rem; cursor:pointer; color:#ff5252;" onclick="app.showDeleteModal('exercise', ${this.jsArg(ex.id)})" title="Verwijderen">delete_outline</span>` : ''}
                </div>
            `;

            return `
                <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(0,0,0,0.03); padding:8px 12px; border-radius:8px;">
                    <div style="min-width:0; flex:1; margin-right:8px;">
                        <div style="font-weight:500; font-size:0.9rem; color:var(--text-primary);">${safeName}</div>
                        <div class="text-sm text-muted">${typeBadge} • ${musclesStr}</div>
                        ${altsHtml}
                    </div>
                    ${actions}
                </div>
            `;
        }).join('');
    },

    showAddExerciseModal(editId = null) {
        this.editingExerciseId = editId;
        this.isTypeManuallySelected = false;

        const titleEl = document.getElementById('modal-add-exercise-title');
        const nameInput = document.getElementById('new-ex-name');
        const typeSelect = document.getElementById('new-ex-type');
        const catSelect = document.getElementById('new-ex-category');
        const altInput = document.getElementById('new-ex-alternatives');
        const idInput = document.getElementById('ex-edit-id');
        const hintEl = document.getElementById('new-ex-type-hint');

        if (idInput) idInput.value = editId || '';
        if (hintEl) hintEl.textContent = '';

        document.querySelectorAll('#new-ex-muscles input[type="checkbox"]').forEach(cb => cb.checked = false);

        if (editId) {
            if (titleEl) titleEl.textContent = "Oefening Bewerken";
            const all = store.getExerciseLibrary();
            const ex = all.find(e => e.id === editId);
            if (ex) {
                if (nameInput) nameInput.value = ex.name;
                if (typeSelect) typeSelect.value = ex.exerciseType || 'weight_reps';
                if (catSelect) catSelect.value = ex.category || 'compound';
                if (altInput) altInput.value = (ex.alternatives || ex.optionalAlternatives || []).join(', ');
                (ex.muscleGroups || []).forEach(m => {
                    const cb = document.querySelector(`#new-ex-muscles input[value="${m}"]`);
                    if (cb) cb.checked = true;
                });
                this.isTypeManuallySelected = true;
            }
        } else {
            if (titleEl) titleEl.textContent = "Oefening Toevoegen";
            if (nameInput) nameInput.value = '';
            if (typeSelect) typeSelect.value = 'weight_reps';
            if (catSelect) catSelect.value = 'compound';
            if (altInput) altInput.value = '';
        }

        const modal = document.getElementById('modal-add-exercise');
        if (modal) modal.classList.remove('hidden');
    },

    hideAddExerciseModal() {
        const modal = document.getElementById('modal-add-exercise');
        if (modal) modal.classList.add('hidden');
    },

    saveCustomExercise() {
        const nameInput = document.getElementById('new-ex-name');
        const typeSelect = document.getElementById('new-ex-type');
        const catSelect = document.getElementById('new-ex-category');
        const altInput = document.getElementById('new-ex-alternatives');
        const editId = document.getElementById('ex-edit-id') ? document.getElementById('ex-edit-id').value : null;

        const name = nameInput ? nameInput.value.trim() : '';
        if (!name) {
            this.showToast('Vul een naam in voor de oefening.', 'error');
            return;
        }

        const selectedMuscles = Array.from(document.querySelectorAll('#new-ex-muscles input[type="checkbox"]:checked')).map(cb => cb.value);
        const exerciseType = typeSelect ? typeSelect.value : 'weight_reps';
        const category = catSelect ? catSelect.value : 'compound';
        const rawAlts = altInput ? altInput.value : '';
        const alternatives = rawAlts
            .split(',')
            .map(s => s.trim())
            .filter(Boolean);

        let trackMetrics;
        if (exerciseType === 'duration' || category === 'isometric') {
            trackMetrics = this.isCardioRowMachineName(name) ? ['duration_seconds', 'level'] : ['duration_seconds'];
        } else if (exerciseType === 'bodyweight_reps') {
            trackMetrics = this.isWeightSupportedBodyweightName(name) ? ['weight', 'reps'] : ['reps'];
        } else {
            trackMetrics = ['weight', 'reps'];
        }

        const exData = {
            name,
            muscleGroups: selectedMuscles,
            exerciseType,
            trackMetrics,
            category,
            alternatives
        };

        if (editId) {
            store.updateCustomExercise(editId, exData);
            this.showToast('Oefening bijgewerkt!', 'success');
        } else {
            store.addCustomExercise(exData);
            this.showToast('Oefening opgeslagen in je bibliotheek!', 'success');
        }

        this.hideAddExerciseModal();
        this.renderExerciseLibrary();

        if (document.getElementById('modal-select-exercise-for-workout') && !document.getElementById('modal-select-exercise-for-workout').classList.contains('hidden')) {
            this.renderWorkoutExerciseSelectList();
        }
    },

    showSelectExerciseForWorkoutModal() {
        this.exerciseSelectTarget = 'activeWorkout';
        this.selectedWorkoutEx = null;
        const configPanel = document.getElementById('workout-ex-configure');
        if (configPanel) configPanel.classList.add('hidden');
        
        const searchInput = document.getElementById('workout-ex-search');
        if (searchInput) searchInput.value = '';

        this.renderWorkoutExerciseSelectList();

        const modal = document.getElementById('modal-select-exercise-for-workout');
        if (modal) modal.classList.remove('hidden');
    },

    showSelectExerciseForEditLogModal() {
        this.exerciseSelectTarget = 'editLog';
        this.selectedWorkoutEx = null;
        const configPanel = document.getElementById('workout-ex-configure');
        if (configPanel) configPanel.classList.add('hidden');
        
        const searchInput = document.getElementById('workout-ex-search');
        if (searchInput) searchInput.value = '';

        const titleEl = document.querySelector('#modal-select-exercise-for-workout h3');
        if (titleEl) titleEl.textContent = 'Oefening Toevoegen aan Sessie';

        this.renderWorkoutExerciseSelectList();

        const modal = document.getElementById('modal-select-exercise-for-workout');
        if (modal) modal.classList.remove('hidden');
    },

    showSelectExerciseForPlanModal(sessionIdx) {
        this.syncPlanEditorFromDOM();
        this.exerciseSelectTarget = 'planEditor';
        this.planEditorTargetSessionIdx = sessionIdx;
        this.selectedWorkoutEx = null;
        const configPanel = document.getElementById('workout-ex-configure');
        if (configPanel) configPanel.classList.add('hidden');
        
        const searchInput = document.getElementById('workout-ex-search');
        if (searchInput) searchInput.value = '';

        const titleEl = document.querySelector('#modal-select-exercise-for-workout h3');
        if (titleEl) titleEl.textContent = 'Oefening Toevoegen aan Schema';

        this.renderWorkoutExerciseSelectList();

        const modal = document.getElementById('modal-select-exercise-for-workout');
        if (modal) modal.classList.remove('hidden');
    },

    hideSelectExerciseForWorkoutModal() {
        const modal = document.getElementById('modal-select-exercise-for-workout');
        if (modal) modal.classList.add('hidden');
        const titleEl = document.querySelector('#modal-select-exercise-for-workout h3');
        if (titleEl) titleEl.textContent = 'Oefening Toevoegen aan Sessie';
        this.exerciseSelectTarget = 'activeWorkout';
    },

    showAddExerciseModalFromWorkout() {
        this.showAddExerciseModal();
    },

    renderWorkoutExerciseSelectList() {
        const container = document.getElementById('workout-ex-select-list');
        if (!container) return;

        const searchInput = document.getElementById('workout-ex-search');
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

        const allExercises = store.getExerciseLibrary();
        const filtered = allExercises.filter(ex => {
            if (!query) return true;
            const nameMatch = ex.name.toLowerCase().includes(query);
            const muscleMatch = (ex.muscleGroups || []).some(m => m.toLowerCase().includes(query));
            return nameMatch || muscleMatch;
        });

        if (filtered.length === 0) {
            container.innerHTML = `
                <div class="text-muted text-sm text-center py-3">
                    Geen oefening gevonden.<br>
                    <button class="btn-secondary mt-2" onclick="app.showAddExerciseModalFromWorkout()">+ Maak '${app.escapeHTML(query)}' aan</button>
                </div>
            `;
            return;
        }

        container.innerHTML = filtered.map(ex => {
            const safeName = this.escapeHTML(ex.name);
            const safeId = this.escapeHTML(ex.id);
            const musclesStr = (ex.muscleGroups || []).map(m => this.escapeHTML(m)).join(', ') || 'Algemeen';
            const typeBadge = ex.exerciseType === 'duration' ? 'Tijd' : (ex.exerciseType === 'bodyweight_reps' ? 'Bodyweight' : 'Kracht');
            const isSelected = this.selectedWorkoutEx && this.selectedWorkoutEx.id === ex.id;
            const borderStyle = isSelected ? 'border: 2px solid var(--accent-color);' : '';

            return `
                <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(0,0,0,0.05); padding:10px 12px; border-radius:10px; cursor:pointer; ${borderStyle}" onclick="app.selectExerciseForWorkout(${this.jsArg(ex.id)})">
                    <div style="min-width:0; flex:1;">
                        <div style="font-weight:600; font-size:0.9rem;">${safeName}</div>
                        <div class="text-sm text-muted">${typeBadge} • ${musclesStr}</div>
                    </div>
                    <button class="btn-secondary" style="padding:4px 10px; font-size:0.8rem; pointer-events:none;">Kies</button>
                </div>
            `;
        }).join('');
    },

    selectExerciseForWorkout(exId) {
        const all = store.getExerciseLibrary();
        const ex = all.find(e => e.id === exId);
        if (!ex) return;

        this.selectedWorkoutEx = ex;

        const displayEl = document.getElementById('selected-ex-name-display');
        const repsLabel = document.getElementById('workout-ex-reps-label');
        const repsInput = document.getElementById('workout-ex-reps');
        const configPanel = document.getElementById('workout-ex-configure');

        if (displayEl) displayEl.textContent = ex.name;

        const defaultSets = (ex.defaultSets !== undefined && ex.defaultSets !== null) ? ex.defaultSets : (ex.name && ex.name.toLowerCase().includes('row machine') ? 1 : 3);
        const setsInput = document.getElementById('workout-ex-sets');
        if (setsInput) setsInput.value = String(defaultSets);

        if (ex.exerciseType === 'duration') {
            if (repsLabel) repsLabel.textContent = "Standaard Duur (sec)";
            if (repsInput) repsInput.value = (ex.defaultReps !== undefined && ex.defaultReps !== null) ? String(ex.defaultReps) : "300";
        } else {
            if (repsLabel) repsLabel.textContent = "Standaard Reps";
            if (repsInput) repsInput.value = (ex.defaultReps !== undefined && ex.defaultReps !== null) ? String(ex.defaultReps) : "10";
        }

        if (configPanel) configPanel.classList.remove('hidden');

        this.renderWorkoutExerciseSelectList();
    },

    confirmAddExerciseToWorkout() {
        if (!this.selectedWorkoutEx) return;

        const setsInput = document.getElementById('workout-ex-sets');
        const repsInput = document.getElementById('workout-ex-reps');

        const defaultSets = (this.selectedWorkoutEx.defaultSets !== undefined && this.selectedWorkoutEx.defaultSets !== null) ? this.selectedWorkoutEx.defaultSets : (this.selectedWorkoutEx.name && this.selectedWorkoutEx.name.toLowerCase().includes('row machine') ? 1 : 3);
        const setsCount = Math.max(1, parseInt(setsInput ? setsInput.value : String(defaultSets), 10) || defaultSets);
        const fallbackReps = (this.selectedWorkoutEx.defaultReps !== undefined && this.selectedWorkoutEx.defaultReps !== null) ? String(this.selectedWorkoutEx.defaultReps) : '10';
        const defaultReps = (repsInput && repsInput.value.trim()) ? repsInput.value.trim() : fallbackReps;

        if (this.exerciseSelectTarget === 'editLog') {
            this.addExerciseToEditLog(this.selectedWorkoutEx, setsCount, defaultReps);
        } else if (this.exerciseSelectTarget === 'planEditor') {
            this.addExerciseToPlanSession(this.planEditorTargetSessionIdx, this.selectedWorkoutEx, setsCount, defaultReps);
        } else {
            this.addExerciseToActiveWorkout(this.selectedWorkoutEx, setsCount, defaultReps);
        }

        this.hideSelectExerciseForWorkoutModal();
    },

    addExerciseToActiveWorkout(exerciseData, setsCount = null, defaultReps = null) {
        if (!this.activeWorkout) return;
        if (!this.activeWorkout.exercises) this.activeWorkout.exercises = [];

        const determinedSets = (setsCount !== null && setsCount !== undefined)
            ? setsCount
            : ((exerciseData && exerciseData.defaultSets !== undefined && exerciseData.defaultSets !== null)
                ? exerciseData.defaultSets
                : ((exerciseData && exerciseData.name && exerciseData.name.toLowerCase().includes('row machine')) ? 1 : 3));

        let trackMetrics = exerciseData.trackMetrics ? [...exerciseData.trackMetrics] : null;
        if (!trackMetrics) {
            if (exerciseData.exerciseType === 'duration') {
                trackMetrics = this.isCardioRowMachineName(exerciseData.name) ? ['duration_seconds', 'level'] : ['duration_seconds'];
            } else if (exerciseData.exerciseType === 'bodyweight_reps') {
                trackMetrics = this.isWeightSupportedBodyweightName(exerciseData.name) ? ['weight', 'reps'] : ['reps'];
            } else {
                trackMetrics = ['weight', 'reps'];
            }
        }

        const exObj = {
            id: 'ex_' + Math.random().toString(36).slice(2, 11),
            name: exerciseData.name,
            muscleGroups: exerciseData.muscleGroups || [],
            exerciseType: exerciseData.exerciseType || 'weight_reps',
            trackMetrics: trackMetrics,
            category: exerciseData.category || 'custom',
            alternatives: exerciseData.alternatives || exerciseData.optionalAlternatives || [],
            sets: determinedSets,
            reps: (defaultReps !== null && defaultReps !== undefined && String(defaultReps).trim() !== '')
                ? String(defaultReps).trim()
                : ((exerciseData && exerciseData.defaultReps !== undefined && exerciseData.defaultReps !== null)
                    ? String(exerciseData.defaultReps)
                    : '10'),
            setsCompleted: Array(determinedSets).fill(false),
            weights: Array(determinedSets).fill(''),
            actualReps: Array(determinedSets).fill(''),
            levels: Array(determinedSets).fill('')
        };

        this.activeWorkout.exercises.push(exObj);
        store.saveActiveWorkoutState(this.activeWorkout);
        this.renderWorkoutExercises();
        this.showToast(`${exerciseData.name} toegevoegd aan sessie!`, 'success');
    },

    // Geeft de timestamp van maandag 00:00 van de week waarin `date` valt
    getWeekStart(date) {
        const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        const day = (d.getDay() + 6) % 7; // maandag = 0, zondag = 6
        d.setDate(d.getDate() - day);
        return d.getTime();
    },

    calculateStreak() {
        if(store.logs.length === 0) return 0;

        const trainedWeeks = new Set();
        store.logs.forEach(log => {
            if (log.date) trainedWeeks.add(this.getWeekStart(new Date(log.date)));
        });
        if (trainedWeeks.size === 0) return 0;

        // Start in de huidige week; nog niet getraind deze week? Dan telt een
        // streak t/m vorige week nog gewoon door.
        const cursor = new Date(this.getWeekStart(new Date()));
        if (!trainedWeeks.has(cursor.getTime())) {
            cursor.setDate(cursor.getDate() - 7);
        }

        let streak = 0;
        while (trainedWeeks.has(cursor.getTime())) {
            streak++;
            cursor.setDate(cursor.getDate() - 7);
        }
        return streak;
    },

    // --- WORKOUT FLOW ---

    startWorkout(session, planOverride = null) {
        const plan = planOverride || store.getActivePlan();
        if (planOverride && store.activePlanId !== planOverride.id) {
            store.activePlanId = planOverride.id;
            store.save();
        }
        this.activeWorkout = {
            planId: plan ? plan.id : null,
            planName: plan ? plan.name : 'Overige Sessies',
            session: session,
            startTime: new Date(),
            exercises: (session.exercises || []).map(e => {
                // Oude of handmatige data kan sets als string of decimaal bevatten
                const setCount = Math.max(0, parseInt(e.sets, 10) || 0);
                return {
                    ...e,
                    sets: setCount,
                    setsCompleted: Array(setCount).fill(false),
                    weights: Array(setCount).fill(''),
                    actualReps: Array(setCount).fill('')
                };
            })
        };
        this.openSubDrawers = new Set();
        this.openActionMenus = new Set();
        this.collapsedExercises = new Set();
        const sortedForCollapse = [...(this.activeWorkout.exercises || [])].sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
        sortedForCollapse.forEach((exItem, sIdx) => {
            if (sIdx >= 1) {
                const rawIdx = this.activeWorkout.exercises.indexOf(exItem);
                this.collapsedExercises.add(rawIdx !== -1 ? rawIdx : sIdx);
            }
        });
        this._lastCollapsedWorkoutRef = this.activeWorkout;
        store.saveActiveWorkoutState(this.activeWorkout);
        this.openWorkoutView();
    },

    toggleExerciseCollapse(exIndex) {
        if (!(this.collapsedExercises instanceof Set)) {
            this.collapsedExercises = new Set();
        }
        if (this.collapsedExercises.has(exIndex)) {
            this.collapsedExercises.delete(exIndex);
        } else {
            this.collapsedExercises.add(exIndex);
        }
        this.renderWorkoutExercises();
    },

    // --- GOF-72: VOLGENDE OEFENING AUTOMATISCH OPENKLAPPEN NA LAATSTE SET ---
    checkAndExpandNextExercise(exIndex) {
        if (!this.activeWorkout || !Array.isArray(this.activeWorkout.exercises)) return;
        const ex = this.activeWorkout.exercises[exIndex];
        if (!ex) return;

        // Controleer of alle sets van de huidige oefening zijn voltooid
        const totalSets = Math.max(0, parseInt(ex.sets, 10) || (Array.isArray(ex.setsCompleted) ? ex.setsCompleted.length : 0));
        const completedSets = (Array.isArray(ex.setsCompleted) ? ex.setsCompleted : []).filter(Boolean).length;
        const isAllSetsComplete = totalSets > 0 && completedSets >= totalSets;

        if (!isAllSetsComplete) return;

        if (!(this.collapsedExercises instanceof Set)) {
            this.collapsedExercises = new Set();
        }

        // De huidige gedane oefening moet open blijven zodat het resultaat zichtbaar blijft
        this.collapsedExercises.delete(exIndex);
        if (typeof document !== 'undefined') {
            const currentCard = document.querySelector(`.exercise-card[data-ex-index="${exIndex}"]`);
            if (currentCard && currentCard.classList.contains('collapsed')) {
                currentCard.classList.remove('collapsed');
                const curChevron = document.getElementById(`ex-collapse-chevron-${exIndex}`);
                if (curChevron) curChevron.textContent = 'expand_less';
                const curTrigger = currentCard.querySelector('.ex-collapse-trigger');
                if (curTrigger) curTrigger.setAttribute('aria-expanded', 'true');
            }
        }

        // Bepaal de volgende oefening in de workout volgorde
        const sortedExercises = [...this.activeWorkout.exercises].sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
        const currentSortedIdx = sortedExercises.findIndex(e => e === ex || (ex.id && e.id === ex.id));

        if (currentSortedIdx !== -1 && currentSortedIdx < sortedExercises.length - 1) {
            const nextEx = sortedExercises[currentSortedIdx + 1];
            const nextRawIdx = this.activeWorkout.exercises.findIndex(e => e === nextEx || (nextEx.id && e.id === nextEx.id));
            const nextExIndex = nextRawIdx !== -1 ? nextRawIdx : (currentSortedIdx + 1);

            // Klap de volgende oefening open in state
            this.collapsedExercises.delete(nextExIndex);

            // Klap de volgende oefening direct open in de DOM zonder scroll- of focusverschuiving
            if (typeof document !== 'undefined') {
                const nextCard = document.querySelector(`.exercise-card[data-ex-index="${nextExIndex}"]`);
                if (nextCard && nextCard.classList.contains('collapsed')) {
                    nextCard.classList.remove('collapsed');
                    const chevron = document.getElementById(`ex-collapse-chevron-${nextExIndex}`);
                    if (chevron) chevron.textContent = 'expand_less';
                    const trigger = nextCard.querySelector('.ex-collapse-trigger');
                    if (trigger) trigger.setAttribute('aria-expanded', 'true');
                }
            }
        }
    },

    toggleExerciseActionMenu(exIndex, event) {
        if (event && typeof event.stopPropagation === 'function') {
            event.stopPropagation();
        }
        if (!(this.openActionMenus instanceof Set)) {
            this.openActionMenus = new Set();
        }
        if (this.openActionMenus.has(exIndex)) {
            this.openActionMenus.delete(exIndex);
        } else {
            this.openActionMenus.add(exIndex);
        }
        const menuEl = document.getElementById(`ex-action-menu-${exIndex}`);
        const btnEl = document.getElementById(`ex-menu-btn-${exIndex}`);
        const isOpen = this.openActionMenus.has(exIndex);
        if (menuEl) {
            menuEl.classList.toggle('hidden', !isOpen);
        }
        if (btnEl) {
            btnEl.classList.toggle('active', isOpen);
            btnEl.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        }
    },

    startWorkoutBySessionId(planId, sessionId) {
        const plan = store.plans.find(p => p.id === planId);
        if (!plan) return;
        const session = (plan.sessions || []).find(s => (s.id || s.sessionId) === sessionId);
        if (!session) return;
        this.startWorkout(session, plan);
    },

    // Opent de workout-view voor de actieve workout (zowel starten als hervatten)
    openWorkoutView() {
        const titleEl = document.getElementById('workout-title');
        if (titleEl && this.activeWorkout && this.activeWorkout.session) {
            titleEl.textContent = this.activeWorkout.session.name;
        }
        this.renderWorkoutExercises();

        const finishBtn = document.getElementById('btn-finish-workout');
        if (finishBtn) finishBtn.onclick = () => this.showFinishModal();

        const bottomNav = document.getElementById('bottom-nav');
        if (bottomNav) bottomNav.classList.add('hidden');

        const viewWorkout = document.getElementById('view-workout');
        if (viewWorkout) {
            const stickyFooter = viewWorkout.querySelector('.sticky-footer');
            if (stickyFooter) stickyFooter.style.bottom = '0';
        }

        this.requestWakeLock();
        this.startSessionTimer();
        this.navigate('workout');
    },

    extractExerciseNameTokens(input, exObj = null) {
        const tokens = new Set();

        if (input && typeof input === 'object') {
            exObj = input;
            input = null;
        }
        
        const processStr = (str) => {
            if (!str || typeof str !== 'string') return;
            const raw = str.toLowerCase().trim();
            if (!raw) return;
            tokens.add(raw);

            // Strip quotes/punctuation
            const cleanPunct = raw.replace(/['"`]/g, '');
            tokens.add(cleanPunct);

            // Typos & abbreviation normalization
            const cleanTypos = cleanPunct
                .replace(/dumbell/g, 'dumbbell')
                .replace(/dumbel/g, 'dumbbell')
                .replace(/\bdb\b/g, 'dumbbell')
                .replace(/\bbb\b/g, 'barbell')
                .replace(/\bkb\b/g, 'kettlebell');
            tokens.add(cleanTypos);

            // Extract content inside parentheses e.g. "Row Machine (Roeimachine)" -> "roeimachine" & "row machine"
            // Tekenklasse sluit '(' uit zodat de regex lineair blijft (CodeQL ReDoS)
            const parenRegex = /\(([^()]+)\)/g;
            let match;
            while ((match = parenRegex.exec(raw)) !== null) {
                if (match[1] && match[1].trim()) {
                    tokens.add(match[1].trim());
                }
            }
            const withoutParen = raw.replace(/\([^()]*\)/g, ' ').replace(/\s+/g, ' ').trim();
            if (withoutParen) tokens.add(withoutParen);

            // Split by separators: " of ", "/", " or ", ",", "&", "+", " - "
            // Whitespace eerst lineair samenvouwen; de separator-regex heeft daardoor
            // geen onbegrensde \s+/\s* voor een letterlijke tekst meer (CodeQL ReDoS)
            const MUSCLE_TERMS = new Set(['chest', 'back', 'legs', 'glutes', 'core', 'arms', 'biceps', 'triceps', 'shoulders', 'hamstrings', 'calves', 'borst', 'rug', 'benen', 'billen']);
            const splitRegex = /( of | ?\/ ?| or | ?, ?| ?& ?| ?\+ ?| - )/i;
            const currentList = Array.from(tokens);
            currentList.forEach(s => {
                const parts = s.replace(/\s+/g, ' ').split(splitRegex);
                parts.forEach(p => {
                    const t = p.trim();
                    if (t && !['of', '/', 'or', ',', '&', '+', '-'].includes(t) && !MUSCLE_TERMS.has(t)) {
                        tokens.add(t);
                    }
                });
            });

            // Hyphen normalization
            Array.from(tokens).forEach(s => {
                if (s.includes('-')) {
                    tokens.add(s.replace(/-/g, ' ').replace(/\s+/g, ' ').trim());
                    tokens.add(s.replace(/-/g, '').trim());
                }
            });
        };

        if (exObj) {
            const variations = this.getExerciseVariations(exObj);
            // Als er meerdere variaties mogelijk zijn (bijv. "Goblet Squat of Leg Press"),
            // tonen we pas historie zodra de gebruiker expliciet een variatie kiest of er een actief is!
            if (variations && variations.length > 1) {
                if (exObj.chosenVariation && String(exObj.chosenVariation).trim() !== '') {
                    processStr(exObj.chosenVariation);
                } else if (exObj.chosenVariation === '') {
                    return tokens; // Wacht op variatieselectie -> lege set!
                } else if (typeof input === 'string' && variations.includes(input)) {
                    processStr(input);
                } else {
                    processStr(variations[0]);
                }
            } else {
                if (exObj.chosenVariation && String(exObj.chosenVariation).trim() !== '') {
                    processStr(exObj.chosenVariation);
                }
                if (exObj.name) processStr(exObj.name);
                if (exObj.originalName) processStr(exObj.originalName);
                if (Array.isArray(exObj.alternatives)) exObj.alternatives.forEach(processStr);
                if (Array.isArray(exObj.optionalAlternatives)) exObj.optionalAlternatives.forEach(processStr);
                if (Array.isArray(exObj.availableVariations)) exObj.availableVariations.forEach(processStr);
            }
        } else if (typeof input === 'string') {
            processStr(input);
        }

        return tokens;
    },

    // --- LOOKUP-CACHES (performance) ---
    // De "vorige keer"-placeholders, PR-detectie en hold-timer-doelen scanden elk
    // alle logs met een regex-tokenisatie per log-oefening, bij elke render en zelfs
    // 10x per seconde. De matching zelf is ongewijzigd; het resultaat per doeloefening
    // wordt nu gecachet tot de logs veranderen, en tokens per log-oefening hergebruikt.
    _logTokenCache: new WeakMap(),
    _logMatchCache: null,
    _logMatchCacheState: null,

    getLogExerciseTokens(e) {
        if (!e || typeof e !== 'object') return this.extractExerciseNameTokens(e && e.name, e);
        const cached = this._logTokenCache.get(e);
        if (cached && cached.name === e.name && cached.chosen === e.chosenVariation && cached.original === e.originalName) {
            return cached.tokens;
        }
        const tokens = this.extractExerciseNameTokens(e.name, e);
        this._logTokenCache.set(e, { name: e.name, chosen: e.chosenVariation, original: e.originalName, tokens });
        return tokens;
    },

    // Alle log-oefeningen die bij een doeloefening horen, in chronologische volgorde.
    // `all`: elke match; `firstPerLog`: per log alleen de eerste match (zoals find()).
    findLogExerciseMatches(exerciseName, exObj = null) {
        const logs = (typeof store !== 'undefined' && Array.isArray(store.logs)) ? store.logs : [];
        const version = (typeof store !== 'undefined') ? (store._logsVersion || 0) : 0;
        const state = this._logMatchCacheState;
        if (!state || state.logs !== logs || state.length !== logs.length || state.version !== version) {
            this._logMatchCache = new Map();
            this._logMatchCacheState = { logs, length: logs.length, version };
        }

        let targetExerciseName = exerciseName;
        if (exObj) {
            if (exObj.chosenVariation && String(exObj.chosenVariation).trim() !== '') {
                targetExerciseName = exObj.chosenVariation.trim();
            } else if (exerciseName && this.getExerciseVariations(exObj).includes(exerciseName)) {
                targetExerciseName = exerciseName;
            } else {
                const variations = this.getExerciseVariations(exObj);
                if (variations && variations.length > 0 && exObj.chosenVariation !== '') {
                    targetExerciseName = variations[0].trim();
                } else if (exObj.name) {
                    targetExerciseName = exObj.name.trim();
                }
            }
        } else if (typeof exerciseName === 'string') {
            const variations = this.getExerciseVariations(exerciseName);
            if (variations && variations.length > 0) {
                targetExerciseName = variations[0].trim();
            }
        }

        const targetTokens = this.extractExerciseNameTokens(targetExerciseName, exObj);
        let targetCanonical = (targetTokens.size === 0 && exObj && exObj.chosenVariation === '')
            ? ''
            : this.getCanonicalExerciseKey(targetExerciseName || (exObj && (exObj.chosenVariation || exObj.name)));
        const key = targetCanonical + '|' + [...targetTokens].sort().join('\u0001');
        const hit = this._logMatchCache.get(key);
        if (hit) return hit;

        const all = [];
        const firstPerLog = [];
        for (let i = 0; i < logs.length; i++) {
            const log = logs[i];
            if (!log || !Array.isArray(log.exercises)) continue;
            let first = null;
            for (const e of log.exercises) {
                if (!e || !e.name) continue;
                let matches = false;
                const logCanonical = e.canonicalId || (this.getCanonicalExerciseKey ? this.getCanonicalExerciseKey(e.name) : null);

                if (targetCanonical && logCanonical && targetCanonical.startsWith('def_') && logCanonical.startsWith('def_')) {
                    matches = (targetCanonical === logCanonical);
                } else if (targetCanonical && logCanonical && targetCanonical === logCanonical) {
                    matches = true;
                } else {
                    const targetCheckName = targetExerciseName || (exObj && (exObj.chosenVariation || exObj.name)) || '';
                    const logCheckName = e.chosenVariation || e.name || '';
                    if (!hasConflictingExerciseModality(targetCheckName, logCheckName)) {
                        const logTokens = this.getLogExerciseTokens(e);
                        for (const t of logTokens) {
                            if (targetTokens.has(t)) { matches = true; break; }
                        }
                    }
                }
                if (matches) {
                    const m = { log, logIndex: i, ex: e };
                    all.push(m);
                    if (!first) { first = m; firstPerLog.push(m); }
                }
            }
        }
        const result = { all, firstPerLog };
        this._logMatchCache.set(key, result);
        return result;
    },

    getPreviousExerciseDetails(exerciseName, exObj = null) {
        if (!exerciseName && !exObj) return null;
        const isNonEmpty = val => val !== null && val !== undefined && String(val).trim() !== '';

        const { firstPerLog } = this.findLogExerciseMatches(exerciseName, exObj);
        for (let i = firstPerLog.length - 1; i >= 0; i--) {
            const matchedEx = firstPerLog[i].ex;
            if (matchedEx && matchedEx.details && matchedEx.details.length > 0) {
                const hasData = matchedEx.details.some(d => isNonEmpty(d.weight) || isNonEmpty(d.reps) || isNonEmpty(d.level));
                if (hasData) {
                    return matchedEx.details;
                }
            }
        }
        return null;
    },

    getPreviousSetDetails(exerciseName, setIndex, exObj = null) {
        if ((!exerciseName && !exObj) || typeof setIndex !== 'number' || setIndex < 0) return null;
        const isNonEmpty = val => val !== null && val !== undefined && String(val).trim() !== '';

        const { firstPerLog } = this.findLogExerciseMatches(exerciseName, exObj);
        for (let i = firstPerLog.length - 1; i >= 0; i--) {
            const matchedEx = firstPerLog[i].ex;
            if (matchedEx && matchedEx.details && matchedEx.details.length > setIndex) {
                const d = matchedEx.details[setIndex];
                if (d && (isNonEmpty(d.weight) || isNonEmpty(d.reps) || isNonEmpty(d.level))) {
                    return d;
                }
            }
        }
        return null;
    },

    getPreviousAchievedDuration(ex, setIndex) {
        if (!ex) return 0;
        const activeName = this.getActiveExerciseName ? this.getActiveExerciseName(ex) : (ex.chosenVariation || ex.name || '');

        // 1. Try to get previous details for this specific set
        const prevSet = this.getPreviousSetDetails ? this.getPreviousSetDetails(activeName, setIndex, ex) : null;
        if (prevSet && prevSet.reps !== undefined && prevSet.reps !== null && String(prevSet.reps).trim() !== '') {
            const val = parseInt(prevSet.reps, 10);
            if (!isNaN(val) && val > 0) return val;
        }

        // 2. Try previous session details for this exercise (same set index, or any set in previous session)
        const prevDetails = this.getPreviousExerciseDetails ? this.getPreviousExerciseDetails(activeName, ex) : null;
        if (prevDetails && Array.isArray(prevDetails) && prevDetails.length > 0) {
            const matchSet = (typeof setIndex === 'number' && prevDetails[setIndex]) ? prevDetails[setIndex] : prevDetails[0];
            if (matchSet && matchSet.reps !== undefined && matchSet.reps !== null && String(matchSet.reps).trim() !== '') {
                const val = parseInt(matchSet.reps, 10);
                if (!isNaN(val) && val > 0) return val;
            }
        }

        // 3. Try to check highest historical duration across all logs for this exercise
        let maxHistoricalDuration = 0;
        for (const m of this.findLogExerciseMatches(activeName, ex).all) {
            const e = m.ex;
            if (!Array.isArray(e.details)) continue;
            for (const d of e.details) {
                if (!d || !d.reps) continue;
                const r = parseInt(d.reps, 10);
                if (!isNaN(r) && r > maxHistoricalDuration) {
                    maxHistoricalDuration = r;
                }
            }
        }
        if (maxHistoricalDuration > 0) return maxHistoricalDuration;

        // 4. Fallback to planned duration if defined on exercise (e.g. durationSeconds, durationSecondsMax, reps)
        if (ex.durationSeconds && typeof ex.durationSeconds === 'number' && ex.durationSeconds > 0) return ex.durationSeconds;
        if (ex.durationSecondsMax && typeof ex.durationSecondsMax === 'number' && ex.durationSecondsMax > 0) return ex.durationSecondsMax;
        if (ex.reps && !isNaN(parseInt(ex.reps, 10)) && parseInt(ex.reps, 10) > 0) return parseInt(ex.reps, 10);

        return 0;
    },

    formatPreviousDetailsSummary(prevDetails) {
        if (!prevDetails || !Array.isArray(prevDetails) || prevDetails.length === 0) return null;
        const parts = prevDetails.map(d => {
            if (!d) return null;
            const w = (d.weight !== undefined && d.weight !== null && String(d.weight).trim() !== '') ? `${this.escapeHTML(String(d.weight))}kg` : '';
            const r = (d.reps !== undefined && d.reps !== null && String(d.reps).trim() !== '') ? `${this.escapeHTML(String(d.reps))} reps` : '';
            const l = (d.level !== undefined && d.level !== null && String(d.level).trim() !== '') ? `stand ${this.escapeHTML(String(d.level))}` : '';
            const combined = [w, r, l].filter(Boolean).join(' × ');
            return combined;
        }).filter(Boolean);

        if (parts.length === 0) return null;

        const first = parts[0];
        const allSame = parts.every(p => p === first);
        if (allSame && parts.length > 1) {
            return `${parts.length}× (${first})`;
        }
        return parts.join(' • ');
    },

    showExerciseHistoryModal(exerciseName) {
        const modal = document.getElementById('modal-exercise-history');
        const container = document.getElementById('exercise-history-modal-content');
        const titleEl = document.getElementById('exercise-history-modal-title');
        if (!modal || !container) return;

        const safeName = this.escapeHTML(exerciseName);
        if (titleEl) titleEl.textContent = `Geschiedenis: ${exerciseName}`;

        const entries = [];
        const { all } = this.findLogExerciseMatches ? this.findLogExerciseMatches(exerciseName) : { all: [] };

        for (let i = all.length - 1; i >= 0; i--) {
            const { log, ex: matchedEx } = all[i];
            if (matchedEx && matchedEx.details && matchedEx.details.length > 0) {
                const hasData = matchedEx.details.some(d => (d.weight && String(d.weight).trim() !== '') || (d.reps && String(d.reps).trim() !== '') || (d.level && String(d.level).trim() !== ''));
                if (hasData) {
                    entries.push({
                        date: log.date,
                        sessionName: log.sessionName || 'Sessie',
                        planName: log.planName || '',
                        matchedName: matchedEx.name,
                        details: matchedEx.details
                    });
                }
            }
        }

        if (entries.length === 0) {
            container.innerHTML = `<p class="text-muted text-sm text-center py-4">Nog geen gelogde trainingen gevonden voor ${safeName}.</p>`;
        } else {
            let html = '';
            entries.forEach(entry => {
                const dateFormatted = entry.date ? app.formatShortDate(entry.date) : 'Onbekende datum';
                const detailStr = entry.details.map((d, idx) => {
                    const parts = [];
                    if (d.weight && String(d.weight).trim() !== '') parts.push(`${app.escapeHTML(String(d.weight))} kg`);
                    if (d.reps && String(d.reps).trim() !== '') parts.push(`${app.escapeHTML(String(d.reps))} reps`);
                    if (d.durationSeconds && String(d.durationSeconds).trim() !== '') parts.push(`${app.escapeHTML(String(d.durationSeconds))} sec`);
                    if (d.level && String(d.level).trim() !== '') parts.push(`stand ${app.escapeHTML(String(d.level))}`);
                    return `Set ${d.setNumber || (idx + 1)}: ${parts.join(' × ')}`;
                }).join(' • ');

                html += `
                    <div class="glass-panel" style="padding:12px; margin-bottom:8px; background:rgba(255,255,255,0.03); border-radius:10px;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                            <span style="font-weight:600; font-size:0.9rem; color:var(--text-primary);">${app.escapeHTML(dateFormatted)}</span>
                            <span class="status-badge" style="font-size:0.75rem; padding:2px 8px;">${app.escapeHTML(entry.sessionName)}</span>
                        </div>
                        <div class="flex-col gap-1 mt-1">
                            ${detailStr}
                        </div>
                    </div>
                `;
            });
            container.innerHTML = html;
        }

        modal.classList.remove('hidden');
    },

    hideExerciseHistoryModal() {
        const modal = document.getElementById('modal-exercise-history');
        if (modal) modal.classList.add('hidden');
    },

    getRealisticIncrement(ex, plan) {
        if (!ex) return 2.5;

        if (typeof ex.weightIncrement === 'number' && ex.weightIncrement > 0) {
            return ex.weightIncrement;
        }
        if (ex.progressionRuleOverride && typeof ex.progressionRuleOverride.weightIncrement === 'number' && ex.progressionRuleOverride.weightIncrement > 0) {
            return ex.progressionRuleOverride.weightIncrement;
        }

        const name = (ex.name || '').toLowerCase().trim();
        const equipmentStr = Array.isArray(ex.equipment) ? ex.equipment.join(' ').toLowerCase() : (typeof ex.equipment === 'string' ? ex.equipment.toLowerCase() : '');
        const fullText = `${name} ${equipmentStr}`;
        const category = (ex.category || '').toLowerCase();
        const groups = (ex.muscleGroups || []).map(mg => this.normalizeMuscleGroup ? this.normalizeMuscleGroup(mg) : mg);
        const isLowerBody = groups.includes('legs') || groups.includes('glutes');

        const isDumbbell = fullText.includes('dumbbell') || fullText.includes(' db') || fullText.includes('kettlebell') || fullText.includes(' kb');
        const isBarbell = fullText.includes('barbell') || fullText.includes('bench press') || fullText.includes('squat') || fullText.includes('deadlift') || fullText.includes('rdl') || fullText.includes('romanian') || fullText.includes('halterschijf');
        const isIsolation = category === 'isolation' || category === 'supporting' ||
            fullText.includes('curl') || fullText.includes('raise') || fullText.includes('fly') || fullText.includes('flye') || fullText.includes('extension') || fullText.includes('kickback') || fullText.includes('pushdown');

        const guidance = plan && plan.progressionRules && plan.progressionRules.weightIncreaseGuidance;
        let planGuidance = null;
        if (guidance) {
            const g = isLowerBody ? guidance.lowerBodyKg : guidance.upperBodyKg;
            if (typeof g === 'number' && g > 0) planGuidance = g;
        }

        if (isDumbbell) {
            if (isLowerBody) {
                return planGuidance ? Math.min(planGuidance, 2.0) : 2.0;
            }
            return planGuidance ? Math.min(planGuidance, 1.0) : 1.0;
        }

        if (isIsolation) {
            if (isLowerBody) {
                return planGuidance ? Math.min(planGuidance, 2.0) : 2.0;
            }
            return planGuidance ? Math.min(planGuidance, 1.0) : 1.0;
        }

        if (isLowerBody) {
            return planGuidance ? planGuidance : 2.5;
        }

        return planGuidance ? planGuidance : 2.5;
    },

    // Advies voor progressive overload: vorige sessie alle sets (met gewicht) aan de
    // bovenkant van de herhalingsrange gehaald? Stel dan een licht hoger gewicht voor.
    getOverloadSuggestion(ex, prevDetails, plan) {
        if (!prevDetails || prevDetails.length === 0 || !ex.repsMax) return null;

        // Alleen adviseren als de vorige sessie alle geplande sets heeft afgerond;
        // 1 van de 3 sets aan de bovenkant halen is geen reden om zwaarder te gaan
        if (ex.sets && prevDetails.length < ex.sets) return null;

        let maxWeight = 0;
        let minWeight = Infinity;
        for (const d of prevDetails) {
            const reps = parseInt(d.reps);
            const weight = parseFloat(d.weight);
            if (!(weight > 0) || !(reps >= ex.repsMax)) return null;
            if (weight > maxWeight) maxWeight = weight;
            if (weight < minWeight) minWeight = weight;
        }

        if (minWeight === Infinity) return null;

        const increment = this.getRealisticIncrement(ex, plan);
        const allSameWeight = (minWeight === maxWeight);
        const newWeight = Math.round((maxWeight + increment) * 10) / 10;

        return {
            prevWeight: maxWeight,
            maxWeight: maxWeight,
            minWeight: minWeight,
            allSameWeight: allSameWeight,
            newWeight: newWeight,
            increment: increment
        };
    },

    evaluateSetAchievement(ex, setIndex) {
        if (!ex || !ex.setsCompleted || !ex.setsCompleted[setIndex]) return 'none';

        const weight = (ex.weights && ex.weights[setIndex] !== undefined && ex.weights[setIndex] !== '')
            ? parseFloat(ex.weights[setIndex]) : 0;
        const reps = (ex.actualReps && ex.actualReps[setIndex] !== undefined && ex.actualReps[setIndex] !== '')
            ? parseInt(ex.actualReps[setIndex], 10) : 0;

        if (!(weight > 0) && !(reps > 0)) return 'normal';

        const current1RM = this.estimate1RM(weight, reps) || 0;

        // 1. Check for PR against all historical logs in store.logs
        let maxHistorical1RM = 0;
        let maxHistoricalWeight = 0;
        let maxHistoricalReps = 0;
        let hasPreviousLogs = false;

        const activeName = this.getActiveExerciseName ? this.getActiveExerciseName(ex) : (ex.chosenVariation || ex.name || '');

        for (const m of this.findLogExerciseMatches(activeName, ex).all) {
            const e = m.ex;
            if (!Array.isArray(e.details)) continue;
            for (const d of e.details) {
                if (!d) continue;
                const w = parseFloat(d.weight) || 0;
                const r = parseInt(d.reps, 10) || 0;
                if (w > 0 || r > 0) {
                    hasPreviousLogs = true;
                    if (w > maxHistoricalWeight) maxHistoricalWeight = w;
                    if (r > maxHistoricalReps) maxHistoricalReps = r;
                    const est = this.estimate1RM(w, r) || 0;
                    if (est > maxHistorical1RM) maxHistorical1RM = est;
                }
            }
        }

        if (hasPreviousLogs) {
            if (current1RM > 0 && maxHistorical1RM > 0 && current1RM > maxHistorical1RM + 0.01) {
                return 'pr';
            }
            if (weight > 0 && maxHistoricalWeight > 0 && weight > maxHistoricalWeight + 0.01) {
                return 'pr';
            }
            if (weight === 0 && maxHistoricalReps > 0 && reps > maxHistoricalReps) {
                return 'pr';
            }
        }

        // 2. Progressive Overload Check: compare against previous session details
        const prevDetails = this.getPreviousExerciseDetails(activeName, ex) || [];
        if (prevDetails.length > 0) {
            const prevSet = (prevDetails[setIndex] && (prevDetails[setIndex].weight || prevDetails[setIndex].reps))
                ? prevDetails[setIndex] : (prevDetails[0] || {});
            const prevWeight = parseFloat(prevSet.weight) || 0;
            const prevReps = parseInt(prevSet.reps, 10) || 0;

            if (weight > 0 && prevWeight > 0 && weight > prevWeight + 0.01) {
                return 'overload';
            }
            if (weight === prevWeight && reps > prevReps && reps > 0) {
                return 'overload';
            }

            const overloadSugg = this.getOverloadSuggestion(ex, prevDetails, (typeof store !== 'undefined' ? store.getActivePlan() : null));
            if (overloadSugg && overloadSugg.newWeight && weight >= overloadSugg.newWeight - 0.01) {
                return 'overload';
            }
        }

        return 'normal';
    },

    triggerSetCompletedHaptic(ex, setIndex) {
        const achievement = this.evaluateSetAchievement(ex, setIndex);
        if (achievement === 'pr' || achievement === 'overload') {
            this.triggerHaptic([25, 40, 35]);
        } else {
            this.triggerHaptic(15);
        }
    },

    updateWorkoutProgressUI() {
        if (typeof document === 'undefined') return;
        const badgeEl = document.getElementById('workout-sets-badge');
        const trackEl = document.getElementById('workout-progress-track');
        const barEl = document.getElementById('workout-progress-bar');
        if (!badgeEl && !barEl && !trackEl) return;

        const exercises = (this.activeWorkout && Array.isArray(this.activeWorkout.exercises))
            ? this.activeWorkout.exercises
            : [];

        let totalSets = 0;
        let completedSets = 0;
        exercises.forEach(ex => {
            if (!ex) return;
            const sCount = Math.max(0, parseInt(ex.sets, 10) || (Array.isArray(ex.setsCompleted) ? ex.setsCompleted.length : 0));
            totalSets += sCount;
            if (Array.isArray(ex.setsCompleted)) {
                for (let i = 0; i < sCount; i++) {
                    if (ex.setsCompleted[i]) completedSets++;
                }
            }
        });

        const pct = totalSets > 0 ? Math.min(100, Math.round((completedSets / totalSets) * 100)) : 0;

        if (badgeEl) {
            badgeEl.textContent = `${completedSets} / ${totalSets} sets`;
            badgeEl.classList.toggle('all-done', totalSets > 0 && completedSets >= totalSets);
        }
        if (trackEl) {
            trackEl.setAttribute('aria-valuenow', String(pct));
        }
        if (barEl) {
            barEl.style.width = `${pct}%`;
        }
    },

    updateCheckBtnDOM(exIndex, setIndex) {
        if (typeof document === 'undefined' || !document.getElementById('workout-exercise-list')) return;
        const anchor = document.querySelector(`#workout-exercise-list input[data-ex="${exIndex}"][data-set="${setIndex}"]`);
        const checkBtn = (anchor && anchor.closest('.set-row') ? anchor.closest('.set-row').querySelector('.check-btn') : null)
            || document.querySelector(`#workout-exercise-list .exercise-card[data-ex-index="${exIndex}"] .set-row:nth-child(${setIndex + 1}) .check-btn`)
            || document.querySelector(`#workout-exercise-list button.check-btn[onclick*="app.toggleSet(${exIndex}, ${setIndex})"]`);
        if (!checkBtn) return;

        const ex = this.activeWorkout ? this.activeWorkout.exercises[exIndex] : null;
        checkBtn.classList.remove('checked', 'checked-overload', 'checked-pr', 'checked-radiant');

        if (ex && ex.setsCompleted && ex.setsCompleted[setIndex]) {
            const achievement = this.evaluateSetAchievement(ex, setIndex);
            if (achievement === 'pr') {
                checkBtn.classList.add('checked-pr');
                checkBtn.title = 'Persoonlijk Record (PR)!';
                checkBtn.setAttribute('aria-label', 'Persoonlijk Record (PR)!');
            } else if (achievement === 'overload') {
                checkBtn.classList.add('checked-overload');
                checkBtn.title = 'Progressive Overload!';
                checkBtn.setAttribute('aria-label', 'Progressive Overload!');
            } else {
                checkBtn.classList.add('checked');
                checkBtn.title = 'Set voltooid';
                checkBtn.setAttribute('aria-label', 'Set voltooid');
            }
        } else {
            checkBtn.title = 'Set afvinken';
            checkBtn.setAttribute('aria-label', 'Set afvinken');
        }
        this.updateWorkoutProgressUI();
    },

    renderWorkoutExercises() {
        this.updateWorkoutProgressUI();
        const list = document.getElementById('workout-exercise-list');
        if (!list) return;

        const scrollContainer = document.getElementById('main-content') || (typeof document !== 'undefined' ? (document.scrollingElement || document.documentElement) : null);
        const prevScrollTop = scrollContainer ? scrollContainer.scrollTop : 0;

        list.innerHTML = '';
        
        if (this.activeWorkout.session && this.activeWorkout.session.warmup) {
            const warmupHtml = this.formatWarmupHTML(this.activeWorkout.session.warmup);
            if (warmupHtml) {
                const temp = document.createElement('div');
                temp.innerHTML = warmupHtml.trim();
                if (temp.firstElementChild) {
                    list.appendChild(temp.firstElementChild);
                }
            }
        }

        const sortedExercises = [...(this.activeWorkout.exercises || [])].sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

        if (sortedExercises.length === 0) {
            const emptyCard = document.createElement('div');
            emptyCard.className = 'glass-panel text-center';
            emptyCard.style.padding = '32px 16px';
            emptyCard.innerHTML = `
                <div class="stat-icon-wrapper" style="margin: 0 auto 12px auto; width: 56px; height: 56px; background: rgba(59, 130, 246, 0.1); color: var(--accent-color);">
                    <span class="material-icons-round" style="font-size: 28px; display:flex; align-items:center; justify-content:center; width:100%; height:100%;">fitness_center</span>
                </div>
                <h3 style="color:var(--text-primary); text-transform:none; font-size:1.1rem;">Vrije Sessie Gestart</h3>
                <p class="text-sm text-muted mt-1">Voeg je eerste oefening toe om te beginnen met trainen.</p>
                <div style="display:flex; flex-direction:column; gap:8px; margin-top:16px; max-width:240px; margin-left:auto; margin-right:auto;">
                    <button class="btn-primary" style="padding:10px 20px; font-size:0.9rem;" onclick="app.showSelectExerciseForWorkoutModal()">
                        <span class="material-icons-round" style="vertical-align:-3px;">add</span> Oefening Toevoegen
                    </button>
                    <button class="btn-secondary" style="padding:8px 16px; font-size:0.85rem; display:inline-flex; align-items:center; justify-content:center; gap:6px;" onclick="app.openSaveSessionAsPlanModal()">
                        <span class="material-icons-round" style="font-size:1rem;">bookmark_add</span> Opslaan als schema
                    </button>
                </div>
            `;
            list.appendChild(emptyCard);
            return;
        }

        if (this._lastCollapsedWorkoutRef !== this.activeWorkout) {
            this._lastCollapsedWorkoutRef = this.activeWorkout;
            this.collapsedExercises = new Set();
            sortedExercises.forEach((exItem, sIdx) => {
                if (sIdx >= 1) {
                    const rIdx = this.activeWorkout.exercises.findIndex(e => e === exItem || (exItem.id && e.id === exItem.id));
                    this.collapsedExercises.add(rIdx !== -1 ? rIdx : sIdx);
                }
            });
        }

        const plateSleeveSvg = `<svg class="plate-sleeve-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="2" y1="12" x2="22" y2="12"/><rect x="5" y="4" width="3.5" height="16" rx="1" fill="currentColor" fill-opacity="0.25"/><rect x="10.5" y="6" width="3" height="12" rx="1" fill="currentColor" fill-opacity="0.25"/><rect x="15.5" y="8" width="2.5" height="8" rx="0.8" fill="currentColor" fill-opacity="0.25"/></svg>`;

        sortedExercises.forEach((ex, sortedIdx) => {
            const rawIdx = this.activeWorkout.exercises.findIndex(e => e === ex || (ex.id && e.id === ex.id));
            const exIndex = rawIdx !== -1 ? rawIdx : sortedIdx;
            const isFirstEx = sortedIdx === 0;
            const isLastEx = sortedIdx === sortedExercises.length - 1;
            const variations = app.getExerciseVariations(ex);
            const activeExerciseName = app.getActiveExerciseName(ex);
            const isCollapsed = Boolean(this.collapsedExercises && this.collapsedExercises.has(exIndex));
            const isActionMenuOpen = Boolean(this.openActionMenus && this.openActionMenus.has(exIndex));

            if (!ex.setsCompleted) ex.setsCompleted = Array(ex.sets || 1).fill(false);
            if (!ex.weights) ex.weights = Array(ex.sets || 1).fill('');
            if (!ex.actualReps) ex.actualReps = Array(ex.sets || 1).fill('');

            const completedSetsForEx = (ex.setsCompleted || []).filter(Boolean).length;

            // Build rep/duration string
            let metaString = `${ex.sets} sets`;
            if (ex.repsMin && ex.repsMax) metaString += ` • ${ex.repsMin}-${ex.repsMax} reps`;
            else if (ex.reps) metaString += ` • ${ex.reps}`;
            else if (ex.durationSecondsMin && ex.durationSecondsMax) metaString += ` • ${ex.durationSecondsMin}-${ex.durationSecondsMax} sec`;
            else if (ex.durationSeconds) metaString += ` • ${ex.durationSeconds} sec`;
            else if (ex.duration) metaString += ` • ${ex.duration}`;
            
            if (ex.restSeconds) metaString += ` • ${ex.restSeconds}s rust`;
            if (isCollapsed && completedSetsForEx > 0) metaString += ` • ${completedSetsForEx}/${ex.sets} klaar`;

            // Build badges (spiergroep zichtbaar vooraan; category/exerciseType verborgen in DOM voor backwards-compatibiliteit)
            let badgesHtml = '';
            const muscleLabel = app.getExerciseMuscleLabel(ex);
            if (muscleLabel) {
                badgesHtml += `<span class="status-badge muscle-badge" style="padding:2px 6px; font-size:0.7rem; margin-right:4px;">${app.escapeHTML(muscleLabel)}</span>`;
            }
            if (ex.category) badgesHtml += `<span class="status-badge" style="display:none;">${app.escapeHTML(String(ex.category))}</span>`;
            if (ex.exerciseType) badgesHtml += `<span class="status-badge" style="display:none;">${app.escapeHTML(String(ex.exerciseType))}</span>`;

            // Build notes & alternatives (GOF-70: geen statische 'Vorige keer...' progressive overload banner meer)
            let notesHtml = '';
            if (ex.notes && Array.isArray(ex.notes) && ex.notes.length > 0) {
                notesHtml += `<ul class="text-sm text-muted mt-2" style="list-style-type: disc; padding-left: 20px;">`;
                ex.notes.forEach(n => notesHtml += `<li>${app.escapeHTML(String(n))}</li>`);
                notesHtml += `</ul>`;
            } else if (ex.notes && typeof ex.notes === 'string') {
                notesHtml += `<div class="text-sm text-muted mt-2">${app.escapeHTML(ex.notes)}</div>`;
            }

            // Quick Alternatives: 1-Click Interactive Badges (Collapsible Actielade)
            const quickAlts = app.getQuickAlternativesForExercise(ex);
            let quickAltsHtml = '';
            const isSubDrawerOpen = Boolean(this.openSubDrawers && this.openSubDrawers.has(exIndex));
            if (quickAlts && quickAlts.length > 0) {
                quickAltsHtml = `
                    <div id="quick-alts-drawer-${exIndex}" class="quick-alternatives-container${isSubDrawerOpen ? '' : ' hidden'}">
                        <div class="quick-alternatives-header">
                            <span class="quick-alternatives-title">
                                <span class="material-icons-round" style="font-size:0.85rem; color:var(--accent-color); vertical-align:-1px;">swap_horiz</span> Direct wisselen:
                            </span>
                            <button class="quick-alt-more-btn" onclick="app.openSubstitutionModalForActiveWorkout(${exIndex})" title="Alle opties en filters bekijken">
                                Alle opties <span class="material-icons-round" style="font-size:0.8rem; vertical-align:-1px;">arrow_forward</span>
                            </button>
                        </div>
                        <div class="quick-alternatives-pills">
                            ${quickAlts.map(alt => {
                                const safeName = app.escapeHTML(alt.name);
                                return `
                                    <div style="display:inline-flex; align-items:center; gap:2px;">
                                        <button class="quick-alt-pill" onclick="app.quickSwapActiveExercise(${exIndex}, ${app.jsArg(alt.id || alt.name)})" title="Wissel direct naar ${safeName}">
                                            <span class="material-icons-round quick-alt-swap-icon">swap_horiz</span>
                                            <span class="quick-alt-label">${safeName}</span>
                                        </button>
                                        <button class="icon-search-btn" onclick="event.stopPropagation(); app.triggerExerciseSearch(${app.jsArg(alt.name)}, event, this)" title="Zoek video/uitleg van ${safeName}">
                                            <span class="material-icons-round">search</span>
                                        </button>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;
            }

            const isHold = app.isHoldExercise(ex);

            let delayBarHtml = '';
            if (isHold) {
                const currentDelay = (typeof store !== 'undefined' && typeof store.holdTimerDelaySeconds === 'number') ? store.holdTimerDelaySeconds : 3;
                delayBarHtml = `
                    <div class="hold-delay-bar">
                        <span class="text-sm text-muted" style="font-weight:500;">Startvertraging:</span>
                        <div class="delay-pills">
                            <button class="delay-pill ${currentDelay === 1 ? 'active' : ''}" onclick="app.setHoldTimerDelay(1)">1s</button>
                            <button class="delay-pill ${currentDelay === 2 ? 'active' : ''}" onclick="app.setHoldTimerDelay(2)">2s</button>
                            <button class="delay-pill ${currentDelay === 3 ? 'active' : ''}" onclick="app.setHoldTimerDelay(3)">3s</button>
                            <button class="delay-pill ${currentDelay === 5 ? 'active' : ''}" onclick="app.setHoldTimerDelay(5)">5s</button>
                        </div>
                    </div>
                `;
            }

            let setsHtml = '';
            for(let i=0; i<ex.sets; i++) {
                let checked = '';
                let checkTitle = 'Set afvinken';
                if (ex.setsCompleted && ex.setsCompleted[i]) {
                    const achievement = app.evaluateSetAchievement(ex, i);
                    if (achievement === 'pr') {
                        checked = 'checked-pr';
                        checkTitle = 'Persoonlijk Record (PR)!';
                    } else if (achievement === 'overload') {
                        checked = 'checked-overload';
                        checkTitle = 'Progressive Overload!';
                    } else {
                        checked = 'checked';
                        checkTitle = 'Set voltooid';
                    }
                }
                
                const prevSet = app.getPreviousSetDetails(activeExerciseName, i, ex);
                const weightPlaceholder = (prevSet && prevSet.weight) ? prevSet.weight : 'kg';
                const repsPlaceholder = (prevSet && prevSet.reps) ? prevSet.reps : (ex.reps || 'reps');

                // TrackMetrics check for dynamic inputs (met self-heal voor gewichts-oefeningen)
                const effectiveMetrics = app.getEffectiveTrackMetrics(ex);
                const wantsWeight = effectiveMetrics.includes('weight');
                let wantsReps = effectiveMetrics.includes('reps');
                let wantsDuration = effectiveMetrics.includes('duration_seconds') || isHold;
                const wantsLevel = effectiveMetrics.includes('level') || effectiveMetrics.includes('stand') || app.isCardioRowMachineName(activeExerciseName);
                const isBarbell = app.isBarbellExercise ? app.isBarbellExercise(ex) : false;

                if (!wantsReps && !wantsDuration) {
                    wantsReps = true;
                }
                
                let inputsHtml = '';
                if (wantsWeight) {
                    inputsHtml += `<input type="number" class="weight-input" placeholder="${app.escapeHTML(String(weightPlaceholder))}"
                        inputmode="decimal" enterkeyhint="next"
                        data-ex="${exIndex}" data-set="${i}" data-type="weight"
                        value="${app.escapeHTML(String(ex.weights ? ex.weights[i] : ''))}"
                        oninput="app.updateWeight(${exIndex}, ${i}, this.value)"
                        onchange="app.updateWeight(${exIndex}, ${i}, this.value, true)"
                        onkeydown="if(event.key==='Enter'){event.preventDefault();app.handleInputEnter(event, ${exIndex}, ${i}, 'weight');}">`;
                    if (isBarbell) {
                        inputsHtml += `<button type="button" class="plate-calc-trigger-btn" id="plate-set-btn-${exIndex}-${i}" onclick="app.openPlateCalculatorModal(${exIndex}, ${i})" title="Schijven-helper voor Set ${i + 1}" aria-label="Schijven-helper voor Set ${i + 1}">${plateSleeveSvg}</button>`;
                    }
                }
                if (wantsReps && !isHold) {
                    inputsHtml += `<input type="number" class="weight-input" placeholder="${app.escapeHTML(String(repsPlaceholder))}" style="width: 55px;"
                        inputmode="decimal" enterkeyhint="next"
                        data-ex="${exIndex}" data-set="${i}" data-type="reps"
                        value="${app.escapeHTML(String(ex.actualReps ? ex.actualReps[i] : ''))}"
                        oninput="app.updateReps(${exIndex}, ${i}, this.value)"
                        onchange="app.updateReps(${exIndex}, ${i}, this.value, true)"
                        onkeydown="if(event.key==='Enter'){event.preventDefault();app.handleInputEnter(event, ${exIndex}, ${i}, 'reps');}">`;
                }
                if (wantsDuration || isHold) {
                     inputsHtml += `<input type="number" class="weight-input" placeholder="sec" style="width: 55px;"
                        inputmode="decimal" enterkeyhint="next"
                        data-ex="${exIndex}" data-set="${i}" data-type="reps"
                        value="${app.escapeHTML(String(ex.actualReps ? ex.actualReps[i] : ''))}"
                        oninput="app.updateReps(${exIndex}, ${i}, this.value)"
                        onchange="app.updateReps(${exIndex}, ${i}, this.value, true)"
                        onkeydown="if(event.key==='Enter'){event.preventDefault();app.handleInputEnter(event, ${exIndex}, ${i}, 'reps');}">`;

                     inputsHtml += `
                        <div class="step-btn-group">
                            <button class="step-btn" onclick="app.adjustDuration(${exIndex}, ${i}, -1)" title="-1 sec">-</button>
                            <button class="step-btn" onclick="app.adjustDuration(${exIndex}, ${i}, 1)" title="+1 sec">+</button>
                            <button class="step-btn" onclick="app.startHoldTimer(${exIndex}, ${i})" title="Start timer voor Set ${i+1}">
                                <span class="material-icons-round" style="font-size:0.9rem;">timer</span>
                            </button>
                        </div>
                     `;
                }
                if (wantsLevel) {
                    const levelPlaceholder = (prevSet && prevSet.level) ? prevSet.level : 'stand';
                    inputsHtml += `<input type="text" class="weight-input" placeholder="${app.escapeHTML(String(levelPlaceholder))}" style="width: 65px;"
                        inputmode="text" enterkeyhint="next"
                        data-ex="${exIndex}" data-set="${i}" data-type="level"
                        value="${app.escapeHTML(String(ex.levels ? ex.levels[i] : ''))}"
                        oninput="app.updateLevel(${exIndex}, ${i}, this.value)"
                        onchange="app.updateLevel(${exIndex}, ${i}, this.value, true)"
                        onkeydown="if(event.key==='Enter'){event.preventDefault();app.handleInputEnter(event, ${exIndex}, ${i}, 'level');}">`;
                }

                setsHtml += `
                    <div class="set-row">
                        <div class="set-info text-muted" style="display:flex; align-items:center; gap:4px;">
                            <span>Set ${i+1}</span>
                        </div>
                        <div class="set-actions">
                            ${inputsHtml}
                            <button class="check-btn ${checked}" onclick="app.toggleSet(${exIndex}, ${i})" title="${checkTitle}" aria-label="${checkTitle}">
                                <span class="material-icons-round">check</span>
                            </button>
                        </div>
                    </div>
                `;
            }

            const addSetControlsHtml = `
                <div class="set-controls-row" style="display:flex; justify-content:space-between; align-items:center; margin-top:10px; padding-top:8px; border-top:1px dashed rgba(255,255,255,0.1);">
                    <button type="button" class="btn-secondary" style="padding:5px 12px; font-size:0.8rem; display:inline-flex; align-items:center; gap:4px;" onclick="app.addSetToExercise(${exIndex})">
                        <span class="material-icons-round" style="font-size:1rem;">add</span> Set Toevoegen
                    </button>
                    ${ex.sets > 1 ? `
                    <button type="button" class="btn-remove-last-set" id="btn-remove-set-${exIndex}" onclick="app.removeSetFromExercise(${exIndex}, ${ex.sets - 1})" title="Laatste set verwijderen">
                        - Set
                    </button>
                    ` : ''}
                </div>
            `;

            let singleHoldTimerHtml = '';
            if (isHold) {
                const isTiming = app.holdTimerState && app.holdTimerState.exIndex === exIndex;
                let activeSetIdx = app.holdTimerState ? app.holdTimerState.setIndex : null;
                if (activeSetIdx === null || typeof activeSetIdx !== 'number') {
                    const firstUncompleted = (ex.setsCompleted && Array.isArray(ex.setsCompleted)) ? ex.setsCompleted.findIndex(c => !c) : -1;
                    activeSetIdx = firstUncompleted !== -1 ? firstUncompleted : Math.max(0, (ex.sets || 1) - 1);
                }

                if (isTiming) {
                    if (app.holdTimerState.status === 'delay') {
                        const elapsedDelay = (Date.now() - app.holdTimerState.delayStartTime) / 1000;
                        const remaining = Math.max(0, Math.ceil(app.holdTimerState.delaySeconds - elapsedDelay));
                        singleHoldTimerHtml = `
                            <div class="hold-timer-container">
                                <button id="hold-timer-btn-${exIndex}" class="hold-timer-btn starting" onclick="app.stopHoldTimer(false)">
                                    <span class="material-icons-round">hourglass_top</span> Klaar in ${remaining}s... (Set ${activeSetIdx + 1})
                                </button>
                            </div>
                        `;
                    } else {
                        const elapsedSec = Math.floor((Date.now() - app.holdTimerState.startTime) / 1000);
                        const mins = Math.floor(elapsedSec / 60);
                        const secs = elapsedSec % 60;
                        const timeStr = mins > 0 ? `${mins}:${String(secs).padStart(2, '0')}` : `${secs}s`;
                        const targetSec = app.getPreviousAchievedDuration(ex, activeSetIdx);
                        const isGreen = targetSec > 0 && elapsedSec > targetSec;
                        const isYellow = !isGreen && targetSec > 0 && (targetSec - elapsedSec <= 10);
                        let timerClasses = '';
                        if (isGreen) {
                            timerClasses = ' green passed-previous';
                        } else if (isYellow) {
                            timerClasses = ' yellow nearing-previous';
                        }
                        singleHoldTimerHtml = `
                            <div class="hold-timer-container">
                                <button id="hold-timer-btn-${exIndex}" class="hold-timer-btn running${timerClasses}" onclick="app.stopHoldTimer(true)">
                                    <span class="material-icons-round">stop</span> ${timeStr} Stop (Set ${activeSetIdx + 1})
                                </button>
                            </div>
                        `;
                    }
                } else {
                    singleHoldTimerHtml = `
                        <div class="hold-timer-container">
                            <button id="hold-timer-btn-${exIndex}" class="hold-timer-btn" onclick="app.startHoldTimer(${exIndex}, ${activeSetIdx})">
                                <span class="material-icons-round">timer</span> Start hold (Set ${activeSetIdx + 1})
                            </button>
                        </div>
                    `;
                }
            }
            
            // --- Header: Segmented Switch i.p.v. titel (bij variaties) of enkele titel + 1 dynamische zoekknop + ••• menu (Geen extra iconen!) ---
            let headerPillsHtml = '';
            if (variations && variations.length > 1) {
                const chosen = ex.chosenVariation || variations[0];
                const safeChosen = app.escapeHTML(chosen);
                headerPillsHtml = `
                    <div class="exercise-pills-row" style="display:flex; align-items:center; gap:6px; width:100%;">
                        <div class="variation-segmented-switch" role="tablist" aria-label="Kies oefening variatie">
                            ${variations.map(v => {
                                const isActive = chosen === v;
                                const safeV = app.escapeHTML(v);
                                return `<button type="button" class="variation-pill ${isActive ? 'active' : ''}" data-variation="${safeV}" onclick="app.selectVariation(${exIndex}, this.dataset.variation)" title="Selecteer ${safeV}"><span>${safeV}</span></button>`;
                            }).join('')}
                        </div>
                        <button type="button" class="icon-search-btn" onclick="event.stopPropagation(); app.triggerExerciseSearch(${app.jsArg(chosen)}, event, this)" title="Zoek video/uitleg voor ${safeChosen}" aria-label="Zoek video/uitleg voor ${safeChosen}">
                            <span class="material-icons-round">search</span>
                        </button>
                        <button type="button" id="ex-menu-btn-${exIndex}" class="ex-more-menu-btn${isActionMenuOpen ? ' active' : ''}" onclick="app.toggleExerciseActionMenu(${exIndex}, event)" aria-expanded="${isActionMenuOpen ? 'true' : 'false'}" title="Meer acties voor deze oefening" aria-label="Meer acties">
                            <span class="material-icons-round">more_horiz</span>
                        </button>
                    </div>
                `;
            } else {
                const displayName = ex.chosenVariation || ex.name;
                const safeName = app.escapeHTML(displayName);
                headerPillsHtml = `
                    <div class="exercise-pills-row" style="display:flex; align-items:center; gap:6px; width:100%;">
                        <div class="exercise-single-pill exercise-single-title">
                            <span>${safeName}</span>
                        </div>
                        <button type="button" class="icon-search-btn" onclick="event.stopPropagation(); app.triggerExerciseSearch(${app.jsArg(displayName)}, event, this)" title="Zoek video/uitleg voor ${safeName}" aria-label="Zoek video/uitleg voor ${safeName}">
                            <span class="material-icons-round">search</span>
                        </button>
                        <button type="button" id="ex-menu-btn-${exIndex}" class="ex-more-menu-btn${isActionMenuOpen ? ' active' : ''}" onclick="app.toggleExerciseActionMenu(${exIndex}, event)" aria-expanded="${isActionMenuOpen ? 'true' : 'false'}" title="Meer acties voor deze oefening" aria-label="Meer acties">
                            <span class="material-icons-round">more_horiz</span>
                        </button>
                    </div>
                `;
            }

            const hasQuickAlts = quickAlts && quickAlts.length > 0;
            const wisselAction = hasQuickAlts 
                ? `app.toggleSubstitutionDrawer(${exIndex})` 
                : `app.openSubstitutionModalForActiveWorkout(${exIndex})`;
            const wisselActiveCls = isSubDrawerOpen ? ' active' : '';

            const personalNote = this.getPersonalExerciseNote(ex);
            const isNoteEditorOpen = Boolean(this.openNoteEditors && this.openNoteEditors.has(exIndex));
            const noteBtnActiveCls = (personalNote || isNoteEditorOpen) ? ' active' : '';
            const isBarbellCard = this.isBarbellExercise ? this.isBarbellExercise(ex) : false;

            let personalNoteHtml = '';
            if (personalNote && !isNoteEditorOpen) {
                personalNoteHtml += `
                    <div class="personal-sticky-note" onclick="app.toggleExerciseNoteEditor(${exIndex})" title="Tik om persoonlijke notitie te bewerken">
                        <span class="material-icons-round sticky-note-icon" aria-hidden="true">sticky_note_2</span>
                        <span>${app.escapeHTML(personalNote)}</span>
                    </div>
                `;
            }
            if (isNoteEditorOpen) {
                personalNoteHtml += `
                    <div id="ex-note-editor-${exIndex}" class="exercise-note-editor">
                        <input type="text" id="ex-note-input-${exIndex}" class="input-field" style="font-family:inherit; padding:8px 10px;" placeholder="Bijv. Stoel op stand 4, smalle greep..." value="${app.escapeHTML(personalNote)}" onkeydown="if(event.key==='Enter'){event.preventDefault();app.savePersonalExerciseNote(${exIndex}, this.value);}">
                        <div style="display:flex; justify-content:flex-end; gap:6px;">
                            ${personalNote ? `<button type="button" class="btn-secondary" style="padding:4px 10px; font-size:0.78rem;" onclick="app.savePersonalExerciseNote(${exIndex}, '')">Wissen</button>` : ''}
                            <button type="button" class="btn-secondary" style="padding:4px 10px; font-size:0.78rem;" onclick="app.toggleExerciseNoteEditor(${exIndex})">Annuleer</button>
                            <button type="button" class="btn-primary" style="padding:4px 12px; font-size:0.78rem;" onclick="app.savePersonalExerciseNote(${exIndex}, document.getElementById('ex-note-input-${exIndex}').value)">Opslaan</button>
                        </div>
                    </div>
                `;
            }

            const orderControlsHtml = `
                <div class="exercise-order-controls">
                    <button type="button" class="exercise-icon-action-btn" id="btn-move-up-${exIndex}" onclick="app.moveWorkoutExercise(${exIndex}, -1)" title="Oefening omhoog verplaatsen" aria-label="Oefening omhoog verplaatsen" ${isFirstEx ? 'disabled' : ''}>
                        <span class="material-icons-round" style="font-size:0.95rem;" aria-hidden="true">arrow_upward</span>
                    </button>
                    <button type="button" class="exercise-icon-action-btn" id="btn-move-down-${exIndex}" onclick="app.moveWorkoutExercise(${exIndex}, 1)" title="Oefening omlaag verplaatsen" aria-label="Oefening omlaag verplaatsen" ${isLastEx ? 'disabled' : ''}>
                        <span class="material-icons-round" style="font-size:0.95rem;" aria-hidden="true">arrow_downward</span>
                    </button>
                    <button type="button" class="exercise-icon-action-btn danger" id="btn-remove-ex-${exIndex}" onclick="app.removeWorkoutExercise(${exIndex})" title="Oefening uit deze sessie verwijderen" aria-label="Oefening uit deze sessie verwijderen">
                        <span class="material-icons-round" style="font-size:0.95rem;" aria-hidden="true">delete_outline</span>
                    </button>
                </div>
            `;

            const card = document.createElement('div');
            card.className = `glass-panel exercise-card${isCollapsed ? ' collapsed' : ''}`;
            card.setAttribute('data-ex-index', String(exIndex));
            card.innerHTML = `
                <div class="exercise-header">
                    <div class="exercise-header-main">
                        ${headerPillsHtml}
                        <div class="exercise-meta-row ex-collapse-trigger" onclick="app.toggleExerciseCollapse(${exIndex})" role="button" tabindex="0" aria-expanded="${isCollapsed ? 'false' : 'true'}" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();app.toggleExerciseCollapse(${exIndex});}">
                            <div class="exercise-badges-group" style="display:inline-flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                ${badgesHtml ? `<div class="exercise-badges" style="display:inline-flex; gap:4px;">${badgesHtml}</div>` : ''}
                                <div class="exercise-meta">${app.escapeHTML(metaString)}</div>
                            </div>
                            <span class="material-icons-round ex-collapse-chevron" id="ex-collapse-chevron-${exIndex}" aria-hidden="true">${isCollapsed ? 'expand_more' : 'expand_less'}</span>
                        </div>
                        <div id="ex-action-menu-${exIndex}" class="ex-action-menu-drawer${isActionMenuOpen ? '' : ' hidden'}">
                            <div class="exercise-actions-group" style="display:flex; flex-wrap:wrap; align-items:center; gap:6px; width:100%; justify-content:space-between;">
                                <div style="display:flex; flex-wrap:wrap; gap:6px;">
                                    <button id="wissel-btn-${exIndex}" class="btn-secondary exercise-action-btn${wisselActiveCls}" onclick="${wisselAction}" title="Vervang deze oefening met een alternatief">
                                        <span class="material-icons-round">swap_horiz</span> Wissel
                                    </button>
                                    <button class="btn-secondary exercise-action-btn" onclick="app.showExerciseHistoryModal(${app.jsArg(activeExerciseName)})" title="Bekijk geschiedenis">
                                        <span class="material-icons-round">history</span> Historie
                                    </button>
                                    <button id="note-btn-${exIndex}" class="btn-secondary exercise-action-btn${noteBtnActiveCls}" onclick="app.toggleExerciseNoteEditor(${exIndex})" title="Persoonlijke notitie voor deze oefening">
                                        <span class="material-icons-round">sticky_note_2</span> Notitie
                                    </button>
                                    ${isBarbellCard ? `<button type="button" id="plate-btn-${exIndex}" class="btn-secondary exercise-action-btn" onclick="app.openPlateCalculatorModal(${exIndex})" title="Barbell Schijven-helper">${plateSleeveSvg} Schijven</button>` : ''}
                                </div>
                                ${orderControlsHtml}
                            </div>
                        </div>
                        ${quickAltsHtml}
                        ${personalNoteHtml}
                    </div>
                </div>
                <div class="exercise-collapsible-body">
                    ${notesHtml}
                    ${delayBarHtml}
                    <div class="exercise-body">
                        ${setsHtml}
                        ${addSetControlsHtml}
                        ${singleHoldTimerHtml}
                    </div>
                </div>
            `;
            list.appendChild(card);
        });

        // Appending Add Exercise and Save as Schema buttons at the bottom of the active exercise list
        const addBtnContainer = document.createElement('div');
        addBtnContainer.className = 'mt-3 flex-col gap-2';
        addBtnContainer.innerHTML = `
            <button class="btn-primary w-full" style="display:flex; align-items:center; justify-content:center; gap:8px; padding:12px; font-size:0.95rem;" onclick="app.showSelectExerciseForWorkoutModal()">
                <span class="material-icons-round">add_circle_outline</span> Oefening Toevoegen
            </button>
            <button class="btn-secondary w-full" id="btn-save-session-as-plan" style="display:flex; align-items:center; justify-content:center; gap:8px; padding:10px; font-size:0.9rem;" onclick="app.openSaveSessionAsPlanModal()">
                <span class="material-icons-round">bookmark_add</span> Opslaan als schema
            </button>
        `;
        list.appendChild(addBtnContainer);
        if (scrollContainer && prevScrollTop > 0) {
            scrollContainer.scrollTop = prevScrollTop;
        }
    },

    // --- GOF-60: BARBELL SCHIJVEN-HELPER (PLATE CALCULATOR) ---
    OLYMPIC_PLATES: [
        { weight: 25, cls: 'plate-25', color: '#ef4444', label: '25' },
        { weight: 20, cls: 'plate-20', color: '#3b82f6', label: '20' },
        { weight: 15, cls: 'plate-15', color: '#eab308', label: '15' },
        { weight: 10, cls: 'plate-10', color: '#22c55e', label: '10' },
        { weight: 5,  cls: 'plate-5',  color: '#f8fafc', label: '5' },
        { weight: 2.5, cls: 'plate-2_5', color: '#64748b', label: '2.5' },
        { weight: 1.25, cls: 'plate-1_25', color: '#94a3b8', label: '1.25' }
    ],

    plateCalculatorState: null,
    preferredBarWeight: 20,

    isBarbellExercise(exOrName) {
        if (!exOrName) return false;
        const rawName = typeof exOrName === 'string'
            ? exOrName
            : (this.getActiveExerciseName ? this.getActiveExerciseName(exOrName) : (exOrName.chosenVariation || exOrName.name || ''));
        const name = String(rawName || '').toLowerCase().trim();
        if (!name) return false;

        // Sluit expliciete Dumbbell / Kabel / Machine / Kettlebell / Bodyweight oefeningen uit
        const nonBarbellTokens = [
            'dumbbell', 'db ', '(db', 'machine', 'cable', 'kabel', 'kettlebell',
            'goblet', 'leg press', 'leg extension', 'leg curl', 'lat pulldown',
            'pec deck', 'push-up', 'push up', 'pull-up', 'pull up', 'chin-up',
            'dip', 'plank', 'crunch', 'smith', 'seated row', 'chest press machine',
            'hack squat', 'bulgarian split squat'
        ];
        if (nonBarbellTokens.some(token => name.includes(token))) {
            return false;
        }

        const barbellKeywords = [
            'barbell', 'bb ', '(bb', 'halter', 'ez-bar', 'ez bar',
            'deadlift', 'rdl', 'bench press', 'squat', 'overhead press',
            'military press', 'pendlay row', 'hip thrust', 'good morning',
            'skullcrusher', 'preacher curl', 'upright row', 'clean', 'snatch',
            'thruster', 'landmine'
        ];
        if (barbellKeywords.some(kw => name.includes(kw))) {
            return true;
        }

        if (this.substitutionEngine && typeof this.substitutionEngine.getExercise === 'function') {
            const dbEx = this.substitutionEngine.getExercise(rawName);
            if (dbEx && Array.isArray(dbEx.equipment)) {
                return dbEx.equipment.some(eq => {
                    const e = String(eq).toLowerCase();
                    return e === 'barbell' || e === 'ez_bar' || e === 'ez-bar' || e === 'olympic_barbell';
                });
            }
        }
        return false;
    },

    getDefaultBarWeightForExercise(exOrName) {
        const rawName = typeof exOrName === 'string'
            ? exOrName
            : (this.getActiveExerciseName ? this.getActiveExerciseName(exOrName) : (exOrName && (exOrName.chosenVariation || exOrName.name) || ''));
        const name = String(rawName || '').toLowerCase();
        if (name.includes('ez-bar') || name.includes('ez bar') || name.includes('skullcrusher') || name.includes('preacher curl')) {
            return 10;
        }
        return this.preferredBarWeight || 20;
    },

    calculatePlatesPerSide(totalWeight, barWeight = 20) {
        const total = Math.max(0, parseFloat(totalWeight) || 0);
        const bar = Math.max(0, parseFloat(barWeight) || 20);
        const netWeight = Math.max(0, total - bar);
        const perSide = Math.round((netWeight / 2) * 100) / 100;

        const plates = [];
        const flatPlates = [];
        let rem = perSide;

        for (const p of this.OLYMPIC_PLATES) {
            const count = Math.floor((rem + 0.001) / p.weight);
            if (count > 0) {
                plates.push({
                    weight: p.weight,
                    count,
                    cls: p.cls,
                    color: p.color,
                    label: p.label
                });
                for (let i = 0; i < count; i++) {
                    flatPlates.push(p);
                }
                rem = Math.round((rem - count * p.weight) * 100) / 100;
            }
        }

        return {
            totalWeight: total,
            barWeight: bar,
            perSide,
            plates,
            flatPlates,
            remainder: Math.max(0, rem)
        };
    },

    openPlateCalculatorModal(exIndex = 0, setIndex = null) {
        const ex = (this.activeWorkout && Array.isArray(this.activeWorkout.exercises))
            ? this.activeWorkout.exercises[exIndex]
            : null;

        let resolvedSetIdx = typeof setIndex === 'number' ? setIndex : 0;
        if (setIndex === null && ex && Array.isArray(ex.setsCompleted)) {
            const firstUncompleted = ex.setsCompleted.findIndex(c => !c);
            resolvedSetIdx = firstUncompleted !== -1 ? firstUncompleted : 0;
        }

        const activeName = ex ? (this.getActiveExerciseName ? this.getActiveExerciseName(ex) : (ex.chosenVariation || ex.name || 'Halter Oefening')) : 'Halter Oefening';
        const barWeight = this.getDefaultBarWeightForExercise(activeName);

        let initialWeight = 0;
        if (ex) {
            const currentVal = ex.weights && ex.weights[resolvedSetIdx] != null ? parseFloat(ex.weights[resolvedSetIdx]) : NaN;
            if (!isNaN(currentVal) && currentVal > 0) {
                initialWeight = currentVal;
            } else if (Array.isArray(ex.weights)) {
                for (let k = resolvedSetIdx - 1; k >= 0; k--) {
                    const prevW = parseFloat(ex.weights[k]);
                    if (!isNaN(prevW) && prevW > 0) {
                        initialWeight = prevW;
                        break;
                    }
                }
            }
            if (!initialWeight && this.getPreviousSetDetails) {
                const prevSet = this.getPreviousSetDetails(activeName, resolvedSetIdx, ex);
                const prevLogged = prevSet && prevSet.weight != null ? parseFloat(prevSet.weight) : NaN;
                if (!isNaN(prevLogged) && prevLogged > 0) {
                    initialWeight = prevLogged;
                }
            }
        }
        if (!initialWeight || initialWeight < barWeight) {
            initialWeight = barWeight === 10 ? 30 : 60;
        }

        this.plateCalculatorState = {
            exIndex,
            setIndex: resolvedSetIdx,
            exerciseName: activeName,
            targetWeight: initialWeight,
            barWeight
        };

        this.renderPlateCalculator(true);

        if (typeof document !== 'undefined') {
            const modal = document.getElementById('modal-plate-calculator');
            if (modal) modal.classList.remove('hidden');
        }
    },

    hidePlateCalculatorModal() {
        if (typeof document === 'undefined') return;
        const modal = document.getElementById('modal-plate-calculator');
        if (modal) modal.classList.add('hidden');
    },

    setPlateCalculatorBarWeight(barKg) {
        const parsedBar = parseFloat(barKg) || 20;
        this.preferredBarWeight = parsedBar;
        if (!this.plateCalculatorState) {
            this.plateCalculatorState = { exIndex: 0, setIndex: 0, exerciseName: 'Halter Oefening', targetWeight: 60, barWeight: parsedBar };
        } else {
            this.plateCalculatorState.barWeight = parsedBar;
            if (this.plateCalculatorState.targetWeight < parsedBar) {
                this.plateCalculatorState.targetWeight = parsedBar;
            }
        }
        this.renderPlateCalculator(true);
    },

    setPlateCalculatorWeight(weightVal, syncInput = true) {
        const parsed = Math.max(0, parseFloat(weightVal) || 0);
        if (!this.plateCalculatorState) {
            this.plateCalculatorState = { exIndex: 0, setIndex: 0, exerciseName: 'Halter Oefening', targetWeight: parsed, barWeight: 20 };
        } else {
            this.plateCalculatorState.targetWeight = parsed;
        }
        this.renderPlateCalculator(syncInput);
    },

    adjustPlateCalculatorWeight(deltaKg) {
        if (!this.plateCalculatorState) {
            this.plateCalculatorState = { exIndex: 0, setIndex: 0, exerciseName: 'Halter Oefening', targetWeight: 60, barWeight: 20 };
        }
        const minBar = this.plateCalculatorState.barWeight || 0;
        const nextVal = Math.max(minBar, Math.round(((parseFloat(this.plateCalculatorState.targetWeight) || 0) + (parseFloat(deltaKg) || 0)) * 100) / 100);
        this.plateCalculatorState.targetWeight = nextVal;
        this.renderPlateCalculator(true);
    },

    renderPlateCalculator(syncInput = true) {
        if (typeof document === 'undefined' || !this.plateCalculatorState) return;
        const state = this.plateCalculatorState;
        const result = this.calculatePlatesPerSide(state.targetWeight, state.barWeight);

        const subtitleEl = document.getElementById('plate-calc-subtitle');
        if (subtitleEl) {
            subtitleEl.textContent = `${state.exerciseName} • Set ${(state.setIndex || 0) + 1}`;
        }

        const inputEl = document.getElementById('plate-calc-weight-input');
        if (inputEl && syncInput) {
            inputEl.value = String(result.totalWeight);
        }

        const presetChips = document.querySelectorAll('#modal-plate-calculator .plate-preset-chip');
        presetChips.forEach(chip => {
            const w = parseFloat(chip.getAttribute('data-weight'));
            chip.classList.toggle('active', Math.abs(w - result.totalWeight) < 0.001);
        });

        const barSubEl = document.getElementById('plate-calc-bar-sub');
        if (barSubEl) {
            const barLabel = result.barWeight === 10 ? '10 kg EZ-Bar' : `${result.barWeight} kg halterstang`;
            barSubEl.textContent = `Inclusief ${barLabel}`;
        }

        const barBtns = document.querySelectorAll('#modal-plate-calculator .plate-bar-btn');
        barBtns.forEach(btn => {
            const btnBar = parseFloat(btn.getAttribute('data-bar-weight'));
            btn.classList.toggle('active', btnBar === result.barWeight);
        });

        const perSidePill = document.getElementById('plate-calc-per-side-pill');
        if (perSidePill) {
            perSidePill.textContent = `${result.perSide} kg / kant`;
        }

        const stackEl = document.getElementById('plate-calc-visual-stack');
        if (stackEl) {
            stackEl.textContent = '';
            if (result.flatPlates.length === 0) {
                const emptySpan = document.createElement('span');
                emptySpan.className = 'text-sm text-muted';
                emptySpan.style.padding = '0 10px';
                emptySpan.textContent = 'Alleen lege stang';
                stackEl.appendChild(emptySpan);
            } else {
                result.flatPlates.forEach(p => {
                    const plateDiv = document.createElement('div');
                    plateDiv.className = `plate-vis ${p.cls}`;
                    plateDiv.textContent = p.label;
                    stackEl.appendChild(plateDiv);
                });
            }
        }

        const badgesEl = document.getElementById('plate-calc-breakdown-badges');
        if (badgesEl) {
            badgesEl.textContent = '';
            if (result.plates.length === 0) {
                const noneSpan = document.createElement('span');
                noneSpan.className = 'text-sm text-muted';
                noneSpan.textContent = 'Geen extra schijven nodig';
                badgesEl.appendChild(noneSpan);
            } else {
                result.plates.forEach(item => {
                    const badge = document.createElement('span');
                    badge.className = 'plate-badge-pill';
                    const dot = document.createElement('span');
                    dot.className = 'plate-badge-dot';
                    dot.style.background = item.color;
                    badge.appendChild(dot);
                    badge.appendChild(document.createTextNode(`${item.count}× ${item.weight} kg`));
                    badgesEl.appendChild(badge);
                });
            }
        }

        const remWarnEl = document.getElementById('plate-calc-remainder-warning');
        if (remWarnEl) {
            if (result.remainder > 0) {
                remWarnEl.textContent = `Let op: ${result.remainder} kg per kant kan niet met standaard schijven (kleinste schijf = 1.25 kg).`;
                remWarnEl.classList.remove('hidden');
            } else {
                remWarnEl.textContent = '';
                remWarnEl.classList.add('hidden');
            }
        }

        const applyLabelEl = document.getElementById('btn-apply-plate-weight-label');
        if (applyLabelEl) {
            applyLabelEl.textContent = `Gebruik ${result.totalWeight} kg`;
        }
    },

    applyPlateCalculatorWeight() {
        if (!this.plateCalculatorState) return;
        const { exIndex, setIndex, targetWeight } = this.plateCalculatorState;
        const weightStr = String(targetWeight);

        if (this.activeWorkout && this.activeWorkout.exercises && this.activeWorkout.exercises[exIndex]) {
            this.updateWeight(exIndex, setIndex, weightStr, false);
            if (typeof document !== 'undefined') {
                const inputEl = document.querySelector(`#workout-exercise-list input[data-ex="${exIndex}"][data-set="${setIndex}"][data-type="weight"]`);
                if (inputEl) {
                    inputEl.value = weightStr;
                } else {
                    this.renderWorkoutExercises();
                }
            }
        }
        this.triggerHaptic(15);
        this.hidePlateCalculatorModal();
    },

    openNoteEditors: null,

    getPersonalExerciseNote(ex) {
        if (!ex || typeof store === 'undefined' || !store.getExerciseNote) return '';
        const activeName = this.getActiveExerciseName ? this.getActiveExerciseName(ex) : (ex.chosenVariation || ex.name || '');
        const byActiveName = store.getExerciseNote(activeName);
        if (byActiveName) return byActiveName;
        if (ex.name && ex.name !== activeName) {
            const byBaseName = store.getExerciseNote(ex.name);
            if (byBaseName) return byBaseName;
        }
        if (this.getCanonicalExerciseKey) {
            const cKey = this.getCanonicalExerciseKey(activeName);
            if (cKey) {
                const byCanonical = store.getExerciseNote(cKey);
                if (byCanonical) return byCanonical;
            }
        }
        return '';
    },

    toggleExerciseNoteEditor(exIndex) {
        if (!this.openNoteEditors) this.openNoteEditors = new Set();
        if (this.openNoteEditors.has(exIndex)) {
            this.openNoteEditors.delete(exIndex);
        } else {
            this.openNoteEditors.add(exIndex);
        }
        this.renderWorkoutExercises();
        if (this.openNoteEditors.has(exIndex) && typeof document !== 'undefined') {
            const input = document.getElementById(`ex-note-input-${exIndex}`);
            if (input && typeof input.focus === 'function') input.focus();
        }
    },

    savePersonalExerciseNote(exIndex, noteVal) {
        if (!this.activeWorkout || !this.activeWorkout.exercises || !this.activeWorkout.exercises[exIndex]) return;
        const ex = this.activeWorkout.exercises[exIndex];
        const activeName = this.getActiveExerciseName ? this.getActiveExerciseName(ex) : (ex.chosenVariation || ex.name || '');
        if (typeof store !== 'undefined' && store.setExerciseNote) {
            store.setExerciseNote(activeName, noteVal);
            if (this.getCanonicalExerciseKey) {
                const cKey = this.getCanonicalExerciseKey(activeName);
                if (cKey) store.setExerciseNote(cKey, noteVal);
            }
        }
        if (this.openNoteEditors) this.openNoteEditors.delete(exIndex);
        this.renderWorkoutExercises();
    },

    moveWorkoutExercise(exIndex, direction) {
        if (!this.activeWorkout || !Array.isArray(this.activeWorkout.exercises)) return;
        const sorted = [...this.activeWorkout.exercises].sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
        const targetEx = this.activeWorkout.exercises[exIndex];
        const currentPos = sorted.indexOf(targetEx);
        if (currentPos === -1) return;
        const newPos = currentPos + direction;
        if (newPos < 0 || newPos >= sorted.length) return;

        const temp = sorted[currentPos];
        sorted[currentPos] = sorted[newPos];
        sorted[newPos] = temp;
        sorted.forEach((item, idx) => {
            if (item && typeof item === 'object') item.order = idx + 1;
        });
        this.activeWorkout.exercises = sorted;
        if (this.openSubDrawers) this.openSubDrawers.clear();
        if (this.openNoteEditors) this.openNoteEditors.clear();
        if (typeof store !== 'undefined') store.saveActiveWorkoutState(this.activeWorkout);
        this.renderWorkoutExercises();
    },

    removeWorkoutExercise(exIndex) {
        if (!this.activeWorkout || !Array.isArray(this.activeWorkout.exercises)) return;
        if (exIndex < 0 || exIndex >= this.activeWorkout.exercises.length) return;
        if (this.holdTimerState && this.holdTimerState.exIndex === exIndex) {
            this.stopHoldTimer(false);
        }
        this.activeWorkout.exercises.splice(exIndex, 1);
        this.activeWorkout.exercises.forEach((item, idx) => {
            if (item && typeof item === 'object') item.order = idx + 1;
        });
        if (this.openSubDrawers) this.openSubDrawers.clear();
        if (this.openNoteEditors) this.openNoteEditors.clear();
        if (typeof store !== 'undefined') store.saveActiveWorkoutState(this.activeWorkout);
        this.renderWorkoutExercises();
    },

    getExerciseMuscleLabel(ex) {
        if (!ex) return '';
        let muscles = [];
        if (Array.isArray(ex.muscleGroups) && ex.muscleGroups.length > 0) {
            muscles = ex.muscleGroups;
        } else if (typeof ex.muscleGroups === 'string' && ex.muscleGroups.trim()) {
            muscles = [ex.muscleGroups.trim()];
        } else {
            const searchName = (ex.chosenVariation || ex.name || '').toLowerCase().trim();
            const lib = (typeof store !== 'undefined' && store.getExerciseLibrary) ? store.getExerciseLibrary() : [];
            const match = lib.find(item => item.name && (
                item.name.toLowerCase() === searchName ||
                searchName.includes(item.name.toLowerCase()) ||
                item.name.toLowerCase().includes(searchName)
            ));
            if (match && match.muscleGroups && match.muscleGroups.length > 0) {
                muscles = match.muscleGroups;
            } else if (this.substitutionEngine) {
                const dbEx = this.substitutionEngine.getExercise(ex.chosenVariation || ex.name);
                if (dbEx && dbEx.primary_muscles && dbEx.primary_muscles.length > 0) {
                    muscles = dbEx.primary_muscles;
                }
            }
        }
        if (!muscles || muscles.length === 0) return '';
        const muscleMap = {
            'chest': 'Borst',
            'borst': 'Borst',
            'back': 'Rug',
            'rug': 'Rug',
            'lats': 'Rug',
            'traps': 'Traps',
            'legs': 'Benen',
            'benen': 'Benen',
            'quads': 'Benen',
            'quadriceps': 'Benen',
            'hamstrings': 'Hamstrings',
            'calves': 'Kuiten',
            'kuiten': 'Kuiten',
            'glutes': 'Billen',
            'billen': 'Billen',
            'shoulders': 'Schouders',
            'schouders': 'Schouders',
            'delts': 'Schouders',
            'rear delts': 'Achterkant schouders',
            'side delts': 'Zijkant schouders',
            'front delts': 'Voorkant schouders',
            'biceps': 'Biceps',
            'triceps': 'Triceps',
            'forearms': 'Onderarmen',
            'onderarmen': 'Onderarmen',
            'arms': 'Armen',
            'armen': 'Armen',
            'core': 'Core',
            'abs': 'Buik',
            'buik': 'Buik',
            'obliques': 'Buik',
            'cardio': 'Cardio'
        };
        const raw = String(muscles[0]).toLowerCase().trim();
        if (muscleMap[raw]) return muscleMap[raw];
        for (const [key, val] of Object.entries(muscleMap)) {
            if (raw === key || raw.startsWith(key + ' ') || raw.startsWith(key + '(')) {
                return val;
            }
        }
        return raw.charAt(0).toUpperCase() + raw.slice(1);
    },

    toggleSubstitutionDrawer(exIndex) {
        if (!this.openSubDrawers) this.openSubDrawers = new Set();
        if (this.openSubDrawers.has(exIndex)) {
            this.openSubDrawers.delete(exIndex);
        } else {
            this.openSubDrawers.add(exIndex);
        }
        const drawer = document.getElementById(`quick-alts-drawer-${exIndex}`);
        const btn = document.getElementById(`wissel-btn-${exIndex}`);
        if (drawer) {
            const isOpen = this.openSubDrawers.has(exIndex);
            if (isOpen) {
                drawer.classList.remove('hidden');
                if (btn) btn.classList.add('active');
            } else {
                drawer.classList.add('hidden');
                if (btn) btn.classList.remove('active');
            }
        } else {
            this.openSubstitutionModalForActiveWorkout(exIndex);
        }
    },

    addSetToExercise(exIndex) {
        if (!this.activeWorkout || !this.activeWorkout.exercises || !this.activeWorkout.exercises[exIndex]) return;
        const ex = this.activeWorkout.exercises[exIndex];

        ex.sets = (parseInt(ex.sets, 10) || 0) + 1;

        if (!Array.isArray(ex.setsCompleted)) ex.setsCompleted = [];
        if (!Array.isArray(ex.weights)) ex.weights = [];
        if (!Array.isArray(ex.actualReps)) ex.actualReps = [];
        if (!Array.isArray(ex.levels)) ex.levels = [];

        const newSetIndex = ex.setsCompleted.length;
        const activeExerciseName = this.getActiveExerciseName(ex);
        const prevSetDetail = this.getPreviousSetDetails(activeExerciseName, newSetIndex, ex);

        const initialWeight = (prevSetDetail && prevSetDetail.weight !== undefined && prevSetDetail.weight !== null) ? String(prevSetDetail.weight) : '';
        const initialReps = (prevSetDetail && prevSetDetail.reps !== undefined && prevSetDetail.reps !== null) ? String(prevSetDetail.reps) : '';
        const initialLevel = (prevSetDetail && prevSetDetail.level !== undefined && prevSetDetail.level !== null) ? String(prevSetDetail.level) : '';

        ex.setsCompleted.push(false);
        ex.weights.push(initialWeight);
        ex.actualReps.push(initialReps);
        ex.levels.push(initialLevel);

        store.saveActiveWorkoutState(this.activeWorkout);
        this.renderWorkoutExercises();
    },

    removeSetFromExercise(exIndex, setIndex) {
        if (!this.activeWorkout || !this.activeWorkout.exercises || !this.activeWorkout.exercises[exIndex]) return;
        const ex = this.activeWorkout.exercises[exIndex];

        if (!ex.sets || ex.sets <= 1) {
            this.showToast('Een oefening moet minstens 1 set bevatten.', 'error');
            return;
        }

        ex.sets = ex.sets - 1;
        if (Array.isArray(ex.setsCompleted)) ex.setsCompleted.splice(setIndex, 1);
        if (Array.isArray(ex.weights)) ex.weights.splice(setIndex, 1);
        if (Array.isArray(ex.actualReps)) ex.actualReps.splice(setIndex, 1);
        if (Array.isArray(ex.levels)) ex.levels.splice(setIndex, 1);

        store.saveActiveWorkoutState(this.activeWorkout);
        this.renderWorkoutExercises();
    },

    toggleSet(exIndex, setIndex) {
        if (document.activeElement && typeof document.activeElement.blur === 'function') {
            document.activeElement.blur();
        }
        const ex = this.activeWorkout.exercises[exIndex];
        const isTurningOn = !ex.setsCompleted[setIndex];
        ex.setsCompleted[setIndex] = isTurningOn;

        if (isTurningOn) {
            const isNonEmpty = val => val !== null && val !== undefined && String(val).trim() !== '';
            const activeExerciseName = this.getActiveExerciseName(ex);
            const prevSetDetail = this.getPreviousSetDetails(activeExerciseName, setIndex, ex);

            // Auto-fill missing weight if empty
            if (!ex.weights) ex.weights = Array(ex.sets).fill('');
            if (!isNonEmpty(ex.weights[setIndex])) {
                let fillW = '';
                for (let k = setIndex - 1; k >= 0; k--) {
                    if (isNonEmpty(ex.weights[k])) { fillW = ex.weights[k]; break; }
                }
                if (!isNonEmpty(fillW) && prevSetDetail && isNonEmpty(prevSetDetail.weight)) {
                    fillW = prevSetDetail.weight;
                }
                if (isNonEmpty(fillW)) ex.weights[setIndex] = fillW;
            }

            // Auto-fill missing reps if empty
            if (!ex.actualReps) ex.actualReps = Array(ex.sets).fill('');
            if (!isNonEmpty(ex.actualReps[setIndex])) {
                let fillR = '';
                for (let k = setIndex - 1; k >= 0; k--) {
                    if (isNonEmpty(ex.actualReps[k])) { fillR = ex.actualReps[k]; break; }
                }
                if (!isNonEmpty(fillR) && prevSetDetail && isNonEmpty(prevSetDetail.reps)) {
                    fillR = prevSetDetail.reps;
                } else if (!isNonEmpty(fillR) && isNonEmpty(ex.repsMax)) {
                    fillR = ex.repsMax;
                } else if (!isNonEmpty(fillR) && isNonEmpty(ex.reps)) {
                    fillR = ex.reps;
                } else if (!isNonEmpty(fillR) && isNonEmpty(ex.durationSeconds)) {
                    fillR = ex.durationSeconds;
                }
                if (isNonEmpty(fillR)) ex.actualReps[setIndex] = fillR;
            }

            // Auto-fill missing level if empty
            if (!ex.levels) ex.levels = Array(ex.sets).fill('');
            if (!isNonEmpty(ex.levels[setIndex])) {
                let fillL = '';
                for (let k = setIndex - 1; k >= 0; k--) {
                    if (isNonEmpty(ex.levels[k])) { fillL = ex.levels[k]; break; }
                }
                if (!isNonEmpty(fillL) && prevSetDetail && isNonEmpty(prevSetDetail.level)) {
                    fillL = prevSetDetail.level;
                }
                if (isNonEmpty(fillL)) ex.levels[setIndex] = fillL;
            }
            this.triggerSetCompletedHaptic(ex, setIndex);
        }

        store.saveActiveWorkoutState(this.activeWorkout);

        // Set afgevinkt en de oefening heeft een rusttijd? Start de rusttimer.
        if (ex.setsCompleted[setIndex] && ex.restSeconds) {
            this.startRestTimer(ex.restSeconds);
        }

        // GOF-72: Als de laatste set is afgevinkt klapt de volgende oefening automatisch open
        if (isTurningOn) {
            this.checkAndExpandNextExercise(exIndex);
        }

        // Gericht de DOM van deze set bijwerken zodat focus en scrollpositie intact blijven
        if (typeof document !== 'undefined' && document.getElementById('workout-exercise-list')) {
            const anchor = document.querySelector(`#workout-exercise-list input[data-ex="${exIndex}"][data-set="${setIndex}"]`);
            const checkBtn = (anchor && anchor.closest('.set-row') ? anchor.closest('.set-row').querySelector('.check-btn') : null)
                || document.querySelector(`#workout-exercise-list .exercise-card[data-ex-index="${exIndex}"] .set-row:nth-child(${setIndex + 1}) .check-btn`)
                || document.querySelector(`#workout-exercise-list button.check-btn[onclick*="app.toggleSet(${exIndex}, ${setIndex})"]`);

            if (checkBtn) {
                // Werk eventueel automatisch ingevulde input-waarden bij in de DOM
                const wInput = document.querySelector(`#workout-exercise-list input[data-ex="${exIndex}"][data-set="${setIndex}"][data-type="weight"]`);
                if (wInput && ex.weights && ex.weights[setIndex] !== undefined && wInput.value !== String(ex.weights[setIndex])) {
                    wInput.value = ex.weights[setIndex];
                }
                const rInput = document.querySelector(`#workout-exercise-list input[data-ex="${exIndex}"][data-set="${setIndex}"][data-type="reps"]`);
                if (rInput && ex.actualReps && ex.actualReps[setIndex] !== undefined && rInput.value !== String(ex.actualReps[setIndex])) {
                    rInput.value = ex.actualReps[setIndex];
                }
                const lInput = document.querySelector(`#workout-exercise-list input[data-ex="${exIndex}"][data-set="${setIndex}"][data-type="level"]`);
                if (lInput && ex.levels && ex.levels[setIndex] !== undefined && lInput.value !== String(ex.levels[setIndex])) {
                    lInput.value = ex.levels[setIndex];
                }

                this.updateCheckBtnDOM(exIndex, setIndex);
            } else {
                this.renderWorkoutExercises();
            }
        }
    },

    // --- WAKE LOCK ---

    wakeLock: null,

    // Houdt het scherm aan tijdens een workout (waar ondersteund)
    async requestWakeLock() {
        try {
            if (typeof navigator !== 'undefined' && navigator.wakeLock) {
                this.wakeLock = await navigator.wakeLock.request('screen');
            }
        } catch (e) {
            // Geen ramp: het scherm valt dan gewoon in slaap volgens de systeeminstelling
        }
    },

    releaseWakeLock() {
        if (this.wakeLock) {
            this.wakeLock.release();
            this.wakeLock = null;
        }
    },

    // --- SESSIETIMER ---

    sessionTimerInterval: null,

    formatSessionDuration(totalSeconds) {
        const sec = Math.max(0, Math.floor(totalSeconds || 0));
        const hours = Math.floor(sec / 3600);
        const mins = Math.floor((sec % 3600) / 60);
        const remainingSecs = sec % 60;
        if (hours > 0) {
            return `${hours}:${String(mins).padStart(2, '0')}:${String(remainingSecs).padStart(2, '0')}`;
        }
        return `${String(mins).padStart(2, '0')}:${String(remainingSecs).padStart(2, '0')}`;
    },

    startSessionTimer() {
        this.stopSessionTimer();
        this.updateSessionTimer();
        this.sessionTimerInterval = setInterval(() => {
            this.updateSessionTimer();
        }, 1000);
    },

    stopSessionTimer() {
        if (this.sessionTimerInterval) {
            clearInterval(this.sessionTimerInterval);
            this.sessionTimerInterval = null;
        }
    },

    updateSessionTimer() {
        const timerEl = document.getElementById('workout-session-timer');
        if (!timerEl) return;
        if (!this.activeWorkout || !this.activeWorkout.startTime) {
            timerEl.textContent = '00:00';
            return;
        }
        const start = this.activeWorkout.startTime instanceof Date
            ? this.activeWorkout.startTime
            : new Date(this.activeWorkout.startTime);
        if (isNaN(start.getTime())) {
            timerEl.textContent = '00:00';
            return;
        }
        const elapsedSec = Math.max(0, Math.floor((Date.now() - start.getTime()) / 1000));
        timerEl.textContent = this.formatSessionDuration(elapsedSec);
    },

    // --- RUSTTIMER ---

    restTimer: null,
    restTimerEndTime: null,

    formatRestRemaining(seconds) {
        const rem = Math.max(0, Math.round(seconds || 0));
        return `Rust: ${Math.floor(rem / 60)}:${String(rem % 60).padStart(2, '0')}`;
    },

    syncRestTimerTick() {
        if (!this.restTimerEndTime) return;
        const label = document.getElementById('rest-timer-label');
        const remaining = Math.ceil((this.restTimerEndTime - Date.now()) / 1000);
        if (remaining <= 0) {
            this.stopRestTimer();
            if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate([200, 100, 200]);
            this.showToast('Rust voorbij, tijd voor je volgende set!', 'success');
        } else if (label) {
            label.textContent = this.formatRestRemaining(remaining);
        }
    },

    startRestTimer(seconds) {
        this.stopRestTimer();
        const el = document.getElementById('rest-timer');
        const label = document.getElementById('rest-timer-label');
        if (!el || !label) return;

        const initialSeconds = Math.max(0, Math.round(seconds));
        this.restTimerEndTime = Date.now() + initialSeconds * 1000;
        label.textContent = this.formatRestRemaining(initialSeconds);
        el.classList.remove('hidden');

        this.restTimer = setInterval(() => {
            this.syncRestTimerTick();
        }, 1000);
    },

    adjustRestTimer(deltaSeconds) {
        if (!this.restTimer || !this.restTimerEndTime) return;
        this.restTimerEndTime += Math.round(deltaSeconds || 0) * 1000;
        const remaining = Math.ceil((this.restTimerEndTime - Date.now()) / 1000);
        if (remaining <= 0) {
            this.stopRestTimer();
        } else {
            const label = document.getElementById('rest-timer-label');
            if (label) label.textContent = this.formatRestRemaining(remaining);
        }
    },

    stopRestTimer() {
        if (this.restTimer) {
            clearInterval(this.restTimer);
            this.restTimer = null;
        }
        this.restTimerEndTime = null;
        const el = document.getElementById('rest-timer');
        if (el) el.classList.add('hidden');
    },

    // --- HOLD TIMER LOGIC ---

    holdTimerState: null,

    isHoldExercise(ex) {
        if (!ex) return false;
        if (ex.trackMetrics && (ex.trackMetrics.includes('duration_seconds') || ex.trackMetrics.includes('duration'))) return true;
        if (ex.exerciseType === 'isometric' || ex.exerciseType === 'bodyweight_hold' || ex.exerciseType === 'hold') return true;
        if (ex.durationSeconds || ex.durationSecondsMin || ex.durationSecondsMax || ex.durationText || ex.duration) return true;
        
        const name = String(ex.name || '').toLowerCase();
        if (this.isCardioRowMachineName(name)) return true;
        const keywords = ['plank', 'hold', 'wall sit', 'statisch', 'hollow body', 'dead bug', 'isometric', 'l-sit'];
        if (keywords.some(k => name.includes(k))) return true;
        // 'side raise' alleen als hold behandelen wanneer het geen gewicht-/kabel-oefening is (bijv. Cable Side Raise / DB Side Raise)
        if (name.includes('side raise') && !this.hasWeightedEquipmentKeyword(name)) return true;
        return false;
    },

    setHoldTimerDelay(delaySeconds) {
        if (typeof store !== 'undefined' && store.setHoldTimerDelaySeconds) {
            store.setHoldTimerDelaySeconds(delaySeconds);
        }
        if (typeof document !== 'undefined' && document.getElementById('workout-exercise-list')) {
            this.renderWorkoutExercises();
        }
    },

    startHoldTimer(exIndex, setIndex) {
        if (typeof document !== 'undefined' && document.activeElement && typeof document.activeElement.blur === 'function') {
            document.activeElement.blur();
        }

        if (this.holdTimerState) {
            this.stopHoldTimer(false);
        }

        if (typeof setIndex !== 'number') {
            const ex = (this.activeWorkout && this.activeWorkout.exercises) ? this.activeWorkout.exercises[exIndex] : null;
            if (ex && ex.setsCompleted) {
                const firstUncompleted = ex.setsCompleted.findIndex(c => !c);
                setIndex = firstUncompleted !== -1 ? firstUncompleted : Math.max(0, (ex.sets || 1) - 1);
            } else {
                setIndex = 0;
            }
        }

        const delaySec = (typeof store !== 'undefined' && typeof store.holdTimerDelaySeconds === 'number') ? store.holdTimerDelaySeconds : 3;
        const now = Date.now();
        // Het doel (vorige prestatie) verandert niet tijdens de set: één keer berekenen
        // in plaats van 10x per seconde alle logs scannen
        const targetEx = (this.activeWorkout && this.activeWorkout.exercises) ? this.activeWorkout.exercises[exIndex] : null;
        const targetSec = this.getPreviousAchievedDuration(targetEx, setIndex);

        this.holdTimerState = {
            exIndex,
            setIndex,
            targetSec,
            delaySeconds: delaySec,
            startTime: delaySec > 0 ? null : now,
            delayStartTime: now,
            status: delaySec > 0 ? 'delay' : 'running',
            hasAlertedPass: false,
            intervalId: null
        };

        this.renderWorkoutExercises();

        const intervalId = setInterval(() => {
            if (!this.holdTimerState) {
                clearInterval(intervalId);
                return;
            }

            const btnEl = document.getElementById(`hold-timer-btn-${exIndex}`);
            const currentNow = Date.now();

            if (this.holdTimerState.status === 'delay') {
                const elapsedDelay = (currentNow - this.holdTimerState.delayStartTime) / 1000;
                const remaining = Math.max(0, Math.ceil(this.holdTimerState.delaySeconds - elapsedDelay));

                if (btnEl) {
                    btnEl.className = 'hold-timer-btn starting';
                    btnEl.innerHTML = `<span class="material-icons-round">hourglass_top</span> Klaar in ${remaining}s... (Set ${setIndex + 1})`;
                }

                if (elapsedDelay >= this.holdTimerState.delaySeconds) {
                    this.holdTimerState.status = 'running';
                    this.holdTimerState.startTime = currentNow;
                    if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate([40]);
                    if (btnEl) {
                        btnEl.className = 'hold-timer-btn running';
                        btnEl.innerHTML = `<span class="material-icons-round">stop</span> 0s Stop (Set ${setIndex + 1})`;
                    }
                }
            } else if (this.holdTimerState.status === 'running') {
                const elapsedSec = Math.floor((currentNow - this.holdTimerState.startTime) / 1000);
                const mins = Math.floor(elapsedSec / 60);
                const secs = elapsedSec % 60;
                const timeStr = mins > 0 ? `${mins}:${String(secs).padStart(2, '0')}` : `${secs}s`;

                const targetSec = this.holdTimerState.targetSec || 0;
                const isGreen = targetSec > 0 && elapsedSec > targetSec;
                const isYellow = !isGreen && targetSec > 0 && (targetSec - elapsedSec <= 10);

                if (isGreen && !this.holdTimerState.hasAlertedPass) {
                    this.holdTimerState.hasAlertedPass = true;
                    if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate([60, 40, 60]);
                }

                if (btnEl) {
                    let timerClass = 'hold-timer-btn running';
                    if (isGreen) {
                        timerClass = 'hold-timer-btn running green passed-previous';
                    } else if (isYellow) {
                        timerClass = 'hold-timer-btn running yellow nearing-previous';
                    }
                    btnEl.className = timerClass;
                    btnEl.innerHTML = `<span class="material-icons-round">stop</span> ${timeStr} Stop (Set ${setIndex + 1})`;
                }
            }
        }, 100);

        this.holdTimerState.intervalId = intervalId;
    },

    stopHoldTimer(autoCheck = true) {
        if (typeof document !== 'undefined' && document.activeElement && typeof document.activeElement.blur === 'function') {
            document.activeElement.blur();
        }

        if (!this.holdTimerState) return;

        const { exIndex, setIndex, startTime, status, intervalId } = this.holdTimerState;

        if (intervalId) {
            clearInterval(intervalId);
        }

        if (status === 'delay') {
            this.holdTimerState = null;
            if (typeof document !== 'undefined' && document.getElementById('workout-exercise-list')) {
                this.renderWorkoutExercises();
            }
            return;
        }

        if (status === 'running' && startTime) {
            const grossSeconds = Math.round((Date.now() - startTime) / 1000);
            // 1 second stop offset compensation (reaction time)
            const netSeconds = Math.max(1, grossSeconds - 1);

            if (this.activeWorkout && this.activeWorkout.exercises[exIndex]) {
                const ex = this.activeWorkout.exercises[exIndex];
                if (!ex.actualReps) ex.actualReps = Array(ex.sets).fill('');
                ex.actualReps[setIndex] = String(netSeconds);

                if (autoCheck) {
                    if (!ex.setsCompleted) ex.setsCompleted = Array(ex.sets).fill(false);
                    ex.setsCompleted[setIndex] = true;
                    if (ex.restSeconds) {
                        this.startRestTimer(ex.restSeconds);
                    }
                }
                if (typeof store !== 'undefined') {
                    store.saveActiveWorkoutState(this.activeWorkout);
                }
                this.checkAutoCompleteSet(exIndex, setIndex);
                if (this.showToast) {
                    this.showToast(`⏱️ ${netSeconds} sec gelogd voor Set ${setIndex + 1}!`, 'success');
                }
            }
        }

        this.holdTimerState = null;
        if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate([100]);
        if (typeof document !== 'undefined' && document.getElementById('workout-exercise-list')) {
            this.renderWorkoutExercises();
        }
    },

    adjustDuration(exIndex, setIndex, deltaSeconds) {
        if (!this.activeWorkout || !this.activeWorkout.exercises[exIndex]) return;
        const ex = this.activeWorkout.exercises[exIndex];
        if (!ex.actualReps) ex.actualReps = Array(ex.sets).fill('');
        
        let currentVal = parseInt(ex.actualReps[setIndex], 10);
        if (isNaN(currentVal) || currentVal < 0) currentVal = 0;
        
        const newVal = Math.max(0, currentVal + deltaSeconds);
        ex.actualReps[setIndex] = String(newVal);
        if (typeof store !== 'undefined') {
            store.saveActiveWorkoutState(this.activeWorkout);
        }
        this.checkAutoCompleteSet(exIndex, setIndex);
        if (typeof document !== 'undefined' && document.getElementById('workout-exercise-list')) {
            this.renderWorkoutExercises();
        }
    },

    checkAutoCompleteSet(exIndex, setIndex) {
        if (!this.activeWorkout || !this.activeWorkout.exercises[exIndex]) return;
        const ex = this.activeWorkout.exercises[exIndex];
        const isHold = this.isHoldExercise(ex);
        const activeName = this.getActiveExerciseName ? this.getActiveExerciseName(ex) : (ex.chosenVariation || ex.name || '');
        const effectiveMetrics = this.getEffectiveTrackMetrics(ex);

        const wantsWeight = effectiveMetrics.includes('weight');
        const wantsReps = effectiveMetrics.includes('reps') && !isHold;
        const wantsDuration = effectiveMetrics.includes('duration_seconds') || isHold;
        const wantsLevel = effectiveMetrics.includes('level') || effectiveMetrics.includes('stand') || this.isCardioRowMachineName(activeName);

        const hasWeight = !wantsWeight || (ex.weights && String(ex.weights[setIndex] || '').trim() !== '');
        const hasReps = !wantsReps || (ex.actualReps && String(ex.actualReps[setIndex] || '').trim() !== '');
        const hasDuration = !wantsDuration || (ex.actualReps && String(ex.actualReps[setIndex] || '').trim() !== '' && parseInt(ex.actualReps[setIndex], 10) > 0);
        const hasLevel = !wantsLevel || (ex.levels && String(ex.levels[setIndex] || '').trim() !== '');

        if (hasWeight && hasReps && hasDuration && hasLevel && ex.setsCompleted && !ex.setsCompleted[setIndex]) {
            ex.setsCompleted[setIndex] = true;
            this.triggerSetCompletedHaptic(ex, setIndex);
            if (typeof store !== 'undefined') store.saveActiveWorkoutState(this.activeWorkout);
            if (ex.restSeconds) this.startRestTimer(ex.restSeconds);

            // GOF-72: Als de laatste set is afgevinkt klapt de volgende oefening automatisch open
            this.checkAndExpandNextExercise(exIndex);

            // Gericht alleen de check-knop van deze set bijwerken: een volledige
            // re-render zou de focus (en daarmee de scrollpositie/het toetsenbord
            // op mobiel) slopen terwijl de gebruiker aan het invoeren is
            if (typeof document !== 'undefined' && document.getElementById('workout-exercise-list')) {
                const anchor = document.querySelector(`#workout-exercise-list input[data-ex="${exIndex}"][data-set="${setIndex}"]`);
                const checkBtn = (anchor && anchor.closest('.set-row') ? anchor.closest('.set-row').querySelector('.check-btn') : null)
                    || document.querySelector(`#workout-exercise-list .exercise-card[data-ex-index="${exIndex}"] .set-row:nth-child(${setIndex + 1}) .check-btn`)
                    || document.querySelector(`#workout-exercise-list button.check-btn[onclick*="app.toggleSet(${exIndex}, ${setIndex})"]`);
                if (checkBtn) {
                    this.updateCheckBtnDOM(exIndex, setIndex);
                } else {
                    this.renderWorkoutExercises();
                }
            }
        }
    },

    // finalize=true alleen als de invoer af is (change/Enter): tijdens het typen
    // (oninput) mag de set niet al afgevinkt worden na het eerste cijfer
    updateWeight(exIndex, setIndex, val, finalize = false) {
        if (!this.activeWorkout || !this.activeWorkout.exercises[exIndex]) return;
        const ex = this.activeWorkout.exercises[exIndex];
        if (!ex.weights) ex.weights = Array(ex.sets).fill('');
        ex.weights[setIndex] = val;
        this.scheduleActiveWorkoutSave(finalize);
        if (finalize) this.checkAutoCompleteSet(exIndex, setIndex);
        this.updateCheckBtnDOM(exIndex, setIndex);
    },

    updateReps(exIndex, setIndex, val, finalize = false) {
        if (!this.activeWorkout || !this.activeWorkout.exercises[exIndex]) return;
        const ex = this.activeWorkout.exercises[exIndex];
        if (!ex.actualReps) ex.actualReps = Array(ex.sets).fill('');
        ex.actualReps[setIndex] = val;
        this.scheduleActiveWorkoutSave(finalize);
        if (finalize) this.checkAutoCompleteSet(exIndex, setIndex);
        this.updateCheckBtnDOM(exIndex, setIndex);
    },

    updateLevel(exIndex, setIndex, val, finalize = false) {
        if (!this.activeWorkout || !this.activeWorkout.exercises[exIndex]) return;
        const ex = this.activeWorkout.exercises[exIndex];
        if (!ex.levels) ex.levels = Array(ex.sets).fill('');
        ex.levels[setIndex] = val;
        this.scheduleActiveWorkoutSave(finalize);
        if (finalize) this.checkAutoCompleteSet(exIndex, setIndex);
        this.updateCheckBtnDOM(exIndex, setIndex);
    },

    // Elke toetsaanslag schreef de volledige workout-state naar localStorage. Nu
    // gebundeld per 300 ms; bij het afronden van een veld (change/Enter), bij het
    // verlaten van de pagina en bij naar de achtergrond gaan wordt direct geschreven.
    scheduleActiveWorkoutSave(immediate = false) {
        if (typeof store === 'undefined') return;
        if (this._activeWorkoutSaveTimer) {
            clearTimeout(this._activeWorkoutSaveTimer);
            this._activeWorkoutSaveTimer = null;
        }
        if (immediate) {
            store.saveActiveWorkoutState(this.activeWorkout);
            return;
        }
        this._activeWorkoutSaveTimer = setTimeout(() => {
            this._activeWorkoutSaveTimer = null;
            if (this.activeWorkout) store.saveActiveWorkoutState(this.activeWorkout);
        }, 300);
    },

    flushActiveWorkoutSave() {
        if (this._activeWorkoutSaveTimer && this.activeWorkout) this.scheduleActiveWorkoutSave(true);
    },

    handleInputEnter(event, exIndex, setIndex, inputType) {
        const inputEl = event.target;
        const val = inputEl ? inputEl.value : '';

        if (inputType === 'weight') {
            this.updateWeight(exIndex, setIndex, val);
        } else if (inputType === 'reps') {
            this.updateReps(exIndex, setIndex, val);
        } else if (inputType === 'level') {
            this.updateLevel(exIndex, setIndex, val);
        }

        const ex = (this.activeWorkout && this.activeWorkout.exercises) ? this.activeWorkout.exercises[exIndex] : null;
        if (!ex) return;

        // Check if there is a reps input in the same set row that needs focus next
        const setRow = inputEl ? inputEl.closest('.set-row') : null;
        const repsInSameSet = setRow ? setRow.querySelector('input[data-type="reps"]') : null;

        if (inputType === 'weight' && repsInSameSet && repsInSameSet !== inputEl) {
            repsInSameSet.focus();
            if (typeof repsInSameSet.select === 'function') repsInSameSet.select();
            return;
        }

        // If completing reps (or weight in a weight-only exercise), mark set completed!
        const wasCompleted = ex.setsCompleted ? ex.setsCompleted[setIndex] : false;
        if (!wasCompleted) {
            if (!ex.setsCompleted) ex.setsCompleted = Array(ex.sets).fill(false);
            ex.setsCompleted[setIndex] = true;
            this.triggerSetCompletedHaptic(ex, setIndex);
            if (typeof store !== 'undefined') {
                store.saveActiveWorkoutState(this.activeWorkout);
            }
            if (ex.restSeconds) {
                this.startRestTimer(ex.restSeconds);
            }
            // GOF-72: Als de laatste set is afgevinkt klapt de volgende oefening automatisch open
            this.checkAndExpandNextExercise(exIndex);
        }

        // Sluit het virtuele toetsenbord door de focus weg te halen (blur)
        // zodat het toetsenbord niet ongewenst opent voor een volgende set/oefening
        if (inputEl && typeof inputEl.blur === 'function') {
            inputEl.blur();
        }
        if (document.activeElement && typeof document.activeElement.blur === 'function') {
            document.activeElement.blur();
        }

        // Re-render workout exercises to display updated checked status and rest timers
        this.renderWorkoutExercises();
    },

    showFinishModal() {
        if (document.activeElement && typeof document.activeElement.blur === 'function') {
            document.activeElement.blur();
        }
        const modal = document.getElementById('modal-finish-workout');
        if (modal) modal.classList.remove('hidden');
    },

    hideFinishModal() {
        const modal = document.getElementById('modal-finish-workout');
        if (modal) modal.classList.add('hidden');
    },

    showCancelWorkoutModal() {
        const modal = document.getElementById('modal-cancel-workout');
        if (modal) modal.classList.remove('hidden');
    },

    hideCancelWorkoutModal() {
        const modal = document.getElementById('modal-cancel-workout');
        if (modal) modal.classList.add('hidden');
    },

    cancelWorkout() {
        this.hideCancelWorkoutModal();
        if (this.holdTimerState) this.stopHoldTimer(false);
        this.stopRestTimer();
        this.stopSessionTimer();
        this.releaseWakeLock();

        this.activeWorkout = null;
        store.saveActiveWorkoutState(null);

        const bottomNav = document.getElementById('bottom-nav');
        if (bottomNav) bottomNav.classList.remove('hidden');

        this.navigate('home');
        this.showToast('Training geannuleerd.', 'error');
    },

    finishWorkout() {
        this.hideFinishModal();
        this.triggerHaptic([30, 50, 60]);
        if (this.holdTimerState) this.stopHoldTimer(false);
        this.stopRestTimer();
        this.stopSessionTimer();
        this.releaseWakeLock();

        if (document.activeElement && typeof document.activeElement.blur === 'function') {
            document.activeElement.blur();
        }

        // Een sessie die per ongeluk uren of dagen open bleef staan levert een
        // onrealistische duur op; begrens die zodat statistieken kloppen. De gebruiker
        // kan de duur naderhand alsnog aanpassen in het logboek.
        const MAX_SESSION_MINUTES = 240;
        let duration = Math.round((new Date() - this.activeWorkout.startTime) / 60000);
        if (!(duration >= 0)) duration = 0;
        if (duration > MAX_SESSION_MINUTES) {
            duration = MAX_SESSION_MINUTES;
            this.showToast('Sessieduur leek onrealistisch lang en is begrensd. Pas hem eventueel aan in het logboek.', 'error');
        }

        const isNonEmpty = val => val !== null && val !== undefined && String(val).trim() !== '';

        let totalExercisesCompleted = 0;
        let totalSetsCompleted = 0;
        let totalVolumeKg = 0;
        const recapHighlights = [];
        
        const exerciseLogs = [];

        this.activeWorkout.exercises.forEach(ex => {
            const activeExerciseName = this.getActiveExerciseName(ex);
            const prevDetails = this.getPreviousExerciseDetails(activeExerciseName, ex) || [];

            if (!ex.setsCompleted) ex.setsCompleted = Array(ex.sets || 1).fill(false);
            if (!ex.weights) ex.weights = Array(ex.sets || 1).fill('');
            if (!ex.actualReps) ex.actualReps = Array(ex.sets || 1).fill('');
            if (!ex.levels) ex.levels = Array(ex.sets || 1).fill('');

            // Automatically mark set completed if any data input exists for it
            for (let i = 0; i < ex.sets; i++) {
                if (isNonEmpty(ex.weights[i]) || isNonEmpty(ex.actualReps[i]) || isNonEmpty(ex.levels[i])) {
                    ex.setsCompleted[i] = true;
                }
            }

            const setDetails = [];
            let bestExAchievement = null;

            for (let i = 0; i < ex.sets; i++) {
                if (ex.setsCompleted[i]) {
                    // Resolve weight with fallbacks
                    let weightVal = isNonEmpty(ex.weights[i]) ? ex.weights[i] : '';
                    if (!isNonEmpty(weightVal)) {
                        for (let k = i - 1; k >= 0; k--) {
                            if (isNonEmpty(ex.weights[k])) { weightVal = ex.weights[k]; break; }
                        }
                    }
                    if (!isNonEmpty(weightVal) && prevDetails[i] && isNonEmpty(prevDetails[i].weight)) {
                        weightVal = prevDetails[i].weight;
                    } else if (!isNonEmpty(weightVal) && prevDetails[0] && isNonEmpty(prevDetails[0].weight)) {
                        weightVal = prevDetails[0].weight;
                    }

                    // Resolve reps with fallbacks
                    let repsVal = isNonEmpty(ex.actualReps[i]) ? ex.actualReps[i] : '';
                    if (!isNonEmpty(repsVal)) {
                        for (let k = i - 1; k >= 0; k--) {
                            if (isNonEmpty(ex.actualReps[k])) { repsVal = ex.actualReps[k]; break; }
                        }
                    }
                    if (!isNonEmpty(repsVal) && prevDetails[i] && isNonEmpty(prevDetails[i].reps)) {
                        repsVal = prevDetails[i].reps;
                    } else if (!isNonEmpty(repsVal) && prevDetails[0] && isNonEmpty(prevDetails[0].reps)) {
                        repsVal = prevDetails[0].reps;
                    } else if (!isNonEmpty(repsVal) && isNonEmpty(ex.repsMax)) {
                        repsVal = ex.repsMax;
                    } else if (!isNonEmpty(repsVal) && isNonEmpty(ex.reps)) {
                        repsVal = ex.reps;
                    } else if (!isNonEmpty(repsVal) && isNonEmpty(ex.durationSeconds)) {
                        repsVal = ex.durationSeconds;
                    }

                    // Resolve level with fallbacks
                    let levelVal = isNonEmpty(ex.levels[i]) ? ex.levels[i] : '';
                    if (!isNonEmpty(levelVal)) {
                        for (let k = i - 1; k >= 0; k--) {
                            if (isNonEmpty(ex.levels[k])) { levelVal = ex.levels[k]; break; }
                        }
                    }
                    if (!isNonEmpty(levelVal) && prevDetails[i] && isNonEmpty(prevDetails[i].level)) {
                        levelVal = prevDetails[i].level;
                    }

                    const resolvedWeightStr = weightVal != null ? String(weightVal) : '';
                    const resolvedRepsStr = repsVal != null ? String(repsVal) : '';
                    ex.weights[i] = resolvedWeightStr;
                    ex.actualReps[i] = resolvedRepsStr;

                    const numW = parseFloat(resolvedWeightStr) || 0;
                    const numR = parseInt(resolvedRepsStr, 10) || 0;
                    if (numW > 0 && numR > 0) {
                        totalVolumeKg += numW * numR;
                    }

                    const ach = this.evaluateSetAchievement ? this.evaluateSetAchievement(ex, i) : 'normal';
                    if (ach === 'pr' || ach === 'overload') {
                        if (!bestExAchievement || (ach === 'pr' && bestExAchievement.type !== 'pr') || numW > bestExAchievement.numW) {
                            bestExAchievement = {
                                exerciseName: activeExerciseName,
                                type: ach,
                                weight: resolvedWeightStr,
                                reps: resolvedRepsStr,
                                numW
                            };
                        }
                    }

                    const detail = {
                        setNumber: i + 1,
                        weight: resolvedWeightStr,
                        reps: resolvedRepsStr
                    };
                    if (isNonEmpty(levelVal)) {
                        detail.level = String(levelVal);
                    }
                    setDetails.push(detail);
                }
            }

            if (setDetails.length > 0) {
                totalExercisesCompleted++;
                totalSetsCompleted += setDetails.length;
                if (bestExAchievement) {
                    recapHighlights.push(bestExAchievement);
                }
                exerciseLogs.push({
                    name: this.getActiveExerciseName(ex),
                    originalName: ex.name,
                    chosenVariation: ex.chosenVariation || '',
                    muscleGroups: ex.muscleGroups || [],
                    setsCompleted: setDetails.length,
                    totalSets: ex.sets,
                    details: setDetails
                });
            }
        });

        // Gebruik het plan dat bij de start is opgeslagen (niet het huidige actieve plan)
        // Fallback naar store.getActivePlan() voor oude workout-states zonder planId
        const snapshotPlanId = this.activeWorkout ? this.activeWorkout.planId : undefined;
        const snapshotPlanName = this.activeWorkout ? this.activeWorkout.planName : undefined;
        const fallbackPlan = (snapshotPlanId === undefined) ? store.getActivePlan() : null;
        const resolvedPlanName = snapshotPlanName !== undefined ? snapshotPlanName : (fallbackPlan ? fallbackPlan.name : 'Overige Sessies');
        const resolvedSessionName = (this.activeWorkout && this.activeWorkout.session) ? this.activeWorkout.session.name : 'Sessie';
        const endTime = new Date();
        const startTime = (this.activeWorkout && this.activeWorkout.startTime) ? this.activeWorkout.startTime : new Date(endTime.getTime() - duration * 60000);

        store.saveWorkoutLog({
            planId: snapshotPlanId !== undefined ? snapshotPlanId : (fallbackPlan ? fallbackPlan.id : null),
            planName: resolvedPlanName,
            sessionId: (this.activeWorkout && this.activeWorkout.session) ? this.activeWorkout.session.id : null,
            sessionName: resolvedSessionName,
            startTime: startTime instanceof Date ? startTime.toISOString() : startTime,
            endTime: endTime.toISOString(),
            duration: duration,
            exercisesCompleted: totalExercisesCompleted,
            exercises: exerciseLogs
        });

        this.activeWorkout = null;
        store.saveActiveWorkoutState(null);
        
        this.pushFriendStats();

        const bottomNavEl = document.getElementById('bottom-nav');
        if (bottomNavEl) bottomNavEl.classList.remove('hidden');
        this.navigate('home');

        const recapData = {
            sessionName: resolvedSessionName,
            planName: resolvedPlanName,
            duration,
            exercisesCompleted: totalExercisesCompleted,
            setsCompleted: totalSetsCompleted,
            totalVolumeKg: Math.round(totalVolumeKg),
            highlights: recapHighlights,
            date: new Date().toISOString()
        };
        this.lastWorkoutRecap = recapData;
        if (totalSetsCompleted > 0) {
            this.showWorkoutRecapModal(recapData);
        }
    },

    lastWorkoutRecap: null,

    showWorkoutRecapModal(recap = null) {
        const data = recap || this.lastWorkoutRecap;
        if (!data || typeof document === 'undefined') return;
        const modal = document.getElementById('modal-workout-recap');
        if (!modal) return;

        const dateEl = document.getElementById('workout-recap-date');
        if (dateEl) {
            const rawDate = data.date ? new Date(data.date) : new Date();
            const dateStr = !isNaN(rawDate.getTime())
                ? rawDate.toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
                : '';
            dateEl.textContent = dateStr ? (dateStr.charAt(0).toUpperCase() + dateStr.slice(1)) : '';
        }

        const subtitleEl = document.getElementById('workout-recap-subtitle');
        if (subtitleEl) {
            subtitleEl.textContent = data.planName ? `${data.sessionName} • ${data.planName}` : data.sessionName;
        }

        const statsEl = document.getElementById('workout-recap-stats');
        if (statsEl) {
            const volText = data.totalVolumeKg > 0 ? `${data.totalVolumeKg.toLocaleString('nl-NL')} kg` : `${data.exercisesCompleted}`;
            const volLabel = data.totalVolumeKg > 0 ? 'Volume' : 'Oefeningen';
            const safeDuration = this.escapeHTML(String(data.duration));
            const safeSetsCompleted = this.escapeHTML(String(data.setsCompleted));
            const safeVolLabel = this.escapeHTML(String(volLabel));
            statsEl.innerHTML = `
                <div class="workout-recap-stat-card">
                    <span class="workout-recap-stat-val">${safeDuration}m</span>
                    <span class="workout-recap-stat-lbl">Duur</span>
                </div>
                <div class="workout-recap-stat-card">
                    <span class="workout-recap-stat-val">${safeSetsCompleted}</span>
                    <span class="workout-recap-stat-lbl">Sets</span>
                </div>
                <div class="workout-recap-stat-card">
                    <span class="workout-recap-stat-val">${this.escapeHTML(String(volText))}</span>
                    <span class="workout-recap-stat-lbl">${safeVolLabel}</span>
                </div>
            `;
        }

        const highlightsEl = document.getElementById('workout-recap-highlights');
        if (highlightsEl) {
            if (Array.isArray(data.highlights) && data.highlights.length > 0) {
                highlightsEl.classList.remove('hidden');
                const itemsHtml = data.highlights.map(h => {
                    const isPr = h.type === 'pr';
                    const badgeText = isPr ? '✦ Nieuw PR' : '↑ Overload';
                    const metricText = h.weight ? `${this.escapeHTML(String(h.weight))} kg × ${this.escapeHTML(String(h.reps))}` : `${this.escapeHTML(String(h.reps))} reps`;
                    return `
                        <div class="workout-recap-highlight-item">
                            <div style="min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
                                <strong>${this.escapeHTML(h.exerciseName)}</strong> <span class="text-muted">(${metricText})</span>
                            </div>
                            <span class="workout-recap-highlight-badge ${isPr ? 'pr' : 'overload'}">${badgeText}</span>
                        </div>
                    `;
                }).join('');
                highlightsEl.innerHTML = `
                    <div class="workout-recap-highlights-title">
                        <span class="material-icons-round" style="font-size:1rem;">emoji_events</span>
                        <span>Behaalde mijlpalen (${data.highlights.length})</span>
                    </div>
                    ${itemsHtml}
                `;
            } else {
                highlightsEl.innerHTML = '';
                highlightsEl.classList.add('hidden');
            }
        }

        modal.classList.remove('hidden');
    },


    // --- GOF-69: LOGBOEK SESSIE DELEN (KEUZE TUSSEN OPTIE 1 EN 3) ---
    activeShareLog: null,
    activeShareLogStyle: 'recap', // 'recap' (Optie 1) of 'breakdown' (Optie 3)

    buildRecapDataFromLog(log) {
        if (!log) return null;
        const annotations = typeof this.buildHistoryAnnotations === 'function' ? this.buildHistoryAnnotations() : new Map();
        const ann = annotations.get(log.id) || { volume: 0, prCount: 0, exercises: [] };

        const exercises = log.exercises || [];
        const totalSetsCompleted = exercises.reduce((n, ex) => n + ((ex.details || []).length || ex.setsCompleted || 0), 0);
        const totalVolumeKg = ann.volume || 0;

        // Collect highlights (PRs & overloads)
        const highlights = [];
        exercises.forEach((ex, exIdx) => {
            const exAnn = (ann.exercises && ann.exercises[exIdx]) ? ann.exercises[exIdx] : { prSets: new Set(), deltas: [] };
            const details = ex.details || [];

            if (exAnn.prSets && exAnn.prSets.size > 0) {
                let bestPrSet = null;
                exAnn.prSets.forEach(setIdx => {
                    const d = details[setIdx];
                    if (d && (!bestPrSet || (Number(d.weight) || 0) >= (Number(bestPrSet.weight) || 0))) {
                        bestPrSet = d;
                    }
                });
                if (bestPrSet) {
                    highlights.push({
                        exerciseName: ex.name,
                        type: 'pr',
                        weight: bestPrSet.weight,
                        reps: bestPrSet.reps
                    });
                }
            } else if (exAnn.trend && exAnn.trend.value > 0) {
                const bestSet = details.reduce((best, cur) => {
                    return (!best || (Number(cur.weight) || 0) > (Number(best.weight) || 0)) ? cur : best;
                }, null);
                highlights.push({
                    exerciseName: ex.name,
                    type: 'overload',
                    weight: bestSet ? bestSet.weight : null,
                    reps: bestSet ? bestSet.reps : null
                });
            }
        });

        return {
            id: log.id,
            sessionName: log.sessionName || 'Workout',
            planName: log.planName || 'Overige Sessies',
            duration: log.duration != null ? log.duration : 45,
            exercisesCompleted: exercises.length || log.exercisesCompleted || 0,
            setsCompleted: totalSetsCompleted,
            totalVolumeKg: Math.round(totalVolumeKg),
            highlights: highlights,
            date: log.date || log.startTime || new Date().toISOString()
        };
    },

    buildBreakdownDataFromLog(log) {
        if (!log) return null;
        const annotations = typeof this.buildHistoryAnnotations === 'function' ? this.buildHistoryAnnotations() : new Map();
        const ann = annotations.get(log.id) || { volume: 0, prCount: 0, exercises: [] };
        const num = v => { const n = parseFloat(v); return isNaN(n) ? 0 : n; };

        const exercises = (log.exercises || []).map((ex, exIdx) => {
            const exAnn = (ann.exercises && ann.exercises[exIdx]) ? ann.exercises[exIdx] : { prSets: new Set(), deltas: [] };
            const details = ex.details || [];
            const isDuration = typeof this.isDurationLogExercise === 'function' ? this.isDurationLogExercise(ex) : false;

            let exVolume = 0;
            let topWeight = 0;
            let topReps = 0;

            details.forEach(d => {
                const w = num(d && d.weight);
                const r = num(d && d.reps);
                if (!isDuration && w > 0 && r > 0) exVolume += w * r;
                if (w > topWeight || (w === topWeight && r > topReps)) {
                    topWeight = w;
                    topReps = r;
                }
            });

            if (topWeight === 0 && details.length > 0) {
                details.forEach(d => {
                    const r = num(d && d.reps);
                    if (r > topReps) topReps = r;
                });
            }

            const isPr = Boolean(exAnn.prSets && exAnn.prSets.size > 0);
            const isOverload = !isPr && Boolean(exAnn.trend && exAnn.trend.value > 0);

            return {
                name: ex.name || 'Oefening',
                setsCount: details.length || ex.setsCompleted || 0,
                topWeight: topWeight,
                topReps: topReps,
                volume: Math.round(exVolume),
                isPr: isPr,
                isOverload: isOverload,
                trendText: exAnn.trend && exAnn.trend.value > 0 ? (exAnn.trend.kind === 'kg' ? `+${exAnn.trend.value}kg` : `+${exAnn.trend.value}r`) : ''
            };
        });

        const totalSetsCompleted = exercises.reduce((sum, e) => sum + e.setsCount, 0);

        return {
            id: log.id,
            sessionName: log.sessionName || 'Workout',
            planName: log.planName || 'Overige Sessies',
            date: log.date || log.startTime || new Date().toISOString(),
            duration: log.duration != null ? log.duration : 45,
            setsCompleted: totalSetsCompleted,
            totalVolumeKg: Math.round(ann.volume || 0),
            exercisesCompleted: exercises.length || log.exercisesCompleted || 0,
            exercises: exercises
        };
    },

    openShareLogModal(logId) {
        if (!store || !store.logs) return;
        const log = store.logs.find(l => String(l.id) === String(logId));
        if (!log) {
            this.showToast('Sessie niet gevonden.', 'error');
            return;
        }

        this.activeShareLog = log;
        this.activeShareLogStyle = 'recap';

        if (typeof document !== 'undefined') {
            const modal = document.getElementById('modal-share-log');
            if (modal) modal.classList.remove('hidden');

            const btnRecap = document.getElementById('btn-share-style-recap');
            const btnBreakdown = document.getElementById('btn-share-style-breakdown');
            if (btnRecap) btnRecap.classList.add('active');
            if (btnBreakdown) btnBreakdown.classList.remove('active');

            this.renderShareLogPreview();
        }
    },

    hideShareLogModal() {
        if (typeof document !== 'undefined') {
            const modal = document.getElementById('modal-share-log');
            if (modal) modal.classList.add('hidden');
        }
        this.activeShareLog = null;
    },

    setShareLogStyle(style) {
        this.activeShareLogStyle = style === 'breakdown' ? 'breakdown' : 'recap';
        if (typeof document !== 'undefined') {
            const btnRecap = document.getElementById('btn-share-style-recap');
            const btnBreakdown = document.getElementById('btn-share-style-breakdown');
            if (btnRecap) {
                if (this.activeShareLogStyle === 'recap') btnRecap.classList.add('active');
                else btnRecap.classList.remove('active');
            }
            if (btnBreakdown) {
                if (this.activeShareLogStyle === 'breakdown') btnBreakdown.classList.add('active');
                else btnBreakdown.classList.remove('active');
            }
            this.renderShareLogPreview();
        }
    },

    renderShareLogPreview() {
        if (!this.activeShareLog || typeof document === 'undefined') return;
        const canvas = document.getElementById('share-log-canvas');
        const imgPreview = document.getElementById('share-log-img-preview');
        if (!canvas) return;

        if (this.activeShareLogStyle === 'breakdown') {
            const data = this.buildBreakdownDataFromLog(this.activeShareLog);
            this.generateWorkoutBreakdownCanvas(canvas, data);
        } else {
            const data = this.buildRecapDataFromLog(this.activeShareLog);
            this.generateWorkoutRecapCanvas(canvas, data);
        }

        if (imgPreview && typeof canvas.toDataURL === 'function') {
            try {
                imgPreview.src = canvas.toDataURL('image/png');
                imgPreview.style.display = 'block';
            } catch (e) {}
        }
    },

    generateWorkoutBreakdownCanvas(canvas, logData) {
        if (!canvas || !logData) return;
        const ctx = typeof canvas.getContext === 'function' ? canvas.getContext('2d') : null;
        if (!ctx) return;

        // Proportioneel mobile card formaat (440px breed) conform Optie 1
        const canvasW = 440;
        const outerMarginX = 16;
        const outerMarginY = 20;
        const cardW = canvasW - (outerMarginX * 2); // 408px
        const cardPaddingX = 18;
        const cardContentW = cardW - (cardPaddingX * 2); // 372px
        const cardCenterX = outerMarginX + cardW / 2; // 220px
        const cardContentX = outerMarginX + cardPaddingX; // 34px

        const sessionDate = logData.date ? new Date(logData.date) : new Date();
        const dateStr = !isNaN(sessionDate.getTime())
            ? sessionDate.toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
            : '';
        const formattedDate = dateStr ? (dateStr.charAt(0).toUpperCase() + dateStr.slice(1)) : '';

        const exercises = Array.isArray(logData.exercises) ? logData.exercises : [];
        const maxExercises = 8;
        const visibleExercises = exercises.slice(0, maxExercises);
        const remainingCount = exercises.length - visibleExercises.length;

        // Hoogteberekening:
        // Top badge: 24px + 12px
        // Titel: 28px
        // Plan: 18px
        // Datum: 18px + 14px gap
        // Stat bar: 54px + 16px gap
        // Oefening header: 18px + 10px gap
        // Oefeningen: visibleExercises.length * 52px + (remainingCount > 0 ? 24px : 0)
        // Footer: 36px
        const exerciseListH = (visibleExercises.length * 52) + (remainingCount > 0 ? 26 : 0);
        const cardH = 22 + 24 + 10 + 26 + 18 + 18 + 14 + 56 + 16 + 22 + 10 + exerciseListH + 20 + 16 + 18;
        const totalH = cardH + (outerMarginY * 2);

        canvas.width = canvasW;
        canvas.height = totalH;

        const drawRoundedRect = (x, y, w, h, r = 16, fillColor = null, strokeColor = null) => {
            ctx.beginPath();
            ctx.moveTo(x + r, y);
            ctx.lineTo(x + w - r, y);
            ctx.quadraticCurveTo(x + w, y, x + w, y + r);
            ctx.lineTo(x + w, y + h - r);
            ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
            ctx.lineTo(x + r, y + h);
            ctx.quadraticCurveTo(x, y + h, x, y + h - r);
            ctx.lineTo(x, y + r);
            ctx.quadraticCurveTo(x, y, x + r, y);
            ctx.closePath();
            if (fillColor) {
                ctx.fillStyle = fillColor;
                ctx.fill();
            }
            if (strokeColor) {
                ctx.strokeStyle = strokeColor;
                ctx.lineWidth = 1;
                ctx.stroke();
            }
        };

        // 1. Achtergrond
        ctx.fillStyle = '#0a0e14';
        ctx.fillRect(0, 0, canvasW, totalH);

        // 2. Kaart container
        if (typeof ctx.save === 'function') ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
        ctx.shadowBlur = 24;
        ctx.shadowOffsetY = 8;
        const cardBgGrad = typeof ctx.createLinearGradient === 'function'
            ? ctx.createLinearGradient(outerMarginX, outerMarginY, outerMarginX, outerMarginY + cardH)
            : null;
        if (cardBgGrad) {
            cardBgGrad.addColorStop(0, '#171f2d');
            cardBgGrad.addColorStop(1, '#121824');
        }
        drawRoundedRect(outerMarginX, outerMarginY, cardW, cardH, 20, cardBgGrad || '#171f2d', 'rgba(255, 255, 255, 0.08)');
        if (typeof ctx.restore === 'function') ctx.restore();

        let curY = outerMarginY + 22;

        // 3. Mini Top Tag (⚡ GOFITNESS LOGBOEK)
        const tagText = '⚡ GOFITNESS LOGBOEK';
        ctx.font = '700 11px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        const tagW = 142;
        drawRoundedRect(cardCenterX - tagW / 2, curY, tagW, 22, 11, 'rgba(16, 185, 129, 0.15)', 'rgba(16, 185, 129, 0.35)');
        ctx.fillStyle = '#10b981';
        ctx.textAlign = 'center';
        ctx.fillText(tagText, cardCenterX, curY + 15);
        curY += 22 + 12;

        // 4. Sessienaam (Titel)
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 22px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(logData.sessionName || 'Workout', cardCenterX, curY + 18);
        curY += 24 + 4;

        // 5. Schema naam
        ctx.fillStyle = '#94a3b8';
        ctx.font = '500 13px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        ctx.fillText(logData.planName || 'Overige Sessies', cardCenterX, curY + 14);
        curY += 18;

        // 6. Datum & Duur
        if (formattedDate) {
            ctx.fillStyle = '#cbd5e1';
            ctx.font = '600 12px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
            ctx.fillText(`${formattedDate} • ${logData.duration || 45} min`, cardCenterX, curY + 12);
            curY += 16 + 14;
        } else {
            curY += 10;
        }

        // 7. Stat Bar (Duur, Sets, Volume)
        const statBarH = 56;
        drawRoundedRect(cardContentX, curY, cardContentW, statBarH, 12, 'rgba(255, 255, 255, 0.035)', 'rgba(255, 255, 255, 0.08)');
        const statColW = cardContentW / 3;

        const volText = logData.totalVolumeKg > 0 ? `${(logData.totalVolumeKg || 0).toLocaleString('nl-NL')} kg` : `${logData.exercisesCompleted || 0}`;
        const volLabel = logData.totalVolumeKg > 0 ? 'VOLUME' : 'OEFENINGEN';

        const summaryStats = [
            { val: `${logData.duration || 0}m`, lbl: 'DUUR' },
            { val: `${logData.setsCompleted || 0}`, lbl: 'SETS' },
            { val: volText, lbl: volLabel }
        ];

        summaryStats.forEach((s, idx) => {
            const colX = cardContentX + idx * statColW + statColW / 2;
            ctx.fillStyle = '#ffffff';
            ctx.font = '700 16px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(s.val, colX, curY + 26);

            ctx.fillStyle = '#94a3b8';
            ctx.font = '600 10.5px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
            ctx.fillText(s.lbl, colX, curY + 44);
        });
        curY += statBarH + 16;

        // 8. Oefeningen lijst
        ctx.fillStyle = '#94a3b8';
        ctx.font = '700 11px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`OEFENINGEN (${exercises.length})`, cardContentX + 4, curY + 12);
        curY += 18 + 6;

        visibleExercises.forEach((ex, idx) => {
            const rowY = curY + idx * 52;
            const rowH = 46;
            drawRoundedRect(cardContentX, rowY, cardContentW, rowH, 10, 'rgba(255, 255, 255, 0.035)', 'rgba(255, 255, 255, 0.07)');

            // Oefening naam & badges
            ctx.fillStyle = '#ffffff';
            ctx.font = '700 12.5px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
            ctx.textAlign = 'left';

            let exName = ex.name || 'Oefening';
            let nameW = 0;
            try { nameW = ctx.measureText(exName).width; } catch (e) {}

            const maxExW = 180;
            if (nameW > maxExW) {
                while (exName.length > 3 && nameW > maxExW) {
                    exName = exName.slice(0, -1);
                    try { nameW = ctx.measureText(exName + '…').width; } catch (e) {}
                }
                exName += '…';
            }
            ctx.fillText(exName, cardContentX + 12, rowY + 18);

            // Badge if PR or Overload
            if (ex.isPr) {
                const bX = cardContentX + 12 + nameW + 6;
                drawRoundedRect(bX, rowY + 6, 32, 16, 4, '#f59e0b', null);
                ctx.fillStyle = '#042f2e';
                ctx.font = '700 9.5px system-ui, -apple-system, sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText('PR', bX + 16, rowY + 17);
            } else if (ex.isOverload) {
                const bX = cardContentX + 12 + nameW + 6;
                drawRoundedRect(bX, rowY + 6, 36, 16, 4, 'rgba(16, 185, 129, 0.2)', 'rgba(16, 185, 129, 0.45)');
                ctx.fillStyle = '#10b981';
                ctx.font = '700 9px system-ui, -apple-system, sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText(ex.trendText || '↑ +1r', bX + 18, rowY + 17);
            }

            // Sub regel: Sets & Topset
            ctx.fillStyle = '#94a3b8';
            ctx.font = '500 11px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
            ctx.textAlign = 'left';
            const topStr = ex.topWeight > 0 ? `Top: ${ex.topWeight} kg × ${ex.topReps}` : (ex.topReps > 0 ? `Top: ${ex.topReps} reps` : 'Afgevinkt');
            ctx.fillText(`${ex.setsCount} sets • ${topStr}`, cardContentX + 12, rowY + 35);

            // Rechts: Volume van oefening
            if (ex.volume > 0) {
                ctx.fillStyle = '#10b981';
                ctx.font = '700 12.5px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
                ctx.textAlign = 'right';
                ctx.fillText(`${ex.volume.toLocaleString('nl-NL')} kg`, cardContentX + cardContentW - 12, rowY + 27);
            }
        });

        curY += (visibleExercises.length * 52);

        if (remainingCount > 0) {
            ctx.fillStyle = '#94a3b8';
            ctx.font = '600 11px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText(`+ ${remainingCount} overige oefeningen in deze sessie`, cardContentX + 12, curY + 14);
            curY += 26;
        }

        // 9. Footer Branding: ⚡ GOFITNESS
        curY += 18;
        ctx.fillStyle = '#64748b';
        ctx.font = '700 11px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('⚡ GOFITNESS', cardCenterX, curY + 10);
        ctx.textAlign = 'left';
    },

    async executeShareLog() {
        if (!this.activeShareLog) return;
        const btnShare = document.getElementById('btn-action-share-log');
        const origBtnHtml = btnShare ? btnShare.innerHTML : '';
        if (btnShare) {
            btnShare.disabled = true;
            btnShare.innerHTML = '<span class="material-icons-round spinning" aria-hidden="true">sync</span> Delen...';
        }

        const canvas = document.getElementById('share-log-canvas');
        if (!canvas) {
            if (btnShare) {
                btnShare.disabled = false;
                btnShare.innerHTML = origBtnHtml;
            }
            return;
        }

        try {
            const data = this.activeShareLogStyle === 'breakdown'
                ? this.buildBreakdownDataFromLog(this.activeShareLog)
                : this.buildRecapDataFromLog(this.activeShareLog);

            if (this.activeShareLogStyle === 'breakdown') {
                this.generateWorkoutBreakdownCanvas(canvas, data);
            } else {
                this.generateWorkoutRecapCanvas(canvas, data);
            }

            if (canvas && typeof canvas.toBlob === 'function') {
                await new Promise((resolve) => {
                    canvas.toBlob(async (blob) => {
                        try {
                            if (!blob) {
                                this.downloadWorkoutRecapImage(canvas, data);
                                resolve();
                                return;
                            }

                            let file = null;
                            try {
                                if (typeof File !== 'undefined') {
                                    const safeName = (data.sessionName || 'workout')
                                        .toLowerCase()
                                        .replace(/[^a-z0-9]/g, '-')
                                        .replace(/-+/g, '-')
                                        .replace(/^-|-$/g, '');
                                    const styleSuffix = this.activeShareLogStyle === 'breakdown' ? 'overzicht' : 'samenvatting';
                                    file = new File([blob], `${safeName || 'workout'}-${styleSuffix}.png`, { type: 'image/png' });
                                }
                            } catch (fe) {}

                            if (file && navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
                                await navigator.share({
                                    title: `${data.sessionName || 'Workout'} - GoFitness`,
                                    text: `Mijn ${data.sessionName || 'workout'} (${data.duration || 45}m, ${(data.totalVolumeKg || 0).toLocaleString('nl-NL')} kg) via GoFitness!`,
                                    files: [file]
                                });
                                this.showToast('Sessie succesvol gedeeld!', 'success');
                                this.hideShareLogModal();
                                resolve();
                                return;
                            }

                            if (navigator.clipboard && navigator.clipboard.write && typeof ClipboardItem !== 'undefined') {
                                await navigator.clipboard.write([
                                    new ClipboardItem({ 'image/png': blob })
                                ]);
                                this.showToast('Afbeelding gekopieerd naar klembord!', 'success');
                                this.hideShareLogModal();
                                resolve();
                                return;
                            }

                            this.downloadWorkoutRecapImage(canvas, data);
                            this.hideShareLogModal();
                            resolve();
                        } catch (err) {
                            if (err && err.name === 'AbortError') {
                                resolve();
                                return;
                            }
                            this.downloadWorkoutRecapImage(canvas, data);
                            this.hideShareLogModal();
                            resolve();
                        }
                    }, 'image/png');
                });
            } else {
                this.downloadWorkoutRecapImage(canvas, data);
                this.hideShareLogModal();
            }
        } catch (e) {
            console.error('Fout bij delen sessie:', e);
            this.showToast('Fout bij het genereren van de deelkaart.', 'error');
        } finally {
            if (btnShare) {
                btnShare.disabled = false;
                btnShare.innerHTML = origBtnHtml;
            }
        }
    },

    hideWorkoutRecapModal() {
        if (typeof document === 'undefined') return;
        const modal = document.getElementById('modal-workout-recap');
        if (modal) modal.classList.add('hidden');
    },

    generateWorkoutRecapCanvas(canvas, recap = null) {
        const data = recap || this.lastWorkoutRecap;
        if (!canvas || !data) return;

        const ctx = typeof canvas.getContext === 'function' ? canvas.getContext('2d') : null;
        if (!ctx) return;

        // Narrower format conforming directly to mobile bottom sheet modal card (GOF-68)
        const canvasW = 440;
        const outerMarginX = 16;
        const outerMarginY = 20;
        const cardW = canvasW - (outerMarginX * 2); // 408px
        const cardPaddingX = 18;
        const cardContentW = cardW - (cardPaddingX * 2); // 372px
        const cardCenterX = outerMarginX + cardW / 2; // 220px
        const cardContentX = outerMarginX + cardPaddingX; // 34px

        const sessionName = data.sessionName || 'Workout';
        const subtitleText = data.planName ? `${sessionName} • ${data.planName}` : sessionName;

        const wrapText = (text, maxWidth, font) => {
            ctx.font = font;
            const words = (text || '').split(' ');
            const lines = [];
            let currentLine = '';
            for (let i = 0; i < words.length; i++) {
                const testLine = currentLine ? currentLine + ' ' + words[i] : words[i];
                let w = 0;
                try {
                    w = ctx.measureText(testLine).width;
                } catch (e) {}
                if (w > maxWidth && currentLine) {
                    lines.push(currentLine);
                    currentLine = words[i];
                } else {
                    currentLine = testLine;
                }
            }
            if (currentLine) lines.push(currentLine);
            return lines.length > 0 ? lines : [text];
        };

        const sessionDate = data.date ? new Date(data.date) : new Date();
        const dateStr = !isNaN(sessionDate.getTime())
            ? sessionDate.toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
            : '';
        const formattedDate = dateStr ? (dateStr.charAt(0).toUpperCase() + dateStr.slice(1)) : '';

        const subtitleFont = '500 13px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        const subtitleLines = wrapText(subtitleText, cardContentW - 16, subtitleFont);
        const subtitleLineH = 19;
        const subtitleTotalH = subtitleLines.length * subtitleLineH;

        const dateFont = '500 12.5px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        const dateH = formattedDate ? 22 : 0;

        const highlights = Array.isArray(data.highlights) ? data.highlights : [];
        const visibleHighlights = highlights.slice(0, 5);
        const remainingCount = highlights.length - visibleHighlights.length;

        let highlightsBoxH = 0;
        if (visibleHighlights.length > 0) {
            highlightsBoxH = 12 + 18 + 8 + (visibleHighlights.length * 36) + (remainingCount > 0 ? 22 : 0) + 4;
        }

        const cardH = 22 + 56 + 14 + 26 + 4 + dateH + subtitleTotalH + 18 + 72 +
                      (visibleHighlights.length > 0 ? (14 + highlightsBoxH) : 0) +
                      18 + 14 + 18;

        const totalH = cardH + (outerMarginY * 2);

        canvas.width = canvasW;
        canvas.height = totalH;

        const drawRoundedRect = (x, y, w, h, r = 16, fillColor = null, strokeColor = null) => {
            ctx.beginPath();
            ctx.moveTo(x + r, y);
            ctx.lineTo(x + w - r, y);
            ctx.quadraticCurveTo(x + w, y, x + w, y + r);
            ctx.lineTo(x + w, y + h - r);
            ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
            ctx.lineTo(x + r, y + h);
            ctx.quadraticCurveTo(x, y + h, x, y + h - r);
            ctx.lineTo(x, y + r);
            ctx.quadraticCurveTo(x, y, x + r, y);
            ctx.closePath();
            if (fillColor) {
                ctx.fillStyle = fillColor;
                ctx.fill();
            }
            if (strokeColor) {
                ctx.strokeStyle = strokeColor;
                ctx.lineWidth = 1;
                ctx.stroke();
            }
        };

        // 1. Canvas outer background (deep dark backdrop)
        ctx.fillStyle = '#0a0e14';
        ctx.fillRect(0, 0, canvasW, totalH);

        // 2. Card floating container with soft shadow
        if (typeof ctx.save === 'function') ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
        ctx.shadowBlur = 24;
        ctx.shadowOffsetY = 8;
        const cardBgGrad = typeof ctx.createLinearGradient === 'function'
            ? ctx.createLinearGradient(outerMarginX, outerMarginY, outerMarginX, outerMarginY + cardH)
            : null;
        if (cardBgGrad) {
            cardBgGrad.addColorStop(0, '#171f2d');
            cardBgGrad.addColorStop(1, '#121824');
        }
        drawRoundedRect(outerMarginX, outerMarginY, cardW, cardH, 20, cardBgGrad || '#171f2d', 'rgba(255, 255, 255, 0.08)');
        if (typeof ctx.restore === 'function') ctx.restore();

        // 3. Notch removed - start directly at top card padding
        let curY = outerMarginY + 22;

        // 4. Centered Trophy Circle Badge (56px diameter like in modal)
        const trophyRadius = 28;
        const trophyCenterY = curY + trophyRadius;
        ctx.beginPath();
        if (typeof ctx.arc === 'function') ctx.arc(cardCenterX, trophyCenterY, trophyRadius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(16, 185, 129, 0.15)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.35)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Reset fillStyle to white so emoji is never tinted or washed out by translucent fill
        ctx.fillStyle = '#ffffff';
        ctx.font = '28px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", "Twemoji Mozilla", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🏆', cardCenterX, trophyCenterY + 1);
        ctx.textBaseline = 'alphabetic';

        curY += (trophyRadius * 2) + 14;

        // 5. Title: "Training Voltooid!"
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 22px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Training Voltooid!', cardCenterX, curY + 20);
        curY += 26 + 4;

        // Date (Onder de titel)
        if (formattedDate) {
            ctx.fillStyle = '#94a3b8';
            ctx.font = dateFont;
            ctx.textAlign = 'center';
            ctx.fillText(formattedDate, cardCenterX, curY + 12);
            curY += dateH;
        }

        // 6. Subtitle (session + plan)
        ctx.fillStyle = '#94a3b8';
        ctx.font = subtitleFont;
        subtitleLines.forEach((line, idx) => {
            ctx.fillText(line, cardCenterX, curY + 14 + idx * subtitleLineH);
        });
        curY += subtitleTotalH + 18;

        // 7. Stat Cards Grid (3 cards: DUUR, SETS, VOLUME)
        const cardGap = 8;
        const statCardW = Math.floor((cardContentW - (cardGap * 2)) / 3); // 118px
        const statCardH = 72;

        const volText = data.totalVolumeKg > 0 ? `${(data.totalVolumeKg || 0).toLocaleString('nl-NL')} kg` : `${data.exercisesCompleted || 0}`;
        const volLabel = data.totalVolumeKg > 0 ? 'VOLUME' : 'OEFENINGEN';

        const statCards = [
            { val: `${data.duration || 0}m`, lbl: 'DUUR' },
            { val: `${data.setsCompleted || 0}`, lbl: 'SETS' },
            { val: volText, lbl: volLabel }
        ];

        statCards.forEach((card, idx) => {
            const cardX = cardContentX + idx * (statCardW + cardGap);
            drawRoundedRect(cardX, curY, statCardW, statCardH, 12, 'rgba(255, 255, 255, 0.04)', 'rgba(255, 255, 255, 0.08)');

            ctx.fillStyle = '#ffffff';
            ctx.font = '700 18px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(card.val, cardX + statCardW / 2, curY + 32);

            ctx.fillStyle = '#94a3b8';
            ctx.font = '600 10.5px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
            ctx.fillText(card.lbl, cardX + statCardW / 2, curY + 52);
        });

        curY += statCardH;

        // 8. Highlights Box (🏆 BEHAALDE MIJLPALEN)
        if (visibleHighlights.length > 0) {
            curY += 14;
            drawRoundedRect(cardContentX, curY, cardContentW, highlightsBoxH, 12, 'rgba(16, 185, 129, 0.08)', 'rgba(16, 185, 129, 0.25)');

            ctx.fillStyle = '#10b981';
            ctx.font = '700 11.5px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText(`🏆 BEHAALDE MIJLPALEN (${highlights.length})`, cardContentX + 12, curY + 20);

            visibleHighlights.forEach((h, idx) => {
                const rowY = curY + 32 + idx * 36;

                // Badge measurements on right
                const isPr = h.type === 'pr';
                const badgeText = isPr ? '✦ Nieuw PR' : '↑ Overload';
                const badgeW = isPr ? 86 : 78;
                const badgeH = 22;
                const badgeX = cardContentX + cardContentW - 12 - badgeW;
                const badgeY = rowY + 1;

                // Exercise Name & Metric text
                const maxTextW = badgeX - (cardContentX + 12) - 8;
                const metricText = h.weight ? ` (${h.weight} kg × ${h.reps})` : ` (${h.reps} reps)`;

                ctx.font = '500 11.5px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
                let metricW = 0;
                try {
                    metricW = ctx.measureText(metricText).width;
                } catch (e) {}

                let exName = h.exerciseName || 'Oefening';
                ctx.font = '700 12.5px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
                let nameW = 0;
                try {
                    nameW = ctx.measureText(exName).width;
                } catch (e) {}

                if (nameW + metricW > maxTextW) {
                    while (exName.length > 3 && (nameW + metricW) > maxTextW) {
                        exName = exName.slice(0, -1);
                        try {
                            nameW = ctx.measureText(exName + '…').width;
                        } catch (e) {}
                    }
                    exName += '…';
                }

                ctx.fillStyle = '#ffffff';
                ctx.font = '700 12.5px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
                ctx.textAlign = 'left';
                ctx.fillText(exName, cardContentX + 12, rowY + 16);

                ctx.fillStyle = '#94a3b8';
                ctx.font = '500 11.5px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
                ctx.fillText(metricText, cardContentX + 12 + nameW + 5, rowY + 16);

                if (isPr) {
                    const badgeGrad = typeof ctx.createLinearGradient === 'function'
                        ? ctx.createLinearGradient(badgeX, 0, badgeX + badgeW, 0)
                        : null;
                    if (badgeGrad) {
                        badgeGrad.addColorStop(0, '#00e676');
                        badgeGrad.addColorStop(1, '#00e5ff');
                    }
                    drawRoundedRect(badgeX, badgeY, badgeW, badgeH, 11, badgeGrad || '#00e676', null);

                    ctx.fillStyle = '#042f2e';
                    ctx.font = '700 10.5px system-ui, -apple-system, sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText(badgeText, badgeX + badgeW / 2, badgeY + 15);
                } else {
                    drawRoundedRect(badgeX, badgeY, badgeW, badgeH, 11, 'rgba(16, 185, 129, 0.2)', 'rgba(16, 185, 129, 0.45)');

                    ctx.fillStyle = '#10b981';
                    ctx.font = '700 10.5px system-ui, -apple-system, sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText(badgeText, badgeX + badgeW / 2, badgeY + 15);
                }
            });

            if (remainingCount > 0) {
                const moreY = curY + 32 + visibleHighlights.length * 36;
                ctx.fillStyle = '#94a3b8';
                ctx.font = '600 11px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
                ctx.textAlign = 'left';
                ctx.fillText(`+ ${remainingCount} overige mijlpalen`, cardContentX + 12, moreY + 14);
            }

            curY += highlightsBoxH;
        }

        // 9. Card Footer Branding: ⚡ GOFITNESS
        curY += 18;
        ctx.fillStyle = '#64748b';
        ctx.font = '700 11px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('⚡ GOFITNESS', cardCenterX, curY + 10);
        ctx.textAlign = 'left';
    },

    async shareFromWorkoutRecap(recap = null) {
        const data = recap || this.lastWorkoutRecap;
        if (!data) return;

        const shareBtn = document.getElementById('btn-recap-share');
        const origBtnHtml = shareBtn ? shareBtn.innerHTML : '';
        if (shareBtn) {
            shareBtn.disabled = true;
            shareBtn.innerHTML = '<span class="material-icons-round spinning" aria-hidden="true">sync</span> Delen...';
        }

        let canvas = null;
        try {
            canvas = document.getElementById('share-workout-recap-canvas');
            if (!canvas && typeof document !== 'undefined') {
                canvas = document.createElement('canvas');
                canvas.id = 'share-workout-recap-canvas';
                canvas.style.display = 'none';
                document.body.appendChild(canvas);
            }

            this.generateWorkoutRecapCanvas(canvas, data);

            if (canvas && typeof canvas.toBlob === 'function') {
                await new Promise((resolve) => {
                    canvas.toBlob(async (blob) => {
                        try {
                            if (!blob) {
                                this.downloadWorkoutRecapImage(canvas, data);
                                resolve();
                                return;
                            }

                            let file = null;
                            try {
                                if (typeof File !== 'undefined') {
                                    const safeName = (data.sessionName || 'workout')
                                        .toLowerCase()
                                        .replace(/[^a-z0-9]/g, '-')
                                        .replace(/-+/g, '-')
                                        .replace(/^-|-$/g, '');
                                    file = new File([blob], `${safeName || 'workout'}-samenvatting.png`, { type: 'image/png' });
                                }
                            } catch (fe) {}

                            const volText = data.totalVolumeKg > 0 ? `${data.totalVolumeKg.toLocaleString('nl-NL')} kg` : `${data.exercisesCompleted || 0} oefeningen`;
                            const shareText = `Training voltooid: ${data.sessionName || 'Workout'} (${data.duration || 0}m • ${data.setsCompleted || 0} sets • ${volText})! 💪`;

                            if (file && typeof navigator !== 'undefined' && typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
                                try {
                                    await navigator.share({
                                        files: [file],
                                        title: `Training Voltooid: ${data.sessionName || 'Workout'}`,
                                        text: shareText
                                    });
                                    if (this.showToast) this.showToast('Samenvatting gedeeld!', 'success');
                                    resolve();
                                    return;
                                } catch (se) {
                                    if (se && se.name === 'AbortError') {
                                        resolve();
                                        return;
                                    }
                                }
                            }

                            if (typeof navigator !== 'undefined' && navigator.clipboard && typeof ClipboardItem !== 'undefined') {
                                try {
                                    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
                                    if (this.showToast) this.showToast('Samenvatting gekopieerd naar klembord!', 'success');
                                    resolve();
                                    return;
                                } catch (ce) {}
                            }

                            this.downloadWorkoutRecapImage(canvas, data);
                            resolve();
                        } catch (err) {
                            if (err && err.name === 'AbortError') {
                                resolve();
                                return;
                            }
                            this.downloadWorkoutRecapImage(canvas, data);
                            resolve();
                        }
                    }, 'image/png');
                });
            } else {
                this.downloadWorkoutRecapImage(canvas, data);
            }
        } catch (e) {
            if (e && e.name === 'AbortError') return;
            this.downloadWorkoutRecapImage(canvas, data);
        } finally {
            if (shareBtn) {
                shareBtn.disabled = false;
                shareBtn.innerHTML = origBtnHtml;
            }
        }
    },

    downloadWorkoutRecapImage(canvas = null, recap = null) {
        const c = canvas || (typeof document !== 'undefined' ? document.getElementById('share-workout-recap-canvas') : null);
        if (!c || typeof c.toDataURL !== 'function') return;

        const data = recap || this.lastWorkoutRecap;
        const safeName = ((data && data.sessionName) || 'workout')
            .toLowerCase()
            .replace(/[^a-z0-9]/g, '-')
            .replace(/-+/g, '-')
            .replace(/^-|-$/g, '');
        const filename = `${safeName || 'workout'}-samenvatting.png`;

        try {
            const dataUrl = c.toDataURL('image/png');
            const link = document.createElement('a');
            link.download = filename;
            link.href = dataUrl;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            if (this.showToast) this.showToast('Samenvatting gedownload!', 'success');
        } catch (e) {
            if (this.showToast) this.showToast('Download mislukt.', 'error');
        }
    },


    showEditLogModal(logId) {
        const originalLog = store.logs.find(l => l.id === logId);
        if (!originalLog) return;
        
        this.logToEdit = JSON.parse(JSON.stringify(originalLog));
        
        const plan = store.plans.find(p => p.id === this.logToEdit.planId);
        const session = plan ? plan.sessions.find(s => s.id === this.logToEdit.sessionId) : null;
        
        if (session) {
            const matchedLoggedExs = new Set();
            const fullExercises = session.exercises.map(sessionEx => {
                const loggedEx = this.logToEdit.exercises.find(e => 
                    e.name === sessionEx.name || 
                    (sessionEx.alternatives && sessionEx.alternatives.includes(e.name)) ||
                    (sessionEx.name && sessionEx.name.toLowerCase().includes(e.name.toLowerCase()))
                );
                if (loggedEx) matchedLoggedExs.add(loggedEx);
                const maxLoggedSetNumber = loggedEx && loggedEx.details && loggedEx.details.length > 0
                    ? Math.max(...loggedEx.details.map(d => d.setNumber || 0))
                    : 0;
                const targetSets = Math.max(sessionEx.sets || 1, maxLoggedSetNumber, loggedEx && loggedEx.totalSets ? loggedEx.totalSets : 0);

                const details = [];
                for (let i = 1; i <= targetSets; i++) {
                    const loggedSet = loggedEx && loggedEx.details ? loggedEx.details.find(d => d.setNumber === i) : null;
                    const dObj = {
                        setNumber: i,
                        weight: loggedSet && loggedSet.weight !== undefined && loggedSet.weight !== null ? loggedSet.weight : '',
                        reps: loggedSet && loggedSet.reps !== undefined && loggedSet.reps !== null ? loggedSet.reps : '',
                        // Afgevinkte sets zonder kg/reps moeten bij opslaan behouden blijven
                        completed: !!loggedSet
                    };
                    if (loggedSet && loggedSet.level !== undefined && loggedSet.level !== null) {
                        dObj.level = loggedSet.level;
                    }
                    details.push(dObj);
                }
                const variations = this.getExerciseVariations(sessionEx);
                return {
                    name: loggedEx ? loggedEx.name : sessionEx.name,
                    originalName: sessionEx.name,
                    availableVariations: variations.length > 0 ? variations : this.getExerciseVariations(loggedEx || {}),
                    muscleGroups: (loggedEx && loggedEx.muscleGroups && loggedEx.muscleGroups.length > 0) ? loggedEx.muscleGroups : (sessionEx.muscleGroups || []),
                    totalSets: targetSets,
                    setsCompleted: loggedEx ? loggedEx.setsCompleted : 0,
                    details: details
                };
            });

            // Preserve any extra logged exercises that were NOT matched to session.exercises
            this.logToEdit.exercises.forEach(loggedEx => {
                if (!matchedLoggedExs.has(loggedEx)) {
                    loggedEx.availableVariations = loggedEx.availableVariations || this.getExerciseVariations(loggedEx);
                    if (!loggedEx.details) loggedEx.details = [];
                    loggedEx.details.forEach(d => { d.completed = true; });
                    fullExercises.push(loggedEx);
                }
            });

            this.logToEdit.exercises = fullExercises;
        } else {
            this.logToEdit.exercises.forEach(ex => {
                // Bestaande details zijn oorspronkelijk voltooide sets
                ex.details.forEach(d => { d.completed = true; });
                ex.availableVariations = this.getExerciseVariations(ex);
                if (ex.totalSets > ex.details.length) {
                    for (let i = 1; i <= ex.totalSets; i++) {
                        if (!ex.details.find(d => d.setNumber === i)) {
                            ex.details.push({ setNumber: i, weight: '', reps: '', completed: false });
                        }
                    }
                    ex.details.sort((a,b) => a.setNumber - b.setNumber);
                }
            });
        }

        this.renderEditLogModal();
        const modal = document.getElementById('modal-edit-log');
        if (modal && modal.classList) {
            modal.classList.remove('hidden');
        }
    },

    hideEditLogModal() {
        this.logToEdit = null;
        const modal = document.getElementById('modal-edit-log');
        if (modal && modal.classList) {
            modal.classList.add('hidden');
        }
    },

    formatDateTimeLocal(dateInput) {
        const d = dateInput ? new Date(dateInput) : new Date();
        if (isNaN(d.getTime())) return '';
        const pad = n => String(n).padStart(2, '0');
        const year = d.getFullYear();
        const month = pad(d.getMonth() + 1);
        const day = pad(d.getDate());
        const hours = pad(d.getHours());
        const minutes = pad(d.getMinutes());
        return `${year}-${month}-${day}T${hours}:${minutes}`;
    },

    updateEditLogDate(val) {
        if (!this.logToEdit || !val) return;
        const d = new Date(val);
        if (isNaN(d.getTime())) return;
        const oldMs = this.logToEdit.date ? new Date(this.logToEdit.date).getTime() : NaN;
        const delta = isNaN(oldMs) ? 0 : d.getTime() - oldMs;
        this.logToEdit.date = d.toISOString();
        // Herstel-stoplicht en statistieken kijken naar startTime/endTime: schuif die mee
        ['startTime', 'endTime'].forEach(key => {
            const ms = this.logToEdit[key] ? new Date(this.logToEdit[key]).getTime() : NaN;
            if (!isNaN(ms)) this.logToEdit[key] = new Date(ms + delta).toISOString();
        });
    },

    updateEditLogDuration(val) {
        const parsed = parseInt(val, 10);
        // Alleen een geldige, niet-negatieve waarde overnemen; anders de vorige behouden
        if (!isNaN(parsed) && parsed >= 0) {
            this.logToEdit.duration = parsed;
        }
    },

    updateEditLogWeight(exIndex, setIndex, val) {
        if (!this.logToEdit || !this.logToEdit.exercises[exIndex]) return;
        const detail = this.logToEdit.exercises[exIndex].details.find(d => d.setNumber === setIndex + 1);
        if (detail) detail.weight = val;
    },

    updateEditLogReps(exIndex, setIndex, val) {
        if (!this.logToEdit || !this.logToEdit.exercises[exIndex]) return;
        const detail = this.logToEdit.exercises[exIndex].details.find(d => d.setNumber === setIndex + 1);
        if (detail) detail.reps = val;
    },

    updateEditLogLevel(exIndex, setIndex, val) {
        if (!this.logToEdit || !this.logToEdit.exercises[exIndex]) return;
        const detail = this.logToEdit.exercises[exIndex].details.find(d => d.setNumber === setIndex + 1);
        if (detail) detail.level = val;
    },

    updateEditLogVariation(exIndex, variationName) {
        if (!this.logToEdit || !this.logToEdit.exercises || !this.logToEdit.exercises[exIndex]) return;
        const ex = this.logToEdit.exercises[exIndex];
        ex.name = variationName;
        this.renderEditLogModal();
    },

    addExerciseToEditLog(exData, setsCount = null, defaultReps = null) {
        if (!this.logToEdit) return;
        if (!this.logToEdit.exercises) this.logToEdit.exercises = [];

        const determinedSets = (setsCount !== null && setsCount !== undefined && setsCount > 0)
            ? setsCount
            : ((exData && exData.defaultSets !== undefined && exData.defaultSets !== null)
                ? exData.defaultSets
                : ((exData && exData.name && exData.name.toLowerCase().includes('row machine')) ? 1 : 3));

        const details = [];
        for (let i = 1; i <= determinedSets; i++) {
            details.push({
                setNumber: i,
                weight: '',
                reps: (defaultReps !== null && defaultReps !== undefined && String(defaultReps).trim() !== '')
                    ? String(defaultReps).trim()
                    : ((exData && exData.defaultReps !== undefined && exData.defaultReps !== null)
                        ? String(exData.defaultReps)
                        : '10'),
                level: ''
            });
        }

        const variations = this.getExerciseVariations(exData);
        const newExObj = {
            name: exData.name,
            originalName: exData.name,
            availableVariations: variations.length > 0 ? variations : [exData.name],
            muscleGroups: exData.muscleGroups || [],
            totalSets: determinedSets,
            setsCompleted: 0,
            details: details
        };

        this.logToEdit.exercises.push(newExObj);
        this.renderEditLogModal();
        this.showToast(`${exData.name} toegevoegd aan sessie!`, 'success');
    },

    addSetToEditLog(exIndex) {
        if (!this.logToEdit || !this.logToEdit.exercises || !this.logToEdit.exercises[exIndex]) return;
        const ex = this.logToEdit.exercises[exIndex];
        if (!ex.details) ex.details = [];
        const newSetNumber = ex.details.length + 1;
        const defaultReps = (ex.details.length > 0 && ex.details[ex.details.length - 1].reps) ? ex.details[ex.details.length - 1].reps : '10';
        const defaultWeight = (ex.details.length > 0 && ex.details[ex.details.length - 1].weight) ? ex.details[ex.details.length - 1].weight : '';
        ex.details.push({
            setNumber: newSetNumber,
            weight: defaultWeight,
            reps: defaultReps,
            level: ''
        });
        ex.totalSets = ex.details.length;
        this.renderEditLogModal();
    },

    removeSetFromEditLog(exIndex, setIndex) {
        if (!this.logToEdit || !this.logToEdit.exercises || !this.logToEdit.exercises[exIndex]) return;
        const ex = this.logToEdit.exercises[exIndex];
        if (!ex.details || !ex.details[setIndex]) return;
        ex.details.splice(setIndex, 1);
        ex.details.forEach((d, idx) => {
            d.setNumber = idx + 1;
        });
        ex.totalSets = ex.details.length;
        this.renderEditLogModal();
    },

    removeExerciseFromEditLog(exIndex) {
        if (!this.logToEdit || !this.logToEdit.exercises || !this.logToEdit.exercises[exIndex]) return;
        const ex = this.logToEdit.exercises[exIndex];
        const exName = ex.name;
        this.logToEdit.exercises.splice(exIndex, 1);
        this.renderEditLogModal();
        this.showToast(`${exName} verwijderd.`, 'info');
    },

    renderEditLogModal() {
        const container = document.getElementById('edit-log-container');
        if (!container) return;
        container.innerHTML = '';

        const dateTimeVal = this.formatDateTimeLocal(this.logToEdit.date);

        // Datum, Tijd en Duur in een overzichtelijke bewerkbare kaart
        const metaCard = document.createElement('div');
        metaCard.className = 'glass-panel flex-col gap-2';
        metaCard.style.padding = '12px';
        metaCard.innerHTML = `
            <div class="set-row" style="justify-content: space-between; align-items:center;">
                <div style="font-weight:600;">Datum & Tijd</div>
                <input type="datetime-local" class="input-field" style="width:auto; max-width:210px; text-align:center;"
                    value="${app.escapeHTML(dateTimeVal)}"
                    onchange="app.updateEditLogDate(this.value)">
            </div>
            <div class="set-row" style="justify-content: space-between; align-items:center; margin-top:8px;">
                <div style="font-weight:600;">Duur (minuten)</div>
                <input type="number" min="0" class="input-field" style="width:90px; text-align:center;"
                    value="${this.logToEdit.duration != null ? this.logToEdit.duration : ''}"
                    onchange="app.updateEditLogDuration(this.value)">
            </div>
        `;
        container.appendChild(metaCard);

        if (!this.logToEdit.exercises || this.logToEdit.exercises.length === 0) {
            const note = document.createElement('p');
            note.className = 'text-muted';
            note.textContent = 'Geen oefeningen in deze sessie.';
            container.appendChild(note);
        } else {
            this.logToEdit.exercises.forEach((ex, exIndex) => {
                let setsHtml = '';
                
                if (ex.details && ex.details.length > 0) {
                    ex.details.forEach((d, setIndex) => {
                        const isRow = ex.name.toLowerCase().includes('row machine') || ex.name.toLowerCase().includes('roeimachine');
                        const hasLevel = d.level !== undefined || isRow;
                        const levelInput = hasLevel ? `
                            <input type="text" class="input-field" placeholder="stand" style="width:65px; text-align:center;"
                                value="${app.escapeHTML(String(d.level || ''))}"
                                oninput="app.updateEditLogLevel(${exIndex}, ${setIndex}, this.value)"
                                onchange="app.updateEditLogLevel(${exIndex}, ${setIndex}, this.value)">
                        ` : '';
                        setsHtml += `
                            <div class="set-row" style="margin-top: 8px; justify-content: space-between; align-items:center;">
                                <div class="set-info text-muted">Set ${d.setNumber}</div>
                                <div style="display:flex; gap:6px; align-items:center;">
                                    <input type="number" class="input-field" placeholder="kg" style="width:65px; text-align:center;"
                                        value="${app.escapeHTML(String(d.weight || ''))}"
                                        oninput="app.updateEditLogWeight(${exIndex}, ${setIndex}, this.value)"
                                        onchange="app.updateEditLogWeight(${exIndex}, ${setIndex}, this.value)">
                                    <input type="number" class="input-field" placeholder="reps/sec" style="width:65px; text-align:center;"
                                        value="${app.escapeHTML(String(d.reps || d.durationSeconds || ''))}"
                                        oninput="app.updateEditLogReps(${exIndex}, ${setIndex}, this.value)"
                                        onchange="app.updateEditLogReps(${exIndex}, ${setIndex}, this.value)">
                                    ${levelInput}
                                    <button class="icon-btn" style="color:var(--text-muted); padding:2px;" onclick="app.removeSetFromEditLog(${exIndex}, ${setIndex})" title="Set verwijderen">
                                        <span class="material-icons-round" style="font-size:1rem;">close</span>
                                    </button>
                                </div>
                            </div>
                        `;
                    });
                } else {
                    setsHtml = '<div class="text-sm text-muted">Geen details opgeslagen voor deze oefening.</div>';
                }

                let variationHtml = '';
                const variations = ex.availableVariations || app.getExerciseVariations(ex);
                if (variations.length > 1) {
                    variationHtml = `<div class="variation-selector mb-2">`;
                    variations.forEach(v => {
                        const isActive = ex.name === v;
                        const safeV = app.escapeHTML(v);
                        variationHtml += `<button class="variation-pill ${isActive ? 'active' : ''}" data-variation="${safeV}" onclick="app.updateEditLogVariation(${exIndex}, this.dataset.variation)"><span class="material-icons-round" style="font-size:0.85rem;">${isActive ? 'check_circle' : 'radio_button_unchecked'}</span> ${safeV}</button>`;
                    });
                    variationHtml += `</div>`;
                }

                const card = document.createElement('div');
                card.className = 'glass-panel';
                card.style.padding = '12px';
                card.innerHTML = `
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 4px;">
                        <div style="font-weight: 600;">${app.escapeHTML(ex.name)}</div>
                        <button class="icon-btn" style="color:var(--text-muted); padding:4px;" onclick="app.removeExerciseFromEditLog(${exIndex})" title="Oefening verwijderen">
                            <span class="material-icons-round" style="font-size:1.1rem;">delete_outline</span>
                        </button>
                    </div>
                    ${variationHtml}
                    <div>${setsHtml}</div>
                    <div style="margin-top:8px; display:flex; justify-content:flex-end;">
                        <button class="btn-secondary text-xs" style="padding:4px 10px; font-size:0.8rem;" onclick="app.addSetToEditLog(${exIndex})">
                            + Set Toevoegen
                        </button>
                    </div>
                `;
                container.appendChild(card);
            });
        }

        const addExBtnCard = document.createElement('div');
        addExBtnCard.style.marginTop = '12px';
        addExBtnCard.innerHTML = `
            <button class="btn-primary w-full" style="display:flex; align-items:center; justify-content:center; gap:8px; padding:10px; font-size:0.9rem;" onclick="app.showSelectExerciseForEditLogModal()">
                <span class="material-icons-round">add_circle_outline</span> Extra Oefening Toevoegen
            </button>
        `;
        container.appendChild(addExBtnCard);
    },

    saveEditLog() {
        if (!this.logToEdit) return;
        
        const isNonEmpty = val => val !== null && val !== undefined && String(val).trim() !== '';
        let totalExercisesCompleted = 0;
        this.logToEdit.exercises.forEach(ex => {
            // Een set telt mee als hij oorspronkelijk was afgevinkt (ook zonder waardes)
            // of als er nu waardes zijn ingevuld
            const completedDetails = ex.details.filter(d =>
                d.completed || isNonEmpty(d.weight) || isNonEmpty(d.reps) || isNonEmpty(d.level)
            );
            ex.setsCompleted = completedDetails.length;
            // Interne 'completed'-markering niet mee opslaan in het log
            ex.details = completedDetails.map(d => {
                const clean = { setNumber: d.setNumber, weight: d.weight, reps: d.reps };
                if (d.level !== undefined && d.level !== null && String(d.level).trim() !== '') clean.level = d.level;
                return clean;
            });
            if (ex.setsCompleted > 0) totalExercisesCompleted++;
            delete ex.availableVariations;
            delete ex.originalName;
        });
        
        this.logToEdit.exercises = this.logToEdit.exercises.filter(ex => ex.setsCompleted > 0);
        this.logToEdit.exercisesCompleted = totalExercisesCompleted;
        // Timestamp zodat cloud-sync bij een conflict de nieuwste bewerking kan kiezen
        this.logToEdit.updatedAt = new Date().toISOString();

        const index = store.logs.findIndex(l => l.id === this.logToEdit.id);
        if (index === -1) {
            this.hideEditLogModal();
            this.showToast('Sessie niet gevonden; wijzigingen zijn niet opgeslagen.', 'error');
            return;
        }
        store.logs[index] = this.logToEdit;
        store.sortLogs();
        store.save();
        this.hideEditLogModal();
        this.renderProgress();
        this.renderHome();

        this.pushFriendStats();

        this.showToast('Sessie gewijzigd.', 'success');
    },

    // --- IMPORT / EXPORT ---

    showImportModal() {
        document.getElementById('import-json-text').value = '';
        document.getElementById('import-file').value = '';
        const urlInput = document.getElementById('import-url');
        if (urlInput) urlInput.value = '';
        document.getElementById('import-error').classList.add('hidden');
        document.getElementById('import-preview').classList.add('hidden');
        document.getElementById('btn-confirm-import').textContent = 'Preview';
        document.getElementById('btn-confirm-import').onclick = () => this.previewImport();
        
        document.getElementById('modal-overlay').classList.remove('hidden');
    },

    hideModal() {
        document.getElementById('modal-overlay').classList.add('hidden');
    },

    async fetchFromUrl() {
        const urlInput = document.getElementById('import-url');
        if (!urlInput || !urlInput.value.trim()) return;
        
        const rawUrl = urlInput.value.trim();
        const errEl = document.getElementById('import-error');
        errEl.classList.add('hidden');
        
        let fetchUrl = rawUrl;
        const driveMatch = rawUrl.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || rawUrl.match(/id=([a-zA-Z0-9_-]+)/);
        if (rawUrl.includes('drive.google.com') && driveMatch) {
            fetchUrl = `https://drive.google.com/uc?export=download&id=${driveMatch[1]}`;
        }
        
        try {
            urlInput.disabled = true;
            const res = await fetch(fetchUrl);
            if (!res.ok) throw new Error(`Netwerk fout (${res.status}). Controleer of de link publiek toegankelijk is.`);
            
            const text = await res.text();
            document.getElementById('import-json-text').value = text;
            this.previewImport();
        } catch (e) {
            errEl.textContent = "Fout bij ophalen link: " + e.message + " (Soms blokkeert je browser de verbinding vanwege beveiliging).";
            errEl.classList.remove('hidden');
        } finally {
            urlInput.disabled = false;
        }
    },

    handleFileSelect(e) {
        const file = e.target.files[0];
        if(!file) return;
        const reader = new FileReader();
        reader.onload = (evt) => {
            document.getElementById('import-json-text').value = evt.target.result;
            this.previewImport();
        };
        reader.readAsText(file);
    },


    previewImport() {
        const text = document.getElementById('import-json-text').value;
        const errEl = document.getElementById('import-error');
        errEl.classList.add('hidden');
        
        try {
            const data = JSON.parse(text);
            DataStore.validatePlanSchema(data);
            
            const prevEl = document.getElementById('import-preview');
            const totalEx = data.sessions.reduce((sum, s) => sum + (s.exercises ? s.exercises.length : 0), 0);
            
            let extraInfo = '';
            if (data.level) extraInfo += `<strong>Niveau:</strong> ${this.escapeHTML(String(data.level))}<br>`;
            if (data.schedule && data.schedule.targetSessionsPerWeek) {
                extraInfo += `<strong>Doel:</strong> ${this.escapeHTML(String(data.schedule.targetSessionsPerWeek))}x per week<br>`;
            } else if (data.targetSessionsPerWeek) {
                extraInfo += `<strong>Doel:</strong> ${this.escapeHTML(String(data.targetSessionsPerWeek))}x per week<br>`;
            }

            const richFieldsHTML = [
                this.formatRichField(data.schedule, 'Schema Regels'),
                this.formatRichField(data.progressionRules, 'Progressieregels')
            ].join('');

            prevEl.innerHTML = `
                <div class="text-sm">
                    <strong>Schema:</strong> ${this.escapeHTML(String(data.name))}<br>
                    ${extraInfo}
                    <strong>Sessies:</strong> ${this.escapeHTML(String(data.sessions.length))}<br>
                    <strong>Oefeningen:</strong> ${this.escapeHTML(String(totalEx))}
                </div>
                ${richFieldsHTML}
            `;
            prevEl.classList.remove('hidden');
            
            const btn = document.getElementById('btn-confirm-import');
            btn.textContent = 'Importeer Nu';
            btn.onclick = () => this.executeImport(data);
            
        } catch(e) {
            errEl.textContent = e.message || "Ongeldige JSON syntax.";
            errEl.classList.remove('hidden');
        }
    },

    executeImport(data) {
        store.importPlan(data);
        this.hideModal();
        this.renderPlans();
        this.renderHome();
        this.showToast("Schema succesvol geïmporteerd!", "success");
    },

    exportData() {
        const backup = {
            plans: store.plans,
            logs: store.logs,
            exportDate: new Date().toISOString()
        };
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backup, null, 2));
        const dlAnchorElem = document.createElement('a');
        dlAnchorElem.setAttribute("href", dataStr);
        dlAnchorElem.setAttribute("download", "go_fitness_backup.json");
        dlAnchorElem.click();
    },

    downloadPlan(planId) {
        const plan = store.plans.find(p => p.id === planId);
        if (!plan) return;

        const shareable = { ...plan };
        delete shareable.id;
        const json = JSON.stringify(shareable, null, 2);
        const fileName = `${String(plan.name || 'schema').toLowerCase().replace(/[^a-z0-9]+/g, '_')}.json`;

        try {
            if (typeof Blob !== 'undefined' && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
                const blob = new Blob([json], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = fileName;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                setTimeout(() => URL.revokeObjectURL(url), 1000);
                if (this.showToast) this.showToast('Schema gedownload als JSON bestand!', 'success');
                return;
            }
        } catch (e) {}

        try {
            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(json);
            const dlAnchorElem = document.createElement('a');
            dlAnchorElem.setAttribute("href", dataStr);
            dlAnchorElem.setAttribute("download", fileName);
            document.body.appendChild(dlAnchorElem);
            dlAnchorElem.click();
            document.body.removeChild(dlAnchorElem);
            if (this.showToast) this.showToast('Schema gedownload als JSON bestand!', 'success');
        } catch (err) {
            if (this.showToast) this.showToast('Download mislukt: ' + (err.message || err), 'error');
        }
    },

    // --- 1-KLIK DEELLINKS & QR-CODES VOOR SCHEMA'S ---

    activeSharePlanId: null,
    planToImportFromLink: null,
    qrScannerStream: null,
    qrScannerAnimId: null,

    cleanPlanForSharing(plan) {
        if (!plan) return null;
        const clean = {
            schemaVersion: plan.schemaVersion || '2.0',
            name: plan.name || 'Schema',
            sessions: (plan.sessions || []).map(s => {
                const sess = {
                    name: s.name || 'Sessie'
                };
                if (s.description) sess.description = s.description;
                if (s.estimatedDurationMinutes) sess.estimatedDurationMinutes = s.estimatedDurationMinutes;
                if (s.warmup) sess.warmup = s.warmup;
                if (s.cooldown) sess.cooldown = s.cooldown;
                sess.exercises = (s.exercises || []).map(e => {
                    const ex = { name: e.name || 'Oefening' };
                    if (e.sets !== undefined) ex.sets = e.sets;
                    if (e.repsMin !== undefined) ex.repsMin = e.repsMin;
                    if (e.repsMax !== undefined) ex.repsMax = e.repsMax;
                    if (e.restSeconds !== undefined) ex.restSeconds = e.restSeconds;
                    if (e.exerciseType) ex.exerciseType = e.exerciseType;
                    if (e.category) ex.category = e.category;
                    if (e.weightKg !== undefined) ex.weightKg = e.weightKg;
                    if (e.durationSecondsMin !== undefined) ex.durationSecondsMin = e.durationSecondsMin;
                    if (e.durationSecondsMax !== undefined) ex.durationSecondsMax = e.durationSecondsMax;
                    if (e.durationSeconds !== undefined) ex.durationSeconds = e.durationSeconds;
                    if (e.notes) ex.notes = e.notes;
                    return ex;
                });
                return sess;
            })
        };
        if (plan.description) clean.description = plan.description;
        if (plan.level) clean.level = plan.level;
        if (plan.goal) clean.goal = plan.goal;
        if (plan.targetAudience) clean.targetAudience = plan.targetAudience;
        if (plan.schedule) clean.schedule = plan.schedule;
        if (plan.progressionGlobalRules) clean.progressionGlobalRules = plan.progressionGlobalRules;
        if (plan.recoveryRules) clean.recoveryRules = plan.recoveryRules;
        return JSON.parse(JSON.stringify(clean));
    },

    encodePlanForUrl(plan) {
        if (!plan) return '';
        const clean = this.cleanPlanForSharing(plan);
        const json = JSON.stringify(clean);

        // Synchronous fallback bytes
        let fallbackResult = '';
        try {
            if (typeof TextEncoder !== 'undefined') {
                const bytes = new TextEncoder().encode(json);
                let binary = '';
                for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
                if (typeof btoa !== 'undefined') {
                    fallbackResult = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
                }
            }
        } catch (e) {}
        if (!fallbackResult) fallbackResult = encodeURIComponent(json);

        // If Web Streams CompressionStream is available, return a Promise for async compression
        if (typeof CompressionStream !== 'undefined' && typeof Blob !== 'undefined' && typeof Response !== 'undefined') {
            try {
                const stream = new Blob([json]).stream().pipeThrough(new CompressionStream('deflate'));
                return new Response(stream).arrayBuffer().then(buf => {
                    const bytes = new Uint8Array(buf);
                    let binary = '';
                    for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
                    const safeB64 = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
                    return 'z:' + safeB64;
                }).catch(() => fallbackResult);
            } catch (e) {}
        }

        return fallbackResult;
    },

    decodePlanFromUrl(encodedStr) {
        if (!encodedStr) return null;
        try {
            let decoded = decodeURIComponent(encodedStr);
            const isCompressed = decoded.startsWith('z:');
            let b64 = isCompressed ? decoded.slice(2) : decoded;

            // Restore standard base64 from URL-safe base64
            b64 = b64.replace(/-/g, '+').replace(/_/g, '/');
            while (b64.length % 4 !== 0) b64 += '=';

            if (isCompressed && typeof atob !== 'undefined') {
                const binary = atob(b64);
                const bytes = new Uint8Array(binary.length);
                for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
                if (typeof DecompressionStream !== 'undefined' && typeof Blob !== 'undefined' && typeof Response !== 'undefined') {
                    try {
                        const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'));
                        return new Response(stream).text().then(text => {
                            const data = JSON.parse(text);
                            DataStore.validatePlanSchema(data);
                            return data;
                        }).catch(() => null);
                    } catch (e) {}
                }
            }

            try {
                if (typeof atob !== 'undefined') {
                    const binary = atob(b64);
                    if (typeof TextDecoder !== 'undefined') {
                        const bytes = new Uint8Array(binary.length);
                        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
                        decoded = new TextDecoder().decode(bytes);
                    } else {
                        decoded = binary;
                    }
                }
            } catch (b64Err) {}

            const data = JSON.parse(decoded);
            DataStore.validatePlanSchema(data);
            return data;
        } catch (e) {
            console.warn('Kon schema niet decoderen uit URL/QR:', e);
            return null;
        }
    },

    // Deelcode van 8 tekens uit een alfabet van 32 (ruim 1e12 combinaties) uit een
    // cryptografische bron. 4 tekens met Math.random waren in minuten te enumereren.
    generateShortShareCode() {
        const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
        const bytes = new Uint8Array(8);
        const cryptoObj = (typeof globalThis !== 'undefined' && globalThis.crypto) ? globalThis.crypto : null;
        if (cryptoObj && typeof cryptoObj.getRandomValues === 'function') {
            cryptoObj.getRandomValues(bytes);
        } else {
            for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
        }
        let raw = '';
        for (let i = 0; i < bytes.length; i++) raw += chars.charAt(bytes[i] % chars.length);
        return `GF-${raw.slice(0, 4)}-${raw.slice(4, 8)}`;
    },

    async publishPlanToCloud(plan) {
        if (!plan) return null;
        const db = (typeof getDb === 'function') ? getDb() : ((typeof firebase !== 'undefined' && firebase.firestore) ? firebase.firestore() : null);
        if (!db) return null;

        try {
            const auth = (typeof getAuth === 'function') ? getAuth() : ((typeof firebase !== 'undefined' && firebase.auth) ? firebase.auth() : null);
            let currentUser = (auth && auth.currentUser) ? auth.currentUser : null;
            if (!currentUser && auth && typeof auth.signInAnonymously === 'function') {
                try {
                    const cred = await auth.signInAnonymously();
                    currentUser = (cred && cred.user) ? cred.user : (auth.currentUser || null);
                } catch (authErr) {
                    console.warn('Kon niet anoniem inloggen voor schema-publicatie:', authErr);
                }
            }
            const ownerUid = (currentUser && currentUser.uid) ? currentUser.uid : null;
            if (auth && !ownerUid) {
                console.warn('Geen Firebase Auth sessie beschikbaar voor schema-publicatie.');
                return null;
            }

            const cleaned = this.cleanPlanForSharing(plan);
            const jsonStr = JSON.stringify(cleaned);
            if (jsonStr.length > 25 * 1024) {
                console.warn('Schema overschrijdt maximale deelgrootte van 25KB:', jsonStr.length);
                return null;
            }

            let hasOwnCode = Boolean(plan.shareCode && typeof plan.shareCode === 'string' && /^GF-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(plan.shareCode));
            let code = hasOwnCode ? plan.shareCode : this.generateShortShareCode();
            let docRef = db.collection('shared_plans').doc(code);
            if (hasOwnCode && typeof docRef.get === 'function') {
                // Als de bestaande code door een andere sessie/uid is gepubliceerd (bijv. na herlogin),
                // genereer een nieuwe code i.p.v. te falen op ownerUid-restrictie.
                const existingSnap = await docRef.get().catch(() => null);
                if (existingSnap && existingSnap.exists) {
                    const existingData = existingSnap.data();
                    if (existingData && existingData.ownerUid && ownerUid && existingData.ownerUid !== ownerUid) {
                        hasOwnCode = false;
                        code = this.generateShortShareCode();
                        docRef = db.collection('shared_plans').doc(code);
                    }
                }
            }
            if (!hasOwnCode) {
                // Nooit een bestaande deelcode van iemand anders overschrijven
                for (let attempt = 0; attempt < 5; attempt++) {
                    const snap = (typeof docRef.get === 'function') ? await docRef.get().catch(() => null) : null;
                    if (!snap || !snap.exists) break;
                    code = this.generateShortShareCode();
                    docRef = db.collection('shared_plans').doc(code);
                }
            }

            const now = new Date();
            const expiresDate = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000); // 30 dagen TTL

            const payload = {
                plan: cleaned,
                name: (String(plan.name || '').trim() || 'Schema').slice(0, 100),
                ownerUid: ownerUid || null,
                createdAt: (typeof firebase !== 'undefined' && firebase.firestore && firebase.firestore.FieldValue)
                    ? firebase.firestore.FieldValue.serverTimestamp()
                    : now.toISOString(),
                expiresAt: (typeof firebase !== 'undefined' && firebase.firestore && firebase.firestore.Timestamp)
                    ? firebase.firestore.Timestamp.fromDate(expiresDate)
                    : expiresDate.toISOString()
            };

            await docRef.set(payload);
            plan.shareCode = code;
            store.touchPlan(plan);
            store.save();
            return code;
        } catch (e) {
            console.error('Kon schema niet publiceren naar Firestore cloud:', e);
            return null;
        }
    },

    async fetchPlanFromCloud(code) {
        if (!code) return null;
        const db = (typeof getDb === 'function') ? getDb() : ((typeof firebase !== 'undefined' && firebase.firestore) ? firebase.firestore() : null);
        if (!db) return null;

        try {
            const cleanCode = code.trim().toUpperCase();
            const docRef = db.collection('shared_plans').doc(cleanCode);
            const snap = await docRef.get().catch(() => null);
            if (snap && snap.exists) {
                const data = snap.data();
                if (data && data.plan) {
                    DataStore.validatePlanSchema(data.plan);
                    return data.plan;
                }
            }
        } catch (e) {
            console.error('Kon schema niet ophalen uit Firestore cloud:', e);
        }
        return null;
    },

    async getPlanShareUrl(planId) {
        const plan = store.plans.find(p => p.id === planId || (p.planId && p.planId === planId));
        if (!plan) return '';
        const origin = (typeof window !== 'undefined' && window.location) ? (window.location.origin + window.location.pathname) : 'https://gofitness.app/';

        // Probeer eerst een compacte cloud share code te genereren (GF-XXXX-XXXX)
        try {
            const shortCode = await this.publishPlanToCloud(plan);
            if (shortCode) {
                return `${origin}#p=${shortCode}`;
            }
        } catch (e) {}

        // Offline fallback: gecomprimeerde URL-safe deep link
        const enc = await Promise.resolve(this.encodePlanForUrl(plan));
        return `${origin}#plan=${enc}`;
    },

    async openSharePlanModal(planId) {
        const plan = store.plans.find(p => p.id === planId || (p.planId && p.planId === planId));
        if (!plan) {
            this.showToast('Schema niet gevonden.', 'error');
            return;
        }

        this.activeSharePlanId = plan.id;
        const modal = document.getElementById('modal-share-plan');
        const titleEl = document.getElementById('share-plan-modal-title');
        const subtitleEl = document.getElementById('share-plan-modal-subtitle');
        const canvas = document.getElementById('share-plan-qr-canvas');
        const qrContainer = document.getElementById('share-plan-qr-container');
        const qrLoading = document.getElementById('share-plan-qr-loading');
        const qrCodeLabel = document.getElementById('share-plan-qr-code-label');
        const qrNotice = document.getElementById('share-plan-qr-notice');

        if (titleEl) titleEl.textContent = `Schema Delen: ${plan.name}`;
        if (subtitleEl) subtitleEl.textContent = `Scan met de camera van een andere telefoon of deel de directe link:`;

        // Direct de modal tonen en laadindicator aanzetten
        if (modal) modal.classList.remove('hidden');
        if (qrContainer) qrContainer.style.display = 'inline-flex';
        if (qrLoading) qrLoading.classList.remove('hidden');
        if (canvas) canvas.style.display = 'none';
        if (qrCodeLabel) {
            qrCodeLabel.classList.add('hidden');
            qrCodeLabel.textContent = '';
        }
        if (qrNotice) qrNotice.classList.add('hidden');

        try {
            const shareUrl = await this.getPlanShareUrl(plan.id);

            // Verberg laadstatus
            if (qrLoading) qrLoading.classList.add('hidden');

            const isCloudCode = shareUrl && shareUrl.includes('#p=');
            const shortCode = isCloudCode ? shareUrl.split('#p=')[1].split('&')[0] : null;

            // Als we offline zijn (#plan=) en de URL is te lang voor een scanbare QR-code (>250 tekens)
            if (!isCloudCode && shareUrl && shareUrl.length > 250) {
                if (canvas) canvas.style.display = 'none';
                if (qrContainer) qrContainer.style.display = 'none';
                if (qrNotice) {
                    const isTrulyOffline = (typeof navigator !== 'undefined' && navigator.onLine === false);
                    if (isTrulyOffline) {
                        qrNotice.innerHTML = '<strong>Offline modus:</strong> Dit schema is te uitgebreid voor een scanbare QR-code zonder internetverbinding. Verbind kort met internet voor een compacte scanbare QR-code, of gebruik de knoppen hieronder om de link direct te delen of het JSON-bestand te downloaden.';
                    } else {
                        qrNotice.innerHTML = '<strong>Cloud publicatie mislukt:</strong> Het schema kon niet naar de cloud worden gepubliceerd (controleer Firebase console regels of internet). Gebruik de knoppen hieronder om de link direct te delen of het JSON-bestand te downloaden.';
                    }
                    qrNotice.classList.remove('hidden');
                }
                return;
            }

            if (canvas && shareUrl) {
                const qrGen = (typeof QRGenerator !== 'undefined') ? QRGenerator : (typeof global !== 'undefined' ? global.QRGenerator : null);
                if (qrGen && typeof qrGen.drawToCanvas === 'function') {
                    try {
                        qrGen.drawToCanvas(canvas, shareUrl, { size: 240, margin: 12, errorCorrectLevel: 'M' });
                        if (qrContainer) qrContainer.style.display = 'inline-flex';
                        canvas.style.display = 'block';
                        if (isCloudCode && shortCode && qrCodeLabel) {
                            qrCodeLabel.textContent = `Code: ${shortCode}`;
                            qrCodeLabel.classList.remove('hidden');
                        }
                        if (qrNotice) qrNotice.classList.add('hidden');
                    } catch (qrErr) {
                        console.warn('QR code kon niet worden getekend:', qrErr);
                        if (canvas) canvas.style.display = 'none';
                        if (qrContainer) qrContainer.style.display = 'none';
                        if (qrNotice) {
                            qrNotice.innerHTML = 'Dit schema is te groot voor een QR-code. Gebruik de knoppen hieronder om direct de link te delen of het schema te downloaden.';
                            qrNotice.classList.remove('hidden');
                        }
                    }
                } else {
                    if (qrContainer) qrContainer.style.display = 'inline-flex';
                    canvas.style.display = 'block';
                    if (isCloudCode && shortCode && qrCodeLabel) {
                        qrCodeLabel.textContent = `Code: ${shortCode}`;
                        qrCodeLabel.classList.remove('hidden');
                    }
                    if (qrNotice) qrNotice.classList.add('hidden');
                }
            }
        } catch (err) {
            console.error('Fout bij voorbereiden van schema share URL:', err);
            if (qrLoading) qrLoading.classList.add('hidden');
        }
    },

    hideSharePlanModal() {
        this.activeSharePlanId = null;
        const modal = document.getElementById('modal-share-plan');
        const qrLoading = document.getElementById('share-plan-qr-loading');
        const qrCodeLabel = document.getElementById('share-plan-qr-code-label');
        const qrNotice = document.getElementById('share-plan-qr-notice');
        if (qrLoading) qrLoading.classList.add('hidden');
        if (qrCodeLabel) qrCodeLabel.classList.add('hidden');
        if (qrNotice) qrNotice.classList.add('hidden');
        if (modal) modal.classList.add('hidden');
    },

    async sharePlanLink(planId = null) {
        const id = planId || this.activeSharePlanId;
        const plan = store.plans.find(p => p.id === id || (p.planId && p.planId === id));
        if (!plan) return;

        const shareUrl = await this.getPlanShareUrl(plan.id);
        const title = `Fitness Schema: ${plan.name}`;
        const text = `Bekijk en importeer mijn fitness-schema "${plan.name}" in GoFitness:`;

        if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
            try {
                await navigator.share({ title, text, url: shareUrl });
                return;
            } catch (e) {
                if (e && e.name === 'AbortError') return;
            }
        }

        // Fallback: kopiëren
        this.copyPlanLink(id);
    },

    async copyPlanLink(planId = null) {
        const id = planId || this.activeSharePlanId;
        const plan = store.plans.find(p => p.id === id || (p.planId && p.planId === id));
        if (!plan) return;

        const shareUrl = await this.getPlanShareUrl(plan.id);
        if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            try {
                await navigator.clipboard.writeText(shareUrl);
                this.showToast('1-Klik deellink gekopieerd naar het klembord!', 'success');
                return;
            } catch (e) {}
        }

        try {
            const textarea = document.createElement('textarea');
            textarea.value = shareUrl;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.focus();
            textarea.select();
            const success = document.execCommand('copy');
            document.body.removeChild(textarea);
            if (success) {
                this.showToast('1-Klik deellink gekopieerd naar het klembord!', 'success');
                return;
            }
        } catch (e) {}

        this.showToast('Link kon niet worden gekopieerd.', 'error');
    },

    downloadActiveSharePlan() {
        if (this.activeSharePlanId) {
            this.downloadPlan(this.activeSharePlanId);
        }
    },

    // Opent de interactieve modal met QR-code en deellink
    async sharePlan(planId) {
        await this.openSharePlanModal(planId);
    },

    // --- DEEP LINK ONTVANGST & 1-KLIK IMPORT PROMPT ---

    async checkUrlForImportedPlan() {
        if (typeof window === 'undefined' || !window.location || !window.location.hash) return;
        const hash = window.location.hash;
        let planData = null;

        if (hash.startsWith('#p=')) {
            const shortCode = hash.slice(3).split('&')[0];
            planData = await this.fetchPlanFromCloud(shortCode);
            if (!planData) {
                this.showToast('Gedeeld schema kon niet worden gevonden of is verlopen.', 'error');
                return;
            }
        } else if (hash.startsWith('#plan=')) {
            const encoded = hash.slice(6);
            planData = await Promise.resolve(this.decodePlanFromUrl(encoded));
        } else if (hash.startsWith('#import=')) {
            const encoded = hash.slice(8);
            planData = await Promise.resolve(this.decodePlanFromUrl(encoded));
        }

        if (planData) {
            this.showPlanImportPromptModal(planData);
        }
    },

    showPlanImportPromptModal(planData) {
        this.planToImportFromLink = planData;
        const modal = document.getElementById('modal-confirm-import-link');
        const previewEl = document.getElementById('link-import-preview');

        if (previewEl) {
            previewEl.textContent = ''; // Clear existing content safely

            const nameEl = document.createElement('div');
            nameEl.style.fontSize = '0.95rem';
            nameEl.style.fontWeight = '700';
            nameEl.style.color = 'var(--text-primary)';
            nameEl.style.marginBottom = '6px';
            nameEl.textContent = planData.name || 'Schema';
            previewEl.appendChild(nameEl);

            if (planData.description) {
                const descEl = document.createElement('p');
                descEl.className = 'text-sm text-muted';
                descEl.style.marginBottom = '8px';
                descEl.textContent = planData.description;
                previewEl.appendChild(descEl);
            }

            const totalEx = (planData.sessions || []).reduce((sum, s) => sum + (s.exercises ? s.exercises.length : 0), 0);
            const statsEl = document.createElement('div');
            statsEl.className = 'text-sm text-muted';
            statsEl.style.marginBottom = '8px';
            statsEl.textContent = `Sessies: ${(planData.sessions || []).length} | Totaal oefeningen: ${totalEx}`;
            previewEl.appendChild(statsEl);

            const sessionsBox = document.createElement('div');
            sessionsBox.style.background = 'rgba(0,0,0,0.2)';
            sessionsBox.style.padding = '8px 10px';
            sessionsBox.style.borderRadius = '8px';
            sessionsBox.style.maxHeight = '160px';
            sessionsBox.style.overflowY = 'auto';

            (planData.sessions || []).forEach(s => {
                const row = document.createElement('div');
                row.style.fontSize = '0.85rem';
                row.style.marginTop = '4px';

                const strongEl = document.createElement('strong');
                strongEl.textContent = `• ${s.name || 'Sessie'}: `;
                row.appendChild(strongEl);

                const spanEl = document.createElement('span');
                spanEl.className = 'text-muted';
                const exNames = (s.exercises || []).map(e => e.name).slice(0, 3).join(', ');
                const extraCount = (s.exercises || []).length > 3 ? ` en +${(s.exercises || []).length - 3} meer` : '';
                spanEl.textContent = exNames + extraCount;
                row.appendChild(spanEl);

                sessionsBox.appendChild(row);
            });

            previewEl.appendChild(sessionsBox);
        }

        if (modal) modal.classList.remove('hidden');
    },

    hidePlanImportPromptModal() {
        this.planToImportFromLink = null;
        const modal = document.getElementById('modal-confirm-import-link');
        if (modal) modal.classList.add('hidden');

        // URL hash opschonen zonder page refresh
        if (typeof window !== 'undefined' && window.history && window.history.replaceState) {
            window.history.replaceState(null, document.title, window.location.pathname + window.location.search);
        }
    },

    confirmImportFromLink() {
        if (!this.planToImportFromLink) return;
        const plan = this.planToImportFromLink;
        this.executeImport(plan);
        this.hidePlanImportPromptModal();
        this.navigate('plans');
    },

    // --- QR-CODE SCANNER MET CAMERA & BARCODE DETECTOR ---

    async startQrScanner() {
        if (!this.isQrScanSupported()) {
            this.showToast('QR scannen wordt op deze browser niet ondersteund. Open de deellink van het schema.', 'error');
            return;
        }
        const modal = document.getElementById('modal-qr-scanner');
        const video = document.getElementById('qr-scanner-video');
        const statusEl = document.getElementById('qr-scanner-status');

        if (modal) modal.classList.remove('hidden');
        if (statusEl) statusEl.textContent = 'Camera initialiseren...';

        if (typeof navigator === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            if (statusEl) statusEl.textContent = 'Camera niet ondersteund. Kies een foto van de QR-code.';
            return;
        }

        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'environment' }
            });
            this.qrScannerStream = stream;
            if (video) {
                video.srcObject = stream;
                await video.play();
                if (statusEl) statusEl.textContent = 'Richt camera op de QR-code';
                this.runQrScanLoop();
            }
        } catch (err) {
            console.warn('Camera toegang geweigerd of mislukt:', err);
            if (statusEl) statusEl.textContent = 'Geen cameratoegang. Kies een foto van de QR-code.';
        }
    },

    stopQrScanner() {
        if (this.qrScannerAnimId) {
            cancelAnimationFrame(this.qrScannerAnimId);
            this.qrScannerAnimId = null;
        }
        if (this.qrScannerStream) {
            try {
                this.qrScannerStream.getTracks().forEach(t => t.stop());
            } catch (e) {}
            this.qrScannerStream = null;
        }
        const video = document.getElementById('qr-scanner-video');
        if (video) {
            video.srcObject = null;
        }
        const modal = document.getElementById('modal-qr-scanner');
        if (modal) modal.classList.add('hidden');
    },

    runQrScanLoop() {
        const video = document.getElementById('qr-scanner-video');
        const statusEl = document.getElementById('qr-scanner-status');

        if (!video || !this.qrScannerStream || video.readyState < 2) {
            this.qrScannerAnimId = requestAnimationFrame(() => this.runQrScanLoop());
            return;
        }

        if (typeof window !== 'undefined' && 'BarcodeDetector' in window) {
            try {
                if (!this._barcodeDetector) this._barcodeDetector = new window.BarcodeDetector({ formats: ['qr_code'] });
                const detector = this._barcodeDetector;
                detector.detect(video).then(barcodes => {
                    if (barcodes && barcodes.length > 0) {
                        const raw = barcodes[0].rawValue;
                        if (this.processQrScannedText(raw)) {
                            this.stopQrScanner();
                            return;
                        }
                    }
                    if (this.qrScannerStream) {
                        this.qrScannerAnimId = requestAnimationFrame(() => this.runQrScanLoop());
                    }
                }).catch(() => {
                    if (this.qrScannerStream) {
                        this.qrScannerAnimId = requestAnimationFrame(() => this.runQrScanLoop());
                    }
                });
                return;
            } catch (e) {}
        }

        // Als BarcodeDetector niet aanwezig is in deze browser
        if (statusEl) statusEl.textContent = 'QR scannen wordt op deze browser niet ondersteund. Open de deellink van het schema.';
    },

    async processQrScannedText(rawText) {
        if (!rawText) return false;
        let planData = null;

        // Check of rawText een URL met hash is
        if (rawText.includes('#p=')) {
            const part = rawText.split('#p=')[1].split('&')[0];
            planData = await this.fetchPlanFromCloud(part);
            if (!planData) {
                this.showToast('Gedeeld schema kon niet worden gevonden.', 'error');
                return false;
            }
        } else if (rawText.includes('#plan=')) {
            const part = rawText.split('#plan=')[1].split('&')[0];
            planData = await Promise.resolve(this.decodePlanFromUrl(part));
        } else if (rawText.includes('#import=')) {
            const part = rawText.split('#import=')[1].split('&')[0];
            planData = await Promise.resolve(this.decodePlanFromUrl(part));
        } else if (rawText.trim().startsWith('GF-')) {
            planData = await this.fetchPlanFromCloud(rawText.trim());
        } else {
            // Check of raw text een encoded string of JSON is
            planData = await Promise.resolve(this.decodePlanFromUrl(rawText));
            if (!planData) {
                try {
                    const parsed = JSON.parse(rawText);
                    DataStore.validatePlanSchema(parsed);
                    planData = parsed;
                } catch (e) {}
            }
        }

        if (planData) {
            this.showPlanImportPromptModal(planData);
            return true;
        }
        return false;
    },

    async handleQrImageFile(e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;

        const statusEl = document.getElementById('qr-scanner-status');
        if (statusEl) statusEl.textContent = 'Afbeelding analyseren...';

        if (typeof window !== 'undefined' && 'BarcodeDetector' in window) {
            try {
                const img = new Image();
                img.onload = async () => {
                    try {
                        const detector = new window.BarcodeDetector({ formats: ['qr_code'] });
                        const barcodes = await detector.detect(img);
                        if (barcodes && barcodes.length > 0) {
                            const raw = barcodes[0].rawValue;
                            const success = await this.processQrScannedText(raw);
                            if (success) {
                                this.stopQrScanner();
                                return;
                            }
                        }
                        if (statusEl) statusEl.textContent = 'Geen QR-code herkend in deze afbeelding.';
                    } catch (err) {
                        if (statusEl) statusEl.textContent = 'Fout bij analyseren afbeelding.';
                    }
                };
                img.src = URL.createObjectURL(file);
                return;
            } catch (err) {}
        }

        // Fallback: lees JSON direct als bestand
        const reader = new FileReader();
        reader.onload = async (evt) => {
            const success = await this.processQrScannedText(evt.target.result);
            if (success) {
                this.stopQrScanner();
            } else {
                if (statusEl) statusEl.textContent = 'Geen geldig schema gevonden in het bestand.';
            }
        };
        reader.readAsText(file);
    },

    openShareStatsModal() {
        const modal = document.getElementById('modal-share-stats');
        if (modal) {
            modal.classList.remove('hidden');
            this.renderShareStatsPreview();
        }
    },

    hideShareStatsModal() {
        const modal = document.getElementById('modal-share-stats');
        if (modal) {
            modal.classList.add('hidden');
        }
    },

    renderShareStatsPreview() {
        const incStats = document.getElementById('share-opt-stats')?.checked || false;
        const incProgress = document.getElementById('share-opt-progress')?.checked || false;
        const incMuscles = document.getElementById('share-opt-muscles')?.checked || false;

        const emptyMsg = document.getElementById('share-stats-empty-msg');
        const imgPreview = document.getElementById('share-stats-img-preview');
        const btnShare = document.getElementById('btn-action-share-img');
        const btnDownload = document.getElementById('btn-download-share-img');
        const canvas = document.getElementById('share-stats-canvas');

        if (!incStats && !incProgress && !incMuscles) {
            if (emptyMsg) emptyMsg.classList.remove('hidden');
            if (imgPreview) imgPreview.style.display = 'none';
            if (btnShare) btnShare.disabled = true;
            if (btnDownload) btnDownload.disabled = true;
            return;
        }

        if (emptyMsg) emptyMsg.classList.add('hidden');
        if (btnShare) btnShare.disabled = false;
        if (btnDownload) btnDownload.disabled = false;

        if (canvas) {
            this.generateStatsCanvas(canvas, incStats, incProgress, incMuscles);
            if (imgPreview && typeof canvas.toDataURL === 'function') {
                try {
                    imgPreview.src = canvas.toDataURL('image/png');
                    imgPreview.style.display = 'block';
                } catch (e) {}
            }
        }
    },

    generateStatsCanvas(canvas, incStats, incProgress, incMuscles) {
        if (!canvas) return;

        const canvasW = 1000;
        const marginX = 32;
        const contentW = canvasW - (marginX * 2); // 936px

        let statsData = null;
        if (incStats) {
            const totalWorkouts = store.logs ? store.logs.length : 0;
            let totalMinutes = 0;
            let totalExercises = 0;
            if (store.logs) {
                store.logs.forEach(l => {
                    totalMinutes += (l.duration || 45);
                    totalExercises += (l.exercisesCompleted || 0);
                });
            }
            const streak = typeof this.calculateStreak === 'function' ? this.calculateStreak() : 0;
            statsData = { totalWorkouts, streak, totalMinutes, totalExercises };
        }

        let seriesData = [];
        if (incProgress) {
            seriesData = typeof this.getExerciseProgressSeries === 'function' ? this.getExerciseProgressSeries() : [];
            if (seriesData.length > 0) {
                seriesData.sort((a, b) => b.points.length - a.points.length);
            }
        }

        const muscleMeta = this.MUSCLE_META || _MUSCLE_META;

        let muscleStatsData = {};
        let muscleKeys = [];
        if (incMuscles) {
            const fallbackMap = {};
            if (store.plans) {
                store.plans.forEach(plan => {
                    if (plan.sessions) {
                        plan.sessions.forEach(session => {
                            if (session.exercises) {
                                session.exercises.forEach(ex => {
                                    if (ex.muscleGroups && ex.muscleGroups.length > 0) {
                                        fallbackMap[ex.name] = ex.muscleGroups;
                                    }
                                });
                            }
                        });
                    }
                });
            }

            if (store.logs) {
                store.logs.forEach(log => {
                    const sessionMuscles = new Set();
                    if (log.exercises) {
                        log.exercises.forEach(ex => {
                            let muscles = ex.muscleGroups;
                            if (!muscles || muscles.length === 0) {
                                muscles = fallbackMap[ex.name] || ['overig'];
                            }
                            if (typeof this.normalizeMuscleGroup === 'function') {
                                muscles = [...new Set(muscles.map(m => this.normalizeMuscleGroup(m)))];
                            }
                            const primaryMuscle = muscles[0];

                            muscles.forEach(m => {
                                sessionMuscles.add(m);
                                if (!muscleStatsData[m]) muscleStatsData[m] = { sessions: 0, reps: 0, maxWeight: 0, maxReps: 0 };
                                if (ex.details) {
                                    ex.details.forEach(detail => {
                                        const reps = parseInt(detail.reps) || 0;
                                        const weight = parseFloat(detail.weight) || 0;
                                        muscleStatsData[m].reps += reps;
                                        if (reps > muscleStatsData[m].maxReps) muscleStatsData[m].maxReps = reps;
                                        if (m === primaryMuscle && weight > muscleStatsData[m].maxWeight) {
                                            muscleStatsData[m].maxWeight = weight;
                                        }
                                    });
                                }
                            });
                        });
                    }
                    sessionMuscles.forEach(m => {
                        if (!muscleStatsData[m]) muscleStatsData[m] = { sessions: 0, reps: 0, maxWeight: 0, maxReps: 0 };
                        muscleStatsData[m].sessions++;
                    });
                });
            }
            muscleKeys = Object.keys(muscleStatsData).sort((a, b) => muscleStatsData[b].sessions - muscleStatsData[a].sessions);
        }

        // Calculate total canvas height metrics
        const startY = 32;
        const labelHeight = 26;
        const sectionGap = 28;
        const bottomPadding = 32;

        let totalH = startY;

        if (incStats && statsData) {
            totalH += labelHeight + (2 * 104) + 16 + sectionGap; // 2 rows of 2 cards + label + gap
        }

        if (incProgress) {
            totalH += labelHeight;
            if (seriesData.length === 0) {
                totalH += 70 + sectionGap;
            } else {
                const pRows = Math.ceil(seriesData.length / 2);
                totalH += (pRows * 190) + ((pRows - 1) * 16) + sectionGap;
            }
        }

        if (incMuscles) {
            totalH += labelHeight;
            if (muscleKeys.length === 0) {
                totalH += 70 + sectionGap;
            } else {
                const mRows = Math.ceil(muscleKeys.length / 4);
                totalH += (mRows * 210) + ((mRows - 1) * 16) + sectionGap;
            }
        }

        totalH += bottomPadding;

        canvas.width = canvasW;
        canvas.height = totalH;

        const ctx = typeof canvas.getContext === 'function' ? canvas.getContext('2d') : null;
        if (!ctx) return;

        // Draw overall background
        const bgGrad = ctx.createLinearGradient(0, 0, 0, totalH);
        bgGrad.addColorStop(0, '#0c1017');
        bgGrad.addColorStop(1, '#111723');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, canvasW, totalH);

        // Helper: Draw rounded rectangle
        const drawCard = (x, y, w, h, r = 16, fillColor = '#161f2e', strokeColor = 'rgba(255, 255, 255, 0.07)') => {
            ctx.beginPath();
            ctx.moveTo(x + r, y);
            ctx.lineTo(x + w - r, y);
            ctx.quadraticCurveTo(x + w, y, x + w, y + r);
            ctx.lineTo(x + w, y + h - r);
            ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
            ctx.lineTo(x + r, y + h);
            ctx.quadraticCurveTo(x, y + h, x, y + h - r);
            ctx.lineTo(x, y + r);
            ctx.quadraticCurveTo(x, y, x + r, y);
            ctx.closePath();
            if (fillColor) {
                ctx.fillStyle = fillColor;
                ctx.fill();
            }
            if (strokeColor) {
                ctx.strokeStyle = strokeColor;
                ctx.lineWidth = 1;
                ctx.stroke();
            }
        };

        let currentY = startY;

        // Helper: Section Label
        const drawSectionLabel = (label) => {
            ctx.fillStyle = '#94a3b8';
            ctx.font = '700 13px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
            ctx.fillText(label.toUpperCase(), marginX, currentY + 14);
            currentY += labelHeight;
        };

        // 1. STATISTIEKEN SECTION
        if (incStats && statsData) {
            drawSectionLabel('STATISTIEKEN');

            const cardW = (contentW - 16) / 2; // 460px
            const cardH = 104;

            const items = [
                { value: statsData.totalWorkouts, label: 'Trainingen' },
                { value: statsData.streak, label: 'Weken Streak' },
                { value: statsData.totalMinutes, label: 'Minuten' },
                { value: statsData.totalExercises, label: 'Oefeningen' }
            ];

            items.forEach((item, idx) => {
                const row = Math.floor(idx / 2);
                const col = idx % 2;
                const cardX = marginX + col * (cardW + 16);
                const cardY = currentY + row * (cardH + 16);

                drawCard(cardX, cardY, cardW, cardH, 16);

                // Value
                ctx.fillStyle = '#ffffff';
                ctx.font = '700 30px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
                ctx.fillText(String(item.value), cardX + 24, cardY + 48);

                // Label
                ctx.fillStyle = '#94a3b8';
                ctx.font = '500 14px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
                ctx.fillText(item.label, cardX + 24, cardY + 76);
            });

            currentY += (2 * cardH) + 16 + sectionGap;
        }

        // 2. PROGRESSIE SECTION
        if (incProgress) {
            drawSectionLabel('PROGRESSIE');

            const cardW = (contentW - 16) / 2; // 460px
            const cardH = 190;

            if (seriesData.length === 0) {
                drawCard(marginX, currentY, contentW, 70, 16);
                ctx.fillStyle = '#94a3b8';
                ctx.font = '500 14px system-ui, -apple-system, sans-serif';
                ctx.fillText('Geen trainingen met gewichten gelogd.', marginX + 24, currentY + 40);
                currentY += 70 + sectionGap;
            } else {
                seriesData.forEach((s, idx) => {
                    const row = Math.floor(idx / 2);
                    const col = idx % 2;
                    const cardX = marginX + col * (cardW + 16);
                    const cardY = currentY + row * (cardH + 16);

                    drawCard(cardX, cardY, cardW, cardH, 16);

                    // Header Row: Name & Diff
                    const first = s.points[0].weight;
                    const last = s.points[s.points.length - 1].weight;
                    const diff = Math.round((last - first) * 10) / 10;
                    const unitStr = s.unit ? ` ${s.unit}` : ' kg';

                    let diffText = '';
                    let diffColor = '#94a3b8';
                    if (s.points.length > 1) {
                        diffText = diff === 0 ? 'gelijk' : (diff > 0 ? `+${diff}${unitStr}` : `${diff}${unitStr}`);
                        diffColor = diff > 0 ? '#22c55e' : (diff < 0 ? '#ef4444' : '#94a3b8');
                    } else {
                        diffText = '1 sessie';
                    }

                    // Exercise Name
                    ctx.fillStyle = '#ffffff';
                    ctx.font = '600 16px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
                    ctx.fillText(String(s.name), cardX + 20, cardY + 30);

                    // Diff Badge
                    ctx.fillStyle = diffColor;
                    ctx.font = '600 14px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
                    ctx.textAlign = 'right';
                    ctx.fillText(diffText, cardX + cardW - 20, cardY + 30);
                    ctx.textAlign = 'left';

                    // Sparkline Chart Drawing
                    const sparkX = cardX + 16;
                    const sparkY = cardY + 40;
                    const sparkW = cardW - 32;
                    const sparkH = 92;

                    const points = s.points;
                    if (points.length === 1) {
                        const p = points[0];
                        const cx = sparkX + sparkW / 2;
                        const cy = sparkY + sparkH / 2;
                        ctx.fillStyle = '#3b82f6';
                        ctx.beginPath();
                        ctx.arc(cx, cy, 4, 0, Math.PI * 2);
                        ctx.fill();

                        ctx.fillStyle = '#ffffff';
                        ctx.font = '600 12px system-ui, -apple-system, sans-serif';
                        ctx.textAlign = 'center';
                        ctx.fillText(`${p.weight}${unitStr}`, cx, cy - 10);
                        ctx.textAlign = 'left';
                    } else if (points.length > 1) {
                        const padX = 26, padTop = 20, padBottom = 14;
                        const weights = points.map(p => p.weight);
                        const min = Math.min(...weights);
                        const max = Math.max(...weights);
                        const range = (max - min) || 1;
                        const step = (sparkW - padX * 2) / (points.length - 1);

                        const coords = points.map((p, i) => {
                            const x = sparkX + padX + i * step;
                            const y = sparkY + sparkH - padBottom - ((p.weight - min) / range) * (sparkH - padTop - padBottom);
                            return { x, y, weight: p.weight };
                        });

                        // Line
                        ctx.strokeStyle = '#3b82f6';
                        ctx.lineWidth = 2.5;
                        ctx.lineCap = 'round';
                        ctx.lineJoin = 'round';
                        ctx.beginPath();
                        coords.forEach((c, i) => {
                            if (i === 0) ctx.moveTo(c.x, c.y);
                            else ctx.lineTo(c.x, c.y);
                        });
                        ctx.stroke();

                        // Dots
                        ctx.fillStyle = '#3b82f6';
                        coords.forEach(c => {
                            ctx.beginPath();
                            ctx.arc(c.x, c.y, 3.5, 0, Math.PI * 2);
                            ctx.fill();
                        });

                        // Labels
                        const showAll = points.length <= 6;
                        const maxIdx = weights.indexOf(max);
                        const labelIdx = showAll
                            ? points.map((_, i) => i)
                            : [...new Set([0, maxIdx, points.length - 1])];

                        ctx.fillStyle = '#ffffff';
                        ctx.font = '600 12px system-ui, -apple-system, sans-serif';
                        labelIdx.forEach(i => {
                            const c = coords[i];
                            let anchor = 'center';
                            if (i === 0 && points.length > 1) anchor = 'left';
                            else if (i === points.length - 1) anchor = 'right';

                            ctx.textAlign = anchor;
                            const ly = c.y - 7;
                            ctx.fillText(String(c.weight), c.x, ly);
                        });
                        ctx.textAlign = 'left';
                    }

                    // Footer Row
                    const footerY = cardY + cardH - 16;
                    ctx.fillStyle = '#94a3b8';
                    ctx.font = '400 12px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

                    // Left: Sessies
                    ctx.fillText(`${points.length} sessie${points.length > 1 ? 's' : ''}`, cardX + 20, footerY);

                    // Center: 1RM
                    let rmText = '';
                    if (!s.isHold && s.unit === 'kg') {
                        let best1RM = 0;
                        points.forEach(p => {
                            const est = typeof this.estimate1RM === 'function' ? this.estimate1RM(p.weight, p.reps) : 0;
                            if (est && est > best1RM) best1RM = est;
                        });
                        if (best1RM > 0) {
                            rmText = `Geschat 1RM: ${Math.round(best1RM)} kg`;
                        }
                    }
                    if (rmText) {
                        ctx.textAlign = 'center';
                        ctx.fillText(rmText, cardX + cardW / 2, footerY);
                        ctx.textAlign = 'left';
                    }

                    // Right: Laatst
                    ctx.textAlign = 'right';
                    ctx.fillText(`Laatst: ${last}${unitStr}`, cardX + cardW - 20, footerY);
                    ctx.textAlign = 'left';
                });

                const pRows = Math.ceil(seriesData.length / 2);
                currentY += (pRows * cardH) + ((pRows - 1) * 16) + sectionGap;
            }
        }

        // 3. SPIERGROEPEN SECTION
        if (incMuscles) {
            drawSectionLabel('SPIERGROEPEN');

            const cardW = (contentW - (3 * 16)) / 4; // 222px
            const cardH = 210;

            if (muscleKeys.length === 0) {
                drawCard(marginX, currentY, contentW, 70, 16);
                ctx.fillStyle = '#94a3b8';
                ctx.font = '500 14px system-ui, -apple-system, sans-serif';
                ctx.fillText('Nog geen spiergroep-data beschikbaar.', marginX + 24, currentY + 40);
                currentY += 70 + sectionGap;
            } else {
                muscleKeys.forEach((m, idx) => {
                    const row = Math.floor(idx / 4);
                    const col = idx % 4;
                    const cardX = marginX + col * (cardW + 16);
                    const cardY = currentY + row * (cardH + 16);

                    drawCard(cardX, cardY, cardW, cardH, 16);

                    const data = muscleStatsData[m];
                    const meta = this.getMuscleMeta(m);
                    const maxWeightDisplay = data.maxWeight > 0 ? `${data.maxWeight} kg` : '-';

                    // Icon Badge Box
                    const badgeX = cardX + 16;
                    const badgeY = cardY + 16;
                    drawCard(badgeX, badgeY, 34, 34, 8, 'rgba(255, 255, 255, 0.06)', null);

                    // Icon Symbol (Circle/Dot in muscle color)
                    ctx.fillStyle = meta.color;
                    ctx.beginPath();
                    ctx.arc(badgeX + 17, badgeY + 17, 7, 0, Math.PI * 2);
                    ctx.fill();

                    // Muscle Name
                    ctx.fillStyle = '#ffffff';
                    ctx.font = '600 16px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
                    ctx.fillText(meta.name, cardX + 60, cardY + 38);

                    // Key-Value Stat Lines
                    const statsList = [
                        { label: 'Sessies:', val: data.sessions },
                        { label: 'Reps:', val: data.reps },
                        { label: 'Max gewicht:', val: maxWeightDisplay },
                        { label: 'Max reps:', val: data.maxReps }
                    ];

                    statsList.forEach((st, sIdx) => {
                        const lineY = cardY + 74 + sIdx * 32;

                        // Key (Left)
                        ctx.fillStyle = '#94a3b8';
                        ctx.font = '400 13px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
                        ctx.fillText(st.label, cardX + 16, lineY);

                        // Value (Right)
                        ctx.fillStyle = '#ffffff';
                        ctx.font = '600 13px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
                        ctx.textAlign = 'right';
                        ctx.fillText(String(st.val), cardX + cardW - 16, lineY);
                        ctx.textAlign = 'left';
                    });
                });

                const mRows = Math.ceil(muscleKeys.length / 4);
                currentY += (mRows * cardH) + ((mRows - 1) * 16) + sectionGap;
            }
        }
    },

    downloadStatsImage() {
        const canvas = document.getElementById('share-stats-canvas');
        if (!canvas) return;

        if (typeof canvas.toDataURL === 'function') {
            try {
                const dataUrl = canvas.toDataURL('image/png');
                const link = document.createElement('a');
                link.download = `go_fitness_statistieken_${new Date().toISOString().slice(0, 10)}.png`;
                link.href = dataUrl;
                link.click();

                if (this.showToast) this.showToast('Afbeelding gedownload!', 'success');
            } catch (e) {
                if (this.showToast) this.showToast('Download mislukt.', 'error');
            }
        }
    },

    async shareStatsImage() {
        const canvas = document.getElementById('share-stats-canvas');
        if (!canvas) return;

        try {
            if (typeof canvas.toBlob === 'function') {
                canvas.toBlob(async (blob) => {
                    if (!blob) return;
                    let file = null;
                    try {
                        if (typeof File !== 'undefined') {
                            file = new File([blob], 'statistieken.png', { type: 'image/png' });
                        }
                    } catch (fe) {}

                    if (file && typeof navigator !== 'undefined' && typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
                        await navigator.share({ files: [file], title: 'Mijn Fitness Statistieken' });
                        return;
                    }
                    if (typeof navigator !== 'undefined' && navigator.clipboard && typeof ClipboardItem !== 'undefined') {
                        try {
                            await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
                            if (this.showToast) this.showToast('Afbeelding gekopieerd naar klembord!', 'success');
                            return;
                        } catch (ce) {}
                    }
                    this.downloadStatsImage();
                });
            } else {
                this.downloadStatsImage();
            }
        } catch (e) {
            if (e && e.name === 'AbortError') return;
            this.downloadStatsImage();
        }
    },

    validateBackup(data) {
        if (!data || !Array.isArray(data.plans) || !Array.isArray(data.logs)) {
            throw new Error("Ongeldig backup-bestand. Verwacht 'plans' en 'logs'.");
        }
        return { plans: data.plans, logs: data.logs };
    },

    handleRestoreFileSelect(e) {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (evt) => {
            try {
                this.backupToRestore = this.validateBackup(JSON.parse(evt.target.result));
                const summary = `Backup bevat ${this.backupToRestore.plans.length} schema('s) en ${this.backupToRestore.logs.length} gelogde sessie(s).`;
                document.getElementById('restore-summary').textContent = summary;
                document.getElementById('modal-restore').classList.remove('hidden');
            } catch (err) {
                this.showToast('Herstellen mislukt: ' + (err.message || 'ongeldige JSON.'), 'error');
            }
            // Reset zodat hetzelfde bestand later opnieuw gekozen kan worden
            e.target.value = '';
        };
        reader.readAsText(file);
    },

    hideRestoreModal() {
        this.backupToRestore = null;
        document.getElementById('modal-restore').classList.add('hidden');
    },

    confirmRestore() {
        if (!this.backupToRestore) return;
        store.restoreBackup(this.backupToRestore);
        // Met sync actief moet de backup de cloud-versie vervangen, niet ermee mergen
        if (typeof CloudSync !== 'undefined' && CloudSync.enabled) {
            CloudSync.overwriteRemote().catch(() => {});
        }
        this.hideRestoreModal();
        this.renderPlans();
        this.renderHome();
        this.renderProgress();
        this.renderAchievements();
        this.pushFriendStats();
        this.showToast('Backup succesvol hersteld!', 'success');
    },

    calculateMuscleGroupMaxes() {
        // Legacy wrapper: returns best single exercise per muscle group.
        // Used by progress/achievements views.
        const byGroup = this.calculateExerciseMaxesByMuscleGroup();
        const result = {};
        for (const mg in byGroup) {
            if (byGroup[mg].length > 0) {
                result[mg] = byGroup[mg][0]; // already sorted best-first
            }
        }
        return result;
    },

    calculateExerciseMaxesByMuscleGroup() {
        const groups = {}; // mg -> { exerciseName -> { exercise, maxKg, maxReps, estimated1RM } }
        if (!store || !store.logs) return groups;

        // Bibliotheek één keer opbouwen i.p.v. per log-oefening
        const libById = new Map();
        if (store.getExerciseLibrary) {
            for (const item of store.getExerciseLibrary()) {
                if (item && item.id && !libById.has(item.id)) libById.set(item.id, item);
            }
        }

        store.logs.forEach(log => {
            if (!log.exercises) return;
            log.exercises.forEach(ex => {
                if (!ex.details || ex.details.length === 0) return;
                
                const canonKey = this.getCanonicalExerciseKey ? this.getCanonicalExerciseKey(ex.name) : null;
                const libEx = canonKey ? (libById.get(canonKey) || null) : null;
                let mGroups = (ex.muscleGroups && Array.isArray(ex.muscleGroups) && ex.muscleGroups.length > 0)
                    ? ex.muscleGroups
                    : ((libEx && Array.isArray(libEx.muscleGroups) && libEx.muscleGroups.length > 0)
                        ? libEx.muscleGroups
                        : (this.guessMuscleGroupsFromName ? this.guessMuscleGroupsFromName(ex.name) : []));

                // Split old "X of Y" names into individual exercise names
                const exNames = String(ex.name || '').replace(/\s+/g, ' ').split(/ of /i).map(s => s.trim()).filter(Boolean);

                exNames.forEach(displayName => {
                    mGroups.forEach(rawMg => {
                        const mg = this.normalizeMuscleGroup ? this.normalizeMuscleGroup(rawMg) : String(rawMg).toLowerCase().trim();
                        if (!groups[mg]) groups[mg] = {};

                        const canonicalName = this.getCanonicalExerciseName ? this.getCanonicalExerciseName(displayName) : displayName;
                        const key = canonicalName || displayName;
                        if (!groups[mg][key]) {
                            groups[mg][key] = { exercise: key, maxKg: 0, maxReps: 0, estimated1RM: 0 };
                        }

                        ex.details.forEach(d => {
                            const weight = parseFloat(d.weight) || 0;
                            const reps = parseInt(d.reps, 10) || 0;
                            if (weight <= 0 && reps <= 0) return;

                            const est1RM = weight > 0 ? (reps === 1 ? weight : weight * (1 + reps / 30)) : 0;
                            const rounded1RM = Math.round(est1RM * 10) / 10;

                            const current = groups[mg][key];
                            const isNewBetter = (rounded1RM > current.estimated1RM) ||
                                (rounded1RM === current.estimated1RM && weight > current.maxKg) ||
                                (weight === 0 && current.maxKg === 0 && reps > current.maxReps);

                            if (isNewBetter) {
                                groups[mg][key] = {
                                    exercise: displayName,
                                    maxKg: weight,
                                    maxReps: reps,
                                    estimated1RM: rounded1RM,
                                    date: log.date,
                                    isPR: true
                                };
                            }
                        });
                    });
                });
            });
        });

        // Convert to arrays sorted by performance (1RM or maxReps) desc
        const result = {};
        for (const mg in groups) {
            result[mg] = Object.values(groups[mg]).sort((a, b) => {
                const scoreA = a.estimated1RM > 0 ? a.estimated1RM : a.maxReps;
                const scoreB = b.estimated1RM > 0 ? b.estimated1RM : b.maxReps;
                return scoreB - scoreA;
            });
        }
        return result;
    },

    // --- Variation helpers ---
    getExerciseVariations(exOrName) {
        if (!exOrName) return [];
        // Whitespace eerst samenvouwen zodat de separator-regex lineair is (CodeQL ReDoS)
        const VARIATION_SEP = / (?:of|or|\/) /i;
        if (typeof exOrName === 'string') {
            const norm = exOrName.replace(/\s+/g, ' ');
            if (VARIATION_SEP.test(norm)) {
                return norm.split(VARIATION_SEP).map(s => s.trim()).filter(Boolean);
            }
            return [];
        }
        // 1. Explicit choice variations set on exercise
        if (Array.isArray(exOrName.availableVariations) && exOrName.availableVariations.length > 1) {
            return exOrName.availableVariations;
        }
        // 2. Choice exercises defined with " of " or " or " in name (e.g. "Goblet Squat of Leg Press")
        const nameStr = String(exOrName.name || '').replace(/\s+/g, ' ');
        if (VARIATION_SEP.test(nameStr)) {
            const parts = nameStr.split(VARIATION_SEP).map(s => s.trim()).filter(Boolean);
            if (parts.length > 1) return parts;
        }
        return [];
    },

    getActiveExerciseName(ex) {
        if (!ex) return '';
        if (typeof ex === 'string') return ex.trim();
        if (ex.chosenVariation && String(ex.chosenVariation).trim() !== '') {
            return ex.chosenVariation.trim();
        }
        const variations = this.getExerciseVariations ? this.getExerciseVariations(ex) : [];
        if (variations && variations.length > 0) {
            return variations[0].trim();
        }
        return (ex.name || '').trim();
    },

    selectVariation(exIndex, variationName) {
        if (!this.activeWorkout || !this.activeWorkout.exercises || !this.activeWorkout.exercises[exIndex]) return;
        const ex = this.activeWorkout.exercises[exIndex];
        const variations = this.getExerciseVariations(ex);
        const currentVariation = ex.chosenVariation || (variations && variations.length > 0 ? variations[0] : ex.name);

        if (currentVariation === variationName && ex.chosenVariation === variationName) return;

        if (!ex.variationData) {
            ex.variationData = {};
        }

        // Save current variation state
        if (currentVariation) {
            ex.variationData[currentVariation] = {
                weights: Array.isArray(ex.weights) ? [...ex.weights] : [],
                actualReps: Array.isArray(ex.actualReps) ? [...ex.actualReps] : [],
                levels: Array.isArray(ex.levels) ? [...ex.levels] : [],
                setsCompleted: Array.isArray(ex.setsCompleted) ? [...ex.setsCompleted] : []
            };
        }

        ex.chosenVariation = variationName;

        // Restore or initialize new variation state
        if (ex.variationData[variationName]) {
            const saved = ex.variationData[variationName];
            ex.weights = [...saved.weights];
            ex.actualReps = [...saved.actualReps];
            ex.levels = [...saved.levels];
            ex.setsCompleted = [...saved.setsCompleted];
            if (saved.setsCompleted && saved.setsCompleted.length > 0) {
                ex.sets = saved.setsCompleted.length;
            }
        } else {
            const setCount = ex.sets || 1;
            ex.weights = Array(setCount).fill('');
            ex.actualReps = Array(setCount).fill('');
            ex.levels = Array(setCount).fill('');
            ex.setsCompleted = Array(setCount).fill(false);
        }

        store.saveActiveWorkoutState(this.activeWorkout);
        this.renderWorkoutExercises();
    },

    // Eigen statistieken naar Firestore, alleen als de logs sinds de vorige push
    // veranderd zijn. Wordt ook na verwijderen, restore en sync-merge aangeroepen,
    // zodat vrienden geen verwijderde of verouderde PR's blijven zien.
    pushFriendStats() {
        if (typeof FriendsManager === 'undefined' || !FriendsManager || typeof FriendsManager.pushStats !== 'function') return;
        if (!FriendsManager.user || FriendsManager.user.isAnonymous) return;
        const logs = (typeof store !== 'undefined' && Array.isArray(store.logs)) ? store.logs : [];
        const signature = logs.length + ':' + logs.map(l => (l && l.id) + '@' + ((l && l.updatedAt) || '')).join('|');
        if (signature === this._lastPushedStatsSignature) return;
        this._lastPushedStatsSignature = signature;
        Promise.resolve()
            .then(() => FriendsManager.pushStats())
            .catch(e => {
                this._lastPushedStatsSignature = null; // volgende keer opnieuw proberen
                console.warn('Friends pushStats fout:', e);
            });
    },

    toggleProfileWidget() {
        this.isProfileExpanded = !this.isProfileExpanded;
        this.renderFriends();
    },

    toggleAddFriendInput() {
        this.showAddFriendInput = !this.showAddFriendInput;
        this.renderFriends();
    },

    async handleSendFriendRequest() {
        const input = document.getElementById('input-friend-code');
        if (!input || !input.value.trim()) return;
        const code = input.value.trim();
        try {
            const name = await FriendsManager.sendFriendRequest(code);
            input.value = '';
            this.showAddFriendInput = false;
            this.showToast(`Vriendverzoek verstuurd naar ${name}!`, 'success');
            this.renderFriends();
        } catch (e) {
            this.showToast(e.message || "Fout bij versturen verzoek.", 'error');
        }
    },

    renderFriends() {
        const container = document.getElementById('friends-container');
        if (!container) return;

        if (typeof FriendsManager === 'undefined' || !FriendsManager.user || FriendsManager.user.isAnonymous) {
            container.innerHTML = `
                <div class="glass-panel text-center" style="padding:32px 20px;">
                    <div class="stat-icon-wrapper text-accent" style="margin:0 auto 16px auto; width:64px; height:64px; border-radius:50%; display:grid; place-items:center;">
                        <span class="material-icons-round" style="font-size:36px;">group</span>
                    </div>
                    <h2>Vrienden Statistieken</h2>
                    <p class="text-sm text-muted mt-2" style="max-width:320px; margin-left:auto; margin-right:auto;">
                        Log in met Google om je unieke vrienden-code te krijgen en elkaars max kg en reps per spiergroep te vergelijken.
                    </p>
                    <button class="btn-primary mt-6 w-full" onclick="FriendsManager.signIn()" style="display:inline-flex; align-items:center; justify-content:center; gap:8px;">
                        <span class="material-icons-round">login</span> Inloggen met Google
                    </button>
                </div>
            `;
            return;
        }

        const profile = FriendsManager.userProfile || {};
        const code = profile.friendCode || '...';
        const name = profile.displayName || FriendsManager.user.displayName || 'Sporter';
        const photo = FriendsManager.user.photoURL || '';

        // 1. Collapsible Profile & Friend Code Header
        let html = `
            <div class="glass-panel mb-4">
                <div style="display:flex; justify-content:space-between; align-items:center; cursor:pointer;" onclick="app.toggleProfileWidget()">
                    <div style="display:flex; align-items:center; gap:12px;">
                        ${photo ? `<img src="${this.escapeHTML(photo)}" style="width:38px; height:38px; border-radius:50%; object-fit:cover; border:2px solid var(--accent-color);">` : `<div style="width:38px; height:38px; border-radius:50%; background:var(--surface-light); display:grid; place-items:center; font-weight:700; color:var(--accent-color);">${this.escapeHTML(name.slice(0, 1).toUpperCase())}</div>`}
                        <div>
                            <div style="font-weight:600; font-size:0.95rem;">${this.escapeHTML(name)}</div>
                            <div class="text-sm text-muted" style="font-size:0.75rem;">Mijn profiel & code</div>
                        </div>
                    </div>
                    <div style="display:flex; align-items:center; gap:6px;">
                        <span class="material-icons-round text-muted" style="font-size:1.4rem;">${this.isProfileExpanded ? 'expand_less' : 'expand_more'}</span>
                    </div>
                </div>
                ${this.isProfileExpanded ? `
                    <div style="margin-top:12px; padding-top:12px; border-top:1px solid rgba(255,255,255,0.08);">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                            <div>
                                <div class="text-sm text-muted" style="font-size:0.75rem;">Jouw vrienden-code:</div>
                                <div style="color:var(--accent-color); font-family:monospace; font-weight:700; font-size:0.95rem; margin-top:2px;">${this.escapeHTML(code)}</div>
                            </div>
                            <button class="btn-secondary" style="padding:6px 12px; font-size:0.8rem;" onclick="navigator.clipboard.writeText(${this.jsArg(code)}); app.showToast('Vrienden-code gekopieerd!', 'success');" title="Kopieer code">
                                <span class="material-icons-round" style="font-size:1rem;">content_copy</span> Kopieer
                            </button>
                        </div>
                        <div style="display:flex; justify-content:flex-end;">
                            <button class="btn-secondary" style="padding:4px 10px; font-size:0.75rem; color:var(--text-muted);" onclick="FriendsManager.signOut()">
                                <span class="material-icons-round" style="font-size:0.9rem;">logout</span> Uitloggen
                            </button>
                        </div>
                    </div>
                ` : ''}
            </div>
        `;

        // 2. Pending Incoming Requests
        if (FriendsManager.requests && FriendsManager.requests.length > 0) {
            html += `
                <div class="glass-panel mb-4" style="border-left:4px solid var(--status-orange);">
                    <div style="font-weight:600; font-size:0.95rem; margin-bottom:8px; display:flex; align-items:center; gap:6px;">
                        <span class="material-icons-round text-accent" style="color:var(--status-orange);">person_add</span> Vriendverzoeken (${FriendsManager.requests.length})
                    </div>
                    <div class="flex-col gap-2">
                        ${FriendsManager.requests.map(req => `
                            <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(0,0,0,0.15); padding:10px 12px; border-radius:10px;">
                                <div style="font-weight:500;">${this.escapeHTML(req.fromName)}</div>
                                <div style="display:flex; gap:6px;">
                                    <button class="btn-primary" style="padding:4px 10px; font-size:0.8rem; background:var(--status-green);" onclick="FriendsManager.acceptFriendRequest(${this.jsArg(req.id)})">Accepteren</button>
                                    <button class="btn-secondary" style="padding:4px 10px; font-size:0.8rem;" onclick="FriendsManager.rejectFriendRequest(${this.jsArg(req.id)})">Weigeren</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        // 3. Friends List / Selector with Add Friend Pill
        const friends = FriendsManager.friends || [];
        html += `
            <div class="mb-4">
                <div class="text-sm text-muted mb-2" style="font-weight:500;">Kies een vriend om te vergelijken:</div>
                <div style="display:flex; gap:8px; overflow-x:auto; padding-bottom:4px; align-items:center;">
                    ${friends.map(f => {
                        const isSelected = f.uid === FriendsManager.selectedFriendUid && !this.showAddFriendInput;
                        const fName = f.displayName || 'Vriend';
                        return `
                            <button class="btn-secondary ${isSelected ? 'active-friend-pill' : ''}" style="padding:8px 14px; border-radius:99px; white-space:nowrap; display:flex; align-items:center; gap:6px; ${isSelected ? 'background:var(--accent-color); color:white; font-weight:600;' : ''}" onclick="FriendsManager.selectedFriendUid = ${this.jsArg(f.uid)}; app.showAddFriendInput = false; app.renderFriends();">
                                <span class="material-icons-round" style="font-size:1rem;">person</span> ${this.escapeHTML(fName)}
                            </button>
                        `;
                    }).join('')}
                    <button class="btn-secondary ${this.showAddFriendInput ? 'active-friend-pill' : ''}" style="padding:8px 12px; border-radius:99px; white-space:nowrap; display:flex; align-items:center; gap:4px; ${this.showAddFriendInput ? 'background:var(--accent-color); color:white; font-weight:600;' : 'border:1px dashed rgba(255,255,255,0.2);'}" onclick="app.toggleAddFriendInput()" title="Vriend toevoegen">
                        <span class="material-icons-round" style="font-size:1.1rem;">person_add</span>
                    </button>
                </div>
                ${this.showAddFriendInput ? `
                    <div class="glass-panel mt-3" style="padding:12px; border-left:3px solid var(--accent-color);">
                        <div style="font-weight:600; font-size:0.85rem; margin-bottom:8px;">Vriend Toevoegen</div>
                        <div style="display:flex; gap:8px;">
                            <input type="text" id="input-friend-code" class="input-field" placeholder="Voer vrienden-code in (bijv. GF-XXXX...)" style="flex:1; text-transform:uppercase; font-family:monospace; font-size:0.85rem;" onkeydown="if(event.key==='Enter'){event.preventDefault();app.handleSendFriendRequest();}">
                            <button class="btn-primary" style="padding:6px 14px; font-size:0.85rem; white-space:nowrap;" onclick="app.handleSendFriendRequest()">Verstuur</button>
                        </div>
                    </div>
                ` : ''}
            </div>
        `;

        if (friends.length === 0 && !this.showAddFriendInput) {
            html += `
                <div class="glass-panel text-center p-4 mb-4">
                    <p class="text-muted text-sm">Je hebt nog geen vrienden toegevoegd. Klik op het <span class="material-icons-round" style="font-size:1rem; vertical-align:-2px;">person_add</span> knopje hierboven of deel je vrienden-code om elkaars prestaties te vergelijken!</p>
                </div>
            `;
        } else if (friends.length > 0 && !this.showAddFriendInput) {
            // 4. Comparison View for Selected Friend
            const selectedFriend = friends.find(f => f.uid === FriendsManager.selectedFriendUid) || friends[0];
            if (selectedFriend) {
                html += this.renderFriendComparisonHtml(selectedFriend);
            }
        }

        container.innerHTML = html;
    },

    // --- VRIENDEN-VERGELIJKING ---
    // Vaste groepen in vaste volgorde; die volgorde bepaalt ook aan welke groep een
    // oefening wordt toegekend als hij in meerdere groepen voorkomt (geen dubbele kaarten)
    FRIEND_COMPARE_GROUPS: [
        { id: 'chest', name: 'Borst', icon: 'fitness_center' },
        { id: 'back', name: 'Rug', icon: 'rowing' },
        { id: 'legs', name: 'Benen', icon: 'directions_run' },
        { id: 'shoulders', name: 'Schouders', icon: 'accessibility_new' },
        { id: 'arms', name: 'Armen', icon: 'sports_handball' },
        { id: 'glutes', name: 'Billen', icon: 'airline_seat_recline_extra' },
        { id: 'core', name: 'Core', icon: 'grid_view' },
        { id: 'other', name: 'Overig', icon: 'more_horiz' }
    ],

    // Fijnere spiergroepen (biceps, quads, ...) vallen in de vergelijking onder hun
    // hoofdgroep; alles wat niet bekend is komt onder "Overig" in plaats van te verdwijnen
    friendCompareGroupFor(rawGroup) {
        const mg = String(rawGroup || '').toLowerCase().trim();
        const map = {
            biceps: 'arms', triceps: 'arms', forearms: 'arms',
            quads: 'legs', hamstrings: 'legs', calves: 'legs',
            abs: 'core', obliques: 'core',
            lats: 'back', traps: 'back',
            rear_shoulders: 'shoulders', delts: 'shoulders'
        };
        const mapped = map[mg] || mg;
        return this.FRIEND_COMPARE_GROUPS.some(g => g.id === mapped && g.id !== 'other') ? mapped : 'other';
    },

    // Epley met een plafond op 10 herhalingen: daarboven is de schatting niet meer
    // bruikbaar voor een vergelijking. Afgerond op hele kilo's.
    comparable1RM(stat) {
        if (!stat) return 0;
        const kg = parseFloat(stat.maxKg) || 0;
        const reps = parseInt(stat.maxReps, 10) || 0;
        if (kg <= 0) return 0;
        if (reps <= 1) return Math.round(kg);
        return Math.round(kg * (1 + Math.min(reps, 10) / 30));
    },

    // Pure opbouw van de vergelijking, los van HTML (testbaar).
    // Resultaat: { hasFriendStats, groups: [{ id, name, icon, latestTime, exercises: [...] }] }
    buildFriendComparison(myMaxesByGroup, friendMuscleGroups) {
        const hasData = s => !!s && ((parseFloat(s.maxKg) || 0) > 0 || (parseInt(s.maxReps, 10) || 0) > 0 || (parseFloat(s.estimated1RM) || 0) > 0);
        const canon = name => (name ? this.getCanonicalExerciseName(name) : '');
        const parseTime = d => (d ? ((this.parseLogDate ? this.parseLogDate(d) : new Date(d).getTime()) || 0) : 0);
        const score = s => (parseFloat(s.maxKg) || 0) > 0 ? this.comparable1RM(s) : (parseInt(s.maxReps, 10) || 0);
        const better = (a, b) => (!a ? b : (!b ? a : (score(b) > score(a) ? b : a)));

        // Beide kanten normaliseren naar Map<groepId, Map<canonName, beste stat>>
        const bucketize = (source, listOf) => {
            const out = new Map();
            Object.keys(source || {}).forEach(rawGroup => {
                const target = this.friendCompareGroupFor(rawGroup);
                const list = listOf(source[rawGroup]);
                if (!out.has(target)) out.set(target, new Map());
                const bucket = out.get(target);
                list.forEach(s => {
                    if (!hasData(s)) return;
                    const key = canon(s.exercise);
                    if (!key) return;
                    bucket.set(key, better(bucket.get(key), s));
                });
            });
            return out;
        };
        const mine = bucketize(myMaxesByGroup, v => (Array.isArray(v) ? v : []));
        const theirs = bucketize(friendMuscleGroups, v => {
            if (!v) return [];
            if (Array.isArray(v.exercises)) return v.exercises;
            if (Array.isArray(v)) return v;
            if (v.exercise) return [v]; // legacy: één object per groep
            return [];
        });

        // Beste stat per oefening over alle groepen heen: een oefening krijgt één kaart
        // (in de eerste groep waarin hij voorkomt), maar mag data uit een andere groep
        // van de tegenpartij niet verliezen
        const bestByName = buckets => {
            const out = new Map();
            buckets.forEach(bucket => bucket.forEach((s, name) => out.set(name, better(out.get(name), s))));
            return out;
        };
        const myByName = bestByName(mine);
        const frByName = bestByName(theirs);

        const seen = new Set();
        const groups = [];
        this.FRIEND_COMPARE_GROUPS.forEach(def => {
            const myBucket = mine.get(def.id) || new Map();
            const frBucket = theirs.get(def.id) || new Map();
            const names = [...new Set([...myBucket.keys(), ...frBucket.keys()])].filter(n => !seen.has(n));
            if (names.length === 0) return;
            names.forEach(n => seen.add(n));

            let latestTime = 0;
            const exercises = names.map(name => {
                const my = myByName.get(name) || null;
                const fr = frByName.get(name) || null;
                const myKg = my ? (parseFloat(my.maxKg) || 0) : 0;
                const fKg = fr ? (parseFloat(fr.maxKg) || 0) : 0;
                const myReps = my ? (parseInt(my.maxReps, 10) || 0) : 0;
                const fReps = fr ? (parseInt(fr.maxReps, 10) || 0) : 0;
                const my1RM = this.comparable1RM(my);
                const f1RM = this.comparable1RM(fr);
                const latest = Math.max(my ? parseTime(my.date) : 0, fr ? parseTime(fr.date) : 0);
                if (latest > latestTime) latestTime = latest;

                // Vergelijkingsmodus: alleen gelijksoortige prestaties tegen elkaar zetten
                let mode = 'single';
                let leader = null;
                let diff = 0;
                if (my && fr) {
                    if (myKg > 0 && fKg > 0) {
                        mode = 'weight';
                        diff = my1RM - f1RM;
                    } else if (myKg === 0 && fKg === 0) {
                        mode = 'reps';
                        diff = myReps - fReps;
                    } else {
                        mode = 'mixed'; // gewicht versus lichaamsgewicht is niet te vergelijken
                    }
                    if (mode !== 'mixed') leader = diff > 0 ? 'me' : (diff < 0 ? 'friend' : 'tie');
                }

                const myScore = my ? score(my) : 0;
                const fScore = fr ? score(fr) : 0;
                const total = myScore + fScore;
                let myPct = 50;
                if (mode !== 'mixed' && total > 0) myPct = Math.max(0, Math.min(100, Math.round((myScore / total) * 100)));

                return {
                    name, my, friend: fr, myKg, fKg, myReps, fReps, my1RM, f1RM,
                    mode, leader, diff: Math.abs(diff), matched: !!(my && fr), latest,
                    showBar: mode !== 'mixed' && total > 0, myPct, fPct: 100 - myPct
                };
            });

            // Nieuwste eerst, dan oefeningen met data bij beiden, dan alfabetisch
            exercises.sort((a, b) => {
                if (b.latest !== a.latest) return b.latest - a.latest;
                if (a.matched !== b.matched) return a.matched ? -1 : 1;
                return a.name.localeCompare(b.name);
            });

            groups.push({ id: def.id, name: def.name, icon: def.icon, latestTime, exercises });
        });

        // Groepen met de meest recente activiteit bovenaan; bij gelijke stand de vaste volgorde
        groups.sort((a, b) => b.latestTime - a.latestTime);

        return {
            hasFriendStats: !!friendMuscleGroups && Object.keys(friendMuscleGroups).length > 0,
            groups
        };
    },

    renderFriendComparisonHtml(selectedFriend) {
        const myMaxesByGroup = this.calculateExerciseMaxesByMuscleGroup();
        const friendMaxes = (selectedFriend.stats && selectedFriend.stats.muscleGroups) ? selectedFriend.stats.muscleGroups : {};
        const friendName = selectedFriend.displayName || 'Vriend';
        const comparison = this.buildFriendComparison(myMaxesByGroup, friendMaxes);

        // Versheid: de cijfers van een vriend zijn een momentopname van zijn laatste push
        let freshness = '';
        const lastUpdated = selectedFriend.stats && selectedFriend.stats.lastUpdated;
        if (lastUpdated) {
            const ms = new Date(lastUpdated).getTime();
            if (!isNaN(ms)) {
                const daysOld = (Date.now() - ms) / 86400000;
                freshness = `Bijgewerkt op ${this.formatShortDate(lastUpdated)}${daysOld > 30 ? ' (mogelijk verouderd)' : ''}`;
            }
        }

        let html = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                <div>
                    <h3 style="margin:0; text-transform:none; font-size:1.1rem; color:var(--text-primary);">Vergelijking met ${this.escapeHTML(friendName)}</h3>
                    ${freshness ? `<div class="text-sm text-muted friend-stats-freshness" style="font-size:0.72rem;">${this.escapeHTML(freshness)}</div>` : ''}
                </div>
                <button class="btn-secondary" style="padding:2px 8px; font-size:0.75rem; color:var(--status-red);" onclick="if(confirm('Weet je zeker dat je ' + ${this.jsArg(friendName)} + ' wilt verwijderen uit je vriendenlijst?')){ FriendsManager.removeFriend(${this.jsArg(selectedFriend.uid)}); }">Verwijder vriend</button>
            </div>
        `;

        if (!comparison.hasFriendStats) {
            html += `
                <div class="glass-panel text-center p-4 mb-4 friend-compare-empty">
                    <p class="text-muted text-sm">${this.escapeHTML(friendName)} heeft nog geen statistieken gedeeld. Die verschijnen hier zodra ${this.escapeHTML(friendName)} een sessie afrondt.</p>
                </div>
            `;
            return html;
        }
        if (comparison.groups.length === 0) {
            html += `
                <div class="glass-panel text-center p-4 mb-4 friend-compare-empty">
                    <p class="text-muted text-sm">Nog geen oefeningen met data om te vergelijken.</p>
                </div>
            `;
            return html;
        }

        const badge = (cls, text, extraStyle = '') => `<span class="status-badge ${cls}" style="padding:2px 8px; font-size:0.65rem; white-space:nowrap; ${extraStyle}">${text}</span>`;
        const neutralStyle = 'background:rgba(255,255,255,0.1); color:var(--text-primary);';

        comparison.groups.forEach(group => {
            html += `
                <div class="muscle-group-section">
                    <div class="muscle-group-header">
                        <span class="muscle-icon-wrap" style="width:20px; height:20px; display:inline-flex; align-items:center; justify-content:center; color:var(--accent-color);">${this.getMuscleIconHtml(group.id, 18)}</span>
                        ${group.name}
                        <span class="text-sm text-muted" style="font-weight:400;">(${group.exercises.length} oefening${group.exercises.length !== 1 ? 'en' : ''})</span>
                    </div>
            `;

            group.exercises.forEach(ex => {
                let leaderBadge = '';
                if (ex.mode === 'mixed') {
                    leaderBadge = badge('', 'Niet vergelijkbaar', neutralStyle);
                } else if (ex.mode === 'weight' || ex.mode === 'reps') {
                    const unit = ex.mode === 'weight' ? 'kg' : 'reps';
                    if (ex.leader === 'me') leaderBadge = badge('green', `+${ex.diff} ${unit}`);
                    else if (ex.leader === 'friend') leaderBadge = badge('orange', `-${ex.diff} ${unit}`);
                    else leaderBadge = badge('', 'Gelijk', neutralStyle);
                }

                const myDateStr = ex.my && ex.my.date ? this.formatShortDate(ex.my.date) : '';
                const fDateStr = ex.friend && ex.friend.date ? this.formatShortDate(ex.friend.date) : '';
                const side = (stat, kg, reps, oneRm, label, dateStr, accentStyle, valueStyle) => `
                    <div style="${accentStyle} padding:8px 10px; border-radius:6px;">
                        <div class="text-sm text-muted" style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:4px; font-size:0.65rem; font-weight:600;">
                            <span style="text-transform:uppercase;">${label}</span>
                            ${dateStr ? `<span style="font-weight:600; opacity:0.8; white-space:nowrap;">${this.escapeHTML(dateStr)}</span>` : ''}
                        </div>
                        ${stat ? `
                            <div style="font-size:1rem; font-weight:700; margin-top:2px;">${kg > 0 ? `${kg} kg` : 'Bodyweight'} <span class="text-sm font-normal text-muted">${reps > 0 ? `× ${reps}` : ''}</span></div>
                            <div style="${valueStyle} font-size:0.7rem; font-weight:600; margin-top:2px; font-family:monospace;">${kg > 0 ? `1RM: ±${oneRm} kg` : `Max: ${reps} reps`}</div>
                        ` : `<div class="text-sm text-muted" style="margin-top:4px;">Geen data</div>`}
                    </div>
                `;

                html += `
                    <div class="exercise-compare-card">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                            <div style="font-weight:600; font-size:0.9rem; color:var(--text-primary);">${this.escapeHTML(ex.name)}</div>
                            ${leaderBadge}
                        </div>
                        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                            ${side(ex.my, ex.myKg, ex.myReps, ex.my1RM, 'Jij', myDateStr, 'background:rgba(59, 130, 246, 0.06); border-left:3px solid var(--accent-color);', 'color:var(--accent-color);')}
                            ${side(ex.friend, ex.fKg, ex.fReps, ex.f1RM, this.escapeHTML(friendName), fDateStr, 'background:rgba(245, 158, 11, 0.06); border-left:3px solid var(--status-orange);', 'color:var(--status-orange);')}
                        </div>
                        ${ex.showBar ? `
                            <div class="compare-bar" role="img" aria-label="Jij ${ex.myPct} procent, ${this.escapeHTML(friendName)} ${ex.fPct} procent" style="background:rgba(255,255,255,0.05); height:4px; border-radius:2px; overflow:hidden; display:flex; margin-top:8px;">
                                <div style="width:${ex.myPct}%; background:var(--accent-color); transition:width 0.3s ease;"></div>
                                <div style="width:${ex.fPct}%; background:var(--status-orange); transition:width 0.3s ease;"></div>
                            </div>
                        ` : ''}
                    </div>
                `;
            });

            html += '</div>';
        });

        return html;
    },

    // =========================================================================
    // EXERCISE SUBSTITUTION & ADAPTATION METHODS
    // =========================================================================

    initSubstitutionEngine() {
        if (!this.substitutionEngine) {
            let EngineClass = (typeof SubstitutionEngine !== 'undefined') ? SubstitutionEngine : null;
            let list = (typeof EXERCISE_DATABASE !== 'undefined' && EXERCISE_DATABASE.exercises) ? EXERCISE_DATABASE.exercises : null;

            if (!EngineClass && typeof require !== 'undefined') {
                try {
                    const engineMod = require('./substitutionEngine');
                    EngineClass = engineMod.SubstitutionEngine || engineMod;
                } catch (e) {}
            }

            if (!list && typeof require !== 'undefined') {
                try {
                    const exMod = require('./exercises');
                    list = exMod.exercises || (exMod.EXERCISE_DATABASE && exMod.EXERCISE_DATABASE.exercises);
                } catch (e) {}
            }

            if (!list && typeof DEFAULT_EXERCISES !== 'undefined') {
                list = DEFAULT_EXERCISES;
            }

            if (EngineClass && list) {
                this.substitutionEngine = new EngineClass(list);
            }
        }
        return this.substitutionEngine;
    },

    subModalState: {
        targetExerciseName: '',
        targetExerciseId: '',
        exIndex: null,
        planId: null,
        sessionId: null,
        context: {
            location: 'any',
            maxAxialLoad: null,
            availableEquipment: null
        },
        mode: 'activeWorkout'
    },

    openSubstitutionModalForActiveWorkout(exIndex) {
        if (!this.activeWorkout || !this.activeWorkout.exercises || !this.activeWorkout.exercises[exIndex]) return;
        const ex = this.activeWorkout.exercises[exIndex];
        const exName = ex.chosenVariation || ex.name;

        this.subModalState = {
            targetExerciseName: exName,
            targetExerciseId: ex.id || ex.canonicalId || '',
            exIndex: exIndex,
            planId: this.activeWorkout.planId || null,
            sessionId: (this.activeWorkout.session && (this.activeWorkout.session.id || this.activeWorkout.session.sessionId)) || null,
            context: {
                location: 'any',
                maxAxialLoad: null,
                availableEquipment: null
            },
            mode: 'activeWorkout'
        };

        const savePlanLabel = document.getElementById('sub-modal-save-plan-label');
        if (savePlanLabel) savePlanLabel.style.display = this.activeWorkout.planId ? 'flex' : 'none';

        this.showSubstitutionModal();
    },

    openSubstitutionModalForPlan(planId, sessionId, exIndex) {
        const plan = store.plans.find(p => p.id === planId);
        if (!plan || !plan.sessions) return;
        const session = plan.sessions.find(s => (s.id || s.sessionId) === sessionId);
        if (!session || !session.exercises || !session.exercises[exIndex]) return;
        const ex = session.exercises[exIndex];

        this.subModalState = {
            targetExerciseName: ex.name,
            targetExerciseId: ex.id || '',
            exIndex: exIndex,
            planId: planId,
            sessionId: sessionId,
            context: {
                location: 'any',
                maxAxialLoad: null,
                availableEquipment: null
            },
            mode: 'plan'
        };

        const savePlanLabel = document.getElementById('sub-modal-save-plan-label');
        if (savePlanLabel) savePlanLabel.style.display = 'none';

        this.showSubstitutionModal();
    },

    showSubstitutionModal() {
        this.initSubstitutionEngine();
        const modal = document.getElementById('modal-substitute-exercise');
        if (!modal) return;

        const targetTitle = document.getElementById('sub-modal-target-name');
        if (targetTitle) targetTitle.textContent = this.subModalState.targetExerciseName;

        const targetMeta = document.getElementById('sub-modal-target-meta');
        if (targetMeta) {
            const exObj = this.substitutionEngine ? this.substitutionEngine.getExercise(this.subModalState.targetExerciseName) : null;
            if (exObj) {
                targetMeta.innerHTML = `
                    <span class="sub-tag" style="background:rgba(59,130,246,0.2); color:#60a5fa;">${this.escapeHTML(exObj.category)}</span>
                    <span class="sub-tag">${this.escapeHTML(exObj.movement_pattern)}</span>
                    <span class="sub-tag">${this.escapeHTML(exObj.type)}</span>
                    <span class="sub-tag">Axiaal: ${this.escapeHTML(exObj.axial_load)}</span>
                `;
            } else {
                targetMeta.innerHTML = '';
            }
        }

        const searchInput = document.getElementById('sub-modal-search');
        if (searchInput) searchInput.value = '';

        this.updateSubFilterChipUI();
        this.renderSubstitutionModalResults();

        modal.classList.remove('hidden');
    },

    hideSubstitutionModal() {
        const modal = document.getElementById('modal-substitute-exercise');
        if (modal) modal.classList.add('hidden');
    },

    toggleSubFilter(filterType) {
        if (filterType === 'location') {
            const cur = this.subModalState.context.location;
            this.subModalState.context.location = (cur === 'home') ? 'any' : 'home';
        } else if (filterType === 'axial') {
            const cur = this.subModalState.context.maxAxialLoad;
            this.subModalState.context.maxAxialLoad = (cur === 'Laag') ? null : 'Laag';
        } else if (filterType === 'equipment') {
            const cur = this.subModalState.context.availableEquipment;
            if (!cur) {
                this.subModalState.context.availableEquipment = ['dumbbell', 'bench', 'bodyweight'];
            } else if (cur.includes('dumbbell')) {
                this.subModalState.context.availableEquipment = ['bodyweight'];
            } else {
                this.subModalState.context.availableEquipment = null;
            }
        }

        this.updateSubFilterChipUI();
        this.renderSubstitutionModalResults();
    },

    updateSubFilterChipUI() {
        const locChip = document.getElementById('sub-chip-location');
        const locText = document.getElementById('sub-chip-location-text');
        const axialChip = document.getElementById('sub-chip-axial');
        const equipChip = document.getElementById('sub-chip-equipment');
        const equipText = document.getElementById('sub-chip-equipment-text');

        if (locChip && locText) {
            const isHome = this.subModalState.context.location === 'home';
            locChip.classList.toggle('active', isHome);
            locText.textContent = isHome ? 'Alleen Thuis' : 'Alle Locaties';
        }

        if (axialChip) {
            const isAxial = this.subModalState.context.maxAxialLoad !== null;
            axialChip.classList.toggle('active', isAxial);
        }

        if (equipChip && equipText) {
            const eq = this.subModalState.context.availableEquipment;
            if (!eq) {
                equipChip.classList.remove('active');
                equipText.textContent = 'Materiaal: Alle';
            } else if (eq.includes('dumbbell')) {
                equipChip.classList.add('active');
                equipText.textContent = 'Dumbbells / Bank';
            } else {
                equipChip.classList.add('active');
                equipText.textContent = 'Alleen Bodyweight';
            }
        }
    },

    renderSubstitutionModalResults() {
        const container = document.getElementById('sub-modal-results-list');
        if (!container) return;

        this.initSubstitutionEngine();
        const searchInput = document.getElementById('sub-modal-search');
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

        const targetName = this.subModalState.targetExerciseName;
        const context = { ...this.subModalState.context };

        let items = [];

        if (query) {
            const allMatches = (this.substitutionEngine && this.substitutionEngine.exercises) ? Array.from(this.substitutionEngine.exercises.values()) : [];
            const filtered = allMatches.filter(ex => {
                const nameMatch = ex.name.toLowerCase().includes(query) || (ex.aliases || []).some(a => a.toLowerCase().includes(query));
                const muscleMatch = (ex.primary_muscles || []).some(m => m.toLowerCase().includes(query));
                const patternMatch = (ex.movement_pattern || '').toLowerCase().includes(query);
                return nameMatch || muscleMatch || patternMatch;
            });

            items = filtered.slice(0, 10).map(ex => ({
                exercise: ex,
                score: 100,
                matchReasons: ['Zoekresultaat']
            }));
        } else if (this.substitutionEngine) {
            items = this.substitutionEngine.getSubstitutes(targetName, context, 8);
        }

        if (items.length === 0) {
            container.innerHTML = `
                <div style="text-align:center; padding:24px 12px; color:var(--text-muted);">
                    <span class="material-icons-round" style="font-size:2rem; opacity:0.5; margin-bottom:6px;">search_off</span>
                    <p class="text-sm">Geen passende alternatieven gevonden voor deze filters.</p>
                    <button class="btn-secondary mt-2" style="font-size:0.8rem; padding:4px 10px;" onclick="app.subModalState.context={location:'any',maxAxialLoad:null,availableEquipment:null}; app.updateSubFilterChipUI(); app.renderSubstitutionModalResults();">Reset Filters</button>
                </div>
            `;
            return;
        }

        container.innerHTML = items.map(item => {
            const ex = item.exercise;
            const safeId = this.escapeHTML(ex.id);
            const safeName = this.escapeHTML(ex.name);
            const reasonsHtml = (item.matchReasons || []).slice(0, 2).map(r => `
                <div class="sub-reason-item">
                    <span class="material-icons-round" style="font-size:0.85rem; color:#60a5fa;">check_circle</span>
                    <span>${this.escapeHTML(r)}</span>
                </div>
            `).join('');

            return `
                <div class="sub-card">
                    <div class="sub-card-header">
                        <div style="flex:1; min-width:0;">
                            <div class="sub-card-title">${safeName}</div>
                            <div class="sub-tags mt-1">
                                <span class="sub-tag" style="background:rgba(59,130,246,0.15); color:#60a5fa;">${this.escapeHTML(ex.movement_pattern)}</span>
                                <span class="sub-tag">${this.escapeHTML(ex.type)}</span>
                                <span class="sub-tag">Axiaal: ${this.escapeHTML(ex.axial_load)}</span>
                                ${ex.is_home_friendly ? '<span class="sub-tag" style="background:rgba(16,185,129,0.15); color:#34d399;">🏠 Thuis</span>' : ''}
                            </div>
                        </div>
                        <button class="btn-primary" style="padding:5px 12px; font-size:0.8rem; flex-shrink:0;" onclick="app.applySubstitution(${this.jsArg(ex.id)})">
                            Kies
                        </button>
                    </div>
                    ${reasonsHtml ? `<div class="sub-reasons mt-1">${reasonsHtml}</div>` : ''}
                </div>
            `;
        }).join('');
    },

    applySubstitution(newExerciseId) {
        this.initSubstitutionEngine();
        const newEx = this.substitutionEngine ? this.substitutionEngine.getExercise(newExerciseId) : null;
        if (!newEx) return;

        const oldName = this.subModalState.targetExerciseName;
        const newName = newEx.name;
        const resolvedMetrics = this.resolveExerciseMetrics(newName, newEx);

        const applyMetricsToExercise = (target) => {
            target.exerciseType = resolvedMetrics.exerciseType;
            target.trackMetrics = [...resolvedMetrics.trackMetrics];
            if (resolvedMetrics.exerciseType !== 'duration') {
                delete target.durationSeconds;
                delete target.durationSecondsMin;
                delete target.durationSecondsMax;
                delete target.durationText;
                delete target.duration;
            }
        };

        if (this.subModalState.mode === 'activeWorkout') {
            const exIndex = this.subModalState.exIndex;
            if (this.activeWorkout && this.activeWorkout.exercises && this.activeWorkout.exercises[exIndex]) {
                const ex = this.activeWorkout.exercises[exIndex];
                if (!ex.originalName) ex.originalName = ex.name;
                ex.name = newName;
                ex.chosenVariation = newName;
                ex.id = newEx.id;
                ex.category = newEx.type.toLowerCase();
                ex.movementPattern = newEx.movement_pattern;
                ex.muscleGroups = (newEx.primary_muscles || []).map(m => m.toLowerCase());
                applyMetricsToExercise(ex);

                const setCount = ex.sets || 1;
                if (!ex.setsCompleted || !ex.setsCompleted.some(Boolean)) {
                    ex.weights = Array(setCount).fill('');
                    ex.actualReps = Array(setCount).fill('');
                    ex.levels = Array(setCount).fill('');
                    ex.setsCompleted = Array(setCount).fill(false);
                } else {
                    for (let i = 0; i < setCount; i++) {
                        if (!ex.setsCompleted[i]) {
                            if (ex.weights) ex.weights[i] = '';
                            if (ex.actualReps) ex.actualReps[i] = '';
                            if (ex.levels) ex.levels[i] = '';
                        }
                    }
                }

                const saveToPlanCheckbox = document.getElementById('sub-modal-save-to-plan');
                if (saveToPlanCheckbox && saveToPlanCheckbox.checked && this.subModalState.planId && this.subModalState.sessionId) {
                    const plan = store.plans.find(p => p.id === this.subModalState.planId);
                    if (plan && plan.sessions) {
                        const session = plan.sessions.find(s => (s.id || s.sessionId) === this.subModalState.sessionId);
                        if (session && session.exercises && session.exercises[exIndex]) {
                            session.exercises[exIndex].name = newName;
                            session.exercises[exIndex].id = newEx.id;
                            applyMetricsToExercise(session.exercises[exIndex]);
                            store.touchPlan(plan); store.savePlans();
                        }
                    }
                }

                store.saveActiveWorkoutState(this.activeWorkout);
                this.renderWorkoutExercises();
                this.showToast(`🔄 Oefening vervangen door ${newName}`);
            }
        } else if (this.subModalState.mode === 'plan') {
            const { planId, sessionId, exIndex } = this.subModalState;
            const plan = store.plans.find(p => p.id === planId);
            if (plan && plan.sessions) {
                const session = plan.sessions.find(s => (s.id || s.sessionId) === sessionId);
                if (session && session.exercises && session.exercises[exIndex]) {
                    session.exercises[exIndex].name = newName;
                    session.exercises[exIndex].id = newEx.id;
                    applyMetricsToExercise(session.exercises[exIndex]);
                    store.touchPlan(plan); store.savePlans();
                    this.renderPlans();
                    this.showToast(`🔄 ${oldName} permanent vervangen door ${newName} in ${session.name}`);
                }
            }
        }

        this.hideSubstitutionModal();
    },

    quickConvertAndStartSession(mode) {
        this.initSubstitutionEngine();
        const activePlan = store.getActivePlan();
        const sessionSelect = document.getElementById('home-session-select');
        const chosenVal = sessionSelect ? sessionSelect.value : null;

        if (!activePlan || !activePlan.sessions) return;
        const baseSession = activePlan.sessions.find(s => (s.id || s.sessionId) === chosenVal) || activePlan.sessions[0];
        if (!baseSession) return;

        const convertedSession = JSON.parse(JSON.stringify(baseSession));
        let convertedCount = 0;

        const context = (mode === 'home') 
            ? { location: 'home', availableEquipment: ['dumbbell', 'bench', 'bodyweight'] }
            : { location: 'gym', maxAxialLoad: 'Laag' };

        convertedSession.exercises = (convertedSession.exercises || []).map(ex => {
            const exObj = this.substitutionEngine ? this.substitutionEngine.getExercise(ex.name) : null;
            let shouldReplace = false;

            if (mode === 'home') {
                if (exObj && exObj.is_home_friendly === false) shouldReplace = true;
            } else if (mode === 'axial') {
                if (exObj && (exObj.axial_load === 'Hoog' || exObj.axial_load === 'Gemiddeld')) shouldReplace = true;
            }

            if (shouldReplace && this.substitutionEngine) {
                const subs = this.substitutionEngine.getSubstitutes(ex.name, context, 1);
                if (subs.length > 0) {
                    convertedCount++;
                    const topSub = subs[0].exercise;
                    const resolvedMetrics = this.resolveExerciseMetrics(topSub.name, topSub);
                    const nextEx = {
                        ...ex,
                        name: topSub.name,
                        chosenVariation: topSub.name,
                        id: topSub.id,
                        category: topSub.type.toLowerCase(),
                        exerciseType: resolvedMetrics.exerciseType,
                        trackMetrics: [...resolvedMetrics.trackMetrics],
                        notes: [`Aangepast voor ${mode === 'home' ? 'thuis workout' : 'rugontlasting'} (${ex.name} ➔ ${topSub.name})`]
                    };
                    if (resolvedMetrics.exerciseType !== 'duration') {
                        delete nextEx.durationSeconds;
                        delete nextEx.durationSecondsMin;
                        delete nextEx.durationSecondsMax;
                        delete nextEx.durationText;
                        delete nextEx.duration;
                    }
                    return nextEx;
                }
            }
            return ex;
        });

        const label = mode === 'home' ? '🏠 Thuis-workout' : '🛡️ Rugsparende workout';
        convertedSession.name = `${baseSession.name} (${label})`;

        this.startWorkout(convertedSession, activePlan);
        this.showToast(`${label} gestart! (${convertedCount} oefeningen aangepast)`);
    },

    getQuickAlternativesForExercise(ex) {
        if (!ex) return [];
        this.initSubstitutionEngine();

        const activeName = (ex.chosenVariation || ex.name || '').trim();
        const baseName = (ex.name || '').trim();
        const variations = this.getExerciseVariations ? this.getExerciseVariations(ex) : [];

        // Helper to normalize strings for comparison (lowercase, remove punctuation, strip trailing plural 's')
        const normKey = s => {
            const raw = typeof normalizeExerciseName === 'function' ? normalizeExerciseName(s) : String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
            return raw.replace(/s$/, '');
        };

        const excludeKeys = new Set();

        const addExclude = s => {
            if (!s || typeof s !== 'string') return;
            const clean = s.trim().toLowerCase();
            if (clean) {
                excludeKeys.add(clean);
                excludeKeys.add(clean.replace(/s$/, ''));
                excludeKeys.add(normKey(clean));
            }
            if (this.substitutionEngine) {
                const dbEx = this.substitutionEngine.getExercise(s);
                if (dbEx) {
                    excludeKeys.add(dbEx.id.toLowerCase());
                    excludeKeys.add(dbEx.name.toLowerCase());
                    excludeKeys.add(normKey(dbEx.id));
                    excludeKeys.add(normKey(dbEx.name));
                }
            }
        };

        addExclude(activeName);
        addExclude(baseName);
        variations.forEach(v => addExclude(v));

        baseName.replace(/\s+/g, ' ').split(/ (?:of|or|\/) /i).forEach(p => addExclude(p));
        activeName.replace(/\s+/g, ' ').split(/ (?:of|or|\/) /i).forEach(p => addExclude(p));

        const resultList = [];
        const seenCanonicalKeys = new Set();

        const isExcludedOrSeen = (id, name) => {
            const idKey = (id || '').toLowerCase().trim();
            const nameKey = (name || '').toLowerCase().trim();
            const nKey = normKey(name);
            const nIdKey = normKey(id);

            if (excludeKeys.has(idKey) || excludeKeys.has(nameKey) || excludeKeys.has(nKey) || excludeKeys.has(nIdKey)) {
                return true;
            }
            if (seenCanonicalKeys.has(idKey) || seenCanonicalKeys.has(nameKey) || seenCanonicalKeys.has(nKey) || seenCanonicalKeys.has(nIdKey)) {
                return true;
            }
            return false;
        };

        const addAlternative = (id, name, badge) => {
            if (!name || isExcludedOrSeen(id, name)) return;

            const idKey = (id || '').toLowerCase().trim();
            const nameKey = (name || '').toLowerCase().trim();
            const nKey = normKey(name);
            const nIdKey = normKey(id);

            seenCanonicalKeys.add(idKey);
            seenCanonicalKeys.add(nameKey);
            seenCanonicalKeys.add(nKey);
            seenCanonicalKeys.add(nIdKey);

            resultList.push({ id: id || name, name, badge });
        };

        // 1. Curated explicit alternatives from exercise schema/definition
        const rawExplicit = (ex.alternatives && ex.alternatives.length > 0) 
            ? ex.alternatives 
            : (ex.optionalAlternatives || []);

        for (const alt of rawExplicit) {
            if (!alt || typeof alt !== 'string') continue;
            const clean = alt.trim();
            const dbEx = this.substitutionEngine ? this.substitutionEngine.getExercise(clean) : null;
            const finalId = dbEx ? dbEx.id : clean;
            const finalName = dbEx ? dbEx.name : clean;
            const finalBadge = dbEx ? (dbEx.type || dbEx.movement_pattern || '') : '';

            addAlternative(finalId, finalName, finalBadge);
            if (resultList.length >= 4) break;
        }

        // 2. Supplement from SubstitutionEngine if fewer than 4 alternatives
        if (resultList.length < 4 && this.substitutionEngine) {
            const engineSubs = this.substitutionEngine.getSubstitutes(activeName, {}, 8);
            for (const sub of engineSubs) {
                const subEx = sub.exercise;
                addAlternative(subEx.id, subEx.name, subEx.type || subEx.movement_pattern || '');
                if (resultList.length >= 4) break;
            }
        }

        return resultList;
    },

    quickSwapActiveExercise(exIndex, newExerciseIdOrName) {
        if (!this.activeWorkout || !this.activeWorkout.exercises) return;
        const exercises = this.activeWorkout.exercises;
        const validatedExIndex = typeof exIndex === 'number'
            ? exIndex
            : (typeof exIndex === 'string' && /^(0|[1-9]\d*)$/.test(exIndex) ? Number(exIndex) : NaN);
        if (!Number.isInteger(validatedExIndex) || validatedExIndex < 0 ||
            validatedExIndex >= exercises.length ||
            !Object.prototype.hasOwnProperty.call(exercises, validatedExIndex)) return;
        if (this.openSubDrawers) this.openSubDrawers.delete(exIndex);
        this.initSubstitutionEngine();

        const ex = exercises[validatedExIndex];

        let targetName = newExerciseIdOrName;
        let targetId = newExerciseIdOrName;
        let targetPattern = '';
        let targetCategory = '';
        let targetMuscles = [];
        let dbEx = null;

        if (this.substitutionEngine) {
            dbEx = this.substitutionEngine.getExercise(newExerciseIdOrName);
            if (dbEx) {
                targetName = dbEx.name;
                targetId = dbEx.id;
                targetPattern = dbEx.movement_pattern;
                targetCategory = (dbEx.type || '').toLowerCase();
                targetMuscles = (dbEx.primary_muscles || []).map(m => m.toLowerCase());
            }
        }

        const resolvedMetrics = this.resolveExerciseMetrics(targetName, dbEx);

        if (!ex.originalName) ex.originalName = ex.name;
        ex.name = targetName;
        ex.chosenVariation = targetName;
        ex.id = targetId;
        if (targetPattern) ex.movementPattern = targetPattern;
        if (targetCategory) ex.category = targetCategory;
        if (targetMuscles.length > 0) ex.muscleGroups = targetMuscles;
        ex.exerciseType = resolvedMetrics.exerciseType;
        ex.trackMetrics = [...resolvedMetrics.trackMetrics];
        if (resolvedMetrics.exerciseType !== 'duration') {
            delete ex.durationSeconds;
            delete ex.durationSecondsMin;
            delete ex.durationSecondsMax;
            delete ex.durationText;
            delete ex.duration;
        }

        const setCount = ex.sets || 1;
        if (!ex.setsCompleted || !ex.setsCompleted.some(Boolean)) {
            ex.weights = Array(setCount).fill('');
            ex.actualReps = Array(setCount).fill('');
            ex.levels = Array(setCount).fill('');
            ex.setsCompleted = Array(setCount).fill(false);
        } else {
            for (let i = 0; i < setCount; i++) {
                if (!ex.setsCompleted[i]) {
                    if (ex.weights) ex.weights[i] = '';
                    if (ex.actualReps) ex.actualReps[i] = '';
                    if (ex.levels) ex.levels[i] = '';
                }
            }
        }

        store.saveActiveWorkoutState(this.activeWorkout);
        this.renderWorkoutExercises();
        this.showToast(`🔄 Gewisseld naar ${targetName}`);
    }
};

// Ensure we don't crash when running in a Node/test environment
if (typeof window !== 'undefined' && typeof document !== 'undefined' && !(typeof process !== 'undefined' && process.env && process.env.JEST_WORKER_ID)) {
    const importInput = document.getElementById('import-file');
    if (importInput && importInput.addEventListener) {
        importInput.addEventListener('change', (e) => app.handleFileSelect(e));
    }
    const restoreInput = document.getElementById('restore-file');
    if (restoreInput && restoreInput.addEventListener) {
        restoreInput.addEventListener('change', (e) => app.handleRestoreFileSelect(e));
    }

    if (document.readyState === 'loading' && document.addEventListener) {
        document.addEventListener('DOMContentLoaded', () => app.init());
    } else {
        app.init();
    }
}

if (typeof window !== 'undefined') window.app = app;
if (typeof global !== 'undefined') global.app = app;

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { DataStore, app, store, html, rawHtml, PRESET_PLANS, DEFAULT_EXERCISES, COLOR_PALETTES, hasConflictingExerciseModality, normalizeExerciseName };
}
