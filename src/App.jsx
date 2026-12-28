import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import WorkSection from './components/WorkSection.jsx'
import StudioSection from './components/StudioSection.jsx'
import ContactSection from './components/ContactSection.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WorkSection />
        <StudioSection />
        <ContactSection />
      </main>
    </>
  )
}