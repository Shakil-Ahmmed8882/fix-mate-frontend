## 1. Dark appearance foundation (`site-theme`)

- [x] 1.1 Collapse `src/app/globals.css` token block to a single dark palette (no light-mode
      tokens, no `data-theme` branching, no `prefers-color-scheme` query)
- [x] 1.2 Remove theme toggle infrastructure — no provider, no persistence, no toggle control

## 2. Site chrome (`site-chrome`)

- [x] 2.1 Create `src/design-system/layout/navbar/SiteNavbar.tsx` — logo/brand, nav links
      (Services, How it Works, Become a Technician, Login, Register), thin divider before Register
- [x] 2.2 Create `src/design-system/layout/navbar/NavLink.tsx` — active-route-aware link (uses
      `next/link` + `usePathname`)
- [x] 2.3 Create `src/design-system/layout/navbar/MobileNavDrawer.tsx` — `framer-motion` slide-in
      panel, triggered by a menu button in `SiteNavbar`, shows the same links
- [x] 2.4 Create `src/design-system/layout/footer/SiteFooter.tsx` — grouped nav links,
      social/legal links, copyright line with current year and "FixMate"
- [x] 2.5 Wire `SiteNavbar` and `SiteFooter` into `src/app/layout.tsx` around `{children}`
- [x] 2.6 Update `src/app/layout.tsx` metadata (`title`, `description`) to real FixMate copy

## 3. Home page module (`home-page`)

- [x] 3.1 Scaffold `src/modules/marketing/home/HomeLayout.tsx` composition root
- [x] 3.2 Build `src/modules/marketing/home/sections/HeroSection.tsx` — two-column split
      (headline/copy/CTA/stats left, placeholder visual panel right)
- [x] 3.3 Build `src/modules/marketing/home/sections/ValuePropsSection.tsx` — 3 circular
      icon-badge trust signals directly under the hero
- [x] 3.4 Build `src/modules/marketing/home/sections/ServicesOverviewSection.tsx` — heading/copy
      paired with an info+CTA card, then a service category tile grid below
- [x] 3.5 Build `src/modules/marketing/home/sections/HowItWorksSection.tsx` — ordered steps
      (request → accept → pay → work → review) in a connected bordered strip
- [x] 3.6 Build `src/modules/marketing/home/sections/TrustSection.tsx` — illustrative
      trust/social-proof content, clearly sample data
- [x] 3.7 Build `src/modules/marketing/home/sections/FinalCtaSection.tsx` — closing CTA linking to
      registration
- [x] 3.8 Update `src/app/page.tsx` to render only `<HomeLayout />`

## 4. Polish & verification

- [x] 4.1 Verify responsive layout for hero, value props, services overview, how-it-works, trust,
      and final CTA sections at mobile/tablet/desktop widths
- [x] 4.2 Verify no light-mode tokens or toggle control remain anywhere in the app
- [x] 4.3 Verify navbar mobile drawer opens/closes and active-route indication works on
      `/services` (or nearest existing route)
- [x] 4.4 Run `pnpm lint` and `tsc --noEmit`; fix any violations
- [x] 4.5 Manually walk the home page in a browser end-to-end per `src/docs/BRD.md` §8 success
      criteria
