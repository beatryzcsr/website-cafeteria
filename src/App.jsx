//importando os componentes da aplicação
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Benefits from './components/Benefits'
import Products from './components/Products'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

//componente principal da aplicação, renderizando os componentes importados
function App () {
  return (
    <>
      <Navbar />
      <Hero />
      <Benefits />
      <Products />
      <Testimonials />
      <Footer />
    </>
  )
}

export default App