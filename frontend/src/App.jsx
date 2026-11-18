import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Activities from './components/Activities'
import Gallery from './components/Gallery'
import Members from './components/Members'
import CallToAction from './components/CallToAction'
import Footer from './components/Footer'

//componente principal que ensambla todas las secciones
export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Activities />
        <Gallery />
        <Members />
        <CallToAction />
      </main>
      <Footer />
    </div>
  )
}
