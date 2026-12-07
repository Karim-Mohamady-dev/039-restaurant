import { useEffect, useMemo, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { en, ar } from './i18n'

type Lang = 'en' | 'ar'
type LegalKey = 'privacy' | 'terms'

const LANG_KEY = 'lang-039-restaurant'
const COOKIE_KEY = 'cookie-039-restaurant'

function readLang(): Lang {
  try {
    const v = localStorage.getItem(LANG_KEY)
    return v === 'ar' ? 'ar' : 'en'
  } catch {
    return 'en'
  }
}

function Arrow() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" className="rtl:-scale-x-100">
      <path d="M5 12h13M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(readLang)
  const [legal, setLegal] = useState<LegalKey | null>(null)
  const [cookie, setCookie] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', date: '', time: '20:00', guests: '2 guests', notes: '' })

  const t = useMemo(() => (lang === 'en' ? en : ar), [lang])

  useEffect(() => {
    const html = document.documentElement
    html.lang = lang
    html.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = t.meta.title
    try {
      localStorage.setItem(LANG_KEY, lang)
    } catch {
      /* storage unavailable */
    }
  }, [lang, t])

  useEffect(() => {
    try {
      if (!localStorage.getItem(COOKIE_KEY)) setCookie(true)
    } catch {
      setCookie(true)
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegal(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const dismissCookie = () => {
    setCookie(false)
    try {
      localStorage.setItem(COOKIE_KEY, '1')
    } catch {
      /* storage unavailable */
    }
  }

  const field = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSent(true)
  }

  const toggleLang = () => setLang(lang === 'en' ? 'ar' : 'en')

  return (
    <div className="min-h-screen bg-night text-paper">
      <a href="#menu" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-saffron focus:px-4 focus:py-2 focus:text-night">
        {t.nav.skip}
      </a>

      {/* nav */}
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="wrap flex items-center justify-between gap-4 py-5 md:py-7">
          <a href="#top" className="flex items-baseline gap-2.5">
            <span className="font-serif text-xl leading-none md:text-[1.4rem]">{t.brand}</span>
            <span className="hidden text-[0.62rem] tracking-[0.2em] uppercase text-paper/50 sm:block rtl:tracking-normal">{t.brandSub}</span>
          </a>
          <nav className="hidden items-center gap-8 text-[0.82rem] text-paper/75 md:flex">
            <a href="#menu" className="transition hover:text-paper">{t.nav.menuLink}</a>
            <a href="#story" className="transition hover:text-paper">{t.nav.story}</a>
            <a href="#room" className="transition hover:text-paper">{t.nav.room}</a>
            <a href="#visit" className="transition hover:text-paper">{t.nav.visit}</a>
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={toggleLang} className="text-[0.72rem] tracking-[0.16em] uppercase text-paper/60 transition hover:text-paper rtl:tracking-normal" aria-label={t.nav.language}>
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
            <a href="#visit" className="btn btn-solid hidden sm:inline-flex">{t.nav.cta}</a>
          </div>
        </div>
      </header>

      {/* hero */}
      <section id="top" className="relative min-h-[92vh] overflow-hidden">
        <img src="/photos/hero.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/70 to-night/45" />
        <div className="relative z-10 flex min-h-[92vh] flex-col justify-end pb-14 md:pb-20">
          <div className="wrap">
            <p className="eyebrow fade-up">{t.hero.kicker}</p>
            <h1 className="display fade-up mt-5 max-w-4xl">
              {t.hero.title1}
              <br />
              <span className="italic text-saffron">{t.hero.title2}</span>
              <br />
              {t.hero.title3}
            </h1>
            <div className="mt-8 flex flex-col gap-6 border-t border-paper/15 pt-6 md:flex-row md:items-end md:justify-between">
              <p className="max-w-xl text-[0.98rem] leading-relaxed text-paper/75">{t.hero.lead}</p>
              <div className="flex shrink-0 items-center gap-3">
                <a href="#visit" className="btn btn-solid">{t.hero.cta}<Arrow /></a>
                <a href="#menu" className="btn btn-ghost">{t.hero.secondary}</a>
              </div>
            </div>
          </div>
        </div>
        <p className="absolute bottom-4 end-6 z-10 hidden text-[0.62rem] tracking-[0.18em] uppercase text-paper/40 lg:block rtl:tracking-normal">{t.hero.cap}</p>
      </section>

      {/* facts */}
      <section className="border-y border-paper/12 bg-night-2">
        <div className="wrap grid grid-cols-2 gap-y-6 py-8 md:grid-cols-4 md:py-9">
          {t.facts.map((f) => (
            <div key={f.k} className="md:border-s md:border-paper/12 md:px-6 md:first:border-s-0 md:first:ps-0">
              <p className="text-[0.62rem] tracking-[0.2em] uppercase text-saffron rtl:tracking-normal">{f.k}</p>
              <p className="mt-1.5 text-[0.95rem] text-paper/85">{f.v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* menu */}
      <section id="menu" className="py-20 md:py-28">
        <div className="wrap">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">{t.menu.label}</p>
              <h2 className="h2 mt-3">{t.menu.title}</h2>
            </div>
            <p className="max-w-xs text-[0.86rem] leading-relaxed text-paper/55">{t.menu.note}</p>
          </div>

          <div className="mt-12 grid gap-x-14 gap-y-12 md:grid-cols-3">
            {t.menu.courses.map((c) => (
              <div key={c.name}>
                <h3 className="border-b border-paper/20 pb-3 text-[0.78rem] tracking-[0.2em] uppercase text-paper/70 rtl:tracking-normal" style={{ fontFamily: 'inherit' }}>
                  {c.name}
                </h3>
                <ul className="mt-5 space-y-5">
                  {c.items.map((it) => (
                    <li key={it.name}>
                      <div className="leader">
                        <span className="font-serif text-[1.12rem]">{it.name}</span>
                        <span className="dots" aria-hidden="true" />
                        <span className="text-[0.85rem] tabular-nums text-saffron">{it.price}</span>
                      </div>
                      <p className="mt-1 text-[0.83rem] leading-relaxed text-paper/55">{it.desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-12 max-w-2xl border-s-2 border-saffron/60 ps-4 text-[0.83rem] leading-relaxed text-paper/50">{t.menu.note2}</p>
        </div>
      </section>

      {/* story */}
      <section id="story" className="bg-night-2 py-20 md:py-28">
        <div className="wrap grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <figure className="relative">
            <img src={t.story.img} alt={t.story.cap} className="aspect-4/5 w-full rounded-sm object-cover" />
            <figcaption className="mt-3 text-[0.68rem] tracking-[0.14em] uppercase text-paper/40 rtl:tracking-normal">{t.story.cap}</figcaption>
          </figure>
          <div>
            <p className="eyebrow">{t.story.label}</p>
            <h2 className="h2 mt-3">{t.story.title}</h2>
            <p className="mt-6 text-[0.97rem] leading-relaxed text-paper/70">{t.story.body1}</p>
            <p className="mt-4 text-[0.97rem] leading-relaxed text-paper/70">{t.story.body2}</p>
          </div>
        </div>
      </section>

      {/* room */}
      <section id="room" className="py-20 md:py-28">
        <div className="wrap">
          <div className="grid items-end gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <p className="eyebrow">{t.room.label}</p>
              <h2 className="h2 mt-3 max-w-xl">{t.room.title}</h2>
            </div>
            <p className="max-w-md text-[0.95rem] leading-relaxed text-paper/65">{t.room.body}</p>
          </div>
          <figure className="mt-10">
            <img src={t.room.img} alt={t.room.cap} className="aspect-16/9 w-full rounded-sm object-cover" />
            <figcaption className="mt-3 text-[0.68rem] tracking-[0.14em] uppercase text-paper/40 rtl:tracking-normal">{t.room.cap}</figcaption>
          </figure>
        </div>
      </section>

      {/* dishes */}
      <section className="bg-night-2 py-20 md:py-24">
        <div className="wrap">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">{t.dishes.label}</p>
              <h2 className="h2 mt-3">{t.dishes.title}</h2>
            </div>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {t.dishes.items.map((d) => (
              <figure key={d.img} className="group">
                <div className="overflow-hidden rounded-sm">
                  <img src={d.img} alt={d.alt} className="aspect-square w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                </div>
                <figcaption className="mt-3 font-serif text-[1.02rem] text-paper/85">{d.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* proof */}
      <section className="py-20 md:py-24">
        <div className="wrap max-w-3xl text-center">
          <p className="font-serif text-[1.5rem] leading-snug text-paper/90 md:text-[1.9rem]">“{t.proof.quote}”</p>
          <p className="mt-6 text-[0.7rem] tracking-[0.18em] uppercase text-paper/45 rtl:tracking-normal">
            {t.proof.name} · {t.proof.role}
          </p>
        </div>
      </section>

      {/* reserve */}
      <section id="visit" className="border-t border-paper/12 bg-night-2 py-20 md:py-28">
        <div className="wrap grid gap-14 md:grid-cols-[1.1fr_0.9fr] md:gap-20">
          <div>
            <p className="eyebrow">{t.reserve.label}</p>
            <h2 className="h2 mt-3">{t.reserve.title}</h2>
            <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-paper/65">{t.reserve.body}</p>

            {sent ? (
              <div className="mt-10 rounded-sm border border-saffron/40 bg-saffron/5 p-6">
                <p className="font-serif text-xl text-paper">{t.reserve.successTitle}</p>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-paper/65">{t.reserve.successBody}</p>
                <button onClick={() => setSent(false)} className="btn btn-ghost mt-5">{t.reserve.again}</button>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-9 space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="label" htmlFor="name">{t.reserve.name}</label>
                    <input id="name" name="name" required value={form.name} onChange={field} className="field" autoComplete="name" />
                  </div>
                  <div>
                    <label className="label" htmlFor="phone">{t.reserve.phone}</label>
                    <input id="phone" name="phone" required value={form.phone} onChange={field} className="field" autoComplete="tel" inputMode="tel" />
                  </div>
                  <div>
                    <label className="label" htmlFor="date">{t.reserve.date}</label>
                    <input id="date" name="date" type="date" required value={form.date} onChange={field} className="field" />
                  </div>
                  <div>
                    <label className="label" htmlFor="time">{t.reserve.time}</label>
                    <input id="time" name="time" type="time" required value={form.time} onChange={field} className="field" />
                  </div>
                </div>
                <div>
                  <label className="label" htmlFor="guests">{t.reserve.guests}</label>
                  <select id="guests" name="guests" value={form.guests} onChange={field} className="field">
                    {t.reserve.guestsOptions.map((g) => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label" htmlFor="notes">{t.reserve.notes}</label>
                  <textarea id="notes" name="notes" rows={2} value={form.notes} onChange={field} placeholder={t.reserve.notesPlaceholder} className="field resize-none" />
                </div>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button type="submit" className="btn btn-solid">{t.reserve.submit}<Arrow /></button>
                  <span className="text-[0.78rem] text-paper/45">{t.reserve.note}</span>
                </div>
              </form>
            )}
          </div>

          <div className="md:pt-16">
            <dl className="divide-y divide-paper/12 border-y border-paper/12">
              {t.reserve.info.map((i) => (
                <div key={i.k} className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-[0.66rem] tracking-[0.18em] uppercase text-paper/45 rtl:tracking-normal">{i.k}</dt>
                  <dd className="text-end text-[0.92rem] text-paper/85">{i.v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 aspect-3/2 w-full overflow-hidden rounded-sm">
              <img src="/photos/d2.jpg" alt="" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* footer */}
      <footer className="border-t border-paper/12 py-12">
        <div className="wrap grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-serif text-lg">{t.brand}</p>
            <p className="mt-3 max-w-xs text-[0.85rem] leading-relaxed text-paper/55">{t.footer.tag}</p>
          </div>
          <div>
            <p className="text-[0.62rem] tracking-[0.2em] uppercase text-paper/40 rtl:tracking-normal">{t.footer.nav}</p>
            <ul className="mt-3 space-y-2 text-[0.87rem] text-paper/70">
              <li><a href="#menu" className="transition hover:text-paper">{t.nav.menuLink}</a></li>
              <li><a href="#story" className="transition hover:text-paper">{t.nav.story}</a></li>
              <li><a href="#room" className="transition hover:text-paper">{t.nav.room}</a></li>
              <li><a href="#visit" className="transition hover:text-paper">{t.nav.visit}</a></li>
            </ul>
          </div>
          <div>
            <p className="text-[0.62rem] tracking-[0.2em] uppercase text-paper/40 rtl:tracking-normal">{t.footer.legal}</p>
            <ul className="mt-3 space-y-2 text-[0.87rem] text-paper/70">
              <li><button onClick={() => setLegal('privacy')} className="transition hover:text-paper">{t.footer.privacy}</button></li>
              <li><button onClick={() => setLegal('terms')} className="transition hover:text-paper">{t.footer.terms}</button></li>
            </ul>
          </div>
        </div>
        <div className="wrap mt-10 flex flex-col gap-3 border-t border-paper/10 pt-6 text-[0.72rem] text-paper/40 md:flex-row md:items-center md:justify-between">
          <p>{t.footer.rights}</p>
          <p className="max-w-xl md:text-end">{t.footer.note}</p>
        </div>
      </footer>

      {/* cookie */}
      {cookie && (
        <div className="fixed inset-x-3 bottom-3 z-40 rounded-sm border border-paper/15 bg-night-2/95 p-4 shadow-2xl backdrop-blur md:inset-x-auto md:end-5 md:bottom-5 md:max-w-sm">
          <p className="text-[0.82rem] leading-relaxed text-paper/70">{t.cookie.text}</p>
          <div className="mt-3 flex items-center gap-3">
            <button onClick={dismissCookie} className="btn btn-solid !px-4 !py-2 text-[0.8rem]">{t.cookie.accept}</button>
            <button onClick={() => setLegal('privacy')} className="text-[0.78rem] text-paper/50 underline underline-offset-4 transition hover:text-paper">{t.cookie.more}</button>
          </div>
        </div>
      )}

      {/* legal */}
      {legal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-night/80 p-0 backdrop-blur-sm md:items-center md:p-6" role="dialog" aria-modal="true" onClick={() => setLegal(null)}>
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-t-sm border border-paper/15 bg-night-2 p-6 md:rounded-sm md:p-9" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-6">
              <h2 className="font-serif text-2xl">{t.legal[legal].title}</h2>
              <button onClick={() => setLegal(null)} className="text-[0.72rem] tracking-[0.16em] uppercase text-paper/50 transition hover:text-paper rtl:tracking-normal">{t.legal.close}</button>
            </div>
            <div className="mt-5 space-y-4">
              {t.legal[legal].body.map((p, i) => (
                <p key={i} className="text-[0.88rem] leading-relaxed text-paper/65">{p}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
