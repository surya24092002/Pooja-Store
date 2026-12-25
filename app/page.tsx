'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Check,
  Clock3,
  Heart,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';

type Language = 'en' | 'ta';

type StoreCopy = {
  tagline: string;
  nav: string[];
  call: string;
  eyebrow: string;
  title: ReactNode;
  intro: string;
  explore: string;
  visit: string;
  loved: string;
  benefits: string[];
  productsEyebrow: string;
  productsTitle: ReactNode;
  categories: [string, string][];
  promiseTitle: ReactNode;
  promiseText: string;
  promiseLink: string;
  visitEyebrow: string;
  visitTitle: ReactNode;
  addressLabel: string;
  address: string;
  phoneLabel: string;
  ownerLabel: string;
  owner: string;
  hoursLabel: string;
  hours: string;
  direction: string;
  footerLine: string;
  creatorLine: string;
  creatorDescription: string;
  creatorEmail: string;
  creatorWhatsApp: string;
  allRights: string;
};

const copy: Record<Language, StoreCopy> = {
  en: {
    tagline: 'Everything your pooja needs, all in one place',
    nav: ['Home', 'Our products', 'About us', 'Visit us'],
    call: 'Call the store',
    eyebrow: 'A PLACE FOR EVERY SACRED MOMENT',
    title: <>Pooja essentials,<br /><em>all in one place.</em></>,
    intro: 'From your daily prayer to life’s biggest celebrations, find the pooja essentials your family trusts, right here in Cheruppaloor.',
    explore: 'Explore our essentials',
    visit: 'Find our store',
    loved: 'Serving our community with devotion',
    benefits: ['Fair prices, always', 'Carefully chosen quality', 'Pooja goods from A to Z', 'Visit us by the temple'],
    productsEyebrow: 'OUR PRODUCTS',
    productsTitle: <>Pooja <em>products.</em></>,
    categories: [
      ['Homam Items', '(Samithu: aalam, arasu, erukku, nayuruvi, athi and vanni)'],
      ['Dhoop, Agarbathi and Sambrani', ''],
      ['Pooja Oils and Ghee', ''],
      ['Kumkum, Turmeric, Sandalwood and Vibhuti', ''],
      ['Swami Idols and Pictures', ''],
      ['Pooja Veshti and Clothes for Deities', ''],
      ['Coconut, Camphor and Pooja Essentials', ''],
      ['Puffed Paddy Rice', ''],
      ['Pooja Vessels and Lamps', ''],
      ['Thottil Pillai', ''],
      ['Pooja Kits and Accessories', ''],
      ['Naivedyam Items', '(Rice, jaggery, cashews, honey and cardamom)'],
    ],
    promiseTitle: <>For the little rituals<br />that mean <em>everything.</em></>,
    promiseText: 'We believe every prayer deserves care. At Sri Krishna Pooja Store, you’ll find the familiar essentials, thoughtful quality and friendly help to make each ritual feel just right.',
    promiseLink: 'Come say hello',
    visitEyebrow: 'WE’RE RIGHT HERE IN YOUR NEIGHBOURHOOD',
    visitTitle: <>Come by. We’d love<br />to see <em>you.</em></>,
    addressLabel: 'Find us',
    address: 'Amman Temple Junction, Cheruppaloor',
    phoneLabel: 'Call us',
    ownerLabel: 'Store owner',
    owner: 'Krishnan',
    hoursLabel: 'Visit the shop',
    hours: 'Open daily · Please call for today’s timings',
    direction: 'Get directions',
    footerLine: 'For every prayer, every celebration, every home.',
    creatorLine: 'Need a website for your business? Let’s make it happen.',
    creatorDescription: 'Website by Surya',
    creatorEmail: 'Email Surya',
    creatorWhatsApp: 'WhatsApp Surya',
    allRights: 'Sri Krishna Pooja Store · Made with devotion',
  },
  ta: {
    tagline: 'உங்கள் பூஜைக்குத் தேவையான அனைத்தும் ஒரே இடத்தில்',
    nav: ['முகப்பு', 'எங்கள் பொருட்கள்', 'எங்களைப் பற்றி', 'கடைக்கு வாருங்கள்'],
    call: 'கடைக்கு அழைக்கவும்',
    eyebrow: 'பூஜைக்குத் தேவையானவை, பக்தியுடன்',
    title: <>உங்கள் பூஜைக்குத்<br /><em>தேவையான அனைத்தும்<br />ஒரே இடத்தில்.</em></>,
    intro: 'தினசரி வழிபாட்டுக்கும் விசேஷ நாட்களுக்கும் தேவையான பூஜைப் பொருட்கள் செருப்பலூரில் கிடைக்கும்.',
    explore: 'பொருட்களைப் பாருங்கள்',
    visit: 'கடையின் இருப்பிடம்',
    loved: 'உங்கள் பூஜைக்காக பக்தியுடன்',
    benefits: ['நியாயமான விலை', 'தேர்ந்தெடுத்த தரமான பொருட்கள்', 'பூஜைக்குத் தேவையான அனைத்தும்', 'கோவில் அருகிலேயே'],
    productsEyebrow: 'எங்கள் பூஜைப் பொருட்கள்',
    productsTitle: <>பூஜைப் <em>பொருட்கள்.</em></>,
    categories: [
      ['ஹோமப் பொருட்கள்', '(ஆல், அரசு, எருக்கு, நாயுருவி, அத்தி, வன்னி உள்ளிட்ட சமித்துகள்)'],
      ['தூபம், அகர்பத்தி மற்றும் சாம்பிராணி', ''],
      ['பூஜை எண்ணெய்கள் மற்றும் நெய்', ''],
      ['குங்குமம், மஞ்சள், சந்தனம் மற்றும் திருநீறு', ''],
      ['சுவாமி சிலைகள் மற்றும் படங்கள்', ''],
      ['பூஜை வேஷ்டி மற்றும் தெய்வச் சிலைகளுக்கான ஆடைகள்', ''],
      ['தேங்காய், கற்பூரம் மற்றும் பூஜைக்குத் தேவையான பொருட்கள்', ''],
      ['நெற்பொரி', ''],
      ['பூஜை பாத்திரங்கள் மற்றும் விளக்குகள்', ''],
      ['தொட்டில் பிள்ளை', ''],
      ['பூஜைத் தொகுப்புகள் மற்றும் உபகரணங்கள்', ''],
      ['நைவேத்தியப் பொருட்கள்', '(அரிசி, வெல்லம், முந்திரி, தேன், ஏலக்காய்)'],
    ],
    promiseTitle: <>ஒவ்வொரு பூஜைக்கும்<br /><em>அன்பும் அக்கறையும்.</em></>,
    promiseText: 'ஒவ்வொரு வழிபாடும் அக்கறையுடன் நடைபெற வேண்டும் என்று நாங்கள் நம்புகிறோம். ஸ்ரீ கிருஷ்ணா பூஜா ஸ்டோரில், தரமான பூஜைப் பொருட்களையும் அன்பான உதவியையும் பெறலாம்.',
    promiseLink: 'கடைக்கு வாருங்கள்',
    visitEyebrow: 'செருப்பலூரில், அம்மன் கோவில் அருகில்',
    visitTitle: <>கடைக்கு வாருங்கள்,<br /><em>அன்புடன் வரவேற்கிறோம்.</em></>,
    addressLabel: 'கடையின் முகவரி',
    address: 'அம்மன் கோவில் ஜங்ஷன், செருப்பலூர்',
    phoneLabel: 'தொலைபேசி',
    ownerLabel: 'கடை உரிமையாளர்',
    owner: 'கிருஷ்ணன்',
    hoursLabel: 'கடைக்கு வருக',
    hours: 'தினமும் திறந்திருக்கும் · இன்றைய கடை நேரத்தை அறிய அழைக்கவும்',
    direction: 'வழிகாட்டுதலைப் பெறுங்கள்',
    footerLine: 'ஒவ்வொரு வழிபாட்டிற்கும், ஒவ்வொரு இல்லத்திற்கும்.',
    creatorLine: 'இணையதளம் வேண்டுமா? நனவாக்கிக் காட்டுவோம்!',
    creatorDescription: 'உருவாக்கம்: சூர்யா',
    creatorEmail: 'மின்னஞ்சல்: சூர்யா',
    creatorWhatsApp: 'WhatsApp: சூர்யா',
    allRights: 'ஸ்ரீ கிருஷ்ணா பூஜா ஸ்டோர் · பக்தியுடன்',
  },
};

