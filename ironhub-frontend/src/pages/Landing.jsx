import { Link } from 'react-router-dom'
import useAuthStore from '../store/authStore'

export default function Landing() {
  const { token } = useAuthStore()

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased selection:bg-emerald-100 selection:text-emerald-950 relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-100/30 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute top-[40%] left-[-10%] w-[40%] h-[40%] bg-slate-200/50 rounded-full blur-[100px] -z-10 pointer-events-none" />

      {/* Header */}
      <header className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between border-b border-slate-100/80 backdrop-blur-md bg-slate-50/10 sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white shadow-md shadow-emerald-200/60">
            🏋️
          </div>
          <div>
            <div className="text-slate-900 font-black text-lg tracking-tight">IronHub</div>
            <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Gym SaaS</div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {token ? (
            <Link to="/dashboard" className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-5 py-2.5 rounded-xl transition-all shadow-md shadow-emerald-100 text-sm">
              Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="text-slate-600 hover:text-slate-900 font-semibold text-sm">
                Se connecter
              </Link>
              <Link to="/login" className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-5 py-2.5 rounded-xl transition-all shadow-md shadow-emerald-100 text-sm">
                Start Training
              </Link>
            </>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold border border-emerald-100/50">
            ✨ Gym & Fitness SaaS v1.0
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.05]">
            Optimisez vos <span className="text-emerald-500">performances</span> de gym
          </h1>
          <p className="text-slate-500 text-base sm:text-lg max-w-xl leading-relaxed">
            Suivi intelligent des entraînements, planification nutritionnelle avancée et analyses de progrès en temps réel. Le tout dans une interface haut de gamme pour les athlètes exigeants.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/login" className="bg-emerald-500 hover:bg-emerald-600 text-white text-center font-bold px-7 py-4 rounded-2xl transition-all shadow-lg shadow-emerald-100/80 hover:translate-y-[-1px] text-sm">
              Commencer l'entraînement
            </Link>
            <a href="#features" className="bg-white hover:bg-slate-50 text-slate-700 text-center font-bold px-7 py-4 rounded-2xl border border-slate-200 transition-all text-sm">
              Découvrir les fonctionnalités
            </a>
          </div>
        </div>

        {/* Dashboard & Mobile Preview Mockup */}
        <div className="lg:col-span-6 relative">
          <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-2xl shadow-slate-200/80 relative">
            {/* Window control bar */}
            <div className="flex gap-1.5 mb-4 border-b border-slate-50 pb-3">
              <span className="w-3 h-3 bg-red-400 rounded-full" />
              <span className="w-3 h-3 bg-amber-400 rounded-full" />
              <span className="w-3 h-3 bg-green-400 rounded-full" />
              <span className="text-[10px] text-slate-400 font-semibold ml-2">IronHub Web Dashboard Preview</span>
            </div>

            {/* Simulated Desktop App Page */}
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2 bg-slate-50 rounded-2xl p-4 space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-[10px] font-bold text-slate-400">BIENVENUE</div>
                    <div className="text-sm font-bold text-slate-900">Yassine Boukhari</div>
                  </div>
                  <span className="w-7 h-7 bg-emerald-100 rounded-full flex items-center justify-center text-xs">🦁</span>
                </div>
                <div className="bg-emerald-500 text-white rounded-xl p-3 shadow-md shadow-emerald-100">
                  <div className="text-[9px] opacity-80">Abonnement Actif</div>
                  <div className="text-xs font-bold mt-0.5">24 jours restants</div>
                </div>
                {/* Simulated Graph */}
                <div className="h-16 flex items-end gap-1.5 pt-2">
                  {[20, 45, 30, 60, 50, 80, 65].map((h, i) => (
                    <div key={i} className="flex-1 bg-emerald-100 rounded-t-sm" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>

              {/* Sidebar stats panel */}
              <div className="bg-slate-50 rounded-2xl p-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="bg-white border border-slate-100 rounded-xl p-2 text-center">
                    <div className="text-xs font-bold text-slate-800">2,420</div>
                    <div className="text-[9px] text-slate-400">kcal</div>
                  </div>
                  <div className="bg-white border border-slate-100 rounded-xl p-2 text-center">
                    <div className="text-xs font-bold text-emerald-600">165g</div>
                    <div className="text-[9px] text-slate-400">Protéines</div>
                  </div>
                </div>
                <div className="text-[9px] font-bold text-slate-400 text-center uppercase tracking-wider py-1 bg-white rounded-lg border border-slate-100 mt-2">
                  12 Exercices
                </div>
              </div>
            </div>
          </div>

          {/* Simulated Mobile Device Preview floating on the side */}
          <div className="absolute bottom-[-30px] right-[-10px] sm:right-[-20px] w-[140px] bg-slate-950 border-[5px] border-slate-900 rounded-[30px] p-3 shadow-2xl z-20 hidden sm:block">
            <div className="w-16 h-3 bg-slate-900 rounded-full mx-auto mb-3" />
            <div className="bg-white rounded-[20px] p-2 space-y-2 text-[9px]">
              <div className="flex justify-between items-center border-b border-slate-100 pb-1">
                <span className="font-bold text-slate-800">IronHub Go</span>
                <span>⚡</span>
              </div>
              <div className="bg-emerald-50 rounded-xl p-2 border border-emerald-100">
                <div className="text-slate-500 font-medium">Cardio HIIT</div>
                <div className="text-[8px] text-slate-400 mt-0.5">35 mins · 420 kcal</div>
              </div>
              <div className="flex gap-1">
                <span className="flex-1 bg-slate-50 rounded-lg p-1 text-center font-bold text-slate-700">Chest</span>
                <span className="flex-1 bg-emerald-500 text-white rounded-lg p-1 text-center font-bold">Back</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-100">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest">Une Suite Complète</span>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Fonctionnalités premium d'IronHub</h2>
          <p className="text-slate-500 text-sm">
            Tout ce dont vous avez besoin pour analyser, structurer et propulser vos entraînements à un niveau supérieur.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: '💪',
              title: 'Muscle Explorer',
              desc: 'Visualisez les muscles cibles grâce à notre anatomie interactive et découvrez instantanément les exercices adaptés.'
            },
            {
              icon: '🍏',
              title: 'Nutrition Tracker',
              desc: 'Calculez vos apports optimaux (BMR & TDEE) et enregistrez quotidiennement vos repas pour atteindre vos objectifs.'
            },
            {
              icon: '📊',
              title: 'Statistiques de Progrès',
              desc: 'Visualisez vos entraînements hebdomadaires et l\'évolution de vos charges grâce à nos graphiques SaaS élégants.'
            }
          ].map((f, i) => (
            <div key={i} className="bg-white border border-slate-100 rounded-3xl p-8 hover:shadow-lg hover:shadow-slate-100/50 hover:translate-y-[-2px] transition-all">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center text-2xl mb-5">
                {f.icon}
              </div>
              <h3 className="text-slate-900 font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-slate-100/40 py-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest">Témoignages</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Ils s'entraînent avec nous</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Sofiane El Hachimi', role: 'Athlète Pro', txt: 'L\'interface est incroyablement propre. La section Muscle Explorer m\'aide à restructurer mes séances en ciblant exactement les groupes musculaires nécessaires.' },
              { name: 'Mouna Benjelloun', role: 'Passionnée de Fitness', txt: 'Le suivi nutritionnel est enfin agréable. Le calculateur TDEE et le journal alimentaire m\'ont permis de mieux gérer mon déficit calorique.' },
              { name: 'Driss Amrani', role: 'Adhérent Premium', txt: 'Un design épuré, digne des meilleurs produits Apple. L\'intégration de mes entraînements quotidiens se fait en deux clics.' }
            ].map((t, i) => (
              <div key={i} className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm shadow-slate-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-sm font-bold text-slate-600">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-slate-900 font-bold text-xs">{t.name}</div>
                    <div className="text-slate-400 text-[10px] font-semibold">{t.role}</div>
                  </div>
                </div>
                <p className="text-slate-500 text-xs leading-relaxed italic">"{t.txt}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest">Nos Tarifs</span>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Choisissez votre plan</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { title: 'Starter Plan', price: '0', desc: 'Accès limité aux fonctionnalités de base.', btn: 'S\'inscrire gratuitement' },
            { title: 'Pro Premium', price: '199', desc: 'Accès total à Muscle Explorer, trackers de nutrition et graphiques.', highlight: true, btn: 'Démarrer Pro' },
            { title: 'Elite Coach', price: '399', desc: 'Accès complet avec suivi personnalisé et rapports mensuels.', btn: 'Démarrer Elite' }
          ].map((p, i) => (
            <div key={i} className={`bg-white border rounded-3xl p-8 flex flex-col justify-between relative transition-all ${
              p.highlight ? 'border-emerald-500 shadow-xl shadow-emerald-100/60 scale-[1.03] z-10' : 'border-slate-100 hover:border-slate-200'
            }`}>
              {p.highlight && (
                <span className="absolute top-[-12px] left-1/2 translate-x-[-50%] bg-emerald-500 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                  Recommandé
                </span>
              )}
              <div>
                <h3 className="text-slate-900 font-bold text-lg mb-2">{p.title}</h3>
                <p className="text-slate-400 text-xs mb-6">{p.desc}</p>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl font-black text-slate-900">{p.price}</span>
                  <span className="text-slate-400 text-sm font-semibold">DH / mois</span>
                </div>
              </div>
              <Link to="/login" className={`w-full py-3.5 rounded-2xl text-center text-xs font-bold transition-all ${
                p.highlight ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-200' : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
              }`}>
                {p.btn}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-lg">🏋️</span>
            <span className="text-slate-900 font-bold text-sm">IronHub</span>
            <span className="text-slate-400 text-[10px] font-medium border-l border-slate-200 pl-2">© 2026 IronHub Corporation</span>
          </div>
          <div className="flex gap-6 text-xs text-slate-400 font-medium">
            <a href="#features" className="hover:text-slate-900">Fonctionnalités</a>
            <a href="/login" className="hover:text-slate-900">Application</a>
            <a href="#" className="hover:text-slate-900">Confidentialité</a>
            <a href="#" className="hover:text-slate-900">Support</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
