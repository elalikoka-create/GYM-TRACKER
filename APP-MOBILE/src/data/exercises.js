export const EXERCISES = {
  Chest: [
    { n:'Bench Press', eq:'Barbell', s:4, r:'8-10', t:'90s', d:'intermediate', em:'🏋️', desc:'Développement des pectoraux.', steps:['Allongez-vous sur le banc','Saisissez la barre','Descendez à la poitrine','Poussez vers le haut','Omoplates serrées'] },
    { n:'Incline DB Press', eq:'Dumbbell', s:4, r:'10', t:'75s', d:'intermediate', em:'💪', desc:'Partie supérieure des pecs.', steps:['Banc à 30-45°','Haltère chaque main','Pressez vers le haut','Descendez lentement','Sentez étirement'] },
    { n:'Cable Fly', eq:'Cable', s:3, r:'12', t:'60s', d:'beginner', em:'🔄', desc:'Isolation pectoraux.', steps:['Câbles hauteur épaule','Poignée chaque main','Avancez un pas','Arc de cercle','Revenez lentement'] },
  ],
  Back: [
    { n:'Deadlift', eq:'Barbell', s:3, r:'5', t:'120s', d:'advanced', em:'💀', desc:'Chaîne postérieure complète.', steps:['Pieds largeur hanches','Dos droit','Saisissez barre','Poussez jambes','Déroulez dos'] },
    { n:'Pull-ups', eq:'Bodyweight', s:4, r:'6-8', t:'90s', d:'intermediate', em:'⬆️', desc:'Grand dorsal et biceps.', steps:['Prise pronation large','Bras tendus','Tirez menton au-dessus','Descendez contrôle','Pas de balancement'] },
    { n:'Barbell Row', eq:'Barbell', s:4, r:'8', t:'90s', d:'intermediate', em:'↕️', desc:'Épaisseur du dos.', steps:['Pieds largeur épaules','Buste 45°','Saisissez barre','Tirez vers ventre','Serrez omoplates'] },
  ],
  Legs: [
    { n:'Squat', eq:'Barbell', s:4, r:'8-10', t:'120s', d:'intermediate', em:'🏋️', desc:'Roi des exercices jambes.', steps:['Barre sur trapèzes','Pieds largeur épaules','Descendez dos droit','Genoux axe pieds','Poussez talons'] },
    { n:'Leg Press', eq:'Machine', s:4, r:'10', t:'90s', d:'beginner', em:'⬆️', desc:'Quadriceps avec support.', steps:['Siège à 90°','Pieds largeur hanches','Sécurité déverrouillée','Descendez 90°','Poussez'] },
    { n:'Romanian DL', eq:'Barbell', s:3, r:'10', t:'90s', d:'intermediate', em:'🔄', desc:'Ischio-jambiers.', steps:['Debout barre devant','Hanches arrière','Descendez long jambes','Sentez étirement','Contractez fessiers'] },
  ],
  Arms: [
    { n:'Barbell Curl', eq:'Barbell', s:3, r:'10', t:'60s', d:'beginner', em:'💪', desc:'Base pour biceps.', steps:['Prise supination','Coudes au corps','Fléchissez épaules','Contractez haut','Descendez contrôle'] },
    { n:'Tricep Pushdown', eq:'Cable', s:3, r:'12', t:'45s', d:'beginner', em:'⬇️', desc:'Isolation triceps.', steps:['Prise pronation','Coudes collés','Étendez bas','Contractez triceps','Remontez contrôle'] },
  ],
  Shoulders: [
    { n:'Military Press', eq:'Barbell', s:4, r:'8', t:'90s', d:'intermediate', em:'🏋️', desc:'Roi des épaules.', steps:['Barre clavicule','Prise large','Poussez haut','Core contracté','Descendez contrôle'] },
    { n:'Lateral Raise', eq:'Dumbbell', s:3, r:'15', t:'45s', d:'beginner', em:'↔️', desc:'Deltoïde latéral.', steps:['Haltères long corps','Levez côtés','Hauteur épaule','Rotation interne','Contrôlez descente'] },
  ],
  Abs: [
    { n:'Plank', eq:'Bodyweight', s:3, r:'60s', t:'45s', d:'beginner', em:'➖', desc:'Core isométrique.', steps:['Avant-bras et pieds','Corps aligné','Contractez abdos','Dos plat','Respirez'] },
    { n:'Crunches', eq:'Bodyweight', s:3, r:'20', t:'30s', d:'beginner', em:'🔄', desc:'Abdominaux base.', steps:['Allongé genoux fléchis','Mains derrière tête','Soulevez épaules','Contractez abdos','Descendez'] },
  ],
  Glutes: [
    { n:'Hip Thrust', eq:'Barbell', s:4, r:'10', t:'90s', d:'intermediate', em:'⬆️', desc:'Plus efficace fessiers.', steps:['Dos sur banc','Barre hanches','Poussez haut','Contractez fessiers','Descendez'] },
  ],
  Calves: [
    { n:'Standing Calf Raise', eq:'Machine', s:4, r:'15', t:'45s', d:'beginner', em:'⬆️', desc:'Base pour mollets.', steps:['Avant pied plateforme','Descendez talon','Montez pointe','Contractez haut','Descendez'] },
  ],
};

export const MUSCLES = ['Chest','Back','Legs','Arms','Shoulders','Abs','Glutes','Calves'];
