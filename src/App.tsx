import { useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { TechnologySection } from './components/TechnologySection'
import { CatalogSection } from './components/CatalogSection'
import { ProjectModal } from './components/ProjectModal'
import { CalculatorSection } from './components/CalculatorSection'
import { ProcessSection } from './components/ProcessSection'
import { ReviewsSection } from './components/ReviewsSection'
import { FaqSection } from './components/FaqSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import type {
  HouseModel,
  TrimId,
  AttachedEstimate,
} from './data/khvoyaData'

export default function App() {
  const [modalModel, setModalModel] = useState<HouseModel | null>(null)

  // Default state intentionally matches the schematic wireframe prototype (ХВОЯ 72 · Под ключ · 7 700 000 ₽)
  const [selectedModelId, setSelectedModelId] = useState<HouseModel['id']>('khvoya-72')
  const [selectedTrimId, setSelectedTrimId] = useState<TrimId>('turnkey')
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['terrace', 'climate'])

  const [attachedEstimate, setAttachedEstimate] = useState<AttachedEstimate | null>(null)

  const handleSelectForCalculator = (modelId: HouseModel['id']) => {
    setSelectedModelId(modelId)
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleToggleAddon = (addonId: string) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId],
    )
  }

  const handleAttachEstimate = (estimate: AttachedEstimate) => {
    setAttachedEstimate(estimate)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#18211C]">
      <Header />
      <main>
        <Hero />
        <TechnologySection />
        <CatalogSection
          onOpenModal={setModalModel}
          onSelectForCalculator={handleSelectForCalculator}
        />
        <CalculatorSection
          selectedModelId={selectedModelId}
          onModelChange={setSelectedModelId}
          selectedTrimId={selectedTrimId}
          onTrimChange={setSelectedTrimId}
          selectedAddons={selectedAddons}
          onToggleAddon={handleToggleAddon}
          onAttachEstimate={handleAttachEstimate}
        />
        <ProcessSection />
        <ReviewsSection />
        <FaqSection />
        <ContactSection
          attachedEstimate={attachedEstimate}
          onClearEstimate={() => setAttachedEstimate(null)}
        />
      </main>
      <Footer />

      <ProjectModal
        model={modalModel}
        onClose={() => setModalModel(null)}
        onSelectForCalculator={handleSelectForCalculator}
      />
    </div>
  )
}
