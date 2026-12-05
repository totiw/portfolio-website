'use client'

import Section from '@/components/client/section'
import SectionLabel from '@/components/client/section-label'
import { CareerEntry, careers, sections } from '@/data/site'
import Motion, { container, item } from '@/components/client/motion'
import { cn } from 'cn'

function CareerPath({ career }: { career: CareerEntry }) {
  return (
    <li className={cn('group relative grid grid-cols-2', 'not-first:-mt-20 odd:-me-3 even:-ms-3')}>
      <Motion
        variants={item}
        className={cn(
          'relative flex items-start gap-4',
          'group-odd:flex-row-reverse group-odd:text-right group-even:order-last'
        )}
      >
        <span
          className={cn('relative top-1/2 size-3 shrink-0 origin-center rounded-full bg-blue-600')}
        >
          <span
            className={cn(
              'bg-brand/60 absolute -top-1/3 -left-1/3 z-0 size-5 rounded-full',
              'transition-all duration-300 group-hover:scale-125'
            )}
          ></span>
        </span>
        <div className='flex flex-col gap-2'>
          <time
            className={cn(
              career.current ? 'text-brand text-6xl lg:text-8xl' : 'text-ink text-5xl lg:text-6xl',
              'lg:leading-1.2 leading-none font-bold'
            )}
          >
            {career.year}
          </time>
          <h3 className='text-ink text-xl font-bold lg:text-2xl'>{career.role}</h3>
          <p className='text-ink-muted text-base'>{career.description}</p>
        </div>
      </Motion>
      <div aria-hidden='true'></div>
    </li>
  )
}

export default function Career() {
  return (
    <Section id='career' className='h-screen'>
      <Motion initial='hidden' whileInView='visible' variants={container}>
        <Motion variants={item}>
          <SectionLabel className='top-16 lg:absolute lg:left-40'>
            {sections.career.label}
          </SectionLabel>
        </Motion>
        <div className='relative flex flex-col px-40 lg:top-30'>
          <Motion variants={item}>
            <h3 className='font-bold lg:text-8xl'>{sections.career.heading}</h3>
          </Motion>
          <Motion
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ol
              className={cn(
                'relative space-y-8 px-40',
                'lg:top-10',
                'before:absolute before:top-0 before:left-1/2 before:-translate-x-1/2',
                'before:bg-brand/80 before:h-full before:w-0.5 before:rounded-full'
              )}
            >
              {careers.map((career) => (
                <CareerPath key={career.description} career={career} />
              ))}
            </ol>
          </Motion>
        </div>
      </Motion>
    </Section>
  )
}
