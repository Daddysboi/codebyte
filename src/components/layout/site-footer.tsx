import { Fragment } from 'react'

import { footerColumns, footerLegal, footerSocials } from '@/lib/data/content'

const socialSymbols: Record<string, string> = {
  LinkedIn: 'in',
  TikTok: '♪',
  Instagram: '◎',
}

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#10131d] px-[42px] pt-[94px] pb-[22px] text-white max-[650px]:px-5 max-[650px]:pt-16 max-[650px]:pb-5">
      <div className="absolute bottom-5 left-[-170px] h-[260px] w-[260px] rounded-full bg-[#0edb9c] opacity-40 blur-[40px]" />
      <div className="absolute right-[-170px] top-[30px] h-[260px] w-[260px] rounded-full bg-[#126dff] opacity-40 blur-[40px]" />

      <div className="relative z-[1] mx-auto grid max-w-[1380px] grid-cols-[1.05fr_1fr] gap-[90px] max-[650px]:grid-cols-1 max-[650px]:gap-[45px]">
        <div>
          <h2 className="mb-[38px] text-[clamp(38px,3.5vw,56px)] leading-[1.12] font-normal tracking-[-3px] max-[650px]:text-[34px]">
            The work network
            <br />
            for the AI economy
          </h2>
          <div className="flex gap-[9px]">
            <a
              href="#app-store"
              className="flex min-w-[140px] items-center gap-2 rounded-md bg-[#050509] px-3 py-2 text-white"
            >
              <strong className="text-[24px] leading-none">&#63743;</strong>
              <span className="text-[17px] leading-[0.95]">
                <small className="mb-[2px] block text-[8px]">Download on the</small>
                App Store
              </span>
            </a>
            <a
              href="#google-play"
              className="flex min-w-[140px] items-center gap-2 rounded-md bg-[#050509] px-3 py-2 text-white"
            >
              <strong className="text-[24px] leading-none text-[#22d6ee]">▶</strong>
              <span className="text-[17px] leading-[0.95]">
                <small className="mb-[2px] block text-[8px]">GET IT ON</small>
                Google Play
              </span>
            </a>
          </div>
        </div>

        <div className="mx-auto grid w-full max-w-[1100px] grid-cols-3 gap-9 border-b border-[#334461] pb-10 max-[650px]:grid-cols-2 max-[650px]:gap-7">
          {footerColumns.map((column, columnIndex) => (
            <div key={columnIndex}>
              {column.map((group) => (
                <Fragment key={group.heading}>
                  <h3 className="mb-[17px] text-[13px] font-normal text-[#a6adbf] [&:not(:first-child)]:mt-[42px] max-[650px]:[&:not(:first-child)]:mt-7">
                    {group.heading}
                  </h3>
                  {group.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="mb-[15px] block text-[13px] font-bold text-[#f4f6fb] transition-colors hover:text-lime"
                    >
                      {link.label}
                    </a>
                  ))}
                </Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-[1] mx-auto mt-[42px] mb-[18px] max-w-[1400px] -skew-x-8 origin-bottom-left animate-word-drift text-[clamp(120px,19vw,310px)] font-extrabold italic leading-[0.76] tracking-[-0.1em] whitespace-nowrap text-lime [text-shadow:0_0_60px_rgba(200,255,61,0.08)] max-[650px]:mt-12 max-[650px]:text-[25vw] max-[420px]:text-[28vw]">
        Handshake
      </div>

      <div className="relative z-[1] mx-auto flex max-w-[1400px] items-center justify-between gap-[18px] text-[11px] text-[#c4c7d0] max-[650px]:flex-wrap max-[650px]:items-start max-[650px]:gap-3 max-[650px]:leading-[1.5]">
        <span>© 2026 Wrike. All rights reserved.</span>
        <span className="flex gap-[18px] max-[650px]:flex-wrap max-[650px]:gap-2.5">
          {footerLegal.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </span>
        <span className="flex gap-6 text-[18px] max-[650px]:w-full max-[650px]:justify-end">
          {footerSocials.map((social) => (
            <a key={social.label} href={social.href} aria-label={social.label}>
              {socialSymbols[social.label]}
            </a>
          ))}
        </span>
      </div>
    </footer>
  )
}
