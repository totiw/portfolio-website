import About from '@/components/section/about'
import Hero from '@/components/section/hero'

export default function Home() {
  return (
    <main className='flex w-full flex-col'>
      <Hero />
      <About />
    </main>
  )
}
