export default function GymMap() {
  function openMaps() {
    window.open('https://www.google.com/maps/dir/?api=1&destination=35.7667,-5.7999&travelmode=driving','_blank')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center bg-white border border-slate-100 rounded-2xl px-6 py-4 shadow-sm shadow-slate-100/50">
        <div>
          <span className="text-slate-400 text-[10px] font-black uppercase tracking-wider">Localisation</span>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Notre Club de Gym</h1>
        </div>
        <div className="text-right">
          <span className="text-emerald-500 font-bold text-sm">Tanger</span>
          <p className="text-slate-400 text-[10px]">Maroc</p>
        </div>
      </div>

      <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm shadow-slate-100/50 space-y-6">
        {/* Stylized Simulated Map Container */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl h-80 flex flex-col items-center justify-center relative overflow-hidden">
          {/* Simulated Grid lines to look like map */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:30px_30px] opacity-40" />

          {/* Simulated road graphics */}
          <div className="absolute w-[200%] h-8 bg-slate-200/60 rotate-12 top-1/3 left-[-50%]" />
          <div className="absolute w-8 h-[200%] bg-slate-200/60 rotate-45 top-[-50%] left-1/2" />

          {/* Marker */}
          <div className="relative z-10 flex flex-col items-center animate-bounce">
            <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center text-xl text-white shadow-xl shadow-emerald-500/40 border-4 border-white">
              🏋️
            </div>
            <div className="bg-slate-900 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md mt-2 whitespace-nowrap">
              IronHub Tanger
            </div>
          </div>

          <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-md border border-slate-100 px-3 py-1.5 rounded-xl text-[10px] font-bold text-slate-500">
            Latitude: 35.7667 · Longitude: -5.7999
          </div>
        </div>

        {/* Address and metadata info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon:'📍', label:'Adresse Physique',  value:'12 Rue Ibn Batouta, Tanger' },
            { icon:'🕐', label:'Horaires d\'ouverture', value:'06:00 – 22:00 (7j/7)' },
            { icon:'📞', label:'Téléphone Direct',value:'+212 539 000 111' },
          ].map(i => (
            <div key={i.label} className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex gap-3.5 items-center">
              <div className="w-10 h-10 bg-white border border-slate-100 rounded-xl flex items-center justify-center text-lg shadow-sm">
                {i.icon}
              </div>
              <div>
                <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">{i.label}</div>
                <div className="text-slate-900 text-xs font-semibold mt-0.5">{i.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Directions button */}
        <button onClick={openMaps}
          className="w-full bg-emerald-500 hover:bg-emerald-600 active:scale-[0.99] text-white py-4 rounded-2xl
                     font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-100 text-sm">
          <span>🧭</span>
          <span>Obtenir l'itinéraire sur Google Maps</span>
        </button>
      </div>
    </div>
  )
}