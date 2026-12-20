import { useEffect, useRef } from 'react';
import { ArrowUpRight, Award } from 'lucide-react';
import { gsap, isReducedMotion } from '../utils/animations';
import { portfolioConfig } from '../config/portfolioConfig';

export default function Achievements() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    if (isReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRefs.current.filter(Boolean),
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="relative border-b border-white/10 bg-[#1C1917] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div>
            <p className="mb-3 font-mono text-xs tracking-[0.22em] text-lime">
              07 // AWARDS &amp; CERTIFICATES
            </p>
            <h2 className="font-display text-[clamp(1.2rem,6vw,4.2rem)] sm:text-[clamp(2.2rem,5vw,4.2rem)] font-extrabold leading-none tracking-[-0.03em] text-white">
              ACHIEVEMENTS.
            </h2>
          </div>
          <a
            href="#certificates"
            className="border border-white/20 px-4 py-3 font-mono text-xs tracking-widest text-lime hover:border-lime"
          >
            VIEW CERTIFICATES ({portfolioConfig.certificates.length}) ↓
          </a>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {portfolioConfig.achievements.map((item, idx) => (
            <article
              key={item.index}
              ref={(el) => (cardRefs.current[idx] = el)}
              className="group flex flex-col justify-between border border-white/15 bg-[#121110] p-7 transition-colors duration-300 hover:border-lime/55 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-display text-3xl font-extrabold text-white/20 transition-colors group-hover:text-lime">
                    {item.index}
                  </span>
                  <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-muted">
                    <span>{item.scope}</span>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <Award className="h-5 w-5 shrink-0 text-lime" />
                  <span className="border border-lime/35 bg-lime/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.14em] text-lime">
                    {item.badge}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold leading-snug tracking-tight text-white transition-colors group-hover:text-lime">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
                  {item.description}
                </p>
              </div>

              {item.link && (
                <a
                  href={item.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 self-start font-mono text-xs text-lime hover:underline"
                >
                  {item.link.label}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </article>
          ))}
        </div>

        <div id="certificates" className="mt-20 scroll-mt-24">
          <h3 className="mb-7 font-display text-[clamp(1.25rem,6.2vw,2.4rem)] font-extrabold tracking-tight">
            CERTIFICATES.
          </h3>
          <ul className="divide-y divide-white/15 border-y border-white/15">
            {portfolioConfig.certificates.map(({ title, issuer, date, url }) => (
              <li key={url}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 py-5 transition-colors hover:bg-white/5 sm:gap-7 sm:px-4"
                >
                  <img
                    src={url.replace(/\.pdf$/, '.jpg')}
                    alt=""
                    loading="lazy"
                    className="h-14 w-16 shrink-0 object-contain sm:h-20 sm:w-28"
                  />
                  <div className="flex flex-1 flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-8">
                    <div>
                      <div className="font-display text-base font-bold leading-snug group-hover:text-lime sm:text-xl">{title}</div>
                      <div className="mt-1 text-sm text-white/70">{issuer}</div>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-muted">{date}</span>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-lime transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
