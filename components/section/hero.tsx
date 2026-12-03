'use client'

import Motion from '@/components/client/motion'
import Section from '@/components/client/section'
import { hero, nav } from '@/data/site'
import { cn } from 'cn'
import Image from 'next/image'
import Link from 'next/link'
import LinkButton from '@/components/client/link-button'

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.25,
      delayChildren: 0.18,
    },
  },
}

const item = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
    },
  },
}

function Navbar() {
  return (
    <nav className='flex gap-10'>
      {nav.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn('text-ink text-base font-medium', 'transition-opacity hover:opacity-60')}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  )
}

export default function Hero() {
  return (
    <Section id='#top' className='h-screen'>
      {/* HEADER */}
      <header className={cn('sticky top-0 z-50', 'lg:px-40 lg:py-10')}>
        <Motion
          initial='hidden'
          whileInView='visible'
          variants={item}
          className='flex items-center'
        >
          <Link href='#top' className={cn('text-ink flex-1 text-base font-bold', 'lg:text-xl')}>
            {hero.name}
          </Link>
          <Navbar />
          <Link
            href={hero.navCta.href}
            className={cn(
              'bg-ink ml-20 rounded-full px-4 py-2 text-base font-semibold text-white',
              'lg:px-6 lg:py-3',
              'transition-opacity hover:opacity-85'
            )}
          >
            {hero.navCta.label}
          </Link>
        </Motion>
      </header>

      {/* HERO */}
      <div className={cn('absolute bottom-0', 'lg:right-40')}>
        <Motion
          initial='hidden'
          whileInView='visible'
          transition={{ delay: 0.5 }}
          variants={item}
          className='relative'
        >
          <span className='absolute z-30 lg:-top-24 lg:right-20'>{hero.note}</span>
          <div
            className={cn(
              'bg-brand absolute hidden h-130 w-130',
              'lg:right-20 lg:bottom-60 lg:block'
            )}
          />
          <Image
            src={hero.portrait.src}
            alt={hero.portrait.alt}
            width={hero.portrait.width}
            height={hero.portrait.height}
            priority
            sizes='(min-width: 1024px) 740px, 100vw'
            className={cn('relative z-10 max-w-180 grayscale', 'lg:-left-40')}
          />
        </Motion>
      </div>

      {/* CONTENT & CTA */}
      <Motion
        initial='hidden'
        whileInView='visible'
        variants={container}
        transition={{ staggerChildren: 0.05, delayChildren: 0.05 }}
        className={cn('relative z-20 flex flex-col', 'lg:-mt-10 lg:gap-16 lg:px-40 lg:py-10')}
      >
        <Motion variants={item}>
          <h1 className='text-[clamp(72px,16vw,240px)] font-bold lg:leading-56'>
            {hero.headline.first}
          </h1>
        </Motion>
        <Motion variants={item} className='lg:order-3 lg:ml-40'>
          <p className={cn('text-brand text-[clamp(64px,14vw,224px)] font-bold', 'lg:leading-52')}>
            {hero.headline.second}
          </p>
        </Motion>
        <Motion variants={item}>
          <p className='text-ink-muted max-w-100 px-4 text-[clamp(16px,1.3vw,72px)]'>
            {hero.intro}
          </p>
        </Motion>
        <Motion variants={item} className={cn('flex flex-wrap gap-4 px-4', 'lg:order-2')}>
          <Motion whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.9 }}>
            <LinkButton
              href={hero.actions[0].href}
              variant='default'
              className={cn(
                'bg-brand hover:bg-brand/90 h-14 rounded-full',
                'lg:px-8 lg:py-3 lg:text-lg'
              )}
            >
              {hero.actions[0].label}
            </LinkButton>
          </Motion>
          <LinkButton
            href={hero.actions[1].href}
            variant='outline'
            className={cn(
              'border-ink hover:bg-ink hover:text-page h-14 rounded-full border bg-transparent',
              'lg:px-8 lg:py-3 lg:text-lg'
            )}
          >
            {hero.actions[1].label}
          </LinkButton>
        </Motion>
        <Motion
          variants={item}
          className={cn('flex items-end', 'lg:absolute lg:top-40 lg:right-40 lg:flex-col lg:gap-6')}
        >
          {hero.tech.map((tech) => (
            <Motion key={tech.name} whileHover={{ scale: 1.2 }}>
              <Image
                src={tech.src}
                alt={tech.name}
                width={40}
                height={40}
                className='size-10 rounded-lg'
              />
            </Motion>
          ))}
        </Motion>
      </Motion>
    </Section>
  )
}
