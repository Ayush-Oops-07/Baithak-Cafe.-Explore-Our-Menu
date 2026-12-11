import React from 'react';
import { Instagram, Mail, MapPin, MessageCircle, Phone, UserCheck } from 'lucide-react';
import { BaithakLogo } from './BaithakLogo';
import { CAFE_INFO } from '../data/cafeInfo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#211812]/12 bg-[#EFE4D3] py-14 text-[#211812]">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#211812]/12 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <BaithakLogo tone="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#211812]/75">
              {CAFE_INFO.aboutStatement}
            </p>
            <p className="mt-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#70452D]">
              <UserCheck className="h-4 w-4 text-[#70452D]" />
              <span>Owner: {CAFE_INFO.ownerName}</span>
            </p>
            <p className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-[#211812]/65">
              Dine-In • Takeaway • Free Delivery above ₹499
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#70452D]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#211812]/80">
              <li>
                <a href="#home" className="transition-colors hover:text-[#70452D]">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-[#70452D]">
                  About Baithak
                </a>
              </li>
              <li>
                <a href="#menu" className="transition-colors hover:text-[#70452D]">
                  Digital Menu
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition-colors hover:text-[#70452D]">
                  Cafe Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-[#70452D]">
                  Contact & Map
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#70452D]">
              Connect With Us
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-[#211812]/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#70452D]" />
                <span>{CAFE_INFO.address.full}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#70452D]" />
                <a href={`tel:+${CAFE_INFO.phoneRaw}`} className="hover:text-[#70452D]">
                  {CAFE_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#70452D]" />
                <a href={`mailto:${CAFE_INFO.email}`} className="break-all hover:text-[#70452D]">
                  {CAFE_INFO.email}
                </a>
              </p>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={CAFE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Baithak Cafe WhatsApp"
                className="flex h-10 w-10 items-center justify-center border border-[#211812]/20 bg-[#FFFAF2] text-[#211812] transition-colors hover:border-[#211812] hover:bg-[#211812] hover:text-[#FFFAF2]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={CAFE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Baithak Cafe Instagram"
                className="flex h-10 w-10 items-center justify-center border border-[#211812]/20 bg-[#FFFAF2] text-[#211812] transition-colors hover:border-[#211812] hover:bg-[#211812] hover:text-[#FFFAF2]"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-center text-xs text-[#211812]/68 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} Baithak Cafe, Rath (UP) • Owner: {CAFE_INFO.ownerName}
          </p>
          <p className="tracking-wide">
            Design &amp; Developed by{' '}
            <a
              href={CAFE_INFO.credits.developerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#70452D] underline decoration-[#C89B66] underline-offset-4 transition-colors hover:text-[#211812]"
            >
              {CAFE_INFO.credits.developerName}
            </a>{' '}
            &amp;{' '}
            <a
              href={CAFE_INFO.credits.studioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#70452D] underline decoration-[#C89B66] underline-offset-4 transition-colors hover:text-[#211812]"
            >
              {CAFE_INFO.credits.studioName}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
