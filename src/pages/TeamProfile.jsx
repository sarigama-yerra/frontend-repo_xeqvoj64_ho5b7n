import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function TeamProfile(){
  const [team, setTeam] = useState(null)
  const baseUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000'

  const slug = window.location.pathname.split('/').pop()

  useEffect(()=>{
    fetch(`${baseUrl}/api/teams/${slug}`).then(r=>r.json()).then(setTeam)
  }, [slug])

  if(!team) return <div className="min-h-screen flex items-center justify-center">Loading...</div>

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-amber-50">
      <Navbar/>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white/80 backdrop-blur rounded-2xl p-6 border">
          <div className="flex items-start gap-4">
            <img src={team.logo} alt={team.name} className="h-20"/>
            <div>
              <h1 className="text-2xl font-bold">{team.name}</h1>
              <p className="text-gray-600">{team.city} • Home: {team.home_ground}</p>
              <div className="flex gap-2 mt-2">
                {team.colors?.map((c,i)=> <span key={i} className="h-3 w-8 rounded-full" style={{backgroundColor:c}}/>) }
              </div>
              <div className="mt-3 text-sm">
                <p><span className="font-semibold">Captain:</span> {team.captain}</p>
                <p><span className="font-semibold">Head Coach:</span> {team.head_coach}</p>
              </div>
              <div className="mt-3 flex gap-3 text-blue-600 text-sm">
                {team.website && <a className="underline" href={team.website} target="_blank" rel="noreferrer">Website</a>}
                {team.twitter && <a className="underline" href={team.twitter} target="_blank" rel="noreferrer">Twitter</a>}
                {team.instagram && <a className="underline" href={team.instagram} target="_blank" rel="noreferrer">Instagram</a>}
              </div>
            </div>
          </div>

          {team.achievements?.length > 0 && (
            <div className="mt-6">
              <h3 className="font-semibold mb-2">Achievements</h3>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                {team.achievements.map((a,i)=> <li key={i}>{a}</li>)}
              </ul>
            </div>
          )}

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-lg font-bold">Players</h2>
              {Object.entries(team.players || {}).map(([role, players])=> (
                players.length > 0 && (
                  <div key={role} className="mt-3">
                    <h4 className="font-semibold text-sm text-gray-600">{role}</h4>
                    <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {players.map(p => (
                        <a key={p.id} href={`/players/${p.id}`} className="bg-white border rounded-lg p-3 hover:shadow">
                          <div className="h-20 bg-gray-50 rounded mb-2 overflow-hidden flex items-center justify-center">
                            {p.photo ? <img src={p.photo} alt={p.full_name} className="object-cover h-full"/> : <span className="text-xs text-gray-400">No photo</span>}
                          </div>
                          <div className="text-sm font-medium">{p.full_name}</div>
                          <div className="text-xs text-gray-500">{p.role}</div>
                        </a>
                      ))}
                    </div>
                  </div>
                )
              ))}
            </div>
            <div>
              <h2 className="text-lg font-bold">Staff & Owners</h2>
              <div className="mt-3">
                <h4 className="font-semibold text-sm text-gray-600">Staff</h4>
                <ul className="mt-2 grid grid-cols-2 gap-3">
                  {(team.staff||[]).map(s => (
                    <li key={s.id} className="bg-white border rounded-lg p-3">
                      <div className="text-sm font-medium">{s.full_name}</div>
                      <div className="text-xs text-gray-500">{s.role}</div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4">
                <h4 className="font-semibold text-sm text-gray-600">Owners</h4>
                <ul className="mt-2 grid grid-cols-2 gap-3">
                  {(team.owners||[]).map(o => (
                    <li key={o.id} className="bg-white border rounded-lg p-3">
                      <div className="text-sm font-medium">{o.name}</div>
                      {o.company && <div className="text-xs text-gray-500">{o.company}</div>}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer/>
    </div>
  )
}
