import { useState, useEffect } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

interface Product {
  id: number
  name: string
  description: string
  price: number
  category: 'coffee' | 'non-coffee' | 'signature' | 'food'
  image: string
  featured?: boolean
  sizes: string[]
  temps: string[]
}

interface CartItem {
  product: Product
  qty: number
  size: string
  temp: string
}

type Page = 'home' | 'menu' | 'order' | 'space' | 'visit'
type CheckoutStep = 'cart' | 'form' | 'confirmed'

// ─── Data ─────────────────────────────────────────────────────────────────────

const PRODUCTS: Product[] = [
  { id: 1, name: "Spanish Latte", description: "Espresso over condensed milk, topped with fresh steamed milk.", price: 120, category: "coffee", image: "https://images.unsplash.com/photo-1681838853984-697bbb001257?w=600&h=700&fit=crop&auto=format", featured: true, sizes: ["Regular","Large"], temps: ["Hot","Iced"] },
  { id: 2, name: "Iced Americano", description: "Bold double-shot espresso over ice. Clean and direct.", price: 95, category: "coffee", image: "https://images.unsplash.com/photo-1550731358-491ded4af838?w=600&h=700&fit=crop&auto=format", featured: true, sizes: ["Regular","Large"], temps: ["Iced"] },
  { id: 3, name: "Iced Matcha Latte", description: "Ceremonial-grade matcha, cold milk, a touch of sweetness.", price: 130, category: "non-coffee", image: "https://images.unsplash.com/photo-1749280447307-31a68eb38673?w=600&h=700&fit=crop&auto=format", featured: true, sizes: ["Regular","Large"], temps: ["Iced"] },
  { id: 4, name: "Tonic Signature", description: "Our house special. A layered drink worth coming back for.", price: 145, category: "signature", image: "https://images.unsplash.com/photo-1650097364104-eef0e54af0da?w=600&h=700&fit=crop&auto=format", featured: true, sizes: ["Regular"], temps: ["Iced"] },
  { id: 5, name: "Cappuccino", description: "Equal parts espresso, steamed milk, and thick foam.", price: 110, category: "coffee", image: "https://images.unsplash.com/photo-1579265898841-79c7890d69cf?w=600&h=700&fit=crop&auto=format", featured: false, sizes: ["Regular"], temps: ["Hot"] },
  { id: 6, name: "Caramel Latte", description: "Espresso, milk, and house-made caramel drizzle.", price: 125, category: "coffee", image: "https://images.unsplash.com/photo-1690609561635-f63c587b3aba?w=600&h=700&fit=crop&auto=format", featured: false, sizes: ["Regular","Large"], temps: ["Hot","Iced"] },
  { id: 7, name: "Strawberry Milk", description: "Fresh strawberry compote, cold full-cream milk.", price: 115, category: "non-coffee", image: "https://images.unsplash.com/photo-1717398804998-ad2d48822518?w=600&h=700&fit=crop&auto=format", featured: false, sizes: ["Regular","Large"], temps: ["Iced"] },
  { id: 8, name: "Butter Croissant", description: "Flaky, golden, buttery. Best alongside your coffee.", price: 85, category: "food", image: "https://images.unsplash.com/photo-1565252556328-92ee4a9a0983?w=600&h=700&fit=crop&auto=format", featured: false, sizes: [], temps: [] },
  { id: 9, name: "Pastry Set", description: "A rotating selection of seasonal pastries, fresh daily.", price: 150, category: "food", image: "https://images.unsplash.com/photo-1769138885103-7d6e2c02fae7?w=600&h=700&fit=crop&auto=format", featured: false, sizes: [], temps: [] },
]

const MOODS = [
  { id: 'caffeine', label: 'I NEED CAFFEINE', productId: 2, response: "Iced Americano. No questions asked." },
  { id: 'refreshing', label: 'SOMETHING REFRESHING', productId: 7, response: "Strawberry Milk has your name on it." },
  { id: 'creamy', label: 'SOMETHING CREAMY', productId: 1, response: "You're giving Spanish Latte energy." },
  { id: 'sweet', label: 'SOMETHING SWEET', productId: 6, response: "Caramel Latte. Obviously." },
  { id: 'surprise', label: 'SURPRISE ME', productId: 4, response: "Trust us on this one — Tonic Signature." },
]

const GALLERY = [
  { url: "https://images.unsplash.com/photo-1770462583469-d254dedb83e5?w=420&h=560&fit=crop&auto=format", tall: true, alt: "Barista working in dimly lit cafe" },
  { url: "https://images.unsplash.com/photo-1681838853984-697bbb001257?w=420&h=380&fit=crop&auto=format", tall: false, alt: "Cappuccino on wooden table" },
  { url: "https://images.unsplash.com/photo-1773777363893-e03102ae46e2?w=420&h=380&fit=crop&auto=format", tall: false, alt: "Two women smiling in cafe" },
  { url: "https://images.unsplash.com/photo-1778243938028-d73674adcad1?w=420&h=560&fit=crop&auto=format", tall: true, alt: "People in sunlit cafe interior" },
  { url: "https://images.unsplash.com/photo-1749280447307-31a68eb38673?w=420&h=560&fit=crop&auto=format", tall: true, alt: "Matcha latte ombre" },
  { url: "https://images.unsplash.com/photo-1771021835432-046eec3c911a?w=420&h=380&fit=crop&auto=format", tall: false, alt: "Sunlight across coffee shop equipment" },
  { url: "https://images.unsplash.com/photo-1565252556328-92ee4a9a0983?w=420&h=380&fit=crop&auto=format", tall: false, alt: "Croissant with coffee" },
  { url: "https://images.unsplash.com/photo-1766072993580-76fce45ce1eb?w=420&h=560&fit=crop&auto=format", tall: true, alt: "Barista behind coffee shop counter" },
]

// ─── Theme constants ──────────────────────────────────────────────────────────

const CR = '#F5F0E8'
const ESP = '#2C1A0E'
const TAUPE = '#8B6F4E'
const CHAR = '#1A1714'
const MUT = '#D4C5B0'
const WARM = '#6B5440'
const DARK = '#1A1208'
const CAR = '#C49A5A'

