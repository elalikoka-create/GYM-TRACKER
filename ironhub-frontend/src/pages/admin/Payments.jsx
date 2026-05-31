import { useEffect, useState } from 'react'
import api from '../../api/axios'

export default function Payments() {
  const [payments, setPayments] = useState([])
  const [loading,  setLoading]  = useState(true)

  useEffect(() => {
    api.get('/payments').then(r => setPayments(r.data.data)).finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">💳 Paiements</h1>
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-800">
              {['Membre','Montant','Date','Méthode'].map(h => (
                <th key={h} className="text-left text-gray-400 text-sm font-medium px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={4} className="text-center text-gray-500 py-8">Chargement...</td></tr>
            ) : payments.map(p => (
              <tr key={p.id} className="border-b border-gray-800 hover:bg-gray-800/50">
                <td className="px-4 py-3 text-white text-sm">{p.user?.name}</td>
                <td className="px-4 py-3 text-green-400 font-medium">{p.amount} DH</td>
                <td className="px-4 py-3 text-gray-400 text-sm">{p.payment_date}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-1 bg-gray-800 rounded-full text-gray-300 text-xs capitalize">
                    {p.payment_method}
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