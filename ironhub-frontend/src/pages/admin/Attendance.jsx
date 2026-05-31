import { useEffect, useState } from 'react'
import api from '../../api/axios'

export default function Attendance() {
  const [logs,    setLogs]    = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/attendance/logs').then(r => setLogs(r.data.data)).finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">📡 Présence IoT</h1>

      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 mb-6 flex items-center gap-3">
        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"/>
        <span className="text-green-400 text-sm font-medium">Arduino connecté — en écoute RFID</span>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-800">
              {['Membre','Carte RFID','Heure','Accès'].map(h => (
                <th key={h} className="text-left text-gray-400 text-sm font-medium px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={4} className="text-center text-gray-500 py-8">Chargement...</td></tr>
            ) : logs.length === 0 ? (
              <tr><td colSpan={4} className="text-center text-gray-500 py-8">Aucun scan aujourd'hui</td></tr>
            ) : logs.map(l => (
              <tr key={l.id} className="border-b border-gray-800 hover:bg-gray-800/50">
                <td className="px-4 py-3 text-white text-sm">{l.user?.name}</td>
                <td className="px-4 py-3 text-gray-400 text-sm font-mono">{l.card_uid}</td>
                <td className="px-4 py-3 text-gray-400 text-sm">
                  {new Date(l.scanned_at).toLocaleString('fr-MA')}
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium
                    ${l.access_granted ? 'bg-green-900/50 text-green-400' : 'bg-red-900/50 text-red-400'}`}>
                    {l.access_granted ? '✅ Accordé' : '❌ Refusé'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}