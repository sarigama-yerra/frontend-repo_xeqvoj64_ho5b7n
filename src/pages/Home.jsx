import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import TeamCard from '../components/TeamCard'
import Footer from '../components/Footer'

export default function Home(){
  const [teams, setTeams] = useState([])
  const [search, setSearch] = useState('')
  const baseUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000'

  useEffect(()=>{
    fetch(`${baseUrl}/api/teams`)
      .then(r=>r.json())
      .then(setTeams)
      .catch(()=>{})
  },[])

  const filtered = teams.filter(t => (
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    (t.city||'').toLowerCase().includes(search.toLowerCase())
  ))

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-amber-50">
      <Navbar onSearch={setSearch}/>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <section className="text-center">
          <div className="mx-auto max-w-2xl">
            <img className="h-20 mx-auto mb-4" src="https://images.unsplash.com/photo-1652513842544-ca66b676757a?ixid=M3w3OTkxMTl8MHwxfHNlYXJjaHwxfHxJUEx8ZW58MHwwfHx8MTc2Mjk1NjUyNHww&ixlib=rb-4.1.0&w=1600&auto=format&fit=crop&q=80" alt="IPL"/>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Indian Premier League</h1>
            <p className="text-gray-600 mt-3">Explore every team, player, coach and owner with rich stats and history.</p>
          </div>
        </section>

        <section className="mt-10">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Teams</h2>
            <a href="/teams" className="text-blue-600 hover:underline text-sm">View all</a>
          </div>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filtered.map(t => (
              <TeamCard key={t.id} team={t}/>
            ))}
          </div>
        </section>
      </main>
      <Footer/>
    </div>
  )
}
