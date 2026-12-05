import { Header } from '@/sections/Header'
import { Hero } from '@/sections/Hero'
import { SolutionsIntro } from '@/sections/SolutionsIntro'
import { CaseAgente } from '@/sections/CaseAgente'
import { CaseCrm } from '@/sections/CaseCrm'
import { CaseSobMedida } from '@/sections/CaseSobMedida'
import { Ciclo } from '@/sections/Ciclo'
import { Experiencia } from '@/sections/Experiencia'
import { Contato } from '@/sections/Contato'
import { Footer } from '@/sections/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-bg-page text-text-primary">
      <Header />
      <main>
        <Hero />
        <SolutionsIntro />
        <CaseAgente />
        <CaseCrm />
        <CaseSobMedida />
        <Ciclo />
        <Experiencia />
        <Contato />
      </main>
      <Footer />
    </div>
  )
}
