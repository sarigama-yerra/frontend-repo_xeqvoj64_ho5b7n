import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Teams from './pages/Teams'
import TeamProfile from './pages/TeamProfile'
import Players from './pages/Players'
import PlayerProfile from './pages/PlayerProfile'
import Staff from './pages/Staff'
import Owners from './pages/Owners'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/teams" element={<Teams/>} />
      <Route path="/teams/:slug" element={<TeamProfile/>} />
      <Route path="/players" element={<Players/>} />
      <Route path="/players/:id" element={<PlayerProfile/>} />
      <Route path="/staff" element={<Staff/>} />
      <Route path="/owners" element={<Owners/>} />
    </Routes>
  )
}

export default App
