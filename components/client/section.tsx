import { cn } from 'cn'
import { ComponentProps } from 'react'

interface SectionProps extends ComponentProps<'section'> {
  tone?: 'page' | 'surface' | 'dark'
}

const toneClass: Record<NonNullable<SectionProps['tone']>, string> = {
  page: 'bg-page text-ink',
  surface: 'bg-surface text-ink',
  dark: 'bg-[#101210] dark:bg-page',
}

export default function Section({ className, tone = 'page', children, ...rest }: SectionProps) {
  return (
    <section className={cn('relative w-full', toneClass[tone], className)} {...rest}>
      {children}
    </section>
  )
}
