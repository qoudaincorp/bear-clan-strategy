export default function Footer(){
  return (
    <footer className="border-t border-black/5 bg-white">
      <div className="container-fix py-8 text-stone-700 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <p className="text-sm sm:text-base">© {new Date().getFullYear()} NUNIYE. All rights reserved.</p>
        <nav className="flex gap-4 text-sm">
          <a className="hover:text-brand-600" href="#bio">About</a>
          <a className="hover:text-brand-600" href="#showcase">What we do</a>
          <a className="hover:text-brand-600" href="#contact">Contact</a>
        </nav>
      </div>
    </footer>
  )
}
