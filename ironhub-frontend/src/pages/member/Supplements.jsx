import { useEffect, useState } from 'react'
import api from '../../api/axios'

export default function Supplements() {
  const [supps,  setSupps]  = useState([])
  const [filter, setFilter] = useState('all')
  const [loading,setLoading]= useState(true)

  useEffect(() => {
    setLoading(true)
    api.get('/supplements', { params: { goal: filter } })
       .then(r => setSupps(r.data))
       .finally(() => setLoading(false))
  }, [filter])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center bg-white border border-slate-100 rounded-2xl px-6 py-4 shadow-sm shadow-slate-100/50">
        <div>
          <span className="text-slate-400 text-[10px] font-black uppercase tracking-wider">Nutrition</span>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Boutique & Suppléments</h1>
        </div>
        <div className="text-right">
          <span className="text-emerald-500 font-bold text-sm">{supps.length}</span>
          <p className="text-slate-400 text-[10px]">Produits disponibles</p>
        </div>
      </div>

      {/* Filter chips */}
      <div className="flex gap-2">
        {['all','bulk','cut'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition-all duration-150
              ${filter === f
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300 hover:text-slate-800'}`}>
            {f === 'all' ? 'Tous les produits' : f === 'bulk' ? '💪 Prise de masse' : '🔥 Sèche'}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"/>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {supps.map(s => (
            <div key={s.id} className="bg-white border border-slate-100 rounded-3xl p-5
                                       hover:shadow-lg hover:border-slate-200 transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center text-xl mb-4 shadow-inner">
                  💊
                </div>
                <h3 className="text-slate-900 font-bold text-sm tracking-tight mb-1">{s.name}</h3>
                <p className="text-slate-400 text-xs mb-4 leading-relaxed line-clamp-2">{s.description}</p>

                <div className="mb-5 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  <div className="flex justify-between text-[10px] text-slate-500 font-bold mb-1">
                    <span>COMPATIBILITÉ OBJECTIF</span>
                    <span>{s.match_percentage}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-200/60 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full"
                         style={{ width: `${s.match_percentage}%` }}/>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-50 pt-4 mt-2">
                <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider
                  ${s.recommended_for === 'bulk' ? 'bg-emerald-50 text-emerald-700' :
                    s.recommended_for === 'cut'  ? 'bg-orange-50 text-orange-700'  :
                                                   'bg-blue-50 text-blue-700'}`}>
                  {s.recommended_for === 'both' ? 'Tous objectifs' : s.recommended_for === 'bulk' ? 'Masse' : 'Sèche'}
                </span>
                <span className="text-slate-900 font-black text-sm">{s.price} DH</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}