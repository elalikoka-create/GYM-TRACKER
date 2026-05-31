import { useState } from 'react'

const EXERCISES = {
  Chest: [
    { n:'Bench Press', eq:'Barbell · Compound', s:4, r:'8-10', t:'90s', d:'intermediate', em:'🏋️',
      desc:'Exercice fondamental pour le développement des pectoraux.',
      steps:['Allongez-vous sur le banc, pieds à plat au sol','Saisissez la barre légèrement plus large que les épaules','Descendez la barre jusqu\'à effleurer la poitrine','Poussez vers le haut en expirant','Gardez les omoplates serrées'] },
    { n:'Incline DB Press', eq:'Dumbbell · Compound', s:4, r:'10', t:'75s', d:'intermediate', em:'💪',
      desc:'Cible la partie supérieure des pectoraux.',
      steps:['Réglez le banc à 30-45 degrés','Tenez un haltère dans chaque main','Pressez vers le haut','Descendez lentement sous contrôle','Sentez l\'étirement'] },
    { n:'Cable Fly', eq:'Cable · Isolation', s:3, r:'12', t:'60s', d:'beginner', em:'🔄',
      desc:'Isolation parfaite des pectoraux avec tension constante.',
      steps:['Réglez les câbles à hauteur d\'épaule','Tenez une poignée dans chaque main','Avancez d\'un pas','Rejoignez les mains en arc de cercle','Revenez lentement'] },
    { n:'Push-ups', eq:'Bodyweight', s:3, r:'15', t:'45s', d:'beginner', em:'⬆️',
      desc:'Exercice au poids de corps pour les pectoraux.',
      steps:['Mains légèrement plus larges que les épaules','Corps aligné tête aux talons','Descendez jusqu\'à effleurer le sol','Poussez vers le haut','Gardez le core contracté'] },
    { n:'Dips', eq:'Bodyweight · Compound', s:3, r:'10', t:'60s', d:'intermediate', em:'⬇️',
      desc:'Cible la partie inférieure des pectoraux et les triceps.',
      steps:['Montez sur les barres parallèles','Inclinez le buste vers l\'avant','Descendez à 90 degrés','Poussez vers le haut','Contrôlez la descente'] },
  ],
  Back: [
    { n:'Deadlift', eq:'Barbell · Compound', s:3, r:'5', t:'120s', d:'advanced', em:'💀',
      desc:'Le roi des exercices composés. Sollicite toute la chaîne postérieure.',
      steps:['Pieds à largeur de hanches','Fléchissez les genoux, dos droit','Saisissez la barre','Poussez avec les jambes','Déroulez le dos en montant'] },
    { n:'Pull-ups', eq:'Bodyweight · Compound', s:4, r:'6-8', t:'90s', d:'intermediate', em:'⬆️',
      desc:'Excellent pour le grand dorsal et les biceps.',
      steps:['Prise en pronation, large','Bras complètement tendus en bas','Tirez jusqu\'au menton au-dessus','Descendez sous contrôle','Évitez de balancer'] },
    { n:'Barbell Row', eq:'Barbell · Compound', s:4, r:'8', t:'90s', d:'intermediate', em:'↕️',
      desc:'Développe l\'épaisseur du dos.',
      steps:['Pieds à largeur d\'épaules','Buste incliné 45°, dos droit','Saisissez la barre','Tirez vers le ventre','Serrez les omoplates'] },
    { n:'Lat Pulldown', eq:'Cable · Compound', s:3, r:'10', t:'60s', d:'beginner', em:'⬇️',
      desc:'Alternative aux tractions pour le grand dorsal.',
      steps:['Assis face à la machine','Prise large en pronation','Tirez vers le haut de la poitrine','Serrez les dorsaux','Remontez sous contrôle'] },
    { n:'Seated Row', eq:'Cable · Compound', s:3, r:'12', t:'60s', d:'beginner', em:'↔️',
      desc:'Travaille l\'épaisseur du dos avec tension constante.',
      steps:['Assis, dos droit','Saisissez la poignée','Tirez vers l\'abdomen','Serrez les omoplates','Revenez lentement'] },
  ],
  Legs: [
    { n:'Squat', eq:'Barbell · Compound', s:4, r:'8-10', t:'120s', d:'intermediate', em:'🏋️',
      desc:'Le roi des exercices pour les jambes.',
      steps:['Barre sur les trapèzes','Pieds à largeur d\'épaules','Descendez dos droit','Genoux dans l\'axe des pieds','Poussez sur les talons'] },
    { n:'Leg Press', eq:'Machine · Compound', s:4, r:'10', t:'90s', d:'beginner', em:'⬆️',
      desc:'Excellent pour les quadriceps avec support lombaire.',
      steps:['Réglez le siège à 90°','Pieds à largeur de hanches','Déverrouillez la sécurité','Descendez à 90°','Poussez sans verrouiller'] },
    { n:'Romanian DL', eq:'Barbell · Compound', s:3, r:'10', t:'90s', d:'intermediate', em:'🔄',
      desc:'Cible parfaitement les ischio-jambiers.',
      steps:['Debout, barre devant','Poussez les hanches arrière','Descendez le long des jambes','Sentez l\'étirement','Contractez les fessiers'] },
    { n:'Lunges', eq:'Dumbbell · Compound', s:3, r:'12', t:'60s', d:'beginner', em:'🚶',
      desc:'Développe l\'équilibre et travaille chaque jambe.',
      steps:['Debout, haltères en mains','Grand pas en avant','Genou arrière vers le sol','Poussez sur le talon avant','Alternez les jambes'] },
    { n:'Leg Extension', eq:'Machine · Isolation', s:3, r:'15', t:'45s', d:'beginner', em:'⬆️',
      desc:'Isolation des quadriceps.',
      steps:['Rembourrage aux chevilles','Dos calé contre le siège','Étendez les jambes','Contractez les quadriceps','Descendez lentement'] },
  ],
  Arms: [
    { n:'Barbell Curl', eq:'Barbell · Isolation', s:3, r:'10', t:'60s', d:'beginner', em:'💪',
      desc:'Exercice de base pour les biceps.',
      steps:['Prise supination','Coudes collés au corps','Fléchissez vers les épaules','Contractez en haut','Descendez sous contrôle'] },
    { n:'Hammer Curl', eq:'Dumbbell · Isolation', s:3, r:'12', t:'45s', d:'beginner', em:'🔨',
      desc:'Cible le long biceps et le brachioradial.',
      steps:['Prise neutre, pouces vers le haut','Coudes fixes','Montez vers les épaules','Gardez les poignets neutres','Alternez ou simultané'] },
    { n:'Tricep Pushdown', eq:'Cable · Isolation', s:3, r:'12', t:'45s', d:'beginner', em:'⬇️',
      desc:'Isolation des triceps avec tension constante.',
      steps:['Prise en pronation','Coudes collés','Étendez vers le bas','Contractez les triceps','Remontez sous contrôle'] },
    { n:'Skull Crushers', eq:'Barbell · Isolation', s:3, r:'10', t:'60s', d:'intermediate', em:'💀',
      desc:'Excellent pour le chef long du triceps.',
      steps:['Allongé sur banc','Barre au-dessus de la poitrine','Descendez vers le front','Coudes fixes et hauts','Étendez les bras'] },
    { n:'Preacher Curl', eq:'Machine · Isolation', s:3, r:'12', t:'60s', d:'beginner', em:'💪',
      desc:'Isole parfaitement les biceps.',
      steps:['Bras sur le pupitre','Prise supination','Fléchissez vers les épaules','Ne soulevez pas les coudes','Descendez lentement'] },
  ],
  Shoulders: [
    { n:'Military Press', eq:'Barbell · Compound', s:4, r:'8', t:'90s', d:'intermediate', em:'🏋️',
      desc:'L\'exercice roi pour les épaules.',
      steps:['Barre à la clavicule','Prise légèrement large','Poussez vers le haut','Core contracté','Descendez sous contrôle'] },
    { n:'Lateral Raise', eq:'Dumbbell · Isolation', s:3, r:'15', t:'45s', d:'beginner', em:'↔️',
      desc:'Cible le faisceau latéral du deltoïde.',
      steps:['Haltères le long du corps','Levez sur les côtés','À hauteur d\'épaule','Légère rotation interne','Contrôlez la descente'] },
    { n:'Front Raise', eq:'Dumbbell · Isolation', s:3, r:'12', t:'45s', d:'beginner', em:'⬆️',
      desc:'Isole le faisceau antérieur.',
      steps:['Haltères devant les cuisses','Levez devant vous','À hauteur d\'épaule','Coudes légèrement fléchis','Descendez lentement'] },
    { n:'Arnold Press', eq:'Dumbbell · Compound', s:3, r:'10', t:'75s', d:'intermediate', em:'🔄',
      desc:'Sollicite tous les faisceaux du deltoïde.',
      steps:['Paumes vers vous en bas','Poussez en tournant les poignets','Paumes vers l\'avant en haut','Inversez en descendant','Rotation fluide'] },
    { n:'Face Pulls', eq:'Cable · Isolation', s:3, r:'15', t:'45s', d:'beginner', em:'↩️',
      desc:'Excellent pour les deltoïdes postérieurs.',
      steps:['Câble à hauteur visage','Tirez la corde vers le visage','Écartez les mains','Serrez les omoplates','Revenez lentement'] },
  ],
  Abs: [
    { n:'Plank', eq:'Bodyweight · Core', s:3, r:'60s', t:'45s', d:'beginner', em:'➖',
      desc:'Exercice isométrique fondamental pour le core.',
      steps:['Avant-bras et pieds au sol','Corps aligné','Contractez abdos et fessiers','Dos plat','Respirez normalement'] },
    { n:'Crunches', eq:'Bodyweight · Core', s:3, r:'20', t:'30s', d:'beginner', em:'🔄',
      desc:'Exercice de base pour les abdominaux.',
      steps:['Allongé, genoux fléchis','Mains derrière la tête','Soulevez les épaules','Contractez les abdos','Descendez lentement'] },
    { n:'Leg Raises', eq:'Bodyweight · Core', s:3, r:'15', t:'45s', d:'intermediate', em:'⬆️',
      desc:'Cible les abdominaux inférieurs.',
      steps:['Allongé, mains sous les fesses','Jambes tendues','Soulevez à 90°','Descendez sans toucher le sol','Dos plaqué'] },
    { n:'Russian Twist', eq:'Bodyweight · Core', s:3, r:'20', t:'30s', d:'beginner', em:'↔️',
      desc:'Travaille les obliques.',
      steps:['Assis à 45°','Mains jointes','Tournez d\'un côté à l\'autre','Dos droit','Contractez les obliques'] },
    { n:'Cable Crunch', eq:'Cable · Core', s:3, r:'15', t:'45s', d:'intermediate', em:'⬇️',
      desc:'Résistance ajoutée pour les abdominaux.',
      steps:['À genoux, corde derrière la tête','Fléchissez le tronc','Contractez fort les abdos','Amplitude maximale','Remontez lentement'] },
  ],
  Glutes: [
    { n:'Hip Thrust', eq:'Barbell · Compound', s:4, r:'10', t:'90s', d:'intermediate', em:'⬆️',
      desc:'L\'exercice le plus efficace pour les fessiers.',
      steps:['Dos sur banc, barre sur les hanches','Pieds à plat, genoux à 90°','Poussez les hanches vers le haut','Contractez les fessiers','Descendez lentement'] },
    { n:'Glute Bridge', eq:'Bodyweight', s:3, r:'15', t:'45s', d:'beginner', em:'🌉',
      desc:'Version au poids de corps.',
      steps:['Allongé sur le dos','Genoux fléchis, pieds plats','Soulevez les hanches','Contractez les fessiers','Tenez 1 seconde'] },
    { n:'Cable Kickback', eq:'Cable · Isolation', s:3, r:'15', t:'45s', d:'beginner', em:'↩️',
      desc:'Isolation parfaite pour sculpter les fessiers.',
      steps:['Cheville au câble bas','Penchez-vous légèrement','Tendez la jambe arrière','Contractez le fessier','Descendez lentement'] },
    { n:'Bulgarian Split', eq:'Dumbbell · Compound', s:3, r:'10', t:'75s', d:'intermediate', em:'🦵',
      desc:'Fessiers et quadriceps en unilatéral.',
      steps:['Pied arrière sur banc','Haltères en mains','Descendez le genou avant','90° au genou avant','Poussez sur le talon'] },
  ],
  Calves: [
    { n:'Standing Calf Raise', eq:'Machine · Isolation', s:4, r:'15', t:'45s', d:'beginner', em:'⬆️',
      desc:'Exercice de base pour les mollets.',
      steps:['Avant du pied sur plateforme','Descendez le talon en dessous','Montez sur la pointe','Contractez en haut','Descendez lentement'] },
    { n:'Seated Calf Raise', eq:'Machine · Isolation', s:3, r:'20', t:'30s', d:'beginner', em:'💺',
      desc:'Cible le soléaire profond.',
      steps:['Assis, coussin sur les genoux','Avant des pieds sur plateforme','Montez sur la pointe','Contractez en haut','Étirement complet en bas'] },
    { n:'Donkey Calf Raise', eq:'Bodyweight', s:3, r:'15', t:'45s', d:'intermediate', em:'🐴',
      desc:'Amplitude maximale pour les mollets.',
      steps:['Buste horizontal','Avant des pieds sur marche','Montez sur la pointe','Amplitude maximale','Étirement complet'] },
  ],
}

