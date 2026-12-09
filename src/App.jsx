import { useEffect, useState } from 'react'
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import About from './components/About'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Pricing from './components/Pricing'
import Checklist from './components/Checklist'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import {
  topBarData,
  logoData,
  navLinks,
  heroData,
  statsData,
  aboutData,
  contactData,
  servicesSectionData,
  servicesData,
  gallerySlides,
  pricingData,
  checklistSectionData,
  checklistItems,
  faqSectionData,
  faqData,
  footerData,
} from './data/skpData'

function App() {
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem('theme') === 'dark'
  )

  useEffect(() => {
    document.body.classList.toggle('dark-theme', isDark)
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev)
  }

  return (
    <>
      <TopBar
        href={topBarData.href}
        textBefore={topBarData.textBefore}
        highlightText={topBarData.highlightText}
      />

      <Navbar
        logo={logoData}
        navLinks={navLinks}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
      />

      <main>
        <Hero
          title={heroData.title}
          subtitle={heroData.subtitle}
          description={heroData.description}
          primaryCta={heroData.primaryCta}
          secondaryCta={heroData.secondaryCta}
        />

        <Stats stats={statsData} />

        <About about={aboutData} contact={contactData} />

        <Services
          title={servicesSectionData.title}
          subtitle={servicesSectionData.subtitle}
          services={servicesData}
        />

        <Gallery slides={gallerySlides} />

        <Pricing
          title={pricingData.title}
          description={pricingData.description}
          pdfUrl={pricingData.pdfUrl}
          buttonLabel={pricingData.buttonLabel}
        />

        <Checklist
          sectionData={checklistSectionData}
          items={checklistItems}
        />

        <Faq title={faqSectionData.title} items={faqData} />

        <Contact
          sectionTitle={contactData.sectionTitle}
          formTitle={contactData.formTitle}
          mapEmbedUrl={contactData.mapEmbedUrl}
          mapTitle={contactData.mapTitle}
        />
      </main>

      <Footer
        brand={footerData.brand}
        quickLinksTitle={footerData.quickLinksTitle}
        quickLinks={footerData.quickLinks}
        workshop={footerData.workshop}
        contact={footerData.contact}
        copyright={footerData.copyright}
      />

      <BackToTop />
    </>
  )
}

export default App
