import Section from '@/components/client/section'
import SectionLabel from '@/components/client/section-label'
import { sections } from '@/data/site'

export default function Certificate() {
  return (
    <Section id='certificate' tone='surface' className='h-screen'>
      <SectionLabel className='top-16 lg:absolute lg:left-40'>
        {sections.certificates.label}
      </SectionLabel>
    </Section>
  )
}
