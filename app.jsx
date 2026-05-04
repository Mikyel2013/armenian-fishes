/* global React, ReactDOM, FISH_DATA, TIMELINE, STATS, GLOSSARY, SOURCES, AraratScene, FishImage, FishPlaceholder, TweaksPanel, useTweaks, TweakSection, TweakRadio */

const { useState, useEffect, useMemo, useRef } = React;

/* ============ i18n strings ============ */
const STRINGS = {
  hy: {
    nav_about: "Մասին", nav_species: "Ձկնատեսակներ", nav_lake: "Սևան",
    nav_timeline: "Ժամանակագրություն", nav_table: "Աղյուսակ", nav_glossary: "Բառարան", nav_sources: "Աղբյուրներ",
    hero_kicker: "ՀԻՄՆԱԿԱՆ ԳՏՃՄ ԴՊՐՈՑ · ՈՒՍՈՒՄՆԱՍԻՐՈՒԹՅՈՒՆ",
    hero_coord: "40.3394° N · 45.3503° E",
    hero_location: "Սևանա լիճ, Հայաստան",
    hero_title: ["Հայաստանի", "ձկները"],
    hero_italic: "ձկները",
    hero_sub: "Սևանա լճի և Հայաստանի քաղցրահամ ջրերի ձկնաշխարհի ուղեցույց՝ կենսաբանություն, ապրելավայր, պատմություն և էկոլոգիական դեր։",
    scroll: "Ներքև ոլորել",
    about_num: "01 — ՆԵՐԱԾՈՒԹՅՈՒՆ",
    about_title: "Մեկ լիճ, տասնյակ ճակատագրեր",
    about_lede: "Սևանա լիճը աշխարհի ամենաբարձրադիր քաղցրահամ լճերից մեկն է։ Դրա ձկնաշխարհը ձևավորվել է հազարամյակների ընթացքում՝ հարմարվելով սառը, թթվածնով հարուստ ջրերին։ 20-րդ դարի մարդածին միջամտությունները, սակայն, փոխեցին ամեն ինչ։ Այս ուսումնասիրությունը հավաքում է Հայաստանի տասը կարևոր ձկնատեսակները մեկ վայրում, որպեսզի ավելի լավ հասկանանք՝ ինչ ունենք և ինչ կարող ենք կորցնել։",
    stats_num: "02 — ԹՎԵՐ",
    stats_title: "Սևանը թվերով",
    species_num: "03 — ՏԵՍԱԿՆԵՐ",
    species_title: "Տասը ձուկ, տասը պատմություն",
    species_lede: "Սեղմեք ցանկացած քարտի վրա՝ տեսակի ամբողջական տեսական և էկոլոգիական բնութագիրը տեսնելու համար։",
    filter_all: "Բոլորը",
    filter_endangered: "Վտանգված",
    filter_introduced: "Ներմուծված",
    filter_predator: "Էնդեմիկ",
    filter_native: "Մրցակից",
    lake_num: "04 — ՍԵՎԱՆԸ",
    lake_title: "Լիճը, որն ընտրեց ապրել",
    lake_lede: "Մոտ մեկ դար Սևանա լիճը դարձավ մարդկային միջամտության փորձարկման վայր՝ ոռոգումից մինչև փրկության թունել, գերշահագործումից մինչև ներմուծված տեսակներ։ Այս ժամանակագրությունը ցույց է տալիս, թե ինչպես փոխվեց ձկների համար հասանելի տունը։",
    timeline_num: "05 — ԺԱՄԱՆԱԿԱԳՐՈՒԹՅՈՒՆ",
    timeline_title: "Դարի ազդեցությունը",
    table_num: "06 — ՀԱՄԵՄԱՏՈՒԹՅՈՒՆ",
    table_title: "Համեմատական աղյուսակ",
    table_lede: "Արագ հայացք բոլոր տասը տեսակների չափերին, սննդային վարքին, ապրելավայրին և կարգավիճակին։",
    th_name: "Տեսակ", th_latin: "Լատիներեն", th_size: "Չափս", th_diet: "Սնունդ", th_habitat: "Ապրելավայր", th_status: "Կարգավիճակ",
    gloss_num: "07 — ԲԱՌԱՐԱՆ",
    gloss_title: "Տերմիններ",
    sources_num: "08 — ԱՂԲՅՈՒՐՆԵՐ",
    sources_title: "Մատենագիտություն",
    sources_lede: "Այս ուսումնասիրության տվյալները հիմնված են հետևյալ աղբյուրների վրա։ Ձկների նկարները բեռնվում են Wikimedia Commons-ից ազատ լիցենզիայով։",
    footer_about: "Ուսանողական ուսումնասիրություն Հայաստանի ձկնաշխարհի մասին։ Կայքն ստեղծվել է Հիմնական ԳՏՃՄ դպրոցի աշակերտ Միքայել Հովակիմյանի կողմից։ Ուսուցիչ՝ Արմինե Գևորգյան։",
    footer_author: "Հեղինակ",
    footer_author_name: "Միքայել Հովակիմյան",
    footer_inst: "ՀԱՊՀ — Հայաստանի ազգային պոլիտեխնիկական համալսարան",
    footer_nav: "Բաժիններ",
    footer_copyright: "© 2026 · Ուսումնական աշխատանք",
    footer_credits: "Նկարները՝ Wikimedia Commons (CC)",
    field_bio: "Կենսաբանական բնութագիր",
    field_habitat: "Ապրելավայր",
    field_history: "Պատմական փաստեր",
    field_ecology: "Էկոլոգիական ազդեցություն",
    field_cuisine: "Արժեքը որպես ուտեստ",
    fact_size: "Չափս",
    fact_diet: "Սնունդ",
    fact_habitat: "Ապրելավայր",
    fact_status: "Կարգավիճակ",
    close: "Փակել",
    view: "Տեսնել",
  },
  en: {
    nav_about: "About", nav_species: "Species", nav_lake: "Lake Sevan",
    nav_timeline: "Timeline", nav_table: "Table", nav_glossary: "Glossary", nav_sources: "Sources",
    hero_kicker: "PRIMARY STEM SCHOOL · FIELD STUDY",
    hero_coord: "40.3394° N · 45.3503° E",
    hero_location: "Lake Sevan, Armenia",
    hero_title: ["Fish of", "Armenia"],
    hero_italic: "Armenia",
    hero_sub: "A guide to the freshwater fish of Lake Sevan and Armenia — biology, habitat, history, and ecological role.",
    scroll: "Scroll down",
    about_num: "01 — INTRODUCTION",
    about_title: "One lake, many fates",
    about_lede: "Lake Sevan is one of the highest-altitude freshwater lakes in the world. Its fish fauna was shaped over millennia, adapted to cold, oxygen-rich water. Human intervention in the 20th century changed everything. This study brings together ten key species of Armenian freshwater in one place — so we can better see what we have, and what we could lose.",
    stats_num: "02 — NUMBERS",
    stats_title: "Sevan in figures",
    species_num: "03 — SPECIES",
    species_title: "Ten fish, ten stories",
    species_lede: "Tap any card to open the species' full biological and ecological profile.",
    filter_all: "All",
    filter_endangered: "Endangered",
    filter_introduced: "Introduced",
    filter_predator: "Endemic",
    filter_native: "Competitor",
    lake_num: "04 — THE LAKE",
    lake_title: "The lake that chose to live",
    lake_lede: "For nearly a century Lake Sevan has been a testing ground for human intervention — from irrigation schemes to rescue tunnels, from overfishing to introduced species. This timeline shows how the home available to the fish has changed.",
    timeline_num: "05 — TIMELINE",
    timeline_title: "A century of impact",
    table_num: "06 — COMPARE",
    table_title: "Comparative table",
    table_lede: "A quick look at size, feeding behaviour, habitat, and status for all ten species.",
    th_name: "Species", th_latin: "Latin", th_size: "Size", th_diet: "Diet", th_habitat: "Habitat", th_status: "Status",
    gloss_num: "07 — GLOSSARY",
    gloss_title: "Terms",
    sources_num: "08 — SOURCES",
    sources_title: "Bibliography",
    sources_lede: "The data in this study is based on the following sources. Fish photographs are loaded from Wikimedia Commons under free licenses.",
    footer_about: "A student research project on the freshwater fish of Armenia, produced by the Primary STEM School team.",
    footer_author: "Author",
    footer_author_name: "Mikayel Hovakimyan",
    footer_inst: "NPUA — National Polytechnic University of Armenia",
    footer_nav: "Sections",
    footer_copyright: "© 2026 · Student work",
    footer_credits: "Photography: Wikimedia Commons (CC)",
    field_bio: "Biology",
    field_habitat: "Habitat",
    field_history: "History",
    field_ecology: "Ecology",
    field_cuisine: "As a food",
    fact_size: "Size",
    fact_diet: "Diet",
    fact_habitat: "Habitat",
    fact_status: "Status",
    close: "Close",
    view: "View",
  }
};

