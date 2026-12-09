"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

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

  const projects = [
    {
      title: "Content Creation — Twitter / X",
      desc: "Crypto & finance content with 25K+ tweets, 4.5K followers. Verified account (@boahamncook). Daily market analysis, DeFi education, tax breakdowns, and alpha threads.",
      tags: ["Crypto", "DeFi", "Market Analysis", "Threads"],
      stat: "4.5K+",
      statLabel: "Followers",
    },
    {
      title: "TikTok — Crypto Content",
      desc: "Crypto content for the Indonesian audience via @justitia_sol. Market takes, Web3 education, and crypto culture in short-form video.",
      tags: ["Crypto", "Education", "Short-Form", "Community"],
      stat: "Active",
      statLabel: "Creator",
    },
  ];

  const experiences = [
    {
      role: "Community Moderator & Account Manager",
      company: "Bitget Wallet",
      logo: "/images/logo-bitget-wallet.png",
      logoType: "icon" as const,
      period: "Feb 2025 — Present",
      desc: "Indonesia Moderator for one of the largest non-custodial Web3 wallets (60M+ users). Managing a 100K-member Telegram community and the regional X account — grown from 40K to 44K followers. Handling 10+ user issues weekly plus daily community questions, and 50+ KOL partnerships spanning airdrop, degen, and local communities — including connecting the NodeGo project with Bitget Wallet.",
      tags: ["Community", "Account Management", "KOL", "Web3"],
      stats: [
        { value: "100K", label: "TG Members" },
        { value: "44K", label: "X Followers" },
        { value: "50+", label: "KOL Partnerships" },
      ],
      active: true,
    },
    {
      role: "Moderator Intern",
      company: "OSL Indonesia",
      logo: "/images/logo-osl.png",
      logoType: "icon" as const,
      period: "Mar 2026 — May 2026",
      desc: "Community moderator intern supporting the Indonesian crypto community. Handling 10+ user issues weekly plus daily community questions, while maintaining a safe, welcoming, and conducive community environment.",
      tags: ["Community", "Moderation", "Crypto", "Web3"],
      stats: [{ value: "10+", label: "Weekly Issues Resolved" }],
      active: false,
    },
    {
      role: "Business Development",
      company: "MEVX",
      logo: "/images/logo-mevx.png",
      logoType: "icon" as const,
      period: "Apr 2025 — Jul 2025",
      desc: "Multi-chain memecoin trading platform. Content creation, cross-platform promotion, and KOL collaboration to drive brand awareness in the Indonesian crypto scene. Hosted an AMA with 100+ attendees, followed by a measurable uplift in Indonesian trading volume.",
      tags: ["Business Development", "Memecoin", "KOL"],
      stats: [{ value: "100+", label: "AMA Attendees" }],
      active: false,
    },
    {
      role: "Business Development Intern",
      company: "Tevau",
      logo: "/images/logo-tevau.png",
      logoType: "wordmark" as const,
      period: "Nov 2025 — Jan 2026",
      desc: "Drove brand awareness through strategic social media campaigns. Brought in 10 KOLs across crypto, finance, and lifestyle verticals — closing 2 deals. Created educational content around crypto cards, USDT spending, and stock trading, with a top tweet hitting 70K impressions.",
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
            <span className="font-mono text-sm tracking-widest text-neon-green">
              $ justitia --portfolio
            </span>
            <nav className="hidden items-center gap-8 sm:flex">
              <a
                href="#events"
                className="font-mono text-xs text-text-muted transition-colors hover:text-neon-green"
              >
                // events
              </a>
              <a
                href="#work"
                className="font-mono text-xs text-text-muted transition-colors hover:text-neon-cyan"
              >
                // projects
              </a>
              <a
                href="#experience"
                className="font-mono text-xs text-text-muted transition-colors hover:text-neon-cyan"
              >
                // experience
              </a>
              <a
                href="#social"
                className="font-mono text-xs text-text-muted transition-colors hover:text-neon-cyan"
              >
                // connect
              </a>
            </nav>
            <span className="flex h-2 w-2 rounded-full bg-neon-green shadow-[0_0_8px_#00ff41]" />
          </div>
        </header>

        {/* HERO */}
        <section className="relative flex min-h-dvh flex-col items-center justify-center px-6 pb-20 pt-24">
          {/* Terminal badge */}
          <div
            className={`mb-8 font-mono text-xs uppercase tracking-[0.3em] text-neon-green ${
              mounted ? "animate-fade-up" : "opacity-0"
            }`}
            style={{ animationDelay: "0s", animationFillMode: "forwards" }}
          >
            <span className="text-neon-magenta">user</span>@
            <span className="text-neon-cyan">web3</span>
            <span className="text-text-muted">:~$ </span>
            <span className="cursor-blink">whoami</span>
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
              <span className="text-text-muted text-lg">+</span>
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
            style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}
          >
            <span className="text-neon-green">Web3 native</span> building in
            public. Content that cuts through the noise.
            <br />
            DeFi, memecoins, and the culture.
          </p>

          {/* CTA */}
          <div
            className={`mt-10 flex flex-col items-center gap-4 sm:flex-row ${
              mounted ? "animate-fade-up" : "opacity-0"
            }`}
            style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}
          >
            <a
              href="https://x.com/boahamncook"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-sm border border-neon-green/60 px-8 py-3 font-mono text-sm uppercase tracking-widest text-neon-green transition-all hover:bg-neon-green/10 hover:shadow-[0_0_30px_rgba(0,255,65,0.15)]"
            >
              <span className="relative z-10">VIEW CONTENT</span>
              <span className="relative z-10 text-lg">→</span>
            </a>
            <a
              href="https://www.tiktok.com/@justitia_sol"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-sm border border-border px-8 py-3 font-mono text-sm uppercase tracking-widest text-text-muted transition-all hover:border-cyan-800 hover:text-neon-cyan"
            >
              <span>FOLLOW TIKTOK</span>
              <span className="text-lg">→</span>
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

        {/* PROJECTS */}
        <section id="work" className="border-t border-border px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mb-16">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-magenta">
                // 001
              </span>
              <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                what i{" "}
                <span className="text-neon-green glitch-text" data-text="build">
                  build
                </span>
              </h2>
              <p className="mt-3 max-w-lg font-mono text-sm text-text-muted">
                Products and platforms I contribute to.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((project, i) => (
                <div
                  key={project.title}
                  className={`group relative border border-border bg-bg-card p-8 transition-all hover:border-neon-green/30 hover:bg-bg-hover ${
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
                      <h3 className="mb-3 font-display text-xl font-bold tracking-tight">
                        {project.title}
                      </h3>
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
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section
          id="experience"
          className="border-t border-border px-6 py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-16">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-yellow">
                // 002
              </span>
              <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                where i've{" "}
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
                  key={`${exp.company}-${exp.role}`}
                  className={`relative mb-12 pl-8 sm:pl-16 last:mb-0 ${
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
                  <div className="group border border-border bg-bg-card p-6 transition-all hover:border-neon-green/20 hover:bg-bg-hover">
                    <div className="mb-1 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-4">
                        <div
                          className={`flex shrink-0 items-center justify-center overflow-hidden rounded-md border bg-bg/90 ${
                            exp.logoType === "wordmark"
                              ? "h-11 px-3"
                              : "h-11 w-11 p-1.5"
                          } ${
                            exp.active
                              ? "border-neon-green/35 shadow-[0_0_14px_rgba(0,255,65,0.12)]"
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
                          <h3 className="mt-0.5 font-display text-xl font-bold tracking-tight">
                            {exp.company}
                          </h3>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-text-muted">
                        {exp.period}
                      </span>
                    </div>

                    <p className="mt-4 font-mono text-sm leading-relaxed text-text-muted">
                      {exp.desc}
                    </p>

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

        {/* EVENTS GALLERY */}
        <section
          id="events"
          className="border-t border-border px-6 py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-16">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-magenta">
                // 003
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
                5+ offline events across Indonesia — on the ground with the community.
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
                      <div className="relative aspect-[3/2] overflow-hidden">
                        <img
                          src={event.images[0]}
                          alt={event.title}
                          className="event-img h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-2">
                        {event.images.map((img, j) => (
                          <div key={j} className="relative aspect-square overflow-hidden">
                            <img
                              src={img}
                              alt={`${event.title} ${j + 1}`}
                              className="event-img h-full w-full object-cover"
                              loading="lazy"
                            />
                          </div>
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
                      // 2025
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
          className="border-t border-border px-6 py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-16">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-cyan">
                // 004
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
                Hit me up for collabs. No paid promos.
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
                    Open for collabs & opportunities.
                    <br />
                    Business Development & Moderation inquiries welcome.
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
                built with next.js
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
    </>
  );
}
