'use client'

import Section from '@/components/client/section'
import SectionLabel from '@/components/client/section-label'
import { about, EducationEntry, sections } from '@/data/site'
import Motion from '@/components/client/motion'
import { cn } from 'cn'

function EducationItem({
  education,
  className,
}: {
  education: EducationEntry
  className?: string
}) {
  return (
    <div className='border-l-brand flex flex-col gap-4 border-l-6 px-6'>
      <h3 className='text-3xl leading-9 font-bold'>{education.degree}</h3>
      <span className='text-ink text-base font-medium'>
        {education.institution}, {education.period}
      </span>
      <p className='text-ink-muted text-base'>{education.description}</p>
    </div>
  )
}

export default function About() {
  const [first, second] = about.education
  return (
    <Section id='about' className='h-screen'>
      <SectionLabel className='top-16 lg:absolute lg:left-40'>{sections.about.label}</SectionLabel>

      <Motion className='grid gap-30 px-40 lg:grid-cols-2 lg:py-16'>
        {/* LEFT */}
        <div className='flex flex-col gap-0'>
          <span
            className={cn(
              'text-watermark pointer-events-none leading-none font-bold tracking-tighter select-none',
              'lg:text-[clamp(160px,20vw,300px)]'
            )}
          >
            {about.watermark}
          </span>
          <div
            className={cn(
              'bg-cardbg relative gap-8 space-y-9 p-8',
              'lg:-top-20 lg:flex-col lg:leading-9.5'
            )}
          >
            {about.bio.map((bio) => (
              <p key={bio} className='text-ink text-lg lg:text-2xl'>
                {bio}
              </p>
            ))}
          </div>
        </div>
        {/* RIGHT */}
        <div className='flex lg:flex-col lg:justify-between'>
          <div className='flex flex-col gap-8'>
            <span className='text-ink-muted text-lg font-semibold'>
              {sections.about.educationLabel}
            </span>
            <hr className='border-b-ink/80 mt-4 border' />
            <EducationItem education={first} />
          </div>
          <EducationItem education={second} />
        </div>
      </Motion>
    </Section>
  )
}
