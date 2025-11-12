import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Owners(){
  const [items, setItems] = useState([])
  const [teams, setTeams] = useState([])
  const [team, setTeam] = useState('')
  const baseUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000'

  useEffect(()=>{
    fetch(`${baseUrl}/api/owners`).then(r=>r.json()).then(setItems)
    fetch(`${baseUrl}/api/teams`).then(r=>r.json()).then(setTeams)
  },[])

  const filtered = team ? items.filter(i=>i.team_slug===team) : items

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-amber-50">
      <Navbar/>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Team Owners</h1>
          <select className="border rounded p-2" value={team} onChange={e=>setTeam(e.target.value)}>
            <option value="">All Teams</option>
            {teams.map(t => <option key={t.slug} value={t.slug}>{t.short_name || t.name}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filtered.map(o => (
            <div key={o.id} className="bg-white/80 border rounded-xl p-3">
              <div className="text-sm font-medium">{o.name}</div>
              {o.company && <div className="text-xs text-gray-500">{o.company}</div>}
              {o.website && <a className="text-xs text-blue-600 underline" href={o.website} target="_blank" rel="noreferrer">Website</a>}
            </div>
          ))}
        </div>
      </main>
      <Footer/>
    </div>
  )
}
