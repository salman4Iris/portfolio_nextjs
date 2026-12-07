'use client';

import { MobileAutoCarousel } from '@/components/MobileAutoCarousel';
import type { Certification } from '@/types';

interface CertificationGridProps {
  readonly certifications: readonly Certification[];
}

export function CertificationGrid({ certifications }: CertificationGridProps): JSX.Element {
  return (
    <MobileAutoCarousel
      ariaLabel="Certificates and credentials"
      desktopLayoutClassName="md:grid md:grid-cols-[repeat(auto-fit,minmax(280px,1fr))] md:gap-3 md:overflow-visible md:snap-none md:scroll-auto"
      getItemKey={(certification: Certification): string => certification.id}
      items={certifications}
      renderItem={(certification: Certification): JSX.Element => {
        const issueDate: string = new Intl.DateTimeFormat('en', {
          month: 'short',
          year: 'numeric',
        }).format(new Date(`${certification.issueDate.slice(0, 7)}-01T12:00:00`));

        return (
          <article className="surface-card mx-auto flex h-auto w-full max-w-xs flex-col p-4 md:mx-0 md:h-full md:max-w-none">
            {/*
            Temporarily hidden to preview the card layout without a certificate image.
            {certification.image && (
              <div className="relative mx-auto mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl">
                <Image
                  src={certification.image}
                  alt={`${certification.title} certificate`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-contain"
                />
              </div>
            )}
            */}
            <div className="mb-4">
              <p className="text-xs font-bold tracking-wide text-cyan-700 uppercase dark:text-cyan-300">
                {certification.issuer}
              </p>
              <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                {certification.title}
              </h3>
            </div>

            <div className="space-y-3">
              <p className="text-sm text-slate-600 dark:text-slate-400">Issued {issueDate}</p>
              {certification.credentialId && (
                <p className="break-all text-xs text-slate-500 dark:text-slate-400">
                  Credential ID: {certification.credentialId}
                </p>
              )}
              <div className="flex flex-wrap gap-x-4 gap-y-3">
                {certification.credentialUrl && (
                  <a
                    href={certification.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex font-bold text-cyan-700 transition-colors hover:text-pink-600 dark:text-cyan-300 dark:hover:text-pink-400"
                  >
                    View credential{' '}
                    <span className="ml-1" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                )}
                {certification.image && (
                  <a
                    href={certification.image}
                    download={`${certification.id}.jpg`}
                    className="inline-flex font-bold text-pink-600 transition-colors hover:text-cyan-700 dark:text-pink-400 dark:hover:text-cyan-300"
                  >
                    Download certificate
                  </a>
                )}
              </div>
            </div>
          </article>
        );
      }}
      slideLabel="certificate"
    />
  );
}
