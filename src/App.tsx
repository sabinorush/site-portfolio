import { LanguageProvider } from './context/LanguageContext'
import { TooltipProvider } from '@/components/ui/tooltip'
import Header from './components/Header'
import Hero from './components/Hero'
import BusinessTypes from './components/BusinessTypes'
import Services from './components/Services'
import Cases from './components/Cases'
import Process from './components/Process'
import About from './components/About'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <LanguageProvider>
      <TooltipProvider>
        <div className="min-h-screen bg-background text-foreground">
          <Header />
          <main>
            <Hero />
            <BusinessTypes />
            <Cases />
            <Services />
            <Process />
            <About />
            <Faq />
            <Contact />
          </main>
          <Footer />
        </div>
      </TooltipProvider>
    </LanguageProvider>
  )
}
