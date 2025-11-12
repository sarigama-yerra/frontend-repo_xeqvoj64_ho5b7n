export default function Footer(){
  return (
    <footer className="mt-16 border-t border-white/30 bg-white/60 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-600">© Indian Premier League. This is an informational fan project.</p>
        <div className="flex items-center gap-4 text-sm">
          <a className="hover:text-blue-600" href="https://www.iplt20.com/" target="_blank" rel="noreferrer">Official Website</a>
          <a className="hover:text-blue-600" href="https://twitter.com/IPL" target="_blank" rel="noreferrer">Twitter</a>
          <a className="hover:text-blue-600" href="https://www.instagram.com/iplt20/" target="_blank" rel="noreferrer">Instagram</a>
          <a className="hover:text-blue-600" href="https://www.facebook.com/IPL/" target="_blank" rel="noreferrer">Facebook</a>
        </div>
      </div>
    </footer>
  )
}