const serif: React.CSSProperties = { fontFamily: "'Lora', Georgia, serif" }
const sans: React.CSSProperties = { fontFamily: "'DM Sans', system-ui, sans-serif" }
const peso = (n: number) => `₱${n}`

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState<Page>('home')
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [selectedMood, setSelectedMood] = useState<string | null>(null)
  const [menuCategory, setMenuCategory] = useState('coffee')
  const [homeMenuCat, setHomeMenuCat] = useState('coffee')
  const [checkoutStep, setCheckoutStep] = useState<CheckoutStep>('cart')
  const [prodSize, setProdSize] = useState('Regular')
  const [prodTemp, setProdTemp] = useState('Iced')
  const [scrolled, setScrolled] = useState(false)
  const [orderNum] = useState(() => Math.floor(Math.random() * 9000) + 1000)
  const [form, setForm] = useState({ name: '', mobile: '', time: '12:30', notes: '', payment: 'store' })

  const cartCount = cart.reduce((s, i) => s + i.qty, 0)
  const cartTotal = cart.reduce((s, i) => s + i.product.price * i.qty, 0)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const nav = (p: Page) => {
    setPage(p)
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0 })
  }

  const goOrder = () => { nav('order'); setCheckoutStep('cart') }

  const openProduct = (p: Product) => {
    setSelectedProduct(p)
    setProdSize(p.sizes[0] || 'Regular')
    setProdTemp(p.temps[0] || 'Iced')
  }

  const addToCart = (product: Product) => {
    setCart(prev => {
      const ex = prev.find(i => i.product.id === product.id && i.size === prodSize && i.temp === prodTemp)
      if (ex) return prev.map(i => i === ex ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { product, qty: 1, size: prodSize, temp: prodTemp }]
    })
    setSelectedProduct(null)
    setCartOpen(true)
  }

  const quickAdd = (product: Product) => {
    setCart(prev => {
      const ex = prev.find(i => i.product.id === product.id)
      if (ex) return prev.map(i => i === ex ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { product, qty: 1, size: product.sizes[0] || 'Regular', temp: product.temps[0] || 'Iced' }]
    })
  }

  const removeItem = (idx: number) => setCart(prev => prev.filter((_, i) => i !== idx))

  // Nav appearance
  const onHome = page === 'home'
  const navTransparent = onHome && !scrolled
  const navBg = navTransparent ? 'transparent' : CR
  const navColor = navTransparent ? CR : CHAR
  const navBorder = navTransparent ? 'none' : `1px solid ${MUT}`

  return (
    <div style={{ fontFamily: "'DM Sans', system-ui, sans-serif", backgroundColor: CR, color: CHAR, minHeight: '100vh' }}>
      {/* Grain texture overlay */}
      <div aria-hidden="true" style={{ position: 'fixed', inset: 0, backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.06'/%3E%3C/svg%3E\")", pointerEvents: 'none', zIndex: 9998 }} />

      {/* ─── NAVIGATION ─────────────────────────────────────────────── */}
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, height: '60px', padding: '0 clamp(1.5rem, 5vw, 3.5rem)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: navBg, borderBottom: navBorder, backdropFilter: navTransparent ? 'none' : 'blur(12px)', transition: 'background-color 0.3s, border-color 0.3s' }}>
        <button onClick={() => nav('home')} style={{ ...sans, background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.1rem', fontWeight: 700, letterSpacing: '0.28em', color: navColor, padding: 0, textTransform: 'uppercase' }}>
          TONIC
        </button>

        {/* Desktop nav */}
        <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '2.25rem' }}>
          {[{ l: 'Home', p: 'home' }, { l: 'Menu', p: 'menu' }].map(({ l, p }) => (
            <button key={l} onClick={() => nav(p as Page)} style={{ ...sans, background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.75rem', letterSpacing: '0.1em', color: navColor, opacity: page === p ? 1 : 0.6, fontWeight: page === p ? 600 : 400, padding: 0, transition: 'opacity 0.2s' }}>
              {l}
            </button>
          ))}
          <button onClick={() => nav('space')} style={{ ...sans, background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.75rem', letterSpacing: '0.1em', color: navColor, opacity: page === 'space' ? 1 : 0.6, fontWeight: page === 'space' ? 600 : 400, padding: 0, transition: 'opacity 0.2s' }}>Our Space</button>
          <button onClick={() => nav('visit')} style={{ ...sans, background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.75rem', letterSpacing: '0.1em', color: navColor, opacity: page === 'visit' ? 1 : 0.6, fontWeight: page === 'visit' ? 600 : 400, padding: 0, transition: 'opacity 0.2s' }}>Visit</button>
          <button onClick={goOrder} style={{ ...sans, backgroundColor: navTransparent ? 'rgba(245,240,232,0.15)' : ESP, color: navTransparent ? CR : CR, border: navTransparent ? `1px solid rgba(245,240,232,0.4)` : 'none', padding: '0.5rem 1.375rem', fontSize: '0.7rem', letterSpacing: '0.14em', fontWeight: 600, cursor: 'pointer', transition: 'background-color 0.3s' }}>
            ORDER NOW{cartCount > 0 ? ` (${cartCount})` : ''}
          </button>
        </nav>

        {/* Mobile hamburger */}
        <button className="mobile-only" onClick={() => setMobileMenuOpen(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: navColor, padding: '4px', display: 'flex' }}>
          <svg width="22" height="14" viewBox="0 0 22 14" fill="none"><path d="M0 1h22M0 7h16M0 13h22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
        </button>
      </header>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: DARK, zIndex: 200, display: 'flex', flexDirection: 'column', padding: '5rem 2.5rem 3rem' }}>
          <button onClick={() => setMobileMenuOpen(false)} style={{ position: 'absolute', top: '1.25rem', right: '2rem', background: 'none', border: 'none', color: CR, cursor: 'pointer', fontSize: '2rem', lineHeight: 1, opacity: 0.7 }}>×</button>
          {[{ l: 'Home', p: 'home' }, { l: 'Menu', p: 'menu' }, { l: 'Our Space', p: 'space' }, { l: 'Order', p: 'order' }, { l: 'Visit', p: 'visit' }].map(({ l, p }) => (
            <button key={l} onClick={() => { p === 'order' ? goOrder() : nav(p as Page) }} style={{ ...serif, background: 'none', border: 'none', cursor: 'pointer', fontSize: '2.5rem', fontStyle: 'italic', color: CR, textAlign: 'left', padding: '0.4rem 0', opacity: 0.9, fontWeight: 400 }}>
              {l}
            </button>
          ))}
          <div style={{ marginTop: 'auto' }}>
            <p style={{ ...sans, fontSize: '0.7rem', letterSpacing: '0.2em', color: MUT }}>@tonic_hilongos</p>
            <p style={{ ...sans, fontSize: '0.7rem', color: MUT, marginTop: '0.25rem' }}>Hilongos, Leyte</p>
          </div>
        </div>
      )}

      {/* ─── HOME PAGE ───────────────────────────────────────────────── */}
      {page === 'home' && (
        <>
          {/* HERO */}
          <section style={{ position: 'relative', height: '100svh', minHeight: '580px', overflow: 'hidden' }}>
            <img src="https://images.unsplash.com/photo-1770462583469-d254dedb83e5?w=1400&h=960&fit=crop&auto=format" alt="Barista in dimly lit Tonic cafe" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 20%' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, rgba(26,18,8,0.62) 0%, rgba(26,18,8,0.32) 40%, rgba(26,18,8,0.72) 100%)' }} />
            <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 1.5rem' }}>
              <p style={{ ...sans, color: MUT, fontSize: '0.65rem', letterSpacing: '0.4em', marginBottom: '1.75rem', textTransform: 'uppercase', opacity: 0.8 }}>Hilongos, Leyte</p>
              <h1 style={{ ...serif, fontSize: 'clamp(5rem, 16vw, 11rem)', fontWeight: 400, color: CR, lineHeight: 0.9, marginBottom: '1.5rem', fontStyle: 'italic', letterSpacing: '-0.01em' }}>Tonic</h1>
              <p style={{ ...sans, color: MUT, fontSize: 'clamp(0.65rem, 2vw, 0.85rem)', letterSpacing: '0.3em', marginBottom: '3rem', textTransform: 'uppercase' }}>Coffee &middot; Food &middot; Moments</p>
              <div className="hero-ctas" style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
                <button onClick={() => nav('menu')} style={{ ...sans, backgroundColor: CR, color: ESP, border: 'none', padding: '0.9rem 2.25rem', fontSize: '0.7rem', letterSpacing: '0.18em', fontWeight: 700, cursor: 'pointer', textTransform: 'uppercase' }}>
                  Explore Menu
                </button>
                <button onClick={goOrder} style={{ ...sans, backgroundColor: 'transparent', color: CR, border: `1px solid rgba(245,240,232,0.45)`, padding: '0.9rem 2.25rem', fontSize: '0.7rem', letterSpacing: '0.18em', fontWeight: 400, cursor: 'pointer', textTransform: 'uppercase' }}>
                  Order for Pickup
                </button>
              </div>
            </div>
            <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', opacity: 0.45 }}>
              <svg width="14" height="22" viewBox="0 0 14 22" fill="none"><path d="M7 0v18M1 12l6 6 6-6" stroke={CR} strokeWidth="1" strokeLinecap="round"/></svg>
            </div>
          </section>

          {/* INTRO */}
          <section className="intro-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '560px', overflow: 'hidden' }}>
            <div style={{ padding: 'clamp(3.5rem, 9vw, 7rem) clamp(2rem, 6vw, 5.5rem)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h2 style={{ ...serif, fontSize: 'clamp(2.75rem, 7vw, 5.5rem)', fontWeight: 400, lineHeight: 1.05, marginBottom: '2rem', fontStyle: 'italic', color: ESP }}>
                More than<br />coffee.
              </h2>
              <p style={{ ...sans, fontSize: '1rem', lineHeight: 1.8, color: WARM, maxWidth: '380px', marginBottom: '2.5rem' }}>
                A place to slow down, catch up, study, create, or simply enjoy a good cup. Tonic is where Hilongos comes to breathe.
              </p>
              <button onClick={() => nav('menu')} style={{ ...sans, background: 'none', border: `1px solid ${ESP}`, color: ESP, padding: '0.75rem 1.75rem', fontSize: '0.7rem', letterSpacing: '0.14em', fontWeight: 600, cursor: 'pointer', alignSelf: 'flex-start', textTransform: 'uppercase', transition: 'background 0.2s, color 0.2s' }} onMouseOver={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = ESP; (e.currentTarget as HTMLButtonElement).style.color = CR }} onMouseOut={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent'; (e.currentTarget as HTMLButtonElement).style.color = ESP }}>
                See the menu
              </button>
            </div>
            <div className="intro-img" style={{ position: 'relative', backgroundColor: MUT, overflow: 'hidden', minHeight: '480px' }}>
              <img src="https://images.unsplash.com/photo-1759960034444-99fc2da398bc?w=900&h=1000&fit=crop&auto=format" alt="People relaxing in cafe" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', position: 'absolute', inset: 0 }} />
            </div>
          </section>

          {/* SIGNATURES */}
          <section style={{ padding: 'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 4rem)', backgroundColor: '#FAF7F2' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem' }}>
              <h2 style={{ ...serif, fontSize: 'clamp(1.75rem, 4.5vw, 3.25rem)', fontWeight: 400, fontStyle: 'italic', color: ESP }}>
                Something from Tonic.
              </h2>
              <button onClick={() => nav('menu')} style={{ ...sans, background: 'none', border: 'none', color: TAUPE, fontSize: '0.72rem', letterSpacing: '0.12em', cursor: 'pointer', textTransform: 'uppercase', padding: 0 }}>
                View all &rarr;
              </button>
            </div>
            <div className="sigs-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
              {PRODUCTS.filter(p => p.featured).map(product => (
                <div key={product.id} style={{ cursor: 'pointer' }} onClick={() => openProduct(product)}>
                  <div style={{ position: 'relative', paddingBottom: '125%', backgroundColor: MUT, overflow: 'hidden', marginBottom: '0.875rem' }}>
                    <img src={product.image} alt={product.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} onMouseOver={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.05)' }} onMouseOut={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)' }} />
                  </div>
                  <p style={{ ...sans, fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.2rem' }}>{product.name}</p>
                  <p style={{ ...sans, fontSize: '0.75rem', color: WARM, lineHeight: 1.5, marginBottom: '0.75rem' }}>{product.description}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ ...sans, fontSize: '0.88rem', fontWeight: 700, color: ESP }}>{peso(product.price)}</span>
                    <button onClick={e => { e.stopPropagation(); quickAdd(product) }} style={{ ...sans, background: ESP, color: CR, border: 'none', padding: '0.35rem 0.9rem', fontSize: '0.65rem', letterSpacing: '0.1em', cursor: 'pointer', fontWeight: 600, transition: 'opacity 0.15s' }} onMouseOver={e => { (e.currentTarget as HTMLButtonElement).style.opacity = '0.8' }} onMouseOut={e => { (e.currentTarget as HTMLButtonElement).style.opacity = '1' }}>
                      ADD
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* EXPERIENCE */}
          <section style={{ backgroundColor: DARK, color: CR, padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 5vw, 4rem)' }}>
            <p style={{ ...sans, fontSize: '0.62rem', letterSpacing: '0.38em', color: TAUPE, marginBottom: '0.875rem', textTransform: 'uppercase' }}>The Tonic experience</p>
            <h2 style={{ ...serif, fontSize: 'clamp(1.75rem, 5vw, 4rem)', fontWeight: 400, fontStyle: 'italic', color: CR, marginBottom: '4rem', maxWidth: '640px', lineHeight: 1.15 }}>
              Come for the coffee.<br />Stay for the moment.
            </h2>
            <div className="experience-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
              {[
                { num: '01', label: 'Coffee', text: 'Thoughtfully sourced, carefully made. Every cup, every time.', img: 'https://images.unsplash.com/photo-1579265898841-79c7890d69cf?w=500&h=620&fit=crop&auto=format', alt: 'Cappuccino' },
                { num: '02', label: 'People', text: 'Conversations, study sessions, dates, catching up over something warm.', img: 'https://images.unsplash.com/photo-1773777363893-e03102ae46e2?w=500&h=620&fit=crop&auto=format', alt: 'Two women talking in cafe' },
                { num: '03', label: 'Space', text: 'A place worth staying in. Quiet corners. Good light. No rush.', img: 'https://images.unsplash.com/photo-1780039583821-fdffb231d2e6?w=500&h=620&fit=crop&auto=format', alt: 'Coffee shop interior' },
              ].map((item, i) => (
                <div key={i}>
                  <div style={{ position: 'relative', paddingBottom: '130%', backgroundColor: '#2A1C0C', overflow: 'hidden', marginBottom: '1.5rem' }}>
                    <img src={item.img} alt={item.alt} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} />
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0.875rem 1rem', background: 'linear-gradient(to top, rgba(26,18,8,0.75), transparent)' }}>
                      <span style={{ ...sans, fontSize: '0.6rem', color: CAR, letterSpacing: '0.2em' }}>{item.num}</span>
                    </div>
                  </div>
                  <h3 style={{ ...serif, fontSize: '1.2rem', fontWeight: 400, fontStyle: 'italic', color: CR, marginBottom: '0.5rem' }}>{item.label}</h3>
                  <p style={{ ...sans, fontSize: '0.82rem', color: MUT, lineHeight: 1.7 }}>{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* MENU PREVIEW */}
          <section style={{ padding: 'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 4rem)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
              <h2 style={{ ...serif, fontSize: 'clamp(1.75rem, 4.5vw, 3.25rem)', fontWeight: 400, fontStyle: 'italic', color: ESP }}>The menu.</h2>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                {['coffee', 'non-coffee', 'signature', 'food'].map(cat => (
                  <button key={cat} onClick={() => setHomeMenuCat(cat)} style={{ ...sans, background: homeMenuCat === cat ? ESP : 'none', color: homeMenuCat === cat ? CR : WARM, border: `1px solid ${homeMenuCat === cat ? ESP : MUT}`, padding: '0.3rem 0.875rem', fontSize: '0.65rem', letterSpacing: '0.1em', cursor: 'pointer', textTransform: 'uppercase', transition: 'all 0.18s' }}>
                    {cat === 'non-coffee' ? 'Non-Coffee' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ borderTop: `1px solid ${MUT}` }}>
              {PRODUCTS.filter(p => p.category === homeMenuCat).slice(0, 4).map(p => (
                <div key={p.id} onClick={() => openProduct(p)} style={{ display: 'flex', alignItems: 'center', padding: '1.125rem 0', borderBottom: `1px solid ${MUT}`, cursor: 'pointer', gap: '1rem' }}>
                  <div style={{ flex: 1 }}>
                    <span style={{ ...sans, fontWeight: 500, fontSize: '0.9rem' }}>{p.name}</span>
                    <span style={{ ...sans, fontSize: '0.75rem', color: WARM, marginLeft: '0.75rem' }} className="desktop-only">{p.description}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexShrink: 0 }}>
                    <span style={{ ...sans, fontWeight: 700, fontSize: '0.88rem', color: ESP }}>{peso(p.price)}</span>
                    <button onClick={e => { e.stopPropagation(); quickAdd(p) }} style={{ ...sans, background: 'none', border: `1px solid ${MUT}`, color: CHAR, padding: '0.28rem 0.75rem', fontSize: '0.65rem', letterSpacing: '0.08em', cursor: 'pointer', transition: 'border-color 0.15s' }}>
                      ADD
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
              <button onClick={() => nav('menu')} style={{ ...sans, background: 'none', border: `1px solid ${ESP}`, color: ESP, padding: '0.875rem 2.75rem', fontSize: '0.7rem', letterSpacing: '0.16em', fontWeight: 600, cursor: 'pointer', textTransform: 'uppercase', transition: 'background 0.2s, color 0.2s' }} onMouseOver={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = ESP; (e.currentTarget as HTMLButtonElement).style.color = CR }} onMouseOut={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent'; (e.currentTarget as HTMLButtonElement).style.color = ESP }}>
                View Full Menu &rarr;
              </button>
            </div>
          </section>

          {/* MOOD SELECTOR */}
          <section style={{ backgroundColor: '#EDE5D8', padding: 'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 4rem)', textAlign: 'center' }}>
            <p style={{ ...sans, fontSize: '0.62rem', letterSpacing: '0.38em', color: TAUPE, marginBottom: '0.75rem', textTransform: 'uppercase' }}>What&rsquo;s your Tonic?</p>
            <h2 style={{ ...serif, fontSize: 'clamp(1.75rem, 4.5vw, 3.25rem)', fontWeight: 400, fontStyle: 'italic', color: ESP, marginBottom: '0.75rem' }}>
              Not sure what to order?
            </h2>
            <p style={{ ...sans, color: WARM, fontSize: '0.9rem', marginBottom: '2.75rem' }}>Tell us what you&rsquo;re feeling.</p>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '3rem' }}>
              {MOODS.map(mood => (
                <button key={mood.id} onClick={() => setSelectedMood(mood.id === selectedMood ? null : mood.id)} style={{ ...sans, background: selectedMood === mood.id ? ESP : 'none', color: selectedMood === mood.id ? CR : ESP, border: `1px solid ${ESP}`, padding: '0.7rem 1.375rem', fontSize: '0.65rem', letterSpacing: '0.12em', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }}>
                  {mood.label}
                </button>
              ))}
            </div>
            {selectedMood && (() => {
              const mood = MOODS.find(m => m.id === selectedMood)!
              const product = PRODUCTS.find(p => p.id === mood.productId)!
              return (
                <div className="mood-result" style={{ display: 'flex', gap: '2rem', alignItems: 'center', backgroundColor: CR, padding: '1.75rem', maxWidth: '580px', margin: '0 auto', textAlign: 'left' }}>
                  <img src={product.image} alt={product.name} style={{ width: '90px', height: '108px', objectFit: 'cover', flexShrink: 0 }} />
                  <div>
                    <p style={{ ...serif, fontSize: '1.05rem', fontStyle: 'italic', color: ESP, marginBottom: '0.375rem' }}>{mood.response}</p>
                    <p style={{ ...sans, fontSize: '0.78rem', color: WARM, lineHeight: 1.55, marginBottom: '1rem' }}>{product.description}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                      <span style={{ ...sans, fontWeight: 700, fontSize: '0.9rem', color: ESP }}>{peso(product.price)}</span>
                      <button onClick={() => openProduct(product)} style={{ ...sans, background: ESP, color: CR, border: 'none', padding: '0.5rem 1.25rem', fontSize: '0.65rem', letterSpacing: '0.12em', fontWeight: 700, cursor: 'pointer' }}>
                        ADD TO ORDER
                      </button>
                    </div>
                  </div>
                </div>
              )
            })()}
          </section>

          {/* GALLERY */}
          <section style={{ padding: 'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 4rem)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
              <h2 style={{ ...serif, fontSize: 'clamp(1.75rem, 4.5vw, 3.25rem)', fontWeight: 400, fontStyle: 'italic', color: ESP }}>Seen at Tonic.</h2>
              <a href="https://instagram.com/tonic_hilongos" target="_blank" rel="noopener noreferrer" style={{ ...sans, fontSize: '0.7rem', letterSpacing: '0.12em', color: TAUPE, textDecoration: 'none', textTransform: 'uppercase' }}>
                @tonic_hilongos &mdash; Follow along &rarr;
              </a>
            </div>
            <div className="gallery-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gridAutoRows: '190px', gap: '0.625rem' }}>
              {GALLERY.map((img, i) => (
                <div key={i} style={{ gridRow: img.tall ? 'span 2' : 'span 1', backgroundColor: MUT, overflow: 'hidden', position: 'relative' }}>
                  <img src={img.url} alt={img.alt} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease', display: 'block' }} onMouseOver={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.06)' }} onMouseOut={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)' }} />
                </div>
              ))}
            </div>
          </section>

          {/* VISIT */}
          <section style={{ backgroundColor: ESP, color: CR, padding: 'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 4rem)' }}>
            <div className="visit-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
              <div>
                <p style={{ ...sans, fontSize: '0.62rem', letterSpacing: '0.38em', color: CAR, marginBottom: '1rem', textTransform: 'uppercase' }}>Find us</p>
                <h2 style={{ ...serif, fontSize: 'clamp(2.25rem, 6vw, 4.5rem)', fontWeight: 400, fontStyle: 'italic', color: CR, marginBottom: '2.5rem', lineHeight: 1.05 }}>
                  See you<br />at Tonic.
                </h2>
                <p style={{ ...sans, fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.25rem' }}>Tonic Hilongos</p>
                <p style={{ ...sans, fontSize: '0.82rem', color: MUT, marginBottom: '1.75rem' }}>Hilongos, Leyte, Philippines</p>
                <p style={{ ...sans, fontSize: '0.62rem', letterSpacing: '0.25em', color: CAR, marginBottom: '0.3rem', textTransform: 'uppercase' }}>Hours</p>
                <p style={{ ...sans, fontSize: '1.05rem', color: CR, marginBottom: '0.2rem' }}>12:00 PM &mdash; 9:00 PM</p>
                <p style={{ ...sans, fontSize: '0.78rem', color: MUT, marginBottom: '2.25rem' }}>Daily</p>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <a href="https://maps.google.com/?q=Hilongos+Leyte+Philippines" target="_blank" rel="noopener noreferrer" style={{ ...sans, color: CR, border: `1px solid rgba(245,240,232,0.35)`, padding: '0.75rem 1.5rem', fontSize: '0.68rem', letterSpacing: '0.14em', fontWeight: 500, cursor: 'pointer', textDecoration: 'none', display: 'inline-block', transition: 'border-color 0.2s' }}>
                    GET DIRECTIONS
                  </a>
                  <button onClick={goOrder} style={{ ...sans, backgroundColor: CR, color: ESP, border: 'none', padding: '0.75rem 1.5rem', fontSize: '0.68rem', letterSpacing: '0.14em', fontWeight: 700, cursor: 'pointer' }}>
                    ORDER FOR PICKUP
                  </button>
                </div>
              </div>
              <div style={{ position: 'relative', paddingBottom: '72%', backgroundColor: '#2A1C0C', overflow: 'hidden' }}>
                <img src="https://images.unsplash.com/photo-1771021835432-046eec3c911a?w=700&h=500&fit=crop&auto=format" alt="Tonic cafe interior" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55 }} />
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ width: '10px', height: '10px', backgroundColor: CAR, borderRadius: '50%', boxShadow: `0 0 0 6px rgba(196,154,90,0.25), 0 0 0 12px rgba(196,154,90,0.1)` }} />
                  <p style={{ ...sans, fontSize: '0.62rem', letterSpacing: '0.22em', color: CR, textTransform: 'uppercase', marginTop: '0.5rem' }}>Tonic Hilongos</p>
                  <p style={{ ...sans, fontSize: '0.58rem', color: MUT, letterSpacing: '0.1em' }}>Hilongos, Leyte</p>
                </div>
              </div>
            </div>
          </section>

          {/* FOOTER */}
          <footer style={{ backgroundColor: CHAR, color: CR, padding: 'clamp(3rem, 6vw, 4.5rem) clamp(1.5rem, 5vw, 4rem) 2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '2.5rem', marginBottom: '3rem' }}>
              <div>
                <p style={{ ...serif, fontSize: '1.35rem', fontStyle: 'italic', fontWeight: 400, marginBottom: '0.25rem' }}>Tonic</p>
                <p style={{ ...sans, fontSize: '0.72rem', color: MUT, letterSpacing: '0.12em' }}>Coffee &middot; Food &middot; Moments</p>
              </div>
              <div style={{ display: 'flex', gap: '4rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                  {[{ l: 'Menu', p: 'menu' }, { l: 'Order', p: 'order' }, { l: 'Our Space', p: 'space' }, { l: 'Visit', p: 'visit' }].map(({ l, p }) => (
                    <button key={l} onClick={() => p === 'order' ? goOrder() : nav(p as Page)} style={{ ...sans, background: 'none', border: 'none', color: MUT, cursor: 'pointer', fontSize: '0.78rem', padding: 0, textAlign: 'left', letterSpacing: '0.04em', transition: 'color 0.15s' }} onMouseOver={e => { (e.currentTarget as HTMLButtonElement).style.color = CR }} onMouseOut={e => { (e.currentTarget as HTMLButtonElement).style.color = MUT }}>
                      {l}
                    </button>
                  ))}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                  {[{ l: 'Instagram', h: 'https://instagram.com/tonic_hilongos' }, { l: 'Facebook', h: '#' }].map(({ l, h }) => (
                    <a key={l} href={h} target="_blank" rel="noopener noreferrer" style={{ ...sans, color: MUT, fontSize: '0.78rem', textDecoration: 'none', transition: 'color 0.15s' }} onMouseOver={e => { (e.currentTarget as HTMLAnchorElement).style.color = CR }} onMouseOut={e => { (e.currentTarget as HTMLAnchorElement).style.color = MUT }}>
                      {l}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.09)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
              <p style={{ ...sans, fontSize: '0.68rem', color: TAUPE }}>Hilongos, Leyte, Philippines</p>
              <p style={{ ...sans, fontSize: '0.68rem', color: TAUPE }}>&copy; 2026 Tonic Hilongos</p>
            </div>
          </footer>
        </>
      )}

      {/* ─── MENU PAGE ──────────────────────────────────────────────── */}
      {page === 'menu' && (
        <div style={{ paddingTop: '60px', paddingBottom: 'clamp(5rem, 10vw, 7rem)' }}>
          <div style={{ padding: 'clamp(2.5rem, 6vw, 5rem) clamp(1.5rem, 5vw, 4rem) 0' }}>
            <p style={{ ...sans, fontSize: '0.62rem', letterSpacing: '0.38em', color: TAUPE, marginBottom: '0.75rem', textTransform: 'uppercase' }}>Pickup only</p>
            <h1 style={{ ...serif, fontSize: 'clamp(2.25rem, 6vw, 4.5rem)', fontStyle: 'italic', color: ESP, fontWeight: 400, marginBottom: '0.5rem' }}>The Menu</h1>
            <p style={{ ...sans, color: WARM, fontSize: '0.82rem', marginBottom: '2rem' }}>Hilongos, Leyte &mdash; 12 PM to 9 PM daily</p>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
              {['coffee', 'non-coffee', 'signature', 'food'].map(cat => (
                <button key={cat} onClick={() => setMenuCategory(cat)} style={{ ...sans, background: menuCategory === cat ? ESP : 'none', color: menuCategory === cat ? CR : CHAR, border: `1px solid ${menuCategory === cat ? ESP : MUT}`, padding: '0.45rem 1.125rem', fontSize: '0.68rem', letterSpacing: '0.1em', cursor: 'pointer', textTransform: 'uppercase', transition: 'all 0.2s' }}>
                  {cat === 'non-coffee' ? 'Non-Coffee' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div style={{ padding: '0 clamp(1.5rem, 5vw, 4rem)', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '2rem' }}>
            {PRODUCTS.filter(p => p.category === menuCategory).map(product => (
              <div key={product.id} onClick={() => openProduct(product)} style={{ cursor: 'pointer' }}>
                <div style={{ position: 'relative', paddingBottom: '118%', backgroundColor: MUT, overflow: 'hidden', marginBottom: '0.875rem' }}>
                  <img src={product.image} alt={product.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} onMouseOver={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.05)' }} onMouseOut={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)' }} />
                </div>
                <p style={{ ...sans, fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.2rem' }}>{product.name}</p>
                <p style={{ ...sans, fontSize: '0.75rem', color: WARM, lineHeight: 1.55, marginBottom: '0.75rem' }}>{product.description}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ ...sans, fontSize: '0.88rem', fontWeight: 700, color: ESP }}>{peso(product.price)}</span>
                  <button onClick={e => { e.stopPropagation(); openProduct(product) }} style={{ ...sans, background: ESP, color: CR, border: 'none', padding: '0.35rem 0.9rem', fontSize: '0.65rem', letterSpacing: '0.1em', cursor: 'pointer', fontWeight: 600 }}>
                    ADD
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─── OUR SPACE PAGE ─────────────────────────────────────────── */}
      {page === 'space' && (
        <div style={{ paddingTop: '60px' }}>
          {/* Hero */}
          <section style={{ position: 'relative', height: '80svh', minHeight: '520px', overflow: 'hidden' }}>
            <img src="https://images.unsplash.com/photo-1522126039546-182129aa0b93?w=1400&h=900&fit=crop&auto=format" alt="Tonic Hilongos cafe interior" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 40%' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(26,18,8,0.45) 0%, rgba(26,18,8,0.2) 50%, rgba(26,18,8,0.65) 100%)' }} />
            <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 'clamp(2.5rem, 6vw, 4.5rem) clamp(1.5rem, 5vw, 4rem)' }}>
              <p style={{ ...sans, fontSize: '0.62rem', letterSpacing: '0.38em', color: CAR, marginBottom: '0.75rem', textTransform: 'uppercase' }}>Our Space</p>
              <h1 style={{ ...serif, fontSize: 'clamp(2.5rem, 8vw, 6rem)', fontWeight: 400, fontStyle: 'italic', color: CR, lineHeight: 1.0, maxWidth: '700px' }}>
                A place worth<br />staying in.
              </h1>
            </div>
          </section>

          {/* Intro */}
          <section style={{ padding: 'clamp(3.5rem, 8vw, 6rem) clamp(1.5rem, 5vw, 4rem)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(2rem, 6vw, 6rem)', alignItems: 'center' }} className="intro-grid">
            <div>
              <p style={{ ...serif, fontSize: 'clamp(1.25rem, 3vw, 1.75rem)', fontStyle: 'italic', color: ESP, lineHeight: 1.5, marginBottom: '1.5rem', fontWeight: 400 }}>
                &ldquo;Tonic was built to be the kind of place you didn&rsquo;t know Hilongos needed &mdash; until you found it.&rdquo;
              </p>
              <p style={{ ...sans, fontSize: '0.9rem', color: WARM, lineHeight: 1.85, marginBottom: '1.25rem' }}>
                We designed every corner of the space with one question in mind: would you want to stay? The answer is yes &mdash; whether you&rsquo;re here for twenty minutes or three hours.
              </p>
              <p style={{ ...sans, fontSize: '0.9rem', color: WARM, lineHeight: 1.85 }}>
                Warm lighting, unhurried music, and seats that actually feel good. Tonic is for the people of Hilongos who deserve a proper third place.
              </p>
            </div>
            <div style={{ position: 'relative', paddingBottom: '125%', backgroundColor: MUT, overflow: 'hidden' }} className="intro-img">
              <img src="https://images.unsplash.com/photo-1583354608715-177553a4035e?w=800&h=1000&fit=crop&auto=format" alt="Bright cafe interior with round white table" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </section>

          {/* Three corners */}
          <section style={{ backgroundColor: '#FAF7F2', padding: 'clamp(3.5rem, 8vw, 6rem) clamp(1.5rem, 5vw, 4rem)' }}>
            <p style={{ ...sans, fontSize: '0.62rem', letterSpacing: '0.38em', color: TAUPE, marginBottom: '0.75rem', textTransform: 'uppercase' }}>Inside Tonic</p>
            <h2 style={{ ...serif, fontSize: 'clamp(1.75rem, 4.5vw, 3rem)', fontWeight: 400, fontStyle: 'italic', color: ESP, marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>
              Every corner, considered.
            </h2>
            <div className="experience-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
              {[
                {
                  label: 'The Counter',
                  text: 'Pull up a stool and watch the craft up close. The counter is where regulars sit and baristas actually talk to you.',
                  img: 'https://images.unsplash.com/photo-1529676468696-f3a47aba7d5d?w=560&h=680&fit=crop&auto=format',
                  alt: 'Counter seats at cafe',
                  tag: '01',
                },
                {
                  label: 'The Tables',
                  text: 'Made for conversations. Spread your things out, stay for another round, linger without guilt.',
                  img: 'https://images.unsplash.com/photo-1613274554329-70f997f5789f?w=560&h=680&fit=crop&auto=format',
                  alt: 'Cafe dining tables',
                  tag: '02',
                },
                {
                  label: 'The Corner',
                  text: 'The quiet seats. Good for studying, reading, or just disappearing into a good cup for a while.',
                  img: 'https://images.unsplash.com/photo-1542372147193-a7aca54189cd?w=560&h=680&fit=crop&auto=format',
                  alt: 'Quiet corner with coffee and book',
                  tag: '03',
                },
              ].map((spot, i) => (
                <div key={i}>
                  <div style={{ position: 'relative', paddingBottom: '128%', backgroundColor: MUT, overflow: 'hidden', marginBottom: '1.5rem' }}>
                    <img src={spot.img} alt={spot.alt} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} onMouseOver={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.04)' }} onMouseOut={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)' }} />
                    <div style={{ position: 'absolute', top: '1rem', left: '1rem' }}>
                      <span style={{ ...sans, fontSize: '0.58rem', letterSpacing: '0.2em', color: CR, backgroundColor: 'rgba(26,18,8,0.55)', padding: '0.25rem 0.5rem' }}>{spot.tag}</span>
                    </div>
                  </div>
                  <h3 style={{ ...serif, fontSize: '1.2rem', fontWeight: 400, fontStyle: 'italic', color: ESP, marginBottom: '0.5rem' }}>{spot.label}</h3>
                  <p style={{ ...sans, fontSize: '0.82rem', color: WARM, lineHeight: 1.75 }}>{spot.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Photo mosaic */}
          <section style={{ padding: 'clamp(3.5rem, 8vw, 6rem) clamp(1.5rem, 5vw, 4rem)', paddingBottom: 0 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gridTemplateRows: 'auto auto', gap: '0.625rem' }} className="space-mosaic">
              <div style={{ gridRow: 'span 2', position: 'relative', minHeight: '480px', backgroundColor: MUT, overflow: 'hidden' }}>
                <img src="https://images.unsplash.com/photo-1732472613570-8618d77339dd?w=800&h=900&fit=crop&auto=format" alt="Cafe room with window" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ position: 'relative', paddingBottom: '100%', backgroundColor: MUT, overflow: 'hidden' }}>
                <img src="https://images.unsplash.com/photo-1534040385115-33dcb3acba5b?w=500&h=500&fit=crop&auto=format" alt="Plants in cafe" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ position: 'relative', paddingBottom: '100%', backgroundColor: MUT, overflow: 'hidden' }}>
                <img src="https://images.unsplash.com/photo-1651783976258-3072215aac82?w=500&h=500&fit=crop&auto=format" alt="Cafe tables and chairs" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ position: 'relative', paddingBottom: '75%', backgroundColor: MUT, overflow: 'hidden' }}>
                <img src="https://images.unsplash.com/photo-1627743914480-5c0a391767f0?w=500&h=380&fit=crop&auto=format" alt="Wooden tables" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ position: 'relative', paddingBottom: '75%', backgroundColor: MUT, overflow: 'hidden' }}>
                <img src="https://images.unsplash.com/photo-1728501650832-57bafbf10a37?w=500&h=380&fit=crop&auto=format" alt="Cafe seating" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
          </section>

          {/* Amenities */}
          <section style={{ padding: 'clamp(3.5rem, 8vw, 6rem) clamp(1.5rem, 5vw, 4rem)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(2rem, 6vw, 6rem)', alignItems: 'start' }} className="visit-grid">
              <div>
                <p style={{ ...sans, fontSize: '0.62rem', letterSpacing: '0.38em', color: TAUPE, marginBottom: '0.75rem', textTransform: 'uppercase' }}>What you&rsquo;ll find here</p>
                <h2 style={{ ...serif, fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: 400, fontStyle: 'italic', color: ESP, marginBottom: '2.5rem', lineHeight: 1.1 }}>
                  Designed for staying.
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem 2rem' }}>
                  {[
                    { icon: '⌁', label: 'Free Wi-Fi', sub: 'Ask your barista for the password' },
                    { icon: '◈', label: 'Power outlets', sub: 'Charging spots throughout the cafe' },
                    { icon: '❄', label: 'Air-conditioned', sub: 'Always comfortable inside' },
                    { icon: '♫', label: 'Curated music', sub: 'The playlist changes. Always good.' },
                    { icon: '⊙', label: 'Good lighting', sub: 'Natural light and warm bulbs' },
                    { icon: '◻', label: 'Quiet zones', sub: 'Study-friendly corners available' },
                  ].map(({ icon, label, sub }) => (
                    <div key={label}>
                      <p style={{ ...sans, fontSize: '1rem', color: TAUPE, marginBottom: '0.25rem' }}>{icon}</p>
                      <p style={{ ...sans, fontWeight: 600, fontSize: '0.85rem', color: CHAR, marginBottom: '0.2rem' }}>{label}</p>
                      <p style={{ ...sans, fontSize: '0.75rem', color: WARM, lineHeight: 1.5 }}>{sub}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ backgroundColor: DARK, padding: 'clamp(2rem, 5vw, 3.5rem)', color: CR }}>
                <p style={{ ...sans, fontSize: '0.62rem', letterSpacing: '0.35em', color: CAR, marginBottom: '1rem', textTransform: 'uppercase' }}>Good to know</p>
                {[
                  { q: 'Seating capacity', a: 'Approx. 30 seats inside + outdoor ledge seating' },
                  { q: 'Best time to visit', a: 'Weekday afternoons are the quietest. Weekends get warm after 4 PM.' },
                  { q: 'Events & reservations', a: 'We occasionally host small gatherings. Message us on Instagram.' },
                  { q: 'Furry friends', a: 'Outdoor area is pet-friendly. We love a good cafe dog.' },
                ].map(({ q, a }) => (
                  <div key={q} style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '1.25rem', marginBottom: '1.25rem' }}>
                    <p style={{ ...sans, fontSize: '0.72rem', letterSpacing: '0.08em', color: MUT, marginBottom: '0.375rem', textTransform: 'uppercase' }}>{q}</p>
                    <p style={{ ...sans, fontSize: '0.85rem', color: CR, lineHeight: 1.65 }}>{a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA strip */}
          <section style={{ backgroundColor: '#EDE5D8', padding: 'clamp(3rem, 6vw, 5rem) clamp(1.5rem, 5vw, 4rem)', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <p style={{ ...serif, fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', fontStyle: 'italic', color: ESP, fontWeight: 400, marginBottom: '1.5rem' }}>
              Come see for yourself.
            </p>
            <p style={{ ...sans, color: WARM, fontSize: '0.88rem', marginBottom: '2.25rem', maxWidth: '440px', lineHeight: 1.75 }}>
              Open daily, 12&nbsp;PM to 9&nbsp;PM. Walk in, find a seat, order something good, and stay as long as you like.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <a href="https://maps.google.com/?q=Hilongos+Leyte+Philippines" target="_blank" rel="noopener noreferrer" style={{ ...sans, background: ESP, color: CR, border: 'none', padding: '0.875rem 2.25rem', fontSize: '0.7rem', letterSpacing: '0.16em', fontWeight: 700, cursor: 'pointer', textDecoration: 'none', display: 'inline-block', textTransform: 'uppercase' }}>
                Get Directions
              </a>
              <button onClick={goOrder} style={{ ...sans, background: 'none', border: `1px solid ${ESP}`, color: ESP, padding: '0.875rem 2.25rem', fontSize: '0.7rem', letterSpacing: '0.16em', fontWeight: 600, cursor: 'pointer', textTransform: 'uppercase' }}>
                Order for Pickup
              </button>
            </div>
          </section>

          {/* Footer repeat */}
          <footer style={{ backgroundColor: CHAR, color: CR, padding: 'clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 5vw, 4rem) 2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '2rem', marginBottom: '2.5rem' }}>
              <div>
                <p style={{ ...serif, fontSize: '1.25rem', fontStyle: 'italic', fontWeight: 400, marginBottom: '0.2rem' }}>Tonic</p>
                <p style={{ ...sans, fontSize: '0.72rem', color: MUT, letterSpacing: '0.12em' }}>Coffee &middot; Food &middot; Moments</p>
              </div>
              <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {[{ l: 'Home', p: 'home' }, { l: 'Menu', p: 'menu' }, { l: 'Our Space', p: 'space' }, { l: 'Order', p: 'order' }].map(({ l, p }) => (
                    <button key={l} onClick={() => p === 'order' ? goOrder() : nav(p as Page)} style={{ ...sans, background: 'none', border: 'none', color: MUT, cursor: 'pointer', fontSize: '0.78rem', padding: 0, textAlign: 'left' }}>
                      {l}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.09)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
              <p style={{ ...sans, fontSize: '0.68rem', color: TAUPE }}>Hilongos, Leyte, Philippines</p>
              <p style={{ ...sans, fontSize: '0.68rem', color: TAUPE }}>&copy; 2026 Tonic Hilongos</p>
            </div>
          </footer>
        </div>
      )}

      {/* ─── VISIT PAGE ─────────────────────────────────────────────── */}
      {page === 'visit' && (
        <div style={{ paddingTop: '60px' }}>
          {/* Hero */}
          <section style={{ position: 'relative', height: '70svh', minHeight: '460px', overflow: 'hidden' }}>
            <img src="https://images.unsplash.com/photo-1769988722004-cb5e0352f4ce?w=1400&h=900&fit=crop&auto=format" alt="Cafe entrance with outdoor seating" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 55%' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(26,18,8,0.35) 0%, rgba(26,18,8,0.15) 45%, rgba(26,18,8,0.72) 100%)' }} />
            <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 'clamp(2.5rem, 6vw, 4.5rem) clamp(1.5rem, 5vw, 4rem)' }}>
              <p style={{ ...sans, fontSize: '0.62rem', letterSpacing: '0.38em', color: CAR, marginBottom: '0.75rem', textTransform: 'uppercase' }}>Visit</p>
              <h1 style={{ ...serif, fontSize: 'clamp(2.5rem, 8vw, 6rem)', fontWeight: 400, fontStyle: 'italic', color: CR, lineHeight: 1.0, maxWidth: '600px' }}>
                See you at Tonic.
              </h1>
            </div>
          </section>

          {/* Key info strip */}
          <section style={{ backgroundColor: ESP, color: CR }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', borderBottom: '1px solid rgba(255,255,255,0.08)' }} className="info-strip">
              {[
                { label: 'Address', value: 'Hilongos, Leyte', sub: 'Philippines' },
                { label: 'Hours', value: '12 PM — 9 PM', sub: 'Open daily' },
                { label: 'Find us', value: '@tonic_hilongos', sub: 'on Instagram' },
              ].map(({ label, value, sub }) => (
                <div key={label} style={{ padding: 'clamp(1.75rem, 4vw, 2.5rem) clamp(1.5rem, 4vw, 3rem)', borderRight: '1px solid rgba(255,255,255,0.08)' }}>
                  <p style={{ ...sans, fontSize: '0.6rem', letterSpacing: '0.28em', color: CAR, textTransform: 'uppercase', marginBottom: '0.5rem' }}>{label}</p>
                  <p style={{ ...sans, fontWeight: 600, fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', color: CR, marginBottom: '0.15rem' }}>{value}</p>
                  <p style={{ ...sans, fontSize: '0.75rem', color: MUT }}>{sub}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Map + directions */}
          <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '520px', overflow: 'hidden' }} className="intro-grid">
            {/* Stylized map card */}
            <div style={{ position: 'relative', backgroundColor: '#EDE5D8', overflow: 'hidden', minHeight: '420px' }}>
              <img src="https://images.unsplash.com/photo-1777764702895-88e4c53a91a6?w=800&h=700&fit=crop&auto=format" alt="Outdoor cafe seating" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.45 }} />
              {/* Stylized map overlay */}
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ backgroundColor: ESP, color: CR, padding: '1.25rem 2rem', textAlign: 'center', maxWidth: '280px', boxShadow: '0 8px 32px rgba(26,18,8,0.2)' }}>
                  <div style={{ width: '8px', height: '8px', backgroundColor: CAR, borderRadius: '50%', margin: '0 auto 0.875rem', boxShadow: `0 0 0 5px rgba(196,154,90,0.25), 0 0 0 10px rgba(196,154,90,0.1)` }} />
                  <p style={{ ...sans, fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.1em', marginBottom: '0.25rem' }}>TONIC HILONGOS</p>
                  <p style={{ ...sans, fontSize: '0.7rem', color: MUT, marginBottom: '1rem' }}>Hilongos, Leyte, Philippines</p>
                  <a href="https://maps.google.com/?q=Hilongos+Leyte+Philippines" target="_blank" rel="noopener noreferrer" style={{ ...sans, fontSize: '0.65rem', letterSpacing: '0.14em', color: CAR, textDecoration: 'none', fontWeight: 600, textTransform: 'uppercase' }}>
                    Open in Google Maps &rarr;
                  </a>
                </div>
              </div>
            </div>

            {/* Directions copy */}
            <div style={{ padding: 'clamp(3rem, 7vw, 5.5rem) clamp(2rem, 6vw, 5rem)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <p style={{ ...sans, fontSize: '0.62rem', letterSpacing: '0.35em', color: TAUPE, textTransform: 'uppercase', marginBottom: '0.75rem' }}>Getting here</p>
              <h2 style={{ ...serif, fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: 400, fontStyle: 'italic', color: ESP, marginBottom: '2rem', lineHeight: 1.15 }}>
                We&rsquo;re in the heart<br />of Hilongos.
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.375rem', marginBottom: '2.5rem' }}>
                {[
                  { from: 'From the pier', how: 'Head inland toward the town center. We&rsquo;re a short tricycle ride from the port.' },
                  { from: 'From the market', how: 'Walk toward the main road. Look for the Tonic sign — you&rsquo;ll smell the coffee first.' },
                  { from: 'From the highway', how: 'Turn into Hilongos proper and head to the town center. Parking is available nearby.' },
                ].map(({ from, how }) => (
                  <div key={from} style={{ paddingLeft: '1rem', borderLeft: `2px solid ${MUT}` }}>
                    <p style={{ ...sans, fontWeight: 600, fontSize: '0.82rem', color: CHAR, marginBottom: '0.25rem' }}>{from}</p>
                    <p style={{ ...sans, fontSize: '0.8rem', color: WARM, lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: how }} />
                  </div>
                ))}
              </div>
              <a href="https://maps.google.com/?q=Hilongos+Leyte+Philippines" target="_blank" rel="noopener noreferrer" style={{ ...sans, backgroundColor: ESP, color: CR, padding: '0.875rem 2rem', fontSize: '0.7rem', letterSpacing: '0.16em', fontWeight: 700, cursor: 'pointer', textDecoration: 'none', display: 'inline-block', alignSelf: 'flex-start', textTransform: 'uppercase' }}>
                Get Directions
              </a>
            </div>
          </section>

          {/* Hours + what to expect */}
          <section style={{ backgroundColor: '#FAF7F2', padding: 'clamp(3.5rem, 8vw, 6rem) clamp(1.5rem, 5vw, 4rem)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(2rem, 6vw, 6rem)', alignItems: 'start' }} className="visit-grid">
              {/* Hours */}
              <div>
                <p style={{ ...sans, fontSize: '0.62rem', letterSpacing: '0.35em', color: TAUPE, textTransform: 'uppercase', marginBottom: '0.75rem' }}>When to come</p>
                <h2 style={{ ...serif, fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: 400, fontStyle: 'italic', color: ESP, marginBottom: '2.25rem', lineHeight: 1.1 }}>
                  Open every day.
                </h2>
                <div style={{ borderTop: `1px solid ${MUT}` }}>
                  {[
                    { day: 'Monday – Friday', hours: '12:00 PM – 9:00 PM', note: '' },
                    { day: 'Saturday', hours: '12:00 PM – 9:00 PM', note: 'Gets busy after 4 PM' },
                    { day: 'Sunday', hours: '12:00 PM – 9:00 PM', note: 'Great for slow mornings' },
                    { day: 'Holidays', hours: '12:00 PM – 9:00 PM', note: 'Check Instagram for updates' },
                  ].map(({ day, hours, note }) => (
                    <div key={day} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '1rem 0', borderBottom: `1px solid ${MUT}`, gap: '1rem' }}>
                      <div>
                        <p style={{ ...sans, fontWeight: 500, fontSize: '0.85rem', color: CHAR }}>{day}</p>
                        {note && <p style={{ ...sans, fontSize: '0.7rem', color: TAUPE, marginTop: '0.15rem' }}>{note}</p>}
                      </div>
                      <p style={{ ...sans, fontSize: '0.85rem', color: ESP, fontWeight: 600, flexShrink: 0 }}>{hours}</p>
                    </div>
                  ))}
                </div>
                <p style={{ ...sans, fontSize: '0.75rem', color: WARM, marginTop: '1.25rem', lineHeight: 1.65 }}>
                  Last orders at 8:45 PM. We&rsquo;re a small team &mdash; please be kind if we close a little early on quiet nights.
                </p>
              </div>

              {/* What to expect + contact */}
              <div>
                <p style={{ ...sans, fontSize: '0.62rem', letterSpacing: '0.35em', color: TAUPE, textTransform: 'uppercase', marginBottom: '0.75rem' }}>First time here?</p>
                <h2 style={{ ...serif, fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: 400, fontStyle: 'italic', color: ESP, marginBottom: '2.25rem', lineHeight: 1.1 }}>
                  What to expect.
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.375rem', marginBottom: '2.5rem' }}>
                  {[
                    { title: 'Walk in, find a seat', body: 'No reservations needed. Pick any table you like and make yourself at home.' },
                    { title: 'Order at the counter', body: 'Come up, tell us what you want, and we\'ll bring it to you. It\'s that simple.' },
                    { title: 'Stay as long as you like', body: 'There\'s no rush here. One cup, two hours — both are fine by us.' },
                    { title: 'Pay when you\'re ready', body: 'Cash, GCash, and card all accepted. Let us know when you\'re settling up.' },
                  ].map(({ title, body }) => (
                    <div key={title}>
                      <p style={{ ...sans, fontWeight: 600, fontSize: '0.85rem', color: CHAR, marginBottom: '0.25rem' }}>{title}</p>
                      <p style={{ ...sans, fontSize: '0.8rem', color: WARM, lineHeight: 1.65 }}>{body}</p>
                    </div>
                  ))}
                </div>
                <div style={{ backgroundColor: CR, padding: '1.5rem', borderLeft: `3px solid ${TAUPE}` }}>
                  <p style={{ ...sans, fontSize: '0.62rem', letterSpacing: '0.25em', color: TAUPE, textTransform: 'uppercase', marginBottom: '0.75rem' }}>Reach us</p>
                  <p style={{ ...sans, fontSize: '0.85rem', color: CHAR, marginBottom: '0.35rem' }}>
                    <strong>Instagram:</strong>{' '}
                    <a href="https://instagram.com/tonic_hilongos" target="_blank" rel="noopener noreferrer" style={{ color: TAUPE, textDecoration: 'none' }}>@tonic_hilongos</a>
                  </p>
                  <p style={{ ...sans, fontSize: '0.82rem', color: WARM, lineHeight: 1.6 }}>
                    For questions, events, or just to say hi &mdash; DM us on Instagram. We reply faster there than anywhere else.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Photo pair + nearby section */}
          <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', overflow: 'hidden', minHeight: '400px' }} className="intro-grid">
            <div style={{ position: 'relative', backgroundColor: MUT, minHeight: '380px' }}>
              <img src="https://images.unsplash.com/photo-1769988591007-e72309ca921f?w=800&h=600&fit=crop&auto=format" alt="Outdoor cafe tables along a street" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ backgroundColor: DARK, color: CR, padding: 'clamp(3rem, 7vw, 5.5rem) clamp(2rem, 6vw, 5rem)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <p style={{ ...sans, fontSize: '0.62rem', letterSpacing: '0.35em', color: CAR, textTransform: 'uppercase', marginBottom: '0.75rem' }}>While you&rsquo;re in Hilongos</p>
              <h2 style={{ ...serif, fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)', fontWeight: 400, fontStyle: 'italic', color: CR, marginBottom: '1.75rem', lineHeight: 1.2 }}>
                A small town<br />worth exploring.
              </h2>
              <p style={{ ...sans, fontSize: '0.85rem', color: MUT, lineHeight: 1.8, marginBottom: '2rem' }}>
                Hilongos is one of Leyte&rsquo;s quieter coastal towns &mdash; the kind of place that rewards slowing down. Come for a cup, stay to explore the barangay, catch a sunset at the pier, or just let the afternoon drift by.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  '⌁  Hilongos Port &mdash; 10 min walk',
                  '⌁  Town plaza &mdash; 5 min walk',
                  '⌁  Local market &mdash; nearby',
                ].map(item => (
                  <p key={item} style={{ ...sans, fontSize: '0.8rem', color: MUT }}>{item}</p>
                ))}
              </div>
            </div>
          </section>

          {/* CTA */}
          <section style={{ backgroundColor: '#EDE5D8', padding: 'clamp(3rem, 6vw, 5rem) clamp(1.5rem, 5vw, 4rem)', textAlign: 'center' }}>
            <p style={{ ...serif, fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', fontStyle: 'italic', color: ESP, fontWeight: 400, marginBottom: '1.25rem' }}>
              We&rsquo;ll have something good waiting.
            </p>
            <p style={{ ...sans, color: WARM, fontSize: '0.88rem', marginBottom: '2.25rem', maxWidth: '400px', margin: '0 auto 2.25rem', lineHeight: 1.75 }}>
              No need to book ahead. Just show up, find a seat, and let us take care of the rest.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button onClick={goOrder} style={{ ...sans, background: ESP, color: CR, border: 'none', padding: '0.875rem 2.25rem', fontSize: '0.7rem', letterSpacing: '0.16em', fontWeight: 700, cursor: 'pointer', textTransform: 'uppercase' }}>
                Order for Pickup
              </button>
              <button onClick={() => nav('menu')} style={{ ...sans, background: 'none', border: `1px solid ${ESP}`, color: ESP, padding: '0.875rem 2.25rem', fontSize: '0.7rem', letterSpacing: '0.16em', fontWeight: 600, cursor: 'pointer', textTransform: 'uppercase' }}>
                See the Menu
              </button>
            </div>
          </section>

          {/* Footer */}
          <footer style={{ backgroundColor: CHAR, color: CR, padding: 'clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 5vw, 4rem) 2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '2rem', marginBottom: '2.5rem' }}>
              <div>
                <p style={{ ...serif, fontSize: '1.25rem', fontStyle: 'italic', fontWeight: 400, marginBottom: '0.2rem' }}>Tonic</p>
                <p style={{ ...sans, fontSize: '0.72rem', color: MUT, letterSpacing: '0.12em' }}>Coffee &middot; Food &middot; Moments</p>
              </div>
              <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {[{ l: 'Home', p: 'home' }, { l: 'Menu', p: 'menu' }, { l: 'Our Space', p: 'space' }, { l: 'Order', p: 'order' }].map(({ l, p }) => (
                    <button key={l} onClick={() => p === 'order' ? goOrder() : nav(p as Page)} style={{ ...sans, background: 'none', border: 'none', color: MUT, cursor: 'pointer', fontSize: '0.78rem', padding: 0, textAlign: 'left' }}>
                      {l}
                    </button>
                  ))}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {[{ l: 'Instagram', h: 'https://instagram.com/tonic_hilongos' }, { l: 'Facebook', h: '#' }].map(({ l, h }) => (
                    <a key={l} href={h} target="_blank" rel="noopener noreferrer" style={{ ...sans, color: MUT, fontSize: '0.78rem', textDecoration: 'none' }}>{l}</a>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.09)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
              <p style={{ ...sans, fontSize: '0.68rem', color: TAUPE }}>Hilongos, Leyte, Philippines</p>
              <p style={{ ...sans, fontSize: '0.68rem', color: TAUPE }}>&copy; 2026 Tonic Hilongos</p>
            </div>
          </footer>
        </div>
      )}

      {/* ─── ORDER PAGE ─────────────────────────────────────────────── */}
      {page === 'order' && (
        <div style={{ paddingTop: '60px', minHeight: '100svh' }}>
          <div style={{ maxWidth: '620px', margin: '0 auto', padding: 'clamp(3rem, 7vw, 5rem) clamp(1.5rem, 5vw, 2.5rem) clamp(5rem, 10vw, 7rem)' }}>

            {checkoutStep === 'cart' && (
              <>
                <h1 style={{ ...serif, fontSize: 'clamp(2rem, 5vw, 3rem)', fontStyle: 'italic', color: ESP, fontWeight: 400, marginBottom: '0.4rem' }}>Your Order</h1>
                <p style={{ ...sans, color: WARM, fontSize: '0.78rem', marginBottom: '2.5rem' }}>Pickup at Tonic Hilongos &middot; 12 PM &ndash; 9 PM</p>
                {cart.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                    <p style={{ ...serif, fontSize: '1.25rem', fontStyle: 'italic', color: TAUPE, marginBottom: '0.75rem' }}>Your cart is empty.</p>
                    <p style={{ ...sans, color: WARM, fontSize: '0.82rem', marginBottom: '2rem' }}>Head to the menu and add something you like.</p>
                    <button onClick={() => nav('menu')} style={{ ...sans, background: ESP, color: CR, border: 'none', padding: '0.875rem 2.25rem', fontSize: '0.72rem', letterSpacing: '0.15em', fontWeight: 700, cursor: 'pointer', textTransform: 'uppercase' }}>
                      Browse Menu
                    </button>
                  </div>
                ) : (
                  <>
                    <div style={{ borderTop: `1px solid ${MUT}` }}>
                      {cart.map((item, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.125rem 0', borderBottom: `1px solid ${MUT}` }}>
                          <img src={item.product.image} alt={item.product.name} style={{ width: '58px', height: '68px', objectFit: 'cover', flexShrink: 0 }} />
                          <div style={{ flex: 1 }}>
                            <p style={{ ...sans, fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.15rem' }}>{item.product.name}</p>
                            <p style={{ ...sans, fontSize: '0.72rem', color: WARM, marginBottom: '0.25rem' }}>{item.size}{item.product.temps.length > 0 ? ` &middot; ${item.temp}` : ''}</p>
                            <p style={{ ...sans, fontWeight: 700, fontSize: '0.88rem', color: ESP }}>{peso(item.product.price * item.qty)}</p>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <span style={{ ...sans, fontSize: '0.82rem', color: WARM }}>&times;{item.qty}</span>
                            <button onClick={() => removeItem(i)} style={{ background: 'none', border: 'none', color: MUT, cursor: 'pointer', fontSize: '1.2rem', lineHeight: 1, padding: '2px 4px', transition: 'color 0.15s' }} onMouseOver={e => { (e.currentTarget as HTMLButtonElement).style.color = CHAR }} onMouseOut={e => { (e.currentTarget as HTMLButtonElement).style.color = MUT }}>&times;</button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1.375rem 0 0.5rem', borderBottom: `1px solid ${MUT}`, marginBottom: '0.5rem' }}>
                      <span style={{ ...sans, fontWeight: 500, fontSize: '0.88rem' }}>Subtotal</span>
                      <span style={{ ...sans, fontWeight: 700, fontSize: '1rem', color: ESP }}>{peso(cartTotal)}</span>
                    </div>
                    <p style={{ ...sans, fontSize: '0.72rem', color: WARM, marginBottom: '2rem' }}>Pickup only &middot; No delivery fee</p>
                    <button onClick={() => setCheckoutStep('form')} style={{ ...sans, width: '100%', background: ESP, color: CR, border: 'none', padding: '1rem', fontSize: '0.72rem', letterSpacing: '0.18em', fontWeight: 700, cursor: 'pointer', textTransform: 'uppercase', marginBottom: '0.625rem' }}>
                      Continue to Checkout
                    </button>
                    <button onClick={() => nav('menu')} style={{ ...sans, width: '100%', background: 'none', border: 'none', color: WARM, padding: '0.625rem', fontSize: '0.75rem', cursor: 'pointer' }}>
                      + Add more items
                    </button>
                  </>
                )}
              </>
            )}

            {checkoutStep === 'form' && (
              <>
                <h1 style={{ ...serif, fontSize: 'clamp(2rem, 5vw, 3rem)', fontStyle: 'italic', color: ESP, fontWeight: 400, marginBottom: '2.25rem' }}>Almost there.</h1>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2.25rem' }}>
                  {[
                    { label: 'Name', field: 'name' as const, type: 'text', placeholder: 'Your name' },
                    { label: 'Mobile', field: 'mobile' as const, type: 'tel', placeholder: '09XX XXX XXXX' },
                    { label: 'Pickup time', field: 'time' as const, type: 'time', placeholder: '12:30' },
                    { label: 'Order notes', field: 'notes' as const, type: 'text', placeholder: 'Less ice, extra shot, allergies...' },
                  ].map(({ label, field, type, placeholder }) => (
                    <div key={field}>
                      <label style={{ ...sans, fontSize: '0.62rem', letterSpacing: '0.2em', color: TAUPE, textTransform: 'uppercase', display: 'block', marginBottom: '0.5rem' }}>{label}</label>
                      <input type={type} placeholder={placeholder} value={form[field]} onChange={e => setForm(prev => ({ ...prev, [field]: e.target.value }))} style={{ ...sans, width: '100%', padding: '0.625rem 0', borderTop: 'none', borderLeft: 'none', borderRight: 'none', borderBottom: `1.5px solid ${MUT}`, backgroundColor: 'transparent', fontSize: '0.95rem', color: CHAR, outline: 'none' }} onFocus={e => { (e.currentTarget as HTMLInputElement).style.borderBottomColor = ESP }} onBlur={e => { (e.currentTarget as HTMLInputElement).style.borderBottomColor = MUT }} />
                    </div>
                  ))}
                  <div>
                    <label style={{ ...sans, fontSize: '0.62rem', letterSpacing: '0.2em', color: TAUPE, textTransform: 'uppercase', display: 'block', marginBottom: '0.75rem' }}>Payment method</label>
                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                      {[{ val: 'store', label: 'Pay at store' }, { val: 'gcash', label: 'GCash' }].map(({ val, label }) => (
                        <button key={val} onClick={() => setForm(prev => ({ ...prev, payment: val }))} style={{ ...sans, flex: 1, padding: '0.75rem', border: `1.5px solid ${form.payment === val ? ESP : MUT}`, background: form.payment === val ? ESP : 'transparent', color: form.payment === val ? CR : CHAR, fontSize: '0.82rem', cursor: 'pointer', transition: 'all 0.2s', fontWeight: form.payment === val ? 600 : 400 }}>
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div style={{ borderTop: `1px solid ${MUT}`, paddingTop: '1.25rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ ...sans, fontSize: '0.85rem', color: WARM }}>{cartCount} item{cartCount !== 1 ? 's' : ''}</span>
                  <span style={{ ...sans, fontWeight: 700, fontSize: '1rem', color: ESP }}>{peso(cartTotal)}</span>
                </div>
                <button onClick={() => setCheckoutStep('confirmed')} disabled={!form.name || !form.mobile} style={{ ...sans, width: '100%', background: form.name && form.mobile ? ESP : MUT, color: CR, border: 'none', padding: '1rem', fontSize: '0.72rem', letterSpacing: '0.18em', fontWeight: 700, cursor: form.name && form.mobile ? 'pointer' : 'default', textTransform: 'uppercase', marginBottom: '0.625rem', transition: 'background 0.2s' }}>
                  Place Order
                </button>
                <button onClick={() => setCheckoutStep('cart')} style={{ ...sans, width: '100%', background: 'none', border: 'none', color: WARM, padding: '0.625rem', fontSize: '0.75rem', cursor: 'pointer' }}>
                  &larr; Back to order
                </button>
              </>
            )}

            {checkoutStep === 'confirmed' && (
              <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                <div style={{ width: '52px', height: '52px', borderRadius: '50%', backgroundColor: ESP, margin: '0 auto 1.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="22" height="16" viewBox="0 0 22 16" fill="none"><path d="M1 8l6 6L21 1" stroke={CR} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <p style={{ ...sans, fontSize: '0.62rem', letterSpacing: '0.35em', color: TAUPE, marginBottom: '0.75rem', textTransform: 'uppercase' }}>Order confirmed</p>
                <h2 style={{ ...serif, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontStyle: 'italic', color: ESP, fontWeight: 400, marginBottom: '0.75rem', lineHeight: 1.1 }}>
                  Your order is<br />being prepared.
                </h2>
                <p style={{ ...sans, color: WARM, fontSize: '0.88rem', marginBottom: '0.5rem' }}>Order #{orderNum}</p>
                <p style={{ ...sans, color: WARM, fontSize: '0.88rem', marginBottom: '2.5rem' }}>Pickup at {form.time || '12:30'} &middot; Tonic Hilongos</p>
                <p style={{ ...sans, fontSize: '0.82rem', color: WARM, marginBottom: '3rem', lineHeight: 1.65 }}>
                  We&rsquo;ll have it ready. See you at Tonic.
                </p>
                <button onClick={() => { setCart([]); setCheckoutStep('cart'); nav('home') }} style={{ ...sans, background: ESP, color: CR, border: 'none', padding: '0.875rem 2.75rem', fontSize: '0.7rem', letterSpacing: '0.16em', fontWeight: 700, cursor: 'pointer', textTransform: 'uppercase' }}>
                  Back to Home
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ─── PRODUCT MODAL ─────────────────────────────────────────── */}
      {selectedProduct && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 300, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
          <div onClick={() => setSelectedProduct(null)} style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(26,18,8,0.65)', backdropFilter: 'blur(2px)' }} />
          <div style={{ position: 'relative', backgroundColor: CR, width: '100%', maxWidth: '560px', maxHeight: '92svh', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
            <div style={{ position: 'relative', paddingBottom: '58%', backgroundColor: MUT, flexShrink: 0 }}>
              <img src={selectedProduct.image} alt={selectedProduct.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
              <button onClick={() => setSelectedProduct(null)} style={{ position: 'absolute', top: '1rem', right: '1rem', backgroundColor: CR, border: 'none', width: '34px', height: '34px', cursor: 'pointer', fontSize: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: CHAR }}>
                &times;
              </button>
            </div>
            <div style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem', gap: '1rem' }}>
                <h2 style={{ ...serif, fontSize: '1.625rem', fontStyle: 'italic', color: ESP, fontWeight: 400 }}>{selectedProduct.name}</h2>
                <span style={{ ...sans, fontWeight: 700, fontSize: '1rem', color: ESP, flexShrink: 0 }}>{peso(selectedProduct.price)}</span>
              </div>
              <p style={{ ...sans, fontSize: '0.82rem', color: WARM, lineHeight: 1.7, marginBottom: '1.75rem' }}>{selectedProduct.description}</p>

              {selectedProduct.sizes.length > 0 && (
                <div style={{ marginBottom: '1.25rem' }}>
                  <p style={{ ...sans, fontSize: '0.62rem', letterSpacing: '0.18em', color: TAUPE, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Size</p>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {selectedProduct.sizes.map(size => (
                      <button key={size} onClick={() => setProdSize(size)} style={{ ...sans, padding: '0.5rem 1.375rem', border: `1.5px solid ${prodSize === size ? ESP : MUT}`, background: prodSize === size ? ESP : 'transparent', color: prodSize === size ? CR : CHAR, fontSize: '0.78rem', cursor: 'pointer', transition: 'all 0.15s' }}>
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {selectedProduct.temps.length > 0 && (
                <div style={{ marginBottom: '2rem' }}>
                  <p style={{ ...sans, fontSize: '0.62rem', letterSpacing: '0.18em', color: TAUPE, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Temperature</p>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {selectedProduct.temps.map(temp => (
                      <button key={temp} onClick={() => setProdTemp(temp)} style={{ ...sans, padding: '0.5rem 1.375rem', border: `1.5px solid ${prodTemp === temp ? ESP : MUT}`, background: prodTemp === temp ? ESP : 'transparent', color: prodTemp === temp ? CR : CHAR, fontSize: '0.78rem', cursor: 'pointer', transition: 'all 0.15s' }}>
                        {temp}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button onClick={() => addToCart(selectedProduct)} style={{ ...sans, width: '100%', background: ESP, color: CR, border: 'none', padding: '1rem', fontSize: '0.72rem', letterSpacing: '0.18em', fontWeight: 700, cursor: 'pointer', textTransform: 'uppercase', transition: 'opacity 0.15s' }} onMouseOver={e => { (e.currentTarget as HTMLButtonElement).style.opacity = '0.88' }} onMouseOut={e => { (e.currentTarget as HTMLButtonElement).style.opacity = '1' }}>
                Add to Order &mdash; {peso(selectedProduct.price)}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── CART DRAWER ─────────────────────────────────────────────── */}
      {cartOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 250 }}>
          <div onClick={() => setCartOpen(false)} style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(26,18,8,0.5)', backdropFilter: 'blur(2px)' }} />
          <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: '100%', maxWidth: '400px', backgroundColor: CR, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
            <div style={{ padding: '1.375rem 1.5rem 1rem', borderBottom: `1px solid ${MUT}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
              <h3 style={{ ...serif, fontSize: '1.2rem', fontStyle: 'italic', color: ESP, fontWeight: 400 }}>Your order</h3>
              <button onClick={() => setCartOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: WARM, fontSize: '1.4rem', lineHeight: 1 }}>&times;</button>
            </div>
            <div style={{ flex: 1, padding: '0.75rem 1.5rem', overflowY: 'auto' }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                  <p style={{ ...serif, fontStyle: 'italic', color: TAUPE, fontSize: '1rem' }}>Nothing here yet.</p>
                  <p style={{ ...sans, fontSize: '0.78rem', color: WARM, marginTop: '0.5rem' }}>Browse the menu and add something.</p>
                </div>
              ) : (
                cart.map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: '0.875rem', alignItems: 'center', padding: '0.875rem 0', borderBottom: `1px solid ${MUT}` }}>
                    <img src={item.product.image} alt={item.product.name} style={{ width: '48px', height: '56px', objectFit: 'cover', flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <p style={{ ...sans, fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.15rem' }}>{item.product.name}</p>
                      <p style={{ ...sans, fontSize: '0.7rem', color: WARM }}>{item.size}{item.product.temps.length > 0 ? ` &middot; ${item.temp}` : ''}</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                      <span style={{ ...sans, fontSize: '0.85rem', fontWeight: 700, color: ESP }}>{peso(item.product.price * item.qty)}</span>
                      <button onClick={() => removeItem(i)} style={{ background: 'none', border: 'none', color: MUT, cursor: 'pointer', fontSize: '1.1rem', padding: '2px 4px', transition: 'color 0.15s' }} onMouseOver={e => { (e.currentTarget as HTMLButtonElement).style.color = CHAR }} onMouseOut={e => { (e.currentTarget as HTMLButtonElement).style.color = MUT }}>&times;</button>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div style={{ padding: '1.125rem 1.5rem 1.5rem', borderTop: `1px solid ${MUT}`, flexShrink: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <span style={{ ...sans, fontWeight: 500, fontSize: '0.85rem' }}>Total</span>
                  <span style={{ ...sans, fontWeight: 700, fontSize: '0.95rem', color: ESP }}>{peso(cartTotal)}</span>
                </div>
                <button onClick={() => { setCartOpen(false); goOrder() }} style={{ ...sans, width: '100%', background: ESP, color: CR, border: 'none', padding: '0.875rem', fontSize: '0.7rem', letterSpacing: '0.16em', fontWeight: 700, cursor: 'pointer', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                  Checkout
                </button>
                <button onClick={() => { setCartOpen(false); nav('menu') }} style={{ ...sans, width: '100%', background: 'none', border: `1px solid ${MUT}`, color: WARM, padding: '0.75rem', fontSize: '0.72rem', cursor: 'pointer' }}>
                  Add more items
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating order bar */}
      {cartCount > 0 && !cartOpen && page !== 'order' && (
        <div style={{ position: 'fixed', bottom: '0', left: 0, right: 0, zIndex: 90, padding: '0.875rem clamp(1rem, 4vw, 2rem)', backgroundColor: ESP, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} className="mobile-only">
          <span style={{ ...sans, color: MUT, fontSize: '0.72rem' }}>{cartCount} item{cartCount !== 1 ? 's' : ''}</span>
          <button onClick={() => setCartOpen(true)} style={{ ...sans, background: 'none', border: 'none', cursor: 'pointer', color: CR, fontSize: '0.72rem', letterSpacing: '0.18em', fontWeight: 700, textTransform: 'uppercase' }}>
            View Order
          </button>
          <span style={{ ...sans, color: CR, fontSize: '0.88rem', fontWeight: 700 }}>{peso(cartTotal)}</span>
        </div>
      )}

      {/* Desktop floating cart pill */}
      {cartCount > 0 && !cartOpen && page !== 'order' && (
        <button onClick={() => setCartOpen(true)} style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 90, backgroundColor: ESP, color: CR, border: 'none', padding: '0.875rem 1.625rem', fontSize: '0.7rem', letterSpacing: '0.12em', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.75rem', boxShadow: '0 4px 24px rgba(44,26,14,0.25)', transition: 'box-shadow 0.2s' }} className="desktop-only" onMouseOver={e => { (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 6px 32px rgba(44,26,14,0.35)' }} onMouseOut={e => { (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 4px 24px rgba(44,26,14,0.25)' }}>
          <span style={{ backgroundColor: CAR, color: ESP, borderRadius: '50%', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 700, flexShrink: 0 }}>{cartCount}</span>
          <span>View Order</span>
          <span style={{ opacity: 0.6 }}>&middot;</span>
          <span>{peso(cartTotal)}</span>
        </button>
      )}

      {/* Mobile bottom nav */}
      <nav className="mobile-only" style={{ position: 'fixed', bottom: cartCount > 0 && page !== 'order' ? '56px' : '0', left: 0, right: 0, backgroundColor: CR, borderTop: `1px solid ${MUT}`, display: 'flex', zIndex: 80, transition: 'bottom 0.2s' }}>
        {[{ l: 'Home', p: 'home' }, { l: 'Menu', p: 'menu' }, { l: 'Order', p: 'order' }, { l: 'Visit', p: 'visit' }].map(({ l, p }) => (
          <button key={l} onClick={() => p === 'order' ? goOrder() : nav(p as Page)} style={{ ...sans, flex: 1, background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.58rem', letterSpacing: '0.08em', color: p === page ? ESP : WARM, fontWeight: p === page ? 700 : 400, padding: '0.875rem 0.25rem 0.625rem', textAlign: 'center', textTransform: 'uppercase' }}>
            {l === 'Order' ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.2rem' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: ESP, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.1rem' }}>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 1h1.5l1.5 5.5h5.5l1-4H4" stroke={CR} strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/><circle cx="6" cy="10.5" r="0.75" fill={CR}/><circle cx="9.5" cy="10.5" r="0.75" fill={CR}/></svg>
                </div>
                {l}
              </div>
            ) : l}
          </button>
        ))}
      </nav>
    </div>
  )
}
