import About from '@/components/section/about'
import Career from '@/components/section/career'
import Certificate from '@/components/section/certificate'
import Contact from '@/components/section/contact'
import Hero from '@/components/section/hero'
import Work from '@/components/section/work'

export default function Home() {
  return (
    <main className='flex w-full flex-col'>
      <Hero />
      <Work />
      <About />
      <Certificate />
      <Career />
      <Contact />
    </main>
  )
}