/* ============ Reveal on scroll ============ */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
    }, { threshold: 0.1 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  });
}

/* ============ NAV ============ */
function Nav({ lang, setLang, t }) {
  return (
    <nav className="nav">
      <div className="nav-brand">
        <div className="nav-mark">
          <svg viewBox="0 0 24 24" fill="none"><path d="M4 12 Q8 5 14 12 Q8 19 4 12 Z M14 12 L20 8 L19 12 L20 16 Z M8 10 Q6 9 5 10" stroke="currentColor" strokeWidth="1.2" fill="none" /></svg>
        </div>
        <div className="nav-title">{lang === 'hy' ? 'Սևանա լճի ձկնաշխարհը' : 'Fish of Lake Sevan'}</div>
      </div>
      <div className="nav-links">
        <a href="#about">{t.nav_about}</a>
        <a href="#species">{t.nav_species}</a>
        <a href="#lake">{t.nav_lake}</a>
        <a href="#table">{t.nav_table}</a>
        <a href="#sources">{t.nav_sources}</a>
        <div className="lang-toggle">
          <button className={lang === 'hy' ? 'active' : ''} onClick={() => setLang('hy')}>ՀԱՅ</button>
          <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
        </div>
      </div>
    </nav>
  );
}

/* ============ HERO ============ */
function Hero({ lang, t, theme }) {
  return (
    <header className="hero">
      <div className="hero-scene">
        <AraratScene theme={theme} />
      </div>
      <div className="hero-content">
        <div className="hero-title display">
          {lang === 'hy' ? (
            <>Սևանա լճի <em>ձկնաշխարհը</em></>
          ) : (
            <>Fish of <em>Lake Sevan</em></>
          )}
        </div>
        <p className="hero-subtitle">{t.hero_sub}</p>
        <div className="hero-footer">
          <div className="hero-meta">
            <div>
              <div className="mono label">{lang === 'hy' ? 'ՎԱՅՐ' : 'LOCATION'}</div>
              <div className="value">{t.hero_location}</div>
            </div>
            <div>
              <div className="mono label">{lang === 'hy' ? 'ԿՈՈՐԴԻՆԱՏՆԵՐ' : 'COORDINATES'}</div>
              <div className="value mono">{t.hero_coord}</div>
            </div>
            <div>
              <div className="mono label">{lang === 'hy' ? 'ՈՒՍՈՒՄՆԱՍԻՐ.' : 'STUDY'}</div>
              <div className="value mono">{t.hero_kicker}</div>
            </div>
          </div>
          <div className="hero-scroll-cue">
            <span className="mono">{t.scroll}</span>
            <div className="scroll-line"></div>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ============ ABOUT ============ */
function About({ t }) {
  return (
    <section className="section" id="about" data-reveal>
      <div className="section-head">
        <div>
          <div className="mono section-number">{t.about_num}</div>
          <h2 className="display section-title">{t.about_title}</h2>
        </div>
        <div>
          <p className="section-lede">{t.about_lede}</p>
        </div>
      </div>
    </section>
  );
}

/* ============ STATS ============ */
function Stats({ t, lang }) {
  return (
    <section className="stats-section" data-reveal>
      <div className="section">
        <div className="section-head">
          <div>
            <div className="mono section-number">{t.stats_num}</div>
            <h2 className="display section-title">{t.stats_title}</h2>
          </div>
          <div></div>
        </div>
        <div className="stats-grid">
          {STATS.map((s, i) => (
            <div key={i} className="stat">
              <div className="display stat-value">{s.value}</div>
              <div className="stat-label">{s[lang]}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ FISH GALLERY ============ */
function FishGallery({ t, lang, onOpen }) {
  const [filter, setFilter] = useState('all');
  const filters = [
    { key: 'all', label: t.filter_all },
    { key: 'endangered', label: t.filter_endangered },
    { key: 'introduced', label: t.filter_introduced },
    { key: 'invasive', label: t.filter_native },
  ];
  const filtered = useMemo(() => {
    if (filter === 'all') return FISH_DATA;
    return FISH_DATA.filter(f => f.statusKey === filter);
  }, [filter]);

  return (
    <section className="section" id="species" data-reveal>
      <div className="section-head">
        <div>
          <div className="mono section-number">{t.species_num}</div>
          <h2 className="display section-title">{t.species_title}</h2>
        </div>
        <div>
          <p className="section-lede">{t.species_lede}</p>
        </div>
      </div>
      <div className="filter-bar">
        {filters.map(f => (
          <button key={f.key}
            className={`filter-chip mono ${filter === f.key ? 'active' : ''}`}
            onClick={() => setFilter(f.key)}>
            {f.label}
          </button>
        ))}
      </div>
      <div className="fish-grid">
        {filtered.map(fish => (
          <button key={fish.id} className="fish-card" onClick={() => onOpen(fish)}>
            <div className="mono fish-card-number">{fish.number} / {String(FISH_DATA.length).padStart(2,'0')}</div>
            <div className="fish-image-wrap">
              <FishImage fish={fish} />
            </div>
            <h3 className="display fish-card-name">{fish[lang].name}</h3>
            <div className="fish-card-latin">{fish.latin}</div>
            <div className="fish-card-meta">
              <div className={`status-dot ${fish.statusKey}`}>{fish[lang].status}</div>
              <div className="fish-card-arrow"><span className="arrow-ne"></span></div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

/* ============ MODAL ============ */
function FishModal({ fish, onClose, t, lang }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    if (fish) document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [fish]);

  return (
    <div className={`modal-backdrop ${fish ? 'open' : ''}`} onClick={onClose}>
      {fish && (
        <div className="modal" onClick={e => e.stopPropagation()}>
          <button className="modal-close" onClick={onClose} aria-label={t.close}>×</button>
          <div className="modal-hero">
            <div className="modal-hero-image">
              <FishImage fish={fish} />
            </div>
            <div className="modal-hero-info">
              <div>
                <div className="mono modal-number">{fish.number} / {String(FISH_DATA.length).padStart(2,'0')}</div>
                <h3 className="display modal-name">{fish[lang].name}</h3>
                <div className="modal-latin">{fish.latin}</div>
              </div>
              <div className="modal-facts">
                <div className="modal-fact">
                  <div className="mono label">{t.fact_size}</div>
                  <div className="value">{fish.size}</div>
                </div>
                <div className="modal-fact">
                  <div className="mono label">{t.fact_diet}</div>
                  <div className="value">{fish.diet}</div>
                </div>
                <div className="modal-fact">
                  <div className="mono label">{t.fact_habitat}</div>
                  <div className="value">{fish.habitat}</div>
                </div>
                <div className="modal-fact">
                  <div className="mono label">{t.fact_status}</div>
                  <div className={`status-dot ${fish.statusKey}`}>{fish[lang].status}</div>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-body">
            {['bio', 'habitat', 'history', 'ecology', 'cuisine'].map(key => (
              <div key={key} className="modal-field">
                <div className="mono modal-field-label">{t[`field_${key}`]}</div>
                <p className="modal-field-text">{fish.details[lang][key]}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============ TIMELINE ============ */
function Timeline({ t, lang }) {
  return (
    <section className="section timeline-section" id="lake" data-reveal>
      <div className="section-head">
        <div>
          <div className="mono section-number">{t.lake_num}</div>
          <h2 className="display section-title">{t.lake_title}</h2>
        </div>
        <div>
          <p className="section-lede">{t.lake_lede}</p>
          <div className="mono section-number" style={{ marginTop: 32, color: 'var(--accent)' }}>
            {t.timeline_num} · {t.timeline_title}
          </div>
        </div>
      </div>
      <div className="timeline">
        <div className="timeline-rail"></div>
        {TIMELINE.map((item, i) => (
          <div key={i} className="timeline-item">
            <div className="display timeline-year">{item.year}</div>
            <div className="timeline-text">{item[lang]}</div>
            <div className="timeline-dot"></div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============ COMPARE TABLE ============ */
function CompareTable({ t, lang, onOpen }) {
  return (
    <section className="section" id="table" data-reveal>
      <div className="section-head">
        <div>
          <div className="mono section-number">{t.table_num}</div>
          <h2 className="display section-title">{t.table_title}</h2>
        </div>
        <div>
          <p className="section-lede">{t.table_lede}</p>
        </div>
      </div>
      <div className="table-wrap">
        <table className="compare-table">
          <thead>
            <tr>
              <th>{t.th_name}</th>
              <th>{t.th_latin}</th>
              <th>{t.th_size}</th>
              <th>{t.th_diet}</th>
              <th>{t.th_habitat}</th>
              <th>{t.th_status}</th>
            </tr>
          </thead>
          <tbody>
            {FISH_DATA.map(f => (
              <tr key={f.id} onClick={() => onOpen(f)}>
                <td className="name-cell">{f[lang].name}</td>
                <td className="latin-cell">{f.latin}</td>
                <td>{f.size}</td>
                <td>{f.diet}</td>
                <td>{f.habitat}</td>
                <td><span className={`status-dot ${f.statusKey}`}>{f[lang].status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/* ============ GLOSSARY ============ */
function Glossary({ t, lang }) {
  return (
    <section className="section" id="glossary" data-reveal>
      <div className="section-head">
        <div>
          <div className="mono section-number">{t.gloss_num}</div>
          <h2 className="display section-title">{t.gloss_title}</h2>
        </div>
        <div></div>
      </div>
      <div className="glossary-grid">
        {GLOSSARY.map((g, i) => (
          <div key={i} className="glossary-item">
            <div className="glossary-term">{g.term}</div>
            <div className="glossary-def">{g[lang]}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============ SOURCES ============ */
function Sources({ t, lang }) {
  return (
    <section className="section" id="sources" data-reveal>
      <div className="section-head">
        <div>
          <div className="mono section-number">{t.sources_num}</div>
          <h2 className="display section-title">{t.sources_title}</h2>
        </div>
        <div>
          <p className="section-lede">{t.sources_lede}</p>
        </div>
      </div>
      <ul className="bib-list">
        {SOURCES.map((s, i) => (
          <li key={i} className="bib-item">
            <div className="mono bib-num">{String(i + 1).padStart(2, '0')}</div>
            <div className="bib-title">{s.title}</div>
            {s.url && s.url !== '#'
              ? <a href={s.url} className="mono bib-link" target="_blank" rel="noreferrer">{lang === 'hy' ? 'ԲԱՑԵԼ' : 'OPEN'} <span className="arrow-ne"></span></a>
              : <div className="mono bib-link" style={{ color: 'var(--ink-faint)' }}>{lang === 'hy' ? 'ԳԻՐՔ' : 'BOOK'}</div>}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ============ FOOTER ============ */
function Footer({ t, lang }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-section">
          <div className="mono footer-heading">{lang === 'hy' ? 'ՄԱՍԻՆ' : 'ABOUT'}</div>
          <p>{t.footer_about}</p>
        </div>
        <div className="footer-section">
          <div className="mono footer-heading">{t.footer_author.toUpperCase()}</div>
          <p style={{ color: 'var(--ink)', fontFamily: "'Cormorant Garamond', serif", fontSize: 22, marginBottom: 6 }}>
            {t.footer_author_name}
          </p>
          <p>{t.footer_inst}</p>
        </div>
        <div className="footer-section">
          <div className="mono footer-heading">{t.footer_nav.toUpperCase()}</div>
          <a href="#about">{t.nav_about}</a>
          <a href="#species">{t.nav_species}</a>
          <a href="#lake">{t.nav_lake}</a>
          <a href="#table">{t.nav_table}</a>
          <a href="#glossary">{t.nav_glossary}</a>
          <a href="#sources">{t.nav_sources}</a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="mono">{t.footer_copyright}</div>
        <div className="mono">{t.footer_credits}</div>
      </div>
    </footer>
  );
}

/* ============ APP ============ */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "cinematic",
  "lang": "hy"
}/*EDITMODE-END*/;

function App() {
  const [tweaks, setTweaks] = useTweaks(TWEAK_DEFAULTS);
  const [lang, setLang] = useState(tweaks.lang || 'hy');
  const [openFish, setOpenFish] = useState(null);
  const t = STRINGS[lang];
  const theme = tweaks.theme || 'cinematic';

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('lang', lang);
  }, [theme, lang]);

  useEffect(() => { setTweaks({ lang }); }, [lang]);

  useReveal();

  return (
    <div className={lang === 'hy' ? 'hy-font' : ''}>
      <Nav lang={lang} setLang={setLang} t={t} />
      <Hero lang={lang} t={t} theme={theme} />
      <About t={t} />
      <Stats t={t} lang={lang} />
      <FishGallery t={t} lang={lang} onOpen={setOpenFish} />
      <Timeline t={t} lang={lang} />
      <CompareTable t={t} lang={lang} onOpen={setOpenFish} />
      <Glossary t={t} lang={lang} />
      <Sources t={t} lang={lang} />
      <Footer t={t} lang={lang} />
      <FishModal fish={openFish} onClose={() => setOpenFish(null)} t={t} lang={lang} />

      <TweaksPanel>
        <TweakSection title={lang === 'hy' ? 'Թեմա' : 'Theme'}>
          <TweakRadio
            value={theme}
            options={[
              { value: 'cinematic', label: lang === 'hy' ? 'Ստորջրյա' : 'Underwater' },
              { value: 'day', label: lang === 'hy' ? 'Ցերեկ' : 'Day' },
              { value: 'light', label: lang === 'hy' ? 'Մայրամուտ' : 'Sunset' },
            ]}
            onChange={(v) => setTweaks({ theme: v })}
          />
        </TweakSection>
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
