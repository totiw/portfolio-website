import Section from '@/components/client/section'
import SectionLabel from '@/components/client/section-label'
import { sections } from '@/data/site'

export default function Career() {
  return (
    <Section id='career' className='h-screen'>
      <SectionLabel className='top-16 lg:absolute lg:left-40'>{sections.career.label}</SectionLabel>
    </Section>
  )
}
