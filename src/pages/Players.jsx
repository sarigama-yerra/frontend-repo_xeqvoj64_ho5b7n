import { useEffect, useMemo, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Players(){
  const [players, setPlayers] = useState([])
  const [teams, setTeams] = useState([])
  const [filters, setFilters] = useState({ q: '', role: '', team: '', nationality: '' })
  const baseUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000'

  useEffect(()=>{
    fetch(`${baseUrl}/api/players`).then(r=>r.json()).then(setPlayers)
    fetch(`${baseUrl}/api/teams`).then(r=>r.json()).then(setTeams)
  },[])

  const filtered = useMemo(()=> players.filter(p => {
    if(filters.role && p.role !== filters.role) return false
    if(filters.team && p.team_slug !== filters.team) return false
    if(filters.nationality && p.nationality !== filters.nationality) return false
    const q = filters.q.toLowerCase()
    if(q && !(p.full_name.toLowerCase().includes(q) || (p.batting_style||'').toLowerCase().includes(q) || (p.bowling_style||'').toLowerCase().includes(q))) return false
    return true
  }), [players, filters])

  const nationalities = Array.from(new Set(players.map(p=>p.nationality))).sort()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-amber-50">
      <Navbar onSearch={v=>setFilters(prev=>({...prev, q:v}))}/>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-2xl font-bold mb-6">Players</h1>

        <div className="bg-white/80 border rounded-xl p-4 flex flex-wrap gap-3 items-center">
          <select className="border rounded p-2" value={filters.team} onChange={e=>setFilters(prev=>({...prev, team:e.target.value}))}>
            <option value="">All Teams</option>
            {teams.map(t => <option key={t.slug} value={t.slug}>{t.short_name || t.name}</option>)}
          </select>
          <select className="border rounded p-2" value={filters.role} onChange={e=>setFilters(prev=>({...prev, role:e.target.value}))}>
            <option value="">All Roles</option>
            {['Batsman','Bowler','All-rounder','Wicketkeeper'].map(r=> <option key={r} value={r}>{r}</option>)}
          </select>
          <select className="border rounded p-2" value={filters.nationality} onChange={e=>setFilters(prev=>({...prev, nationality:e.target.value}))}>
            <option value="">All Nationalities</option>
            {nationalities.map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filtered.map(p => (
            <a key={p.id} href={`/players/${p.id}`} className="bg-white/80 border rounded-xl p-3 hover:shadow">
              <div className="h-28 bg-gray-50 rounded mb-2 overflow-hidden flex items-center justify-center">
                {p.photo ? <img src={p.photo} alt={p.full_name} className="object-cover h-full"/> : <span className="text-xs text-gray-400">No photo</span>}
              </div>
              <div className="text-sm font-medium">{p.full_name}</div>
              <div className="text-xs text-gray-500">{p.role} • {p.nationality}</div>
            </a>
          ))}
        </div>
      </main>
      <Footer/>
    </div>
  )
}
