import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function PlayerProfile(){
  const [player, setPlayer] = useState(null)
  const baseUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000'
  const id = window.location.pathname.split('/').pop()

  useEffect(()=>{
    fetch(`${baseUrl}/api/players/${id}`).then(r=>r.json()).then(setPlayer)
  }, [id])

  if(!player) return <div className="min-h-screen flex items-center justify-center">Loading...</div>

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-amber-50">
      <Navbar/>
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white/80 border rounded-2xl p-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-1">
              <div className="h-56 bg-gray-50 rounded overflow-hidden flex items-center justify-center">
                {player.photo ? <img src={player.photo} alt={player.full_name} className="object-cover h-full"/> : <span className="text-xs text-gray-400">No photo</span>}
              </div>
            </div>
            <div className="md:col-span-2">
              <h1 className="text-2xl font-bold">{player.full_name}</h1>
              <p className="text-gray-600">{player.role} • {player.nationality}</p>
              <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
                <div><span className="font-semibold">Batting:</span> {player.batting_style || '—'}</div>
                <div><span className="font-semibold">Bowling:</span> {player.bowling_style || '—'}</div>
                <div><span className="font-semibold">Team:</span> <a className="text-blue-600 underline" href={`/teams/${player?.team?.slug || player.team_slug}`}>{player?.team?.short_name || player?.team?.name || 'View'}</a></div>
              </div>
              <div className="mt-6">
                <h3 className="font-semibold mb-2">IPL Stats</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                  {Object.entries(player.stats || {}).map(([k,v]) => (
                    <div key={k} className="bg-white border rounded-lg p-3 text-center">
                      <div className="text-xs uppercase text-gray-500">{k.replace('_',' ')}</div>
                      <div className="text-lg font-semibold">{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer/>
    </div>
  )
}
