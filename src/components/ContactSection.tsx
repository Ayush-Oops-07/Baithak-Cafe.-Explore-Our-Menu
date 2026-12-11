import React from 'react';
import {
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { CAFE_INFO } from '../data/cafeInfo';
import { MagneticButton } from './MagneticButton';

export const ContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      className="relative border-t border-[#C89B66]/15 bg-[#F7F0E5] py-24 text-[#211812] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Business Details */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#70452D]">
              <Sparkles className="h-3.5 w-3.5 text-[#C89B66]" />
              <span>Visit Us in Rath</span>
            </div>
            <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight text-[#211812] sm:text-5xl">
              Pull Up a Chair at <span className="italic text-[#70452D]">Baithak Cafe</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#211812]/75 sm:text-base">
              Drop in for evening chai, weekend pizza nights, board games with friends, or ping us on
              WhatsApp for doorstep delivery across Rath.
            </p>

            {/* Details Stack */}
            <div className="mt-8 space-y-5 border-t border-[#211812]/12 pt-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#70452D]/35 bg-[#FFFAF2] text-[#70452D]">
                  <UserCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#70452D]">
                    Cafe Owner
                  </p>
                  <p className="mt-1 text-base font-semibold text-[#211812]">
                    {CAFE_INFO.ownerName}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#70452D]/35 bg-[#FFFAF2] text-[#70452D]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#70452D]">
                    Address
                  </p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-[#211812]">
                    {CAFE_INFO.address.line1}
                    <br />
                    {CAFE_INFO.address.line2}
                    <br />
                    {CAFE_INFO.address.line3}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#70452D]/35 bg-[#FFFAF2] text-[#70452D]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#70452D]">
                    Phone & WhatsApp
                  </p>
                  <a
                    href={`tel:${CAFE_INFO.phoneRaw}`}
                    className="mt-1 inline-block text-base font-semibold text-[#211812] hover:text-[#70452D]"
                  >
                    {CAFE_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#70452D]/35 bg-[#FFFAF2] text-[#70452D]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#70452D]">
                    Email
                  </p>
                  <a
                    href={`mailto:${CAFE_INFO.email}`}
                    className="mt-1 inline-block break-all text-sm font-medium text-[#211812] hover:text-[#70452D]"
                  >
                    {CAFE_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-9 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
              <MagneticButton
                asAnchor
                href={`tel:+${CAFE_INFO.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 border border-[#211812] bg-[#211812] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFAF2] transition-colors hover:bg-[#70452D]"
              >
                <Phone className="h-4 w-4 text-[#C89B66]" />
                <span>Call Now</span>
              </MagneticButton>

              <MagneticButton
                asAnchor
                href={CAFE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#C89B66] bg-[#C89B66] px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#211812] transition-colors hover:bg-[#FFFAF2]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </MagneticButton>

              <MagneticButton
                asAnchor
                href={CAFE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#211812]/25 bg-[#FFFAF2] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#211812] transition-colors hover:border-[#211812]"
              >
                <Instagram className="h-4 w-4 text-[#70452D]" />
                <span>Instagram</span>
              </MagneticButton>

              <MagneticButton
                asAnchor
                href={`mailto:${CAFE_INFO.email}`}
                className="inline-flex items-center justify-center gap-2 border border-[#211812]/25 bg-[#FFFAF2] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#211812] transition-colors hover:border-[#211812]"
              >
                <Mail className="h-4 w-4 text-[#70452D]" />
                <span>Email</span>
              </MagneticButton>
            </div>
          </div>

          {/* Right Google Maps Embed & Cafe Snapshot */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden border border-[#211812]/15 bg-[#211812] p-3">
              <div className="relative min-h-[340px] flex-1 overflow-hidden bg-[#18110c] sm:min-h-[420px]">
                <iframe
                  title="Baithak Cafe Rath Location Map"
                  src={CAFE_INFO.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[340px] w-full border-0 grayscale-[20%] contrast-[1.04] sm:min-h-[420px]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 px-3 pb-2 pt-4 text-[#FFFAF2]">
                <div>
                  <p className="font-serif text-xl">In front of Shivam Palace, Kurra Road</p>
                  <p className="text-xs uppercase tracking-[0.22em] text-[#C89B66]">
                    Rath, Uttar Pradesh – 210431
                  </p>
                </div>
                <a
                  href={CAFE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#C89B66]/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C89B66] transition-colors hover:bg-[#C89B66] hover:text-[#211812]"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
