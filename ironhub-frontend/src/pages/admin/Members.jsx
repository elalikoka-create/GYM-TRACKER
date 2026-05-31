import { useEffect, useState } from 'react'
import api from '../../api/axios'
import toast from 'react-hot-toast'

export default function Members() {
  const [members, setMembers] = useState([])
  const [search,  setSearch]  = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => { fetchMembers() }, [search])

  async function fetchMembers() {
    try {
      const res = await api.get('/members', { params: { search } })
      setMembers(res.data.data)
    } catch(e) { console.error(e) }
    finally { setLoading(false) }
  }

  async function deleteMember(id) {
    if (!confirm('Supprimer ce membre?')) return
    await api.delete(`/members/${id}`)
    toast.success('Membre supprimé')
    fetchMembers()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">👥 Membres</h1>
      </div>

      <input
        type="text" placeholder="Rechercher..."
        value={search} onChange={e => setSearch(e.target.value)}
        className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3
                   text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 mb-4"/>

      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-800">
              {['Membre','Téléphone','Statut','Actions'].map(h => (
                <th key={h} className="text-left text-gray-400 text-sm font-medium px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={4} className="text-center text-gray-500 py-8">Chargement...</td></tr>
            ) : members.map(m => (
              <tr key={m.id} className="border-b border-gray-800 hover:bg-gray-800/50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-900 rounded-full flex items-center justify-center
                                    text-blue-400 text-xs font-semibold">
                      {m.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-white text-sm font-medium">{m.name}</div>
                      <div className="text-gray-500 text-xs">{m.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-400 text-sm">{m.phone || '—'}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium
                    ${m.memberships?.[0]?.status === 'active'
                      ? 'bg-green-900/50 text-green-400'
                      : 'bg-red-900/50 text-red-400'}`}>
                    {m.memberships?.[0]?.status || 'Aucun'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => deleteMember(m.id)}
                    className="text-red-400 hover:text-red-300 text-sm transition-colors">
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}