import { cn } from 'cn'

export default function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return <p className={cn('text-brand text-base font-semibold', className)}>{children}</p>
}

export function SectionHeading({
  children,
  className,
  as: Tag = 'h2',
}: {
  children: React.ReactNode
  className?: string
  as?: 'h1' | 'h2' | 'h3'
}) {
  return (
    <Tag className={cn('text-ink font-bold', className)} style={{ lineHeight: 1.2 }}>
      {children}
    </Tag>
  )
}
