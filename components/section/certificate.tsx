'use client'

import Section from '@/components/client/section'
import SectionLabel from '@/components/client/section-label'
import { type Certificate, certificates, sections } from '@/data/site'
import Motion, { container, item } from '@/components/client/motion'
import Image from 'next/image'

function CertifCard({ certificate }: { certificate: Certificate }) {
  return (
    <Motion variants={item} className='flex flex-col gap-10'>
      <div className='border-rule overflow-hidden rounded-2xl border lg:h-85 lg:min-w-lg'>
        <Image
          src={certificate.image.src}
          alt={certificate.image.alt}
          width={certificate.image.width}
          height={certificate.image.height}
          className='h-auto w-full object-cover lg:h-full'
        />
      </div>
      <div>
        <h3 className='text-2xl font-bold'>{certificate.title}</h3>
        <span>
          {certificate.issuer}, {certificate.year}
        </span>
      </div>
    </Motion>
  )
}

export default function Certificate() {
  return (
    <Section id='certificate' tone='surface' className='h-screen'>
      <Motion initial='hidden' whileInView='visible' variants={container}>
        <Motion variants={item}>
          <SectionLabel className='top-16 lg:absolute lg:left-40'>
            {sections.certificates.label}
          </SectionLabel>
        </Motion>
        <div className='relative flex flex-col gap-20 px-40 lg:top-30'>
          <Motion variants={item}>
            <h3 className='font-bold lg:text-8xl'>{sections.certificates.heading}</h3>
          </Motion>
          <div className='grid grid-cols-1 gap-10 lg:grid-cols-2'>
            {certificates.map((certificate) => (
              <CertifCard key={certificate.id} certificate={certificate} />
            ))}
          </div>
        </div>
      </Motion>
    </Section>
  )
}
