import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Staff(){
  const [items, setItems] = useState([])
  const [teams, setTeams] = useState([])
  const [team, setTeam] = useState('')
  const baseUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000'

  useEffect(()=>{
    fetch(`${baseUrl}/api/staff`).then(r=>r.json()).then(setItems)
    fetch(`${baseUrl}/api/teams`).then(r=>r.json()).then(setTeams)
  },[])

  const filtered = team ? items.filter(i=>i.team_slug===team) : items

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-amber-50">
      <Navbar/>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Coaching & Management</h1>
          <select className="border rounded p-2" value={team} onChange={e=>setTeam(e.target.value)}>
            <option value="">All Teams</option>
            {teams.map(t => <option key={t.slug} value={t.slug}>{t.short_name || t.name}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filtered.map(s => (
            <div key={s.id} className="bg-white/80 border rounded-xl p-3">
              <div className="h-28 bg-gray-50 rounded mb-2 flex items-center justify-center text-xs text-gray-400">No photo</div>
              <div className="text-sm font-medium">{s.full_name}</div>
              <div className="text-xs text-gray-500">{s.role}</div>
            </div>
          ))}
        </div>
      </main>
      <Footer/>
    </div>
  )
}
