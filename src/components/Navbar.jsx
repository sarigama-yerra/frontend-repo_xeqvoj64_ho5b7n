import { Link, NavLink } from 'react-router-dom'
import { Search } from 'lucide-react'

export default function Navbar({ onSearch }) {
  return (
    <header className="sticky top-0 z-40 backdrop-blur border-b border-white/20 bg-white/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src="https://images.unsplash.com/photo-1652513842544-ca66b676757a?ixid=M3w3OTkxMTl8MHwxfHNlYXJjaHwxfHxJUEx8ZW58MHwwfHx8MTc2Mjk1NjUyNHww&ixlib=rb-4.1.0&w=1600&auto=format&fit=crop&q=80" alt="IPL" className="h-8"/>
          <span className="font-bold">IPL Encyclopedia</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <NavLink to="/teams" className={({isActive}) => isActive ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}>Teams</NavLink>
          <NavLink to="/players" className={({isActive}) => isActive ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}>Players</NavLink>
          <NavLink to="/staff" className={({isActive}) => isActive ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}>Coaching & Management</NavLink>
          <NavLink to="/owners" className={({isActive}) => isActive ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}>Owners</NavLink>
        </nav>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"/>
            <input
              type="text"
              placeholder="Search teams, players, owners..."
              onChange={(e)=>onSearch?.(e.target.value)}
              className="pl-8 pr-3 py-2 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 w-56"
            />
          </div>
        </div>
      </div>
    </header>
  )
}
