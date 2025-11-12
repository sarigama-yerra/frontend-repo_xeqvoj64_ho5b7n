import { Link } from 'react-router-dom'

export default function TeamCard({ team }) {
  return (
    <Link to={`/teams/${team.slug}`} className="group">
      <div className="bg-white/80 backdrop-blur border border-white/40 shadow-sm hover:shadow-lg transition rounded-xl p-4 flex flex-col items-center gap-3 h-full">
        <div className="h-20 flex items-center justify-center">
          <img src={team.logo} alt={team.name} className="max-h-20 object-contain"/>
        </div>
        <div className="text-center">
          <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition">{team.name}</h3>
          {team.city && <p className="text-xs text-gray-500 mt-1">{team.city}</p>}
        </div>
        {team.colors?.length > 0 && (
          <div className="flex gap-1 mt-1">
            {team.colors.slice(0,3).map((c, idx) => (
              <span key={idx} className="h-2 w-6 rounded-full" style={{backgroundColor: c}}/>
            ))}
          </div>
        )}
      </div>
    </Link>
  )
}