const MUSCLES = ['Chest','Back','Legs','Arms','Shoulders','Abs','Glutes','Calves']

const muscleStyle = (m, selected) => ({
  cursor: 'pointer',
  transition: 'all .2s',
  opacity: selected === 'all' || selected === m ? 1 : 0.35,
})

const diffClass = (d) =>
  d === 'beginner'     ? 'bg-green-100 text-green-700' :
  d === 'intermediate' ? 'bg-blue-100 text-blue-700'   :
                         'bg-red-100 text-red-700'

export default function Exercises() {
  const [selected,   setSelected]   = useState('all')
  const [popup,      setPopup]      = useState(null)
  const [tooltip,    setTooltip]    = useState({ show:false, text:'', x:0, y:0 })

  const exercises = selected === 'all'
    ? Object.values(EXERCISES).flat()
    : EXERCISES[selected] || []

  function pickMuscle(m) { setSelected(m) }

  function handleSvgClick(e) {
    const muscle = e.target.dataset?.muscle
    if (muscle) setSelected(muscle)
  }

  function handleSvgMove(e) {
    const muscle = e.target.dataset?.muscle
    if (muscle) {
      const rect = e.currentTarget.getBoundingClientRect()
      setTooltip({ show:true, text:muscle,
        x: e.clientX - rect.left + 10,
        y: e.clientY - rect.top  - 30 })
    } else setTooltip(t => ({...t, show:false}))
  }

  // Highlight fill for selected muscle
  const mFill = (m) =>
    selected === m ? '#22c55e' : undefined

  return (
    <div className="flex h-screen bg-green-50 rounded-2xl overflow-hidden border border-green-200">

      {/* ── SVG Body Panel ──────────────────────── */}
      <div className="w-64 flex-shrink-0 bg-green-50 border-r border-green-200 flex flex-col items-center p-4">
        <p className="text-xs font-semibold text-green-700 uppercase tracking-widest mb-3 self-start">
          Sélectionner un muscle
        </p>

        <div className="relative w-48 h-96"
          onClick={handleSvgClick}
          onMouseMove={handleSvgMove}
          onMouseLeave={() => setTooltip(t => ({...t, show:false}))}>

          {tooltip.show && (
            <div className="absolute z-20 bg-green-800 text-white text-xs font-semibold
                            px-2.5 py-1 rounded-lg pointer-events-none whitespace-nowrap shadow-lg"
              style={{ left: tooltip.x, top: tooltip.y }}>
              {tooltip.text}
            </div>
          )}

          <svg viewBox="0 0 200 390" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            {/* HEAD */}
            <ellipse cx="100" cy="28" rx="22" ry="26" fill="#d4956a" stroke="#b8724a" strokeWidth="1"/>
            <ellipse cx="100" cy="10" rx="22" ry="14" fill="#4a3020"/>
            <ellipse cx="93" cy="28" rx="3" ry="3.5" fill="#2a1a0a" opacity=".5"/>
            <ellipse cx="107" cy="28" rx="3" ry="3.5" fill="#2a1a0a" opacity=".5"/>
            <path d="M94,38 Q100,42 106,38" fill="none" stroke="#a06040" strokeWidth="1" strokeLinecap="round"/>
            {/* NECK */}
            <path d="M90,52 L88,64 Q100,68 112,64 L110,52Z" fill="#c88050" stroke="#a86030" strokeWidth="0.5"/>
            <path d="M78,62 Q88,58 112,58 Q122,62 128,72 L88,72Z" fill="#c07848"/>

            {/* SHOULDERS */}
            <ellipse data-muscle="Shoulders" style={muscleStyle('Shoulders',selected)}
              fill={mFill('Shoulders')||'#c07848'} cx="68" cy="74" rx="18" ry="16" stroke="#a05828" strokeWidth="1"/>
            <ellipse data-muscle="Shoulders" style={muscleStyle('Shoulders',selected)}
              fill={mFill('Shoulders')||'#c07848'} cx="132" cy="74" rx="18" ry="16" stroke="#a05828" strokeWidth="1"/>

            {/* CHEST */}
            <path data-muscle="Chest" style={muscleStyle('Chest',selected)}
              fill={mFill('Chest')||'#c87a50'}
              d="M88,70 Q80,74 76,90 Q80,102 92,104 L100,102 L100,70Z" stroke="#a05830" strokeWidth="1"/>
            <path data-muscle="Chest" style={muscleStyle('Chest',selected)}
              fill={mFill('Chest')||'#c87a50'}
              d="M112,70 Q120,74 124,90 Q120,102 108,104 L100,102 L100,70Z" stroke="#a05830" strokeWidth="1"/>
            <line x1="100" y1="70" x2="100" y2="102" stroke="#8a4820" strokeWidth="0.7" opacity=".5"/>

            {/* TORSO */}
            <rect x="82" y="103" width="36" height="54" rx="8" fill="#c07040" stroke="#a05020" strokeWidth="0.5"/>

            {/* ABS */}
            {[105,117,129].map((y,i) => ([
              <rect key={`al${i}`} data-muscle="Abs" style={muscleStyle('Abs',selected)}
                fill={mFill('Abs')||['#c87848','#bf7040','#b86838'][i]}
                x="87" y={y} width="11" height="9" rx="3" stroke="#906030" strokeWidth="0.8"/>,
              <rect key={`ar${i}`} data-muscle="Abs" style={muscleStyle('Abs',selected)}
                fill={mFill('Abs')||['#c87848','#bf7040','#b86838'][i]}
                x="102" y={y} width="11" height="9" rx="3" stroke="#906030" strokeWidth="0.8"/>
            ]))}
            <path data-muscle="Abs" style={muscleStyle('Abs',selected)}
              fill={mFill('Abs')||'#b86838'}
              d="M87,108 Q78,115 76,130 L84,134 Q87,120 89,110Z" stroke="#906030" strokeWidth="0.6"/>
            <path data-muscle="Abs" style={muscleStyle('Abs',selected)}
              fill={mFill('Abs')||'#b86838'}
              d="M113,108 Q122,115 124,130 L116,134 Q113,120 111,110Z" stroke="#906030" strokeWidth="0.6"/>

            {/* BACK/LATS */}
            <path data-muscle="Back" style={muscleStyle('Back',selected)}
              fill={mFill('Back')||'#b86838'}
              d="M76,80 Q68,90 68,115 L76,120 Q80,108 82,90 L82,82Z" stroke="#905020" strokeWidth="1"/>
            <path data-muscle="Back" style={muscleStyle('Back',selected)}
              fill={mFill('Back')||'#b86838'}
              d="M124,80 Q132,90 132,115 L124,120 Q120,108 118,90 L118,82Z" stroke="#905020" strokeWidth="1"/>

            {/* ARMS */}
            <path data-muscle="Arms" style={muscleStyle('Arms',selected)}
              fill={mFill('Arms')||'#bf7040'}
              d="M54,88 Q46,96 44,112 L54,116 Q58,104 62,92Z" stroke="#905028" strokeWidth="1"/>
            <path data-muscle="Arms" style={muscleStyle('Arms',selected)}
              fill={mFill('Arms')||'#bf7040'}
              d="M146,88 Q154,96 156,112 L146,116 Q142,104 138,92Z" stroke="#905028" strokeWidth="1"/>
            <path data-muscle="Arms" style={muscleStyle('Arms',selected)}
              fill={mFill('Arms')||'#b06830'}
              d="M44,116 Q38,128 38,144 L48,144 Q50,130 54,118Z" stroke="#905028" strokeWidth="0.8"/>
            <path data-muscle="Arms" style={muscleStyle('Arms',selected)}
              fill={mFill('Arms')||'#b06830'}
              d="M156,116 Q162,128 162,144 L152,144 Q150,130 146,118Z" stroke="#905028" strokeWidth="0.8"/>
            <ellipse cx="43" cy="152" rx="7" ry="10" fill="#c07840" stroke="#a05820" strokeWidth="0.5"/>
            <ellipse cx="157" cy="152" rx="7" ry="10" fill="#c07840" stroke="#a05820" strokeWidth="0.5"/>

            {/* HIP */}
            <path d="M82,154 Q78,162 78,172 L122,172 Q122,162 118,154Z" fill="#b86030" stroke="#905020" strokeWidth="0.5"/>

            {/* GLUTES */}
            <path data-muscle="Glutes" style={muscleStyle('Glutes',selected)}
              fill={mFill('Glutes')||'#b86838'}
              d="M82,154 Q72,160 70,172 Q74,180 86,180 Q96,176 100,168 Q104,176 114,180 Q126,180 130,172 Q128,160 118,154Z"
              stroke="#905020" strokeWidth="1"/>

            {/* LEGS / QUADS */}
            <path data-muscle="Legs" style={muscleStyle('Legs',selected)}
              fill={mFill('Legs')||'#bf7040'}
              d="M78,172 Q68,184 66,210 Q66,228 74,240 L84,238 Q82,220 82,200 Q82,184 84,174Z" stroke="#905028" strokeWidth="1"/>
            <path data-muscle="Legs" style={muscleStyle('Legs',selected)}
              fill={mFill('Legs')||'#bf7040'}
              d="M122,172 Q132,184 134,210 Q134,228 126,240 L116,238 Q118,220 118,200 Q118,184 116,174Z" stroke="#905028" strokeWidth="1"/>
            <path data-muscle="Legs" style={muscleStyle('Legs',selected)}
              fill={mFill('Legs')||'#b86838'}
              d="M84,174 Q90,178 92,202 Q92,220 90,238 L84,238 Q82,220 82,200Z" stroke="#905028" strokeWidth="0.7"/>
            <path data-muscle="Legs" style={muscleStyle('Legs',selected)}
              fill={mFill('Legs')||'#b86838'}
              d="M116,174 Q110,178 108,202 Q108,220 110,238 L116,238 Q118,220 118,200Z" stroke="#905028" strokeWidth="0.7"/>
            <ellipse cx="80" cy="244" rx="10" ry="8" fill="#c09060" stroke="#a07040" strokeWidth="0.8"/>
            <ellipse cx="120" cy="244" rx="10" ry="8" fill="#c09060" stroke="#a07040" strokeWidth="0.8"/>

            {/* CALVES */}
            <path data-muscle="Calves" style={muscleStyle('Calves',selected)}
              fill={mFill('Calves')||'#bf7040'}
              d="M70,252 Q62,266 64,286 Q66,302 74,310 L82,308 Q78,296 78,278 Q78,262 76,252Z" stroke="#905028" strokeWidth="1"/>
            <path data-muscle="Calves" style={muscleStyle('Calves',selected)}
              fill={mFill('Calves')||'#bf7040'}
              d="M130,252 Q138,266 136,286 Q134,302 126,310 L118,308 Q122,296 122,278 Q122,262 124,252Z" stroke="#905028" strokeWidth="1"/>
            <rect x="78" y="252" width="8" height="58" rx="3" fill="#b07848" stroke="#905028" strokeWidth="0.5"/>
            <rect x="114" y="252" width="8" height="58" rx="3" fill="#b07848" stroke="#905028" strokeWidth="0.5"/>
            <path d="M64,310 Q58,322 62,330 L82,330 Q84,322 82,310Z" fill="#c08050" stroke="#a06030" strokeWidth="0.5"/>
            <path d="M136,310 Q142,322 138,330 L118,330 Q116,322 118,310Z" fill="#c08050" stroke="#a06030" strokeWidth="0.5"/>

            {/* LABELS */}
            {[
              [68,76,'Deltoid'],[132,76,'Deltoid'],
              [88,88,'Pec'],[112,88,'Pec'],
              [100,122,'Abs'],
              [49,100,'Bicep'],[151,100,'Bicep'],
              [100,168,'Glutes'],
              [74,207,'Quad'],[126,207,'Quad'],
              [68,280,'Calf'],[132,280,'Calf'],
            ].map(([x,y,t],i) => (
              <text key={i} x={x} y={y} textAnchor="middle"
                fill="#fff" fontSize="6" fontFamily="system-ui" fontWeight="600"
                opacity=".75" style={{pointerEvents:'none'}}>{t}</text>
            ))}
          </svg>
        </div>

        {selected !== 'all' && (
          <div className="mt-2 self-start px-3 py-1 bg-green-100 border border-green-300
                          rounded-full text-xs font-semibold text-green-700">
            {selected} sélectionné
          </div>
        )}
      </div>

      {/* ── Exercise List ────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Header */}
        <div className="px-4 py-3 border-b border-green-200 bg-green-50">
          <h2 className="text-base font-semibold text-green-900 flex items-center gap-2">
            💪 {selected === 'all' ? 'Tous les exercices' : `Exercices — ${selected}`}
          </h2>
          <p className="text-xs text-green-500 mt-0.5">
            {exercises.length} exercices · cliquez pour voir les détails
          </p>
        </div>

        {/* Chips */}
        <div className="flex flex-wrap gap-1.5 px-4 py-2 border-b border-green-100">
          {['all', ...MUSCLES].map(m => (
            <button key={m} onClick={() => setSelected(m)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium
                border transition-all ${selected === m
                  ? 'bg-green-500 border-green-500 text-white'
                  : 'bg-white border-green-200 text-green-600 hover:border-green-400'}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-current"/>
              {m === 'all' ? 'Tous' : m}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {exercises.map((ex, i) => (
            <div key={i} onClick={() => setPopup(ex)}
              className="bg-white border border-green-200 rounded-xl p-3 flex items-center gap-3
                         hover:border-green-400 hover:shadow-sm transition-all cursor-pointer">
              <div className="w-12 h-12 bg-green-50 border border-green-200 rounded-xl
                              flex items-center justify-center text-2xl flex-shrink-0">
                {ex.em}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-green-900 font-semibold text-sm">{ex.n}</div>
                <div className="text-green-500 text-xs">{ex.eq}</div>
              </div>
              <div className="flex gap-2">
                {[{v:ex.s,l:'sets'},{v:ex.r,l:'reps'},{v:ex.t,l:'repos'}].map(s => (
                  <div key={s.l} className="text-center bg-green-50 border border-green-200 rounded-lg px-2 py-1">
                    <div className="text-green-900 text-xs font-bold">{s.v}</div>
                    <div className="text-green-400 text-[10px]">{s.l}</div>
                  </div>
                ))}
              </div>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${diffClass(ex.d)}`}>
                {ex.d}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Exercise Detail Popup ────────────────── */}
      {popup && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
          onClick={(e) => e.target === e.currentTarget && setPopup(null)}>
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl
                          animate-in zoom-in-90 duration-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-green-900">{popup.n}</h3>
                <p className="text-sm text-green-500 font-medium mt-0.5">{popup.eq}</p>
              </div>
              <button onClick={() => setPopup(null)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center
                           text-gray-500 hover:bg-gray-200 transition-colors text-sm">✕</button>
            </div>

            <div className="w-full h-36 bg-green-50 border border-green-200 rounded-xl
                            flex items-center justify-center text-6xl mb-4">
              {popup.em}
            </div>

            <div className="grid grid-cols-4 gap-2 mb-4">
              {[
                {v:popup.s, l:'Sets'},
                {v:popup.r, l:'Reps'},
                {v:popup.t, l:'Repos'},
                {v:popup.d, l:'Niveau'},
              ].map(s => (
                <div key={s.l} className="bg-green-50 border border-green-200 rounded-xl p-3 text-center">
                  <div className="text-lg font-bold text-green-900 leading-none">{s.v}</div>
                  <div className="text-xs text-green-500 mt-1">{s.l}</div>
                </div>
              ))}
            </div>

            <div className="bg-green-50 border border-green-100 rounded-xl p-3 mb-4">
              <p className="text-sm text-green-700 leading-relaxed">{popup.desc}</p>
            </div>

            <div>
              <p className="text-xs font-bold text-green-800 uppercase tracking-wider mb-3">
                Comment faire
              </p>
              <div className="space-y-2">
                {popup.steps.map((step, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="w-6 h-6 rounded-full bg-green-500 text-white text-xs font-bold
                                    flex items-center justify-center flex-shrink-0 mt-0.5">
                      {i+1}
                    </div>
                    <p className="text-sm text-green-700 leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}