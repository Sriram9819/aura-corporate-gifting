import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Gift, Users, Shirt, Armchair, Star, Gem, Handshake, Truck, Instagram, Mail, Menu, X, Send } from 'lucide-react';

const A = '/images/';
const collections = [
  { title: 'Gift Hampers', image: '02-collection-gift-hampers.png', Icon: Gift },
  { title: 'Welcome Kits', image: '03-collection-welcome-kits.png', Icon: Users },
  { title: 'Branded Merchandise', image: '04-collection-branded-merchandise.png', Icon: Shirt },
  { title: 'Office Furniture', image: '05-collection-office-furniture.png', Icon: Armchair },
  { title: 'Customised Gifts', image: '06-collection-customised-gifts.png', Icon: Star },
];
const gallery = [
  '08-gallery-ribbon-tied-gift-box.png',
  '09-gallery-insulated-drinkware-set.png',
  '10-gallery-executive-stationery-box.png',
  '11-gallery-wooden-box-desk-set.png',
  '12-gallery-branded-apparel-cap.png',
];
const highlights = [
  { title: 'Premium Quality', sub: 'Products', Icon: Gem },
  { title: 'Fully Customised', sub: 'Solutions', Icon: Handshake },
  { title: 'On-Time Delivery', sub: '', Icon: Truck },
  { title: 'Trusted by 100+', sub: 'Corporate Clients', Icon: Users },
];
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [slide, setSlide] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const closeMenu = () => setMenuOpen(false);
  const move = (n) => setSlide((s) => (s + n + gallery.length) % gallery.length);
  return <>
    <header className={scrolled ? 'nav scrolled' : 'nav'}>
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">♕</span><span className="brand-name">Aura</span><small>CORPORATE GIFTING</small></a>
      <button className="mobile-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        <a href="#home" onClick={closeMenu}>Home</a><a href="#about" onClick={closeMenu}>About</a>
        <a href="#collections" onClick={closeMenu}>Collections <ChevronDown size={13}/></a>
        <a href="#gallery" onClick={closeMenu}>Gallery</a><a href="#contact" onClick={closeMenu}>Contact</a>
      </nav>
      <a className="nav-cta" href="#contact"><Send size={14}/> Enquire Now</a>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy"><p className="eyebrow">THOUGHTFUL · PREMIUM · MEMORABLE</p>
          <h1>Aura Corporate<br/>Gifting &amp; Furniture’s</h1>
          <p className="hero-description">We create meaningful connections through<br className="desktop"/> premium corporate gifts and stylish furniture.</p>
          <a className="button dark" href="#collections">Explore Our Collection <ArrowRight size={17}/></a>
          <div className="hero-dots"><button className={slide===0?'active':''} onClick={()=>setSlide(0)} aria-label="Slide 1"/><button className={slide===1?'active':''} onClick={()=>setSlide(1)} aria-label="Slide 2"/><button className={slide===2?'active':''} onClick={()=>setSlide(2)} aria-label="Slide 3"/></div>
        </div>
        <div className="hero-photo"><img src={A+'01-hero-banner-product-showcase.png'} alt="Aura premium navy gift box, notebook, pen and bottle"/></div>
        <div className="hero-arrows"><button aria-label="Previous slide" onClick={()=>setSlide((slide+2)%3)}><ChevronLeft/></button><button aria-label="Next slide" onClick={()=>setSlide((slide+1)%3)}><ChevronRight/></button></div>
      </section>

      <section className="collections section" id="collections">
        <div className="section-heading"><span/><div><h2>Our Collections</h2><p>Customised gifting solutions for every occasion</p></div><span/></div>
        <div className="collection-grid">{collections.map(({title,image,Icon})=><a className="collection-card" href="#contact" key={title}><img src={A+image} alt={title}/><div className="collection-label"><Icon size={22}/><strong>{title}</strong><i><ArrowRight size={15}/></i></div></a>)}</div>
      </section>

      <section className="about" id="about">
        <div className="about-image"><img src={A+'07-about-aura-corporate-gift-boxes.png'} alt="Aura curated corporate gift arrangement"/></div>
        <div className="about-copy"><p className="eyebrow">ABOUT AURA</p><h2>More Than Just Gifts</h2><p>At Aura, we believe a gift is more than an item — it’s a gesture of appreciation. Our customised gifting solutions help you strengthen relationships, celebrate milestones, and create lasting impressions.</p><a className="button dark" href="#contact">Know More <ArrowRight size={17}/></a></div>
        <div className="highlights">{highlights.map(({title,sub,Icon})=><div className="highlight" key={title}><Icon/><p>{title}<br/>{sub}</p></div>)}</div>
      </section>

      <section className="gallery section" id="gallery">
        <div className="section-heading"><span/><div><h2>Our Gallery</h2><p>A glimpse of our work</p></div><span/></div>
        <div className="gallery-grid">{gallery.map((image,i)=><button className="gallery-item" key={image} onClick={()=>setLightbox(i)}><img src={A+image} alt={['Ribbon-tied premium gift box','Branded drinkware','Executive stationery gift set','Wooden box desk set','Branded apparel'][i]}/></button>)}</div>
        <div className="gallery-controls"><button aria-label="Previous gallery image" onClick={()=>move(-1)}><ChevronLeft/></button><button aria-label="Next gallery image" onClick={()=>move(1)}><ChevronRight/></button></div>
      </section>

      <section className="contact-banner" id="contact"><div className="plane"><Send/></div><div><h2>Let’s Create Something Special Together</h2><p>Get in touch with us for customised gifting solutions.</p></div><a className="button gold" href="mailto:hello@auracorporategifting.com">Contact Us <ArrowRight size={17}/></a><div className="gift-line">♧</div></section>
    </main>

    <footer className="footer"><div className="footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark">♕</span><span className="brand-name">Aura</span><small>CORPORATE GIFTING</small></a><nav><a href="#home">Home</a><a href="#about">About</a><a href="#collections">Collections</a><a href="#gallery">Gallery</a><a href="#contact">Contact</a></nav><div className="socials"><a aria-label="WhatsApp" href="https://wa.me/" target="_blank" rel="noreferrer">◉</a><a aria-label="Instagram" href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Instagram/></a><a aria-label="Email" href="mailto:"><Mail/></a></div></div><div className="footer-bottom"><span>© 2025 Aura Corporate Gifting. All rights reserved.</span><em>Gift. Inspire. Build Connections.</em></div></footer>

    {lightbox !== null && <div className="lightbox" role="dialog" aria-modal="true" onClick={()=>setLightbox(null)}><button className="lightbox-close" onClick={()=>setLightbox(null)} aria-label="Close">×</button><button onClick={e=>{e.stopPropagation();setLightbox((lightbox+gallery.length-1)%gallery.length)}} aria-label="Previous">‹</button><img src={A+gallery[lightbox]} alt="Aura gallery enlarged"/><button onClick={e=>{e.stopPropagation();setLightbox((lightbox+1)%gallery.length)}} aria-label="Next">›</button></div>}
  </>;
}