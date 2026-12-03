import Section from '@/components/client/section'
import SectionLabel from '@/components/client/section-label'
import { sections } from '@/data/site'

export default function About() {
  return (
    <Section id='about' className='h-screen'>
      <SectionLabel className='top-16 lg:absolute lg:left-40'>{sections.about.label}</SectionLabel>
    </Section>
  )
}
