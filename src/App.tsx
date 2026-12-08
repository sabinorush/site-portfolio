import { Header } from '@/sections/Header'
import { Hero } from '@/sections/Hero'
import { Servicos } from '@/sections/Servicos'
import { Projetos } from '@/sections/Projetos'
import { Experiencia } from '@/sections/Experiencia'
import { Contato } from '@/sections/Contato'
import { Footer } from '@/sections/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-bg-page text-text-primary">
      <Header />
      <main>
        <Hero />
        <Servicos />
        <Projetos />
        <Experiencia />
        <Contato />
      </main>
      <Footer />
    </div>
  )
}
