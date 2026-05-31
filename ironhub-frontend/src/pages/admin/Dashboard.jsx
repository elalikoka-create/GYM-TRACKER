import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../api/axios'
import useAuthStore from '../../store/authStore'

export default function AdminDashboard() {
  const { user } = useAuthStore()
  const [stats, setStats] = useState(null)
  const [recentLogs, setRecentLogs] = useState([])
  const [recentPayments, setRecentPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [notifOpen, setNotifOpen] = useState(false)

  useEffect(() => {
    async function loadData() {
      try {
        const [statsRes, logsRes, paymentsRes] = await Promise.all([
          api.get('/analytics/dashboard'),
          api.get('/attendance/logs'),
          api.get('/payments')
        ])
        setStats(statsRes.data)
        setRecentLogs(logsRes.data?.data?.slice(0, 4) || [])
        setRecentPayments(paymentsRes.data?.data?.slice(0, 4) || [])
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const cards = stats ? [
    {
      label: 'Total membres',
      value: stats.total_members,
      icon: '👥',
      progress: 100,
      color: 'text-emerald-600',
      bgIcon: 'bg-emerald-50 text-emerald-600',
      desc: 'Membres inscrits au total'
    },
    {
      label: 'Membres actifs',
      value: stats.active_members,
      icon: '✅',
      progress: stats.total_members ? Math.round((stats.active_members / stats.total_members) * 100) : 0,
      color: 'text-emerald-600',
      bgIcon: 'bg-emerald-50 text-emerald-600',
      desc: `${stats.active_members} sur ${stats.total_members} abonnements`
    },
    {
      label: 'Expirent bientôt',
      value: stats.expiring_soon,
      icon: '⚠️',
      progress: stats.total_members ? Math.round((stats.expiring_soon / stats.total_members) * 100) : 0,
      color: 'text-amber-600',
      bgIcon: 'bg-amber-50 text-amber-600',
      desc: 'Expire dans moins de 5 jours'
    },
    {
      label: 'Revenus ce mois',
      value: `${stats.revenue_this_month} DH`,
      icon: '💰',
      progress: 80,
      color: 'text-emerald-600',
      bgIcon: 'bg-emerald-50 text-emerald-600',
      desc: 'Objectif mensuel de la salle'
    },
    {
      label: 'Présences aujourd\'hui',
      value: stats.attendance_today,
      icon: '📡',
      progress: stats.active_members ? Math.min(Math.round((stats.attendance_today / stats.active_members) * 100), 100) : 0,
      color: 'text-indigo-600',
      bgIcon: 'bg-indigo-50 text-indigo-600',
      desc: 'Entrées enregistrées via RFID'
    },
    {
      label: 'Nouveaux membres',
      value: stats.new_members_month,
      icon: '🆕',
      progress: 70,
      color: 'text-emerald-600',
      bgIcon: 'bg-emerald-50 text-emerald-600',
      desc: 'Inscriptions ce mois-ci'
    },
  ] : []

  return (
    <div className="space-y-8">
      {/* ── Top Navbar Redesign ─────────────────────── */}
      <div className="flex justify-between items-center bg-white border border-slate-100 rounded-2xl px-6 py-4 shadow-sm shadow-slate-100/50">
        <div>
          <span className="text-slate-400 text-[10px] font-black uppercase tracking-wider">Administration</span>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Bonjour, {user?.name} 👋</h1>
        </div>

        {/* Notifications and Profile */}
        <div className="flex items-center gap-4 relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="w-10 h-10 bg-slate-50 hover:bg-slate-100/80 rounded-xl flex items-center justify-center relative border border-slate-100 transition-colors"
          >
            <span className="text-lg">🔔</span>
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white animate-pulse" />
          </button>

          {/* Interactive Notifications Panel */}
          {notifOpen && (
            <div className="absolute right-0 top-12 w-80 bg-white border border-slate-100 rounded-2xl shadow-xl p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <h4 className="text-slate-900 font-bold text-xs uppercase tracking-wider mb-3">Activités Récentes</h4>
              <div className="space-y-2.5">
                <div className="p-2.5 bg-slate-50 rounded-xl text-[11px] border border-slate-100">
                  <div className="font-bold text-slate-900">Scan RFID Réussi 📡</div>
                  <div className="text-slate-500 mt-0.5">Accès accordé à un membre à la réception.</div>
                </div>
                <div className="p-2.5 bg-slate-50 rounded-xl text-[11px] border border-slate-100">
                  <div className="font-bold text-slate-900">Nouveau Paiement Reçu 💳</div>
                  <div className="text-slate-500 mt-0.5">Une nouvelle transaction a été enregistrée.</div>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 border-l border-slate-100 pl-4">
            <div className="w-9 h-9 bg-emerald-100 text-emerald-700 font-black rounded-xl flex items-center justify-center text-xs">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="text-left hidden sm:block">
              <div className="text-slate-900 text-xs font-bold leading-tight">{user?.name}</div>
              <div className="text-slate-400 text-[9px] font-bold uppercase tracking-wider mt-0.5">{user?.role}</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Metrics Cards Grid ───────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((c) => (
          <div
            key={c.label}
            className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm shadow-slate-100/50 hover:shadow-md hover:scale-[1.01] transition-all duration-200"
          >
            <div className="flex justify-between items-center mb-3">
              <div className={`w-10 h-10 ${c.bgIcon} rounded-2xl flex items-center justify-center text-lg shadow-sm`}>
                {c.icon}
              </div>
              <span className="text-slate-400 text-[10px] font-black uppercase tracking-wider">{c.label}</span>
            </div>
            <div className="text-slate-950 font-black text-2xl tracking-tight">{c.value}</div>
            <p className="text-slate-400 text-[10px] font-semibold mt-1">{c.desc}</p>
            {/* Progress bar */}
            <div className="h-1.5 bg-slate-50 rounded-full mt-4 overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full transition-all duration-500" style={{ width: `${c.progress}%` }} />
            </div>
          </div>
        ))}
      </div>

      {/* ── Sub-Panels Section ───────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Recent Scans */}
        <div className="lg:col-span-7 bg-white border border-slate-100 rounded-3xl p-6 shadow-sm shadow-slate-100/50 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">IoT RFID</span>
              <h3 className="text-base font-black text-slate-900 tracking-tight">Derniers scans d'accès</h3>
            </div>
            <Link
              to="/admin/attendance"
              className="text-xs font-bold text-emerald-500 hover:text-emerald-600 bg-emerald-50/50 hover:bg-emerald-50 px-3 py-1.5 rounded-xl transition-all"
            >
              Voir tout
            </Link>
          </div>

          <div className="space-y-3">
            {recentLogs.length === 0 ? (
              <div className="text-center text-slate-400 py-8">Aucune activité enregistrée aujourd'hui.</div>
            ) : (
              recentLogs.map((log) => (
                <div
                  key={log.id}
                  className="bg-slate-50/50 border border-slate-100 rounded-2xl p-4 flex justify-between items-center gap-4 transition-all hover:bg-slate-50"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center text-sm font-bold shadow-inner">
                      {log.user?.name?.charAt(0).toUpperCase() || '?'}
                    </div>
                    <div>
                      <div className="text-slate-950 font-bold text-xs">{log.user?.name || 'Inconnu'}</div>
                      <div className="text-[10px] text-slate-400 font-semibold mt-0.5">{log.card_uid}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span
                      className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                        log.access_granted
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                          : 'bg-rose-50 text-rose-700 border border-rose-100'
                      }`}
                    >
                      {log.access_granted ? 'Accordé' : 'Refusé'}
                    </span>
                    <div className="text-[10px] text-slate-400 font-medium mt-1">
                      {new Date(log.scanned_at).toLocaleTimeString('fr-MA', { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Side: Recent Transactions */}
        <div className="lg:col-span-5 bg-white border border-slate-100 rounded-3xl p-6 shadow-sm shadow-slate-100/50 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Finances</span>
              <h3 className="text-base font-black text-slate-900 tracking-tight">Flux de Paiements</h3>
            </div>
            <Link
              to="/admin/payments"
              className="text-xs font-bold text-emerald-500 hover:text-emerald-600 bg-emerald-50/50 hover:bg-emerald-50 px-3 py-1.5 rounded-xl transition-all"
            >
              Voir tout
            </Link>
          </div>

          <div className="space-y-3">
            {recentPayments.length === 0 ? (
              <div className="text-center text-slate-400 py-8">Aucun paiement enregistré.</div>
            ) : (
              recentPayments.map((p) => (
                <div
                  key={p.id}
                  className="bg-slate-50/50 border border-slate-100 rounded-2xl p-4 flex justify-between items-center transition-all hover:bg-slate-50"
                >
                  <div>
                    <div className="text-slate-950 font-bold text-xs">{p.user?.name || 'Client'}</div>
                    <div className="text-[10px] text-slate-400 font-semibold mt-0.5 capitalize">{p.payment_method}</div>
                  </div>
                  <div className="text-right">
                    <span className="text-emerald-600 font-black text-xs">+{p.amount} DH</span>
                    <div className="text-[10px] text-slate-400 font-medium mt-1">{p.payment_date}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}