const categoryArt = ['homam', 'incense', 'oils', 'powders', 'idols', 'vastrams', 'coconut', 'rice', 'brass', 'thottil', 'kits', 'naivedyam'];
const navTargets = ['#home', '#products', '#about', '#visit'];

function Brand({ tamil, footer = false }: { tamil: boolean; footer?: boolean }) {
  return (
    <a href="#home" className={`shop-brand${footer ? ' footer-brand' : ''}`} aria-label={tamil ? 'ஸ்ரீ கிருஷ்ணா பூஜா ஸ்டோர் முகப்பு' : 'Sri Krishna Pooja Store home'}>
      <span className="brand-om" aria-hidden="true">ॐ</span>
      <span><b>{tamil ? 'ஸ்ரீ கிருஷ்ணா' : 'SRI KRISHNA'}</b><strong>{tamil ? 'பூஜா ஸ்டோர்' : 'POOJA STORE'}</strong></span>
    </a>
  );
}

function ProductCard({ name, detail, index }: { name: string; detail: string; index: number }) {
  const art = categoryArt[index];
  return (
    <article className="shop-card reveal">
      <div
        className={`shop-card-art ${art}`}
        role="img"
        aria-label={name}
        style={{ backgroundPosition: `${(index % 4) * 33.333}% ${Math.floor(index / 4) * 50}%` }}
      >
        <span className="art-sparkle" aria-hidden="true">✦</span>
        <span className="art-dot" aria-hidden="true">✺</span>
      </div>
      <div className="shop-card-copy">
        <span className="card-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <h3>{name}</h3>
        {detail && <p>{detail}</p>}
        <span className="card-rule" aria-hidden="true" />
      </div>
    </article>
  );
}

