import { cn } from 'cn'
import { buttonVariants } from '@/components/ui/button'
import Link from 'next/link'

type Props = {
  href: string
  children: React.ReactNode
  className?: string
  variant?: 'default' | 'outline'
}

export default function LinkButton({ href, children, className, variant = 'default' }: Props) {
  const classes = cn(buttonVariants({ variant }), className)
  if (href.endsWith('.pdf')) {
    return (
      <a href={href} target='_blank' rel='noopener noreferrer' className={classes}>
        {children}
      </a>
    )
  }
  if (href.startsWith('/') || href.startsWith('#')) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }
  return (
    <a href={href} target='_blank' className={classes}>
      {children}
    </a>
  )
}
