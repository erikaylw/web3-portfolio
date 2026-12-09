"use client";

import { useEffect, useState } from "react";

interface LightboxItem {
  src: string;
  title: string;
  location: string;
  desc: string;
}

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  const socials = [
    {
      name: "Twitter / X",
      handle: "@boahamncook",
      url: "https://x.com/boahamncook",
      icon: "𝕏",
    },
    {
      name: "TikTok",
      handle: "@justitia_sol",
      url: "https://www.tiktok.com/@justitia_sol",
      icon: "♪",
    },
  ];

  const capabilities = [
    {
      index: "01",
      title: "Community Moderation & Ops",
      desc: "Managing 100K+ member Telegram communities, resolving 10+ weekly user issues, and keeping regional Web3 channels active, safe, and conducive.",
      href: "#exp-bitget-wallet",
      linkLabel: "See Bitget Wallet & OSL",
    },
    {
      index: "02",
      title: "KOL & Affiliate Partnerships",
      desc: "Sourcing, onboarding, and managing 50+ KOL partnerships across airdrop, degen, finance, and local Indonesian crypto communities.",
      href: "#exp-tevau",
      linkLabel: "See partnership results",
    },
    {
      index: "03",
      title: "Regional BD & Growth (ID)",
      desc: "Driving Indonesian market entry through strategic social campaigns, ecosystem connections, deal closing, and live AMAs with 100+ attendees.",
      href: "#exp-mevx",
      linkLabel: "See BD track record",
    },
    {
      index: "04",
      title: "Web3 Content & Offline Events",
      desc: "Creating DeFi & crypto education on X (4.5K+ followers, 70K top tweet impressions) and TikTok, plus running 5+ offline events across Indonesia.",
      href: "#events",
      linkLabel: "Explore events & content",
    },
  ];

  const projects = [
    {
      title: "Content Creation — Twitter / X",
      desc: "Crypto & finance content with 25K+ tweets, 4.5K followers. Verified account (@boahamncook). Daily market analysis, DeFi education, tax breakdowns, and alpha threads.",
      tags: ["Crypto", "DeFi", "Market Analysis", "Threads"],
      stat: "4.5K+",
      statLabel: "Followers",
      url: "https://x.com/boahamncook",
    },
    {
      title: "TikTok — Crypto Content",
      desc: "Crypto content for the Indonesian audience via @justitia_sol. Market takes, Web3 education, and crypto culture in short-form video.",
      tags: ["Crypto", "Education", "Short-Form", "Community"],
      stat: "Active",
      statLabel: "Creator",
      url: "https://www.tiktok.com/@justitia_sol",
    },
    {
      title: "Telegram — BAEL CALLS",
      desc: "Indonesian Web3 degen & futures trading community (t.me/baelcalls). Serving as Admin — delivering token calls, market insights, community moderation, and project partnerships.",
      tags: ["Telegram", "Token Calls", "Insights", "Partnerships"],
      stat: "11.7K+",
      statLabel: "Subscribers",
      url: "https://t.me/baelcalls",
    },
  ];

  const experiences = [
    {
      id: "exp-bitget-wallet",
      role: "Community Moderator & Account Manager",
      company: "Bitget Wallet",
      logo: "/images/logo-bitget-wallet.png",
      logoType: "icon" as const,
      accent: "#00f0ff",
      period: "Feb 2025 — Present",
      summary:
        "Indonesia Moderator & Account Manager for one of the largest non-custodial Web3 wallets (60M+ users).",
      highlights: [
        "Managing a 100K-member Telegram community and regional X account — grown from 40K to 44K followers.",
        "Handling 10+ user issues weekly alongside daily community questions and regional support.",
        "Coordinating 50+ KOL partnerships spanning airdrop, degen, and local communities — including connecting the NodeGo project with Bitget Wallet.",
      ],
      tags: ["Community", "Account Management", "KOL", "Web3"],
      stats: [
        { value: "100K", label: "TG Members" },
        { value: "44K", label: "X Followers" },
        { value: "50+", label: "KOL Partnerships" },
      ],
      active: true,
    },
    {
      id: "exp-bael-calls",
      role: "Community Admin & Partnerships",
      company: "BAEL CALLS",
      logo: "/images/logo-bael-calls.jpg",
      logoType: "icon" as const,
      accent: "#ff00ff",
      period: "Present",
      url: "https://t.me/baelcalls",
      summary:
        "Admin for an Indonesian Web3 degen hunter & futures trading Telegram community (11.7K+ subscribers).",
      highlights: [
        "Sharing curated token calls and actionable market insights for active Indonesian crypto traders.",
        "Managing daily community engagement, discussions, and member operations on Telegram.",
        "Handling project collaborations and strategic partnerships with Web3 teams and protocols.",
      ],
      tags: ["Community", "Token Calls", "Insights", "Partnerships"],
      stats: [{ value: "11.7K+", label: "TG Subscribers" }],
      active: true,
    },
    {
      id: "exp-osl",
      role: "Moderator Intern",
      company: "OSL Indonesia",
      logo: "/images/logo-osl.png",
      logoType: "icon" as const,
      accent: "#10b981",
      period: "Mar 2026 — May 2026",
      summary:
        "Community moderator intern supporting the regulated Indonesian digital asset & crypto community.",
      highlights: [
        "Handled 10+ user issues weekly and answered daily community questions with clear, timely support.",
        "Maintained a safe, welcoming, and conducive community environment across daily discussions.",
        "Escalated technical and product feedback from Indonesian users to the core team.",
      ],
      tags: ["Community", "Moderation", "Crypto", "Web3"],
      stats: [{ value: "10+", label: "Weekly Issues Resolved" }],
      active: false,
    },
    {
      id: "exp-mevx",
      role: "Business Development",
      company: "MEVX",
      logo: "/images/logo-mevx.png",
      logoType: "icon" as const,
      accent: "#3b82f6",
      period: "Apr 2025 — Jul 2025",
      summary:
        "Business development for a multi-chain memecoin trading platform expanding into the Indonesian crypto market.",
      highlights: [
        "Led content creation, cross-platform promotion, and KOL collaborations to drive Indonesian brand awareness.",
        "Hosted a community AMA with 100+ live attendees to educate traders on platform features.",
        "Contributed to a measurable uplift in Indonesian trading volume following campaign execution.",
      ],
      tags: ["Business Development", "Memecoin", "KOL"],
      stats: [{ value: "100+", label: "AMA Attendees" }],
      active: false,
    },
    {
      id: "exp-tevau",
      role: "Business Development Intern",
      company: "Tevau",
      logo: "/images/logo-tevau.png",
      logoType: "wordmark" as const,
      accent: "#84cc16",
      period: "Nov 2025 — Jan 2026",
      summary:
        "Business development intern driving awareness and KOL acquisition for a crypto card & USDT spending platform.",
      highlights: [
        "Onboarded 10 KOLs across crypto, finance, and lifestyle verticals — closing 2 partnership deals.",
        "Executed strategic social media campaigns around crypto cards, USDT spending, and stock trading.",
        "Produced educational content with a top-performing tweet reaching 70K impressions.",
      ],
      tags: ["Business Development", "KOL", "Social Media", "Content"],
      stats: [
        { value: "10", label: "KOLs Onboarded" },
        { value: "2", label: "Deals Closed" },
        { value: "70K", label: "Top Tweet Impressions" },
      ],
      active: false,
    },
  ];

  const events = [
    {
      title: "Bitget Wallet Dinner with KOLs",
      location: "Jakarta",
      images: ["/images/events/bitget-dinner-kols-1.jpg"],
      desc: "Exclusive dinner with key opinion leaders in the Bitget Wallet ecosystem.",
    },
    {
      title: "Bitget Wallet Watch Party",
      location: "Bandung",
      images: [
        "/images/events/bitget-watch-party-bandung-1.jpg",
        "/images/events/bitget-watch-party-bandung-2.jpg",
      ],
      desc: "Live watch party with the Bitget Wallet community in Bandung.",
    },
    {
      title: "Bitget Wallet × SUI Halo",
      location: "Madiun",
      images: [
        "/images/events/bitget-sui-madiun-1.jpg",
        "/images/events/bitget-sui-madiun-2.jpg",
      ],
      desc: "Cross-chain event with SUI Halo — onboarding new users to Web3.",
    },
    {
      title: "Bitget Wallet Goes To",
      location: "Bandung",
      images: [
        "/images/events/bitget-goes-to-bandung-1.jpg",
        "/images/events/bitget-goes-to-bandung-2.jpg",
      ],
      desc: "Bitget Wallet roadshow bringing Web3 education to Bandung.",
    },
    {
      title: "Bitget Wallet Crypto4Everyone",
      location: "Jakarta",
      images: [
        "/images/events/bitget-crypto4everyone-jkt-1.jpg",
        "/images/events/bitget-crypto4everyone-jkt-2.jpg",
      ],
      desc: "Crypto4Everyone event — making crypto accessible for all.",
    },
  ];

  return (
    <>
      {/* Scanline overlay */}
      <div className="scanline" />

      {/* Main container */}
      <div className="bg-grid relative min-h-dvh">
        {/* Header / Nav */}
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-bg/80 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <a
              href="#"
              className="font-mono text-sm tracking-widest text-neon-green"
            >
              $ justitia --portfolio
            </a>
            <nav className="hidden items-center gap-7 md:flex">
              <a
                href="#capabilities"
                className="font-mono text-xs text-text-muted transition-colors hover:text-neon-green"
              >
                // capabilities
              </a>
              <a
                href="#experience"
                className="font-mono text-xs text-text-muted transition-colors hover:text-neon-cyan"
              >
                // experience
              </a>
              <a
                href="#work"
                className="font-mono text-xs text-text-muted transition-colors hover:text-neon-cyan"
              >
                // content
              </a>
              <a
                href="#events"
                className="font-mono text-xs text-text-muted transition-colors hover:text-neon-green"
              >
                // events
              </a>
              <a
                href="#social"
                className="font-mono text-xs text-text-muted transition-colors hover:text-neon-magenta"
              >
                // connect
              </a>
            </nav>
            <a
              href="https://t.me/boahancockreal"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-neon-green/50 bg-neon-green/5 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-neon-green transition-all hover:bg-neon-green/15 hover:shadow-[0_0_16px_rgba(0,255,65,0.2)]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-neon-green shadow-[0_0_8px_#00ff41] flicker" />
              <span>DM / Hire</span>
            </a>
          </div>
        </header>

        {/* HERO */}
        <section className="relative flex min-h-dvh flex-col items-center justify-center px-6 pb-20 pt-28">
          {/* Terminal badge */}
          <div
            className={`mb-5 font-mono text-xs uppercase tracking-[0.3em] text-neon-green ${
              mounted ? "animate-fade-up" : "opacity-0"
            }`}
            style={{ animationDelay: "0s", animationFillMode: "forwards" }}
          >
            <span className="text-neon-magenta">user</span>@
            <span className="text-neon-cyan">web3</span>
            <span className="text-text-muted">:~$ </span>
            <span className="cursor-blink">whoami</span>
          </div>

          {/* Availability pill */}
          <div
            className={`mb-8 inline-flex items-center gap-2 rounded-full border border-neon-green/30 bg-neon-green/5 px-4 py-1.5 font-mono text-[11px] tracking-wider text-text-primary ${
              mounted ? "animate-fade-up" : "opacity-0"
            }`}
            style={{ animationDelay: "0.05s", animationFillMode: "forwards" }}
          >
            <span className="h-2 w-2 rounded-full bg-neon-green shadow-[0_0_8px_#00ff41] flicker" />
            <span>Open for Web3 BD &amp; Community Roles · Indonesia (Remote)</span>
          </div>

          {/* Avatar */}
          <div
            className={`relative mb-8 ${mounted ? "animate-fade-up" : "opacity-0"}`}
            style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
          >
            <img
              src="/images/avatar.jpg"
              alt="justitia avatar"
              className="h-28 w-28 rounded-full border-2 border-neon-green/60 object-cover shadow-[0_0_30px_rgba(0,255,65,0.25)] sm:h-32 sm:w-32"
            />
            <span className="absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full border-2 border-bg bg-neon-green shadow-[0_0_8px_#00ff41] flicker" />
          </div>

          {/* Main headline */}
          <h1
            className={`relative max-w-4xl text-center font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl ${
              mounted ? "animate-fade-up" : "opacity-0"
            }`}
            style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
          >
            <div className="mb-4">justitia</div>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-2xl sm:text-3xl md:text-4xl">
              <span className="inline-block rounded-sm border border-neon-magenta/40 bg-neon-magenta/5 px-4 py-1 font-mono text-sm tracking-wider text-neon-magenta sm:text-base">
                Business Development
              </span>
              <span className="text-lg text-text-muted">+</span>
              <span className="inline-block rounded-sm border border-neon-cyan/40 bg-neon-cyan/5 px-4 py-1 font-mono text-sm tracking-wider text-neon-cyan sm:text-base">
                Community Moderator
              </span>
            </div>
          </h1>

          {/* Subtitle */}
          <p
            className={`mt-8 max-w-xl text-center font-mono text-sm leading-relaxed text-text-muted ${
              mounted ? "animate-fade-up" : "opacity-0"
            }`}
            style={{ animationDelay: "0.35s", animationFillMode: "forwards" }}
          >
            <span className="text-neon-green">Web3 native</span> growing
            Indonesian crypto communities, KOL partnerships, and regional BD.
            <br />
            100K+ community reach · 50+ KOL partnerships · DeFi &amp; culture.
          </p>

          {/* CTA */}
          <div
            className={`mt-10 flex flex-wrap items-center justify-center gap-4 ${
              mounted ? "animate-fade-up" : "opacity-0"
            }`}
            style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
          >
            <a
              href="https://t.me/boahancockreal"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-sm border border-neon-green/70 bg-neon-green/10 px-8 py-3 font-mono text-sm uppercase tracking-widest text-neon-green transition-all hover:bg-neon-green/20 hover:shadow-[0_0_30px_rgba(0,255,65,0.2)]"
            >
              <span className="relative z-10">DM / HIRE ME</span>
              <span className="relative z-10 text-lg transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#experience"
              className="inline-flex items-center gap-3 rounded-sm border border-border px-7 py-3 font-mono text-sm uppercase tracking-widest text-text-muted transition-all hover:border-neon-cyan/60 hover:text-neon-cyan"
            >
              <span>SEE EXPERIENCE</span>
              <span className="text-lg">↓</span>
            </a>
            <a
              href="https://x.com/boahamncook"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-border px-6 py-3 font-mono text-sm uppercase tracking-widest text-text-muted transition-all hover:border-neon-magenta/60 hover:text-neon-magenta"
            >
              <span>𝕏 CONTENT</span>
              <span className="text-base">↗</span>
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <div className="flex flex-col items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-text-muted">
                scroll down
              </span>
              <div className="h-8 w-[1px] bg-gradient-to-b from-text-muted to-transparent" />
            </div>
          </div>
        </section>

        {/* WORKED WITH — CLICKABLE LOGO STRIP */}
        <section className="border-t border-border bg-bg-card/40 px-6 py-10">
          <div className="mx-auto max-w-6xl">
            <div className="mb-5 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-text-muted">
                // worked with across web3
              </span>
              <span className="hidden font-mono text-[11px] text-text-muted sm:inline">
                click any logo to jump to role ↓
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {experiences.map((exp) => (
                <a
                  key={exp.id}
                  href={`#${exp.id}`}
                  className="group flex items-center justify-between gap-3 rounded-sm border border-border bg-bg-card/80 px-4 py-3.5 transition-all hover:-translate-y-0.5 hover:border-neon-cyan/40 hover:bg-bg-hover"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex shrink-0 items-center justify-center overflow-hidden rounded border border-border bg-bg ${
                        exp.logoType === "wordmark"
                          ? "h-8 px-2"
                          : "h-8 w-8 p-1"
                      }`}
                    >
                      <img
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        className={
                          exp.logoType === "wordmark"
                            ? "h-3.5 w-auto max-w-[64px] object-contain"
                            : "h-full w-full rounded-[2px] object-contain"
                        }
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate font-display text-sm font-bold text-text-primary">
                        {exp.company}
                      </div>
                      <div className="truncate font-mono text-[10px] text-text-muted">
                        {exp.period}
                      </div>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neon-cyan">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* CAPABILITIES */}
        <section
          id="capabilities"
          className="scroll-mt-20 border-t border-border px-6 py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-16">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-green">
                // 001
              </span>
              <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                what i{" "}
                <span
                  className="text-neon-green glitch-text"
                  data-text="bring"
                >
                  bring
                </span>
              </h2>
              <p className="mt-3 max-w-lg font-mono text-sm text-text-muted">
                Core capabilities for Web3 teams scaling in Indonesia and SEA.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {capabilities.map((cap, i) => (
                <div
                  key={cap.index}
                  className={`group relative flex flex-col justify-between border border-border bg-bg-card p-7 transition-all hover:border-neon-green/35 hover:bg-bg-hover ${
                    mounted ? "animate-fade-up" : "opacity-0"
                  }`}
                  style={{
                    animationDelay: `${0.15 + i * 0.1}s`,
                    animationFillMode: "forwards",
                  }}
                >
                  <div>
                    <span className="font-mono text-xs font-bold tracking-widest text-neon-cyan">
                      {cap.index}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold tracking-tight">
                      {cap.title}
                    </h3>
                    <p className="mt-3 font-mono text-sm leading-relaxed text-text-muted">
                      {cap.desc}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-border pt-4">
                    <a
                      href={cap.href}
                      className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-neon-green transition-all group-hover:gap-3"
                    >
                      <span>{cap.linkLabel}</span>
                      <span>→</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section
          id="experience"
          className="scroll-mt-20 border-t border-border px-6 py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-16">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-yellow">
                // 002
              </span>
              <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                where i&apos;ve{" "}
                <span
                  className="text-neon-cyan glitch-text"
                  data-text="worked"
                >
                  worked
                </span>
              </h2>
              <p className="mt-3 max-w-lg font-mono text-sm text-text-muted">
                Web3 roles that shaped the journey.
              </p>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-neon-magenta via-neon-cyan to-neon-green sm:left-6" />

              {experiences.map((exp, i) => (
                <div
                  id={exp.id}
                  key={`${exp.company}-${exp.role}`}
                  className={`scroll-mt-24 relative mb-12 pl-8 sm:pl-16 last:mb-0 ${
                    mounted ? "animate-fade-up" : "opacity-0"
                  }`}
                  style={{
                    animationDelay: `${0.2 + i * 0.15}s`,
                    animationFillMode: "forwards",
                  }}
                >
                  {/* Timeline dot */}
                  <div
                    className={`absolute left-[-5px] top-1.5 h-3 w-3 rounded-full border-2 sm:left-[19px] ${
                      exp.active
                        ? "border-neon-green bg-neon-green shadow-[0_0_12px_#00ff41]"
                        : "border-text-muted bg-bg"
                    }`}
                  />

                  {/* Card */}
                  <div
                    className="group border border-border bg-bg-card p-6 transition-all hover:border-border-active hover:bg-bg-hover"
                    style={{
                      borderLeftWidth: "2px",
                      borderLeftColor: exp.active ? "#00ff41" : exp.accent,
                    }}
                  >
                    <div className="mb-1 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-4">
                        <div
                          className={`flex shrink-0 items-center justify-center overflow-hidden rounded-md border bg-bg/90 ${
                            exp.logoType === "wordmark"
                              ? "h-11 px-3"
                              : "h-11 w-11 p-1.5"
                          } ${
                            exp.active
                              ? "border-neon-green/40 shadow-[0_0_14px_rgba(0,255,65,0.14)]"
                              : "border-border group-hover:border-border-active"
                          }`}
                        >
                          <img
                            src={exp.logo}
                            alt={`${exp.company} logo`}
                            className={
                              exp.logoType === "wordmark"
                                ? "h-5 w-auto max-w-[96px] object-contain"
                                : "h-full w-full rounded-[3px] object-contain"
                            }
                            loading="lazy"
                          />
                        </div>
                        <div>
                          <span
                            className={`font-mono text-xs font-bold uppercase tracking-wider ${
                              exp.active ? "text-neon-green" : "text-text-muted"
                            }`}
                          >
                            {exp.role}
                          </span>
                          <h3 className="mt-0.5 flex items-center gap-2 font-display text-xl font-bold tracking-tight">
                            <span>{exp.company}</span>
                            {"url" in exp && exp.url && (
                              <a
                                href={exp.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-mono text-xs font-normal text-neon-cyan transition-opacity hover:opacity-80"
                              >
                                t.me/baelcalls ↗
                              </a>
                            )}
                          </h3>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-text-muted">
                        {exp.period}
                      </span>
                    </div>

                    {/* 1-line context */}
                    <p className="mt-4 font-mono text-sm leading-relaxed text-text-primary/90">
                      {exp.summary}
                    </p>

                    {/* Scannable bullet points */}
                    <ul className="mt-3 space-y-2">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 font-mono text-xs leading-relaxed text-text-muted sm:text-sm"
                        >
                          <span
                            className="mt-0.5 shrink-0"
                            style={{ color: exp.active ? "#00ff41" : exp.accent }}
                          >
                            ▸
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {exp.stats.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-4">
                        {exp.stats.map((stat) => (
                          <div key={stat.label}>
                            <span className="font-mono text-xl font-bold text-neon-cyan">
                              {stat.value}
                            </span>
                            <span className="ml-2 font-mono text-[11px] uppercase tracking-wider text-text-muted">
                              {stat.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="mt-4 flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-sm border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider ${
                            exp.active
                              ? "border-neon-green/30 text-neon-green"
                              : "border-border text-text-muted"
                          }`}
                        >
                          {tag}
                          {exp.active && (
                            <span className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-neon-green shadow-[0_0_6px_#00ff41] flicker" />
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS / CONTENT */}
        <section
          id="work"
          className="scroll-mt-20 border-t border-border px-6 py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-16">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-magenta">
                // 003
              </span>
              <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                what i{" "}
                <span className="text-neon-green glitch-text" data-text="build">
                  build
                </span>
              </h2>
              <p className="mt-3 max-w-lg font-mono text-sm text-text-muted">
                Content channels and platforms I actively grow.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {projects.map((project, i) => (
                <a
                  key={project.title}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative block border border-border bg-bg-card p-8 transition-all hover:border-neon-green/30 hover:bg-bg-hover ${
                    mounted ? "animate-fade-up" : "opacity-0"
                  }`}
                  style={{
                    animationDelay: `${0.2 + i * 0.15}s`,
                    animationFillMode: "forwards",
                  }}
                >
                  <div className="absolute -top-px -right-px h-8 w-8 border-t border-r border-neon-green/20" />

                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-4">
                        <h3 className="font-display text-xl font-bold tracking-tight">
                          {project.title}
                        </h3>
                        <span className="font-mono text-sm text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neon-green">
                          ↗
                        </span>
                      </div>
                      <p className="mb-6 font-mono text-sm leading-relaxed text-text-muted">
                        {project.desc}
                      </p>
                    </div>

                    <div>
                      {project.stat && (
                        <div className="mb-4 border-t border-border pt-4">
                          <span className="font-mono text-2xl font-bold text-neon-cyan">
                            {project.stat}
                          </span>
                          <span className="ml-2 font-mono text-xs text-text-muted">
                            {project.statLabel}
                          </span>
                        </div>
                      )}

                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-sm border border-border bg-bg px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* EVENTS GALLERY */}
        <section
          id="events"
          className="scroll-mt-20 border-t border-border px-6 py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-16">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-magenta">
                // 004
              </span>
              <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                events i&apos;ve{" "}
                <span
                  className="text-neon-green glitch-text"
                  data-text="attended"
                >
                  attended
                </span>
              </h2>
              <p className="mt-3 max-w-lg font-mono text-sm text-text-muted">
                5+ offline events across Indonesia — on the ground with the
                community. Click any photo to zoom.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((event, i) => (
                <div
                  key={event.title}
                  className={`event-card group border border-border bg-bg-card p-6 ${
                    mounted ? "animate-fade-up" : "opacity-0"
                  }`}
                  style={{
                    animationDelay: `${0.2 + i * 0.12}s`,
                    animationFillMode: "forwards",
                  }}
                >
                  <div className="mb-4 grid gap-2">
                    {event.images.length === 1 ? (
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({
                            src: event.images[0],
                            title: event.title,
                            location: event.location,
                            desc: event.desc,
                          })
                        }
                        className="relative aspect-[3/2] w-full cursor-zoom-in overflow-hidden text-left"
                        aria-label={`Zoom ${event.title}`}
                      >
                        <img
                          src={event.images[0]}
                          alt={event.title}
                          className="event-img h-full w-full object-cover"
                          loading="lazy"
                        />
                      </button>
                    ) : (
                      <div className="grid grid-cols-2 gap-2">
                        {event.images.map((img, j) => (
                          <button
                            type="button"
                            key={j}
                            onClick={() =>
                              setLightbox({
                                src: img,
                                title: event.title,
                                location: event.location,
                                desc: event.desc,
                              })
                            }
                            className="relative aspect-square w-full cursor-zoom-in overflow-hidden text-left"
                            aria-label={`Zoom ${event.title} ${j + 1}`}
                          >
                            <img
                              src={img}
                              alt={`${event.title} ${j + 1}`}
                              className="event-img h-full w-full object-cover"
                              loading="lazy"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-base font-bold tracking-tight">
                        {event.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-text-muted">
                        {event.location}
                      </p>
                    </div>
                    <span className="mt-1 shrink-0 font-mono text-[10px] uppercase tracking-widest text-neon-cyan opacity-0 transition-opacity group-hover:opacity-100">
                      // zoom
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SOCIAL */}
        <section
          id="social"
          className="scroll-mt-20 border-t border-border px-6 py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-16">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-cyan">
                // 005
              </span>
              <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                find me{" "}
                <span
                  className="text-neon-magenta glitch-text"
                  data-text="onchain"
                >
                  onchain
                </span>
              </h2>
              <p className="mt-3 max-w-lg font-mono text-sm text-text-muted">
                Hit me up for collabs, BD, or community roles. No paid promos.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {socials.map((social, i) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center justify-between border border-border bg-bg-card p-8 transition-all hover:border-neon-green/30 hover:bg-bg-hover ${
                    mounted ? "animate-fade-up" : "opacity-0"
                  }`}
                  style={{
                    animationDelay: `${0.3 + i * 0.15}s`,
                    animationFillMode: "forwards",
                  }}
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{social.icon}</span>
                      <div>
                        <h3 className="font-display text-lg font-bold">
                          {social.name}
                        </h3>
                        <p className="font-mono text-sm text-neon-green">
                          {social.handle}
                        </p>
                      </div>
                    </div>
                  </div>
                  <span className="text-2xl text-text-muted transition-all group-hover:translate-x-1 group-hover:text-neon-green">
                    →
                  </span>
                </a>
              ))}

              <a
                href="https://t.me/boahancockreal"
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center justify-between border border-border bg-bg-card p-8 transition-all hover:border-neon-magenta/40 hover:bg-bg-hover sm:col-span-2 ${
                  mounted ? "animate-fade-up" : "opacity-0"
                }`}
                style={{
                  animationDelay: "0.6s",
                  animationFillMode: "forwards",
                }}
              >
                <div>
                  <h3 className="font-display text-lg font-bold">DM policy</h3>
                  <p className="mt-1 font-mono text-sm text-text-muted">
                    Open for collabs &amp; opportunities.
                    <br />
                    Business Development &amp; Moderation inquiries welcome.
                  </p>
                  <p className="mt-3 font-mono text-sm text-neon-magenta">
                    t.me/boahancockreal
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="hidden font-mono text-[10px] uppercase tracking-widest text-neon-magenta sm:block">
                    // always
                  </span>
                  <span className="text-2xl text-text-muted transition-all group-hover:translate-x-1 group-hover:text-neon-magenta">
                    →
                  </span>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-border px-6 py-12">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
            <div>
              <span className="font-mono text-xs tracking-widest text-neon-green">
                $ justitia --portfolio
              </span>
            </div>
            <div className="flex items-center gap-6">
              <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                indonesia · remote
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                // deployed onchain
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                web3 native
              </span>
              <span className="inline-block h-2 w-2 rounded-full bg-neon-green shadow-[0_0_8px_#00ff41] flicker" />
            </div>
          </div>
        </footer>
      </div>

      {/* LIGHTBOX MODAL */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden border border-neon-cyan/40 bg-bg-card shadow-[0_0_50px_rgba(0,240,255,0.15)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-sm border border-border bg-bg/90 font-mono text-lg text-text-primary transition-colors hover:border-neon-cyan hover:text-neon-cyan"
              aria-label="Close lightbox"
            >
              ×
            </button>
            <div className="bg-black/60">
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="max-h-[70vh] w-full object-contain"
              />
            </div>
            <div className="border-t border-border p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-text-primary">
                  {lightbox.title}
                </h3>
                <span className="font-mono text-xs uppercase tracking-wider text-neon-cyan">
                  {lightbox.location}
                </span>
              </div>
              <p className="mt-1.5 font-mono text-xs leading-relaxed text-text-muted">
                {lightbox.desc}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
