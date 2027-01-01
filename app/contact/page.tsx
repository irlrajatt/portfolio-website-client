import { Instagram, Mail, MessageCircle, Phone } from 'lucide-react';
import { siteData } from '@/content/site';
import { teamMembers } from '@/content/team';
import { buildPageMetadata } from '@/lib/metadata';
import { SectionHeading } from '@/components/SectionHeading';
import { ContactForm } from '@/components/ContactForm';

export const metadata = buildPageMetadata({
  title: 'Contact',
  description:
    'Contact NEFFEX EDITZ (Tushar and Ankit) for freelance video editing projects and creative collaborations.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <section className="relative bg-bg py-[clamp(4rem,8vw,7rem)]">
      <div
        className="section-ambient pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-container px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          {/* Left column: verified contact details */}
          <div className="lg:col-span-5 space-y-7">
            <SectionHeading
              as="h1"
              eyebrow="Contact"
              title="Let's Collaborate"
              description="Open to freelance video editing projects and creative collaborations. Reach NEFFEX EDITZ via email, phone, WhatsApp, or Instagram."
            />

            <div className="card-surface p-6 space-y-4">
              <div>
                <p className="mono-label text-brand-soft mb-1.5">Shared Email</p>
                <a
                  href={siteData.contact.emailHref}
                  className="inline-flex min-h-[40px] items-center gap-2.5 text-sm text-text hover:text-brand-soft transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-brand-soft shrink-0" aria-hidden="true" />
                  <span>{siteData.contact.email}</span>
                </a>
              </div>

              <div className="pt-3 border-t border-line">
                <p className="mono-label text-brand-soft mb-1.5">Instagram</p>
                <a
                  href={siteData.contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2.5 text-sm text-text hover:text-brand-soft transition-colors"
                >
                  <Instagram className="h-4 w-4 text-brand-soft shrink-0" aria-hidden="true" />
                  <span>{siteData.contact.instagramHandle}</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {teamMembers.map((member) => (
                <div key={member.id} className="card-surface p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-heading-tight text-lg font-semibold text-text">
                      {member.name}
                    </h2>
                    <span className="font-mono text-xs text-muted">
                      {member.phone}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={member.phoneHref}
                      className="btn-secondary !min-h-[42px] !px-4 text-sm flex-1"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call
                    </a>
                    <a
                      href={member.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary !min-h-[42px] !px-4 text-sm flex-1"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: contact form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
