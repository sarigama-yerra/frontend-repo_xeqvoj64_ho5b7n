import { useEffect, useMemo, useState } from 'react'
import Navbar from '../components/Navbar'
import TeamCard from '../components/TeamCard'
import Footer from '../components/Footer'

export default function Teams(){
  const [teams, setTeams] = useState([])
  const [q, setQ] = useState('')
  const baseUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000'

  useEffect(()=>{
    fetch(`${baseUrl}/api/teams`)
      .then(r=>r.json())
      .then(setTeams)
      .catch(()=>{})
  },[])

  const filtered = useMemo(()=> teams.filter(t => (
    t.name.toLowerCase().includes(q.toLowerCase()) ||
    (t.city||'').toLowerCase().includes(q.toLowerCase())
  )), [teams, q])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-amber-50">
      <Navbar onSearch={setQ}/>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-2xl font-bold mb-6">All Teams</h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filtered.map(t => <TeamCard key={t.id} team={t}/>) }
        </div>
      </main>
      <Footer/>
    </div>
  )
}
