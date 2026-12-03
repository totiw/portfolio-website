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
