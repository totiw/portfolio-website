'use client'

import { useState } from 'react'
import Image from 'next/image'
import Section from '@/components/client/section'
import SectionLabel, { SectionHeading } from '@/components/client/section-label'
import Motion, { container, item } from '@/components/client/motion'
import LinkButton from '@/components/client/link-button'
import { projects, sections } from '@/data/site'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Badge } from '../ui/badge'

export default function Work() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeProject = projects[activeIndex]

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % projects.length)
  }

  const handlePrevious = () => {
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  return (
    <Section id='work' tone='surface' className='h-screen'>
      <Motion initial='hidden' whileInView='visible' variants={container}>
        <Motion variants={item}>
          <SectionLabel className='top-16 lg:absolute lg:left-40'>
            {sections.work.label}
          </SectionLabel>
        </Motion>
        <div className='relative top-24 mx-auto flex w-4/5 flex-col'>
          <Motion variants={item} className='self-end'>
            <SectionHeading className='text-6xl lg:text-9xl'>
              {sections.work.heading}
            </SectionHeading>
          </Motion>
          <Motion
            key={activeIndex}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            viewport={{ once: true, amount: 0.5 }}
            className='relative flex gap-4'
          >
            <div className='overflow-hidden border lg:h-139.25 lg:w-240'>
              <Image
                loading='eager'
                src={activeProject.image.src}
                alt={activeProject.image.alt}
                width={activeProject.image.width}
                height={activeProject.image.height}
                sizes='(min-width: 768px) 800px, 100vw'
                className='h-auto w-full object-cover lg:h-full'
              />
            </div>
            <article
              className={cn(
                'bg-carddark text-ink-invert relative flex flex-col gap-8 p-8',
                'lg:absolute lg:right-0 lg:-bottom-20 lg:h-104 lg:w-132'
              )}
            >
              <h3 className='text-3xl leading-tight font-bold lg:text-5xl'>
                {activeProject.title}
              </h3>
              <p className='text-ink-invert-muted lg:text-lg'>{activeProject.description}</p>
              <div className='flex gap-4'>
                {activeProject.stack.map((stack) => (
                  <Badge
                    key={stack}
                    variant='outline'
                    className='text-ink-invert p-4 text-base font-semibold'
                  >
                    {stack}
                  </Badge>
                ))}
              </div>
              <LinkButton
                href={activeProject.href}
                variant='default'
                className='bg-brand hover:bg-brand/90 h-14 self-start rounded-full px-8 text-base font-semibold'
              >
                {activeProject.ctaLabel}
              </LinkButton>
            </article>
          </Motion>
          {/* Navigation */}
          <Motion className='relative z-20 mt-8 flex items-center gap-2'>
            <span className='text-sm font-medium'>
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(projects.length).padStart(2, '0')}
            </span>
            <Button
              variant='default'
              size='icon'
              onClick={handlePrevious}
              aria-label='Previous project'
            >
              <ChevronLeft />
            </Button>
            <Button variant='default' size='icon' onClick={handleNext} aria-label='Next project'>
              <ChevronRight />
            </Button>
          </Motion>
        </div>
      </Motion>
    </Section>
  )
}
