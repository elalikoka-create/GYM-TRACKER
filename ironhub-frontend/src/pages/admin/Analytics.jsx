import { useEffect, useState } from 'react'
import api from '../../api/axios'

export default function Analytics() {
  const [stats,    setStats]    = useState(null)
  const [revenue,  setRevenue]  = useState([])
  const [peaks,    setPeaks]    = useState([])

  useEffect(() => {
    Promise.all([
      api.get('/analytics/dashboard'),
      api.get('/analytics/revenue'),
      api.get('/analytics/peak-hours'),
    ]).then(([s, r, p]) => {
      setStats(s.data)
      setRevenue(r.data)
      setPeaks(p.data)
    })
  }, [])

  const months = ['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû','Sep','Oct','Nov','Déc']
  const maxRev  = Math.max(...revenue.map(r => r.total), 1)
  const maxPeak = Math.max(...peaks.map(p => p.count), 1)

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">📈 Analytiques</h1>

      {/* Revenue chart */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-6">
        <h2 className="text-white font-semibold mb-4">Revenus mensuels</h2>
        <div className="flex items-end gap-2 h-32">
          {revenue.map(r => (
            <div key={r.month} className="flex-1 flex flex-col items-center gap-1">
              <div className="text-xs text-gray-500">{r.total} DH</div>
              <div className="w-full bg-blue-500 rounded-t-sm transition-all"
                   style={{ height: `${(r.total / maxRev) * 80}px` }}/>
              <div className="text-xs text-gray-500">{months[r.month - 1]}</div>
            </div>
          ))}
          {revenue.length === 0 && (
            <div className="flex-1 text-center text-gray-500 text-sm">Pas de données</div>
          )}
        </div>
      </div>

      {/* Peak hours */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        <h2 className="text-white font-semibold mb-4">Heures de pointe</h2>
        <div className="flex items-end gap-1 h-24">
          {peaks.map(p => (
            <div key={p.hour} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full bg-blue-600 rounded-t-sm"
                   style={{ height: `${(p.count / maxPeak) * 70}px`, opacity: 0.7 + 0.3 * p.count / maxPeak }}/>
              <div className="text-xs text-gray-500">{p.hour}h</div>
            </div>
          ))}
          {peaks.length === 0 && (
            <div className="flex-1 text-center text-gray-500 text-sm">Pas de données</div>
          )}
        </div>
      </div>
    </div>
  )
}