export default function Home() {
  const [lang, setLang] = useState<Language>('en');
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [creatorVisible, setCreatorVisible] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const creatorRef = useRef<HTMLElement>(null);
  const t = copy[lang];
  const tamil = lang === 'ta';

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('.reveal');
    if (window.innerWidth <= 650 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -28px 0px' });

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;
    let topIsVisible = false;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const shouldShowTop = window.scrollY > 500;
        if (shouldShowTop !== topIsVisible) {
          topIsVisible = shouldShowTop;
          setShowTop(shouldShowTop);
        }
        frame = 0;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const creatorCard = creatorRef.current;
    if (!creatorCard || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      setCreatorVisible(entry.isIntersecting);
    }, { threshold: 0.01 });

    observer.observe(creatorCard);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnOutsidePointer = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (!headerRef.current?.contains(target) || (!target.closest('.main-nav') && !target.closest('.menu-toggle'))) {
        setMenuOpen(false);
      }
    };
    const closeOnScroll = () => setMenuOpen(false);
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    document.addEventListener('pointerdown', closeOnOutsidePointer);
    window.addEventListener('scroll', closeOnScroll, { passive: true });
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePointer);
      window.removeEventListener('scroll', closeOnScroll);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [menuOpen]);

  const scrollToTop = () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <main className={`site${tamil ? ' tamil' : ''}${creatorVisible ? ' creator-visible' : ''}`}>
      <div className="topline">
        <span><Sparkles size={14} aria-hidden="true" />{t.tagline}</span>
        <div className="language-switch" role="group" aria-label={tamil ? 'மொழியைத் தேர்ந்தெடுக்கவும்' : 'Select language'}>
          <button className={!tamil ? 'active' : ''} aria-pressed={!tamil} onClick={() => setLang('en')}>English</button>
          <i aria-hidden="true" />
          <button className={tamil ? 'active' : ''} aria-pressed={tamil} onClick={() => setLang('ta')}>தமிழ்</button>
        </div>
      </div>

      <header className="main-header" ref={headerRef}>
        <div className="header-inner wrap">
          <button
            className="menu-toggle"
            aria-label={tamil ? 'வழிசெலுத்தலை மாற்று' : 'Toggle navigation'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <Brand tamil={tamil} />
          <nav id="primary-navigation" className={`main-nav${menuOpen ? ' nav-visible' : ''}`} aria-label={tamil ? 'முதன்மை வழிசெலுத்தல்' : 'Main navigation'}>
            {t.nav.map((label, index) => (
              <a key={label} href={navTargets[index]} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </nav>
          <a className="header-call" href="tel:+919444745661"><Phone size={16} aria-hidden="true" /><span>{t.call}</span></a>
        </div>
      </header>

      <section className="temple-hero" id="home" aria-labelledby="hero-title">
        <div className="hero-pattern" aria-hidden="true" />
        <div className="hero-mandala" aria-hidden="true"><span>ॐ</span></div>
        <div className="hero-particles" aria-hidden="true">
          {Array.from({ length: 20 }, (_, index) => (
            <i key={`spark-${index}`} style={{ left: `${(index * 37) % 100}%`, animationDelay: `${-(index % 11)}s`, animationDuration: `${10 + (index % 6)}s` }} />
          ))}
        </div>
        <div className="falling-petals" aria-hidden="true">
          {Array.from({ length: 9 }, (_, index) => (
            <i key={`petal-${index}`} style={{ left: `${(index * 29) % 100}%`, animationDelay: `${-(index % 8)}s`, animationDuration: `${13 + (index % 5)}s` }} />
          ))}
        </div>

        <div className="hero-inner wrap">
          <div className="hero-text reveal">
            <div className="hero-kicker"><span aria-hidden="true">✦</span>{t.eyebrow}<span aria-hidden="true">✦</span></div>
            <h1 id="hero-title">{t.title}</h1>
            <p>{t.intro}</p>
            <div className="hero-actions">
              <a className="gold-button" href="#products">{t.explore}<ArrowRight size={16} aria-hidden="true" /></a>
              <a className="hero-link" href="#visit"><MapPin size={15} aria-hidden="true" />{t.visit}</a>
            </div>
            <div className="hero-proof">
              <span className="proof-icon"><Heart size={18} aria-hidden="true" /></span>
              <span>{t.loved}<small>{tamil ? 'ஸ்ரீ கிருஷ்ணா பூஜா ஸ்டோர்' : 'Sri Krishna Pooja Store'}</small></span>
            </div>
          </div>

          <div className="hero-visual reveal" role="img" aria-label={tamil ? 'கோவில் மண்டபத்தில் ஒளிரும் பித்தளை குத்துவிளக்கு' : 'A glowing brass kuthu vilakku in a carved South Indian temple'}>
            <div className="temple-light" aria-hidden="true" />
            <div className="lamp-stage">
              <span className="lamp-aura" />
              <img className="lamp-image" src="/products/kuthu-vilakku-optimized.png" alt="" width="800" height="1200" />
              <span className="lamp-flame" />
              <span className="lamp-reflection" />
              <span className="incense-smoke smoke-one" />
              <span className="incense-smoke smoke-two" />
              <span className="incense-smoke smoke-three" />
            </div>
            <span className="hero-floor-glow" aria-hidden="true" />
          </div>
        </div>

        <a className="scroll-cue" href="#products" aria-label={t.explore}><ArrowDown size={16} aria-hidden="true" /></a>
      </section>

      <section className="benefit-strip reveal" aria-label={tamil ? 'கடை சிறப்புகள்' : 'Store benefits'}>
        <div className="benefit-grid wrap">
          {t.benefits.map((benefit, index) => (
            <div className="benefit" key={benefit}>
              <span aria-hidden="true">{index === 0 ? '₹' : index === 1 ? <Check size={17} /> : index === 2 ? <Sparkles size={17} /> : <MapPin size={17} />}</span>
              <b>{benefit}</b>
            </div>
          ))}
        </div>
      </section>

      <section className="products-section wrap reveal" id="products" aria-labelledby="products-title">
        <div className="section-title">
          <div className="ornament" aria-hidden="true">✤ &nbsp; ✤ &nbsp; ✤</div>
          <div className="section-kicker">{t.productsEyebrow}</div>
          <h2 id="products-title">{t.productsTitle}</h2>
        </div>
        <div className="shop-grid">
          {t.categories.map(([name, detail], index) => (
            <ProductCard key={name} name={name} detail={detail} index={index} />
          ))}
        </div>
      </section>

      <section className="devotion-band reveal" id="about" aria-labelledby="about-title">
        <div className="devotion-inner wrap">
          <div className="devotion-art" aria-hidden="true">
            <div className="devotion-mandala"><span>ॐ</span><i /><i /><i /></div>
            <div className="devotion-ring"><span>ॐ</span></div>
            <div className="devotion-diya"><img src="/products/kuthu-vilakku-optimized.png" width="800" height="1200" alt="" /><span aria-hidden="true" /></div>
            <i className="rangoli r-one">✿</i>
            <i className="rangoli r-two">✿</i>
            <div className="jasmine-float">✿<br />✿<br />✿</div>
          </div>
          <div className="devotion-copy">
            <div className="section-kicker"><span aria-hidden="true">✦</span> &nbsp; {tamil ? 'பக்தியுடன் உங்கள் ஊரில்' : 'WITH DEVOTION, HERE IN YOUR TOWN'}</div>
            <h2 id="about-title">{t.promiseTitle}</h2>
            <p>{t.promiseText}</p>
            <a className="outline-button" href="#visit">{t.promiseLink}<ArrowRight size={15} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section className="visit-section wrap reveal" id="visit" aria-labelledby="visit-title">
        <div className="visit-copy">
          <div className="section-kicker">{t.visitEyebrow}</div>
          <h2 id="visit-title">{t.visitTitle}</h2>
          <div className="visit-details">
            <a href="https://maps.app.goo.gl/yV8w7q2vCW8Jic457" target="_blank" rel="noreferrer">
              <span className="detail-icon"><MapPin size={17} aria-hidden="true" /></span>
              <span><small>{t.addressLabel}</small><b>{t.address}</b></span>
            </a>
            <a href="tel:+919444745661">
              <span className="detail-icon"><Phone size={17} aria-hidden="true" /></span>
              <span><small>{t.phoneLabel}</small><b>94447 45661</b></span>
            </a>
            <div>
              <span className="detail-icon"><Heart size={17} aria-hidden="true" /></span>
              <span><small>{t.ownerLabel}</small><b>{t.owner}</b></span>
            </div>
            <div>
              <span className="detail-icon"><Clock3 size={17} aria-hidden="true" /></span>
              <span><small>{t.hoursLabel}</small><b>{t.hours}</b></span>
            </div>
          </div>
          <a className="gold-button directions-button" href="https://maps.app.goo.gl/yV8w7q2vCW8Jic457" target="_blank" rel="noreferrer">
            <MapPin size={15} aria-hidden="true" />{t.direction}<ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
        <div className="map-card">
          <iframe
            title={tamil ? 'ஸ்ரீ கிருஷ்ணா பூஜா ஸ்டோர் வரைபடம்' : 'Sri Krishna Pooja Store map'}
            src="https://www.google.com/maps?q=8.3574475%2C77.2884442&z=17&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>

      <footer className="site-footer reveal">
        <div className="footer-ornament" aria-hidden="true">✦ &nbsp; ❋ &nbsp; ✦ &nbsp; ❋ &nbsp; ✦</div>
        <div className="footer-main wrap">
          <Brand tamil={tamil} footer />
          <p>{t.footerLine}</p>
          <a className="footer-phone" href="tel:+919444745661"><Phone size={15} aria-hidden="true" />94447 45661</a>
        </div>
        <div className="footer-bottom">
          <div className="wrap"><span>© 2027 {t.allRights}</span><button onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>{tamil ? 'மேலே செல்ல ↑' : 'Back to top ↑'}</button></div>
        </div>
        <section className="creator-note wrap" aria-label={t.creatorLine} ref={creatorRef}>
          <div className="creator-note-copy">
            <h2>{t.creatorLine}</h2>
            <p>{t.creatorDescription}</p>
          </div>
          <div className="creator-note-buttons">
            <a className="creator-action creator-action-email" href="mailto:suryaprakashklm61@gmail.com">
              <Mail size={14} aria-hidden="true" />{t.creatorEmail}
            </a>
            <a className="creator-action creator-action-whatsapp" href="https://wa.me/919003593026" target="_blank" rel="noreferrer">
              <MessageCircle size={14} aria-hidden="true" />{t.creatorWhatsApp}
            </a>
          </div>
        </section>
      </footer>

      <a className="floating-whatsapp" href="https://wa.me/919444745661" target="_blank" rel="noreferrer" aria-label={tamil ? 'WhatsApp மூலம் தொடர்பு கொள்ளுங்கள்' : 'Contact us on WhatsApp'} title="WhatsApp">
        <MessageCircle size={19} aria-hidden="true" /><span>{tamil ? 'வாட்ஸ்அப்' : 'WhatsApp'}</span>
      </a>
      <a className="floating-call" href="tel:+919444745661" aria-label={tamil ? 'இப்போது அழைக்கவும்' : 'Call now'}>
        <Phone size={18} aria-hidden="true" /><span>{tamil ? 'இப்போது அழைக்கவும்' : 'Call now'}</span>
      </a>
      {showTop && (
        <button className="back-to-top" onClick={() => scrollToTop()} aria-label={tamil ? 'மேலே செல்ல' : 'Back to top'}>
          <ArrowUp size={18} aria-hidden="true" />
        </button>
      )}
    </main>
  );
}
