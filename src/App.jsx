import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Showcase from './components/Showcase.jsx'
import Bio from './components/Bio.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App(){
  return (
    <div className="font-body text-stone-800">
      <Header />
      <main>
        <Hero />
        <Showcase />
        <Bio />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
