import { MotionConfig } from 'framer-motion'
import { AboutSection } from './components/AboutSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { GallerySection } from './components/GallerySection'
import { HeroSection } from './components/HeroSection'
import { IntroLoader } from './components/IntroLoader'
import { JourneySection } from './components/JourneySection'
import { LearningSection } from './components/LearningSection'
import { Navbar } from './components/Navbar'
import { ProjectsSection } from './components/ProjectsSection'
import { ResearchSection } from './components/ResearchSection'
import { LanguageProvider, useLanguage } from './context/LanguageContext'
import { ThemeProvider } from './context/ThemeContext'

function PortfolioShell() {
  const { t } = useLanguage()

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.a11y.skipToContent}
      </a>
      <IntroLoader />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <JourneySection />
        <ResearchSection />
        <ProjectsSection />
        <LearningSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LanguageProvider>
          <PortfolioShell />
        </LanguageProvider>
      </ThemeProvider>
    </MotionConfig>
  )
}
