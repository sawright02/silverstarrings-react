import Navigation   from './components/Navigation'
import Hero         from './components/Hero'
import Story        from './components/Story'
import Process      from './components/Process'
import Collection   from './components/Collection'
import Testimonials from './components/Testimonials'
import Contact      from './components/Contact'
import Footer       from './components/Footer'

export default function App() {
  return (
    <>
      <Navigation />
      <main id="main-content">
        <Hero />
        <Story />
        <Process />
        <Collection />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
