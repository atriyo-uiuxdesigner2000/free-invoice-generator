import React from 'react';
import { SEO_TEMPLATES } from '../data/seoTemplates';

interface FooterDirectoryProps {
  currentSlug: string;
  onNavigate: (path: string) => void;
}

export const FooterDirectory: React.FC<FooterDirectoryProps> = ({
  currentSlug,
  onNavigate,
}) => {
  const professionTemplates = SEO_TEMPLATES.filter((t) => t.category === 'profession');
  const countryTemplates = SEO_TEMPLATES.filter((t) => t.category === 'country');
  const documentTemplates = SEO_TEMPLATES.filter((t) => t.category === 'document');

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer
      id="templates"
      className="no-print border-t border-[#E5E3DD] dark:border-[#303742] bg-white dark:bg-[#232931] mt-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E5E3DD] dark:border-[#303742]">
          <div className="space-y-1.5">
            <h2 className="text-lg font-semibold text-[#1E242B] dark:text-[#E6E8EB]">
              Invoice Templates Directory
            </h2>
            <p className="text-sm text-[#5A6572] dark:text-[#9CA6B2]">
              Pick a pre-configured template tailored to your profession, tax region, or document type.
            </p>
          </div>
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              currentSlug === ''
                ? 'text-[#2F7A78] dark:text-[#4FA3A0] underline underline-offset-4'
                : 'text-[#4D5661] dark:text-[#9CA6B2] hover:text-[#1E242B] dark:hover:text-[#E6E8EB]'
            }`}
          >
            General Free Invoice Generator
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1: By Profession */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-[#5A6572] dark:text-[#9CA6B2] tracking-wide">
              By Profession
            </h3>
            <ul className="space-y-2">
              {professionTemplates.map((tpl) => {
                const path = `/template/${tpl.slug}`;
                const isActive = currentSlug === tpl.slug;
                return (
                  <li key={tpl.slug}>
                    <a
                      href={path}
                      onClick={(e) => handleLinkClick(e, path)}
                      className={`inline-block py-0.5 text-sm transition-colors ${
                        isActive
                          ? 'text-[#2F7A78] dark:text-[#4FA3A0] font-medium underline underline-offset-4'
                          : 'text-[#1E242B] dark:text-[#E6E8EB] hover:text-[#2F7A78] dark:hover:text-[#4FA3A0] hover:underline underline-offset-4'
                      }`}
                    >
                      {tpl.directoryLabel}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 2: By Country & Tax */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-[#5A6572] dark:text-[#9CA6B2] tracking-wide">
              By Country & Tax
            </h3>
            <ul className="space-y-2">
              {countryTemplates.map((tpl) => {
                const path = `/template/${tpl.slug}`;
                const isActive = currentSlug === tpl.slug;
                return (
                  <li key={tpl.slug}>
                    <a
                      href={path}
                      onClick={(e) => handleLinkClick(e, path)}
                      className={`inline-block py-0.5 text-sm transition-colors ${
                        isActive
                          ? 'text-[#2F7A78] dark:text-[#4FA3A0] font-medium underline underline-offset-4'
                          : 'text-[#1E242B] dark:text-[#E6E8EB] hover:text-[#2F7A78] dark:hover:text-[#4FA3A0] hover:underline underline-offset-4'
                      }`}
                    >
                      {tpl.directoryLabel}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 3: By Document Type */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-[#5A6572] dark:text-[#9CA6B2] tracking-wide">
              By Document Type
            </h3>
            <ul className="space-y-2">
              {documentTemplates.map((tpl) => {
                const path = `/template/${tpl.slug}`;
                const isActive = currentSlug === tpl.slug;
                return (
                  <li key={tpl.slug}>
                    <a
                      href={path}
                      onClick={(e) => handleLinkClick(e, path)}
                      className={`inline-block py-0.5 text-sm transition-colors ${
                        isActive
                          ? 'text-[#2F7A78] dark:text-[#4FA3A0] font-medium underline underline-offset-4'
                          : 'text-[#1E242B] dark:text-[#E6E8EB] hover:text-[#2F7A78] dark:hover:text-[#4FA3A0] hover:underline underline-offset-4'
                      }`}
                    >
                      {tpl.directoryLabel}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-[#E5E3DD] dark:border-[#303742] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#5A6572] dark:text-[#9CA6B2]">
          <div>
            ClearBill · Free browser-based invoice generator with local storage privacy.
          </div>
          <div>
            No accounts · No watermarks · Exported via A4 print PDF
          </div>
        </div>
      </div>
    </footer>
  );
};
