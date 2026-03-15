<template>
  <div class="home-page">

    <!-- Background layers -->
    <div class="bg-base"></div>
    <div class="bg-noise"></div>

    <!-- ─── Navbar ─── -->
    <nav class="navbar" :class="{ scrolled: isScrolled }">
      <div class="nav-inner">
        <div class="nav-brand">
          <span class="nav-logo">🍽️</span>
          <span class="nav-name">La Cucina</span>
        </div>
        <div class="nav-links">
          <a href="#" class="nav-link active">Home</a>
          <a href="#" class="nav-link">Menu</a>
          <a href="#" class="nav-link">About</a>
          <a href="#" class="nav-link">Contact</a>
        </div>
        <a href="#" class="nav-cta">Reserve a Table</a>
        <button class="nav-hamburger" @click="mobileMenu = !mobileMenu">
          <span></span><span></span><span></span>
        </button>
      </div>
      <!-- Mobile Menu -->
      <transition name="dropdown">
        <div class="mobile-menu" v-if="mobileMenu">
          <a href="#" class="mobile-link" @click="mobileMenu = false">Home</a>
          <a href="#" class="mobile-link" @click="mobileMenu = false">Menu</a>
          <a href="#" class="mobile-link" @click="mobileMenu = false">About</a>
          <a href="#" class="mobile-link" @click="mobileMenu = false">Contact</a>
          <a href="#" class="mobile-cta">Reserve a Table</a>
        </div>
      </transition>
    </nav>

    <!-- ─── Hero ─── -->
    <section class="hero">
      <div class="hero-glow hero-glow-1"></div>
      <div class="hero-glow hero-glow-2"></div>

      <div class="hero-content">
        <div class="hero-pill">
          <span class="pill-dot"></span>
          Now Open · Connaught Place, New Delhi
        </div>

        <h1 class="hero-headline">
          <span class="line-reveal" style="animation-delay: 0.1s">Where Every</span>
          <span class="line-reveal line-italic" style="animation-delay: 0.25s">Bite Tells</span>
          <span class="line-reveal" style="animation-delay: 0.4s">a Story</span>
        </h1>

        <p class="hero-body">
          Handcrafted dishes inspired by Italian tradition,<br>
          served with warmth in the heart of New Delhi.
        </p>

        <div class="hero-actions">
          <a href="#" class="btn-primary">
            Explore Menu
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
          <a href="#" class="btn-ghost">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            Watch Our Story
          </a>
        </div>

        <div class="hero-stats">
          <div class="stat" v-for="s in heroStats" :key="s.label">
            <span class="stat-num">{{ s.num }}</span>
            <span class="stat-lbl">{{ s.label }}</span>
          </div>
          <div class="stat-divider" v-for="i in 2" :key="'d' + i"></div>
        </div>
      </div>

      <div class="hero-visual">
        <div class="visual-ring visual-ring-1"></div>
        <div class="visual-ring visual-ring-2"></div>
        <div class="visual-ring visual-ring-3"></div>
        <div class="visual-plate">
          <div class="plate-inner">
            <span class="plate-emoji">🍕</span>
          </div>
          <div class="floating-tag tag-1">
            <span>⭐ 4.9</span>
            <span class="tag-sub">Chef's Special</span>
          </div>
          <div class="floating-tag tag-2">
            <span>🔥 Trending</span>
            <span class="tag-sub">This Week</span>
          </div>
        </div>
      </div>

      <div class="scroll-hint">
        <div class="scroll-line"></div>
        <span>Scroll</span>
      </div>
    </section>

    <!-- ─── Features ─── -->
    <section class="features-section">
      <div class="section-eyebrow">Why Choose Us</div>
      <h2 class="section-title">A Dining Experience <em>Like No Other</em></h2>

      <div class="features-grid">
        <div
          class="feature-card"
          v-for="(f, i) in features"
          :key="f.title"
          :style="{ animationDelay: i * 0.1 + 's' }"
        >
          <div class="feature-icon-wrap">
            <span class="feature-icon">{{ f.icon }}</span>
          </div>
          <h3 class="feature-title">{{ f.title }}</h3>
          <p class="feature-desc">{{ f.desc }}</p>
        </div>
      </div>
    </section>

    <!-- ─── Chef's Specials ─── -->
    <section class="specials-section">
      <div class="specials-header">
        <div>
          <div class="section-eyebrow">Handpicked</div>
          <h2 class="section-title">Chef's <em>Specials</em></h2>
        </div>
        <a href="#" class="view-all-link">View Full Menu →</a>
      </div>

      <div class="specials-grid">
        <div
          class="special-card"
          v-for="(dish, i) in specials"
          :key="dish.id"
          :class="{ featured: i === 0 }"
          :style="{ animationDelay: i * 0.12 + 's' }"
        >
          <div class="special-emoji-wrap">
            <span class="special-emoji">{{ dish.emoji }}</span>
            <span class="special-badge" v-if="dish.badge">{{ dish.badge }}</span>
          </div>
          <div class="special-body">
            <div class="special-tags">
              <span class="s-tag" v-for="t in dish.tags" :key="t">{{ t }}</span>
            </div>
            <h3 class="special-name">{{ dish.name }}</h3>
            <p class="special-desc">{{ dish.desc }}</p>
            <div class="special-footer">
              <span class="special-price">₹{{ dish.price }}</span>
              <button class="add-btn">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                Add
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── Testimonials ─── -->
    <section class="testimonials-section">
      <div class="section-eyebrow">Guest Reviews</div>
      <h2 class="section-title">Loved by <em>Food Lovers</em></h2>

      <div class="reviews-grid">
        <div
          class="review-card"
          v-for="(r, i) in reviews"
          :key="r.name"
          :style="{ animationDelay: i * 0.1 + 's' }"
        >
          <div class="review-stars">{{ '★'.repeat(r.rating) }}</div>
          <p class="review-text">"{{ r.text }}"</p>
          <div class="review-author">
            <div class="review-avatar">{{ r.name[0] }}</div>
            <div>
              <p class="review-name">{{ r.name }}</p>
              <p class="review-date">{{ r.date }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── CTA Banner ─── -->
    <section class="cta-section">
      <div class="cta-glow"></div>
      <div class="cta-inner">
        <span class="cta-eyebrow">🍽️ Limited Seats Daily</span>
        <h2 class="cta-title">Ready to Experience <em>La Cucina?</em></h2>
        <p class="cta-sub">Book your table today and let us take care of the rest.</p>
        <div class="cta-actions">
          <a href="#" class="btn-primary btn-large">Reserve a Table</a>
          <a href="#" class="btn-ghost btn-large">📞 Call Us Now</a>
        </div>
      </div>
    </section>

    <!-- ─── Footer ─── -->
    <footer class="footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <span class="footer-logo">🍽️</span>
          <p class="footer-name">La Cucina</p>
          <p class="footer-tagline">Crafted with passion, served with love.</p>
        </div>
        <div class="footer-links">
          <p class="footer-heading">Navigate</p>
          <a href="#" class="footer-link">Home</a>
          <a href="#" class="footer-link">Menu</a>
          <a href="#" class="footer-link">About</a>
          <a href="#" class="footer-link">Contact</a>
        </div>
        <div class="footer-links">
          <p class="footer-heading">Contact</p>
          <a href="tel:+919876543210" class="footer-link">📞 +91 98765 43210</a>
          <a href="mailto:support@foodiehub.com" class="footer-link">✉️ support@lacucina.com</a>
          <p class="footer-link">📍 Connaught Place, New Delhi</p>
        </div>
        <div class="footer-links">
          <p class="footer-heading">Hours</p>
          <p class="footer-link">Mon–Thu: 11am – 10pm</p>
          <p class="footer-link">Fri–Sat: 11am – 11:30pm</p>
          <p class="footer-link">Sunday: 12pm – 9pm</p>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2024 La Cucina. All rights reserved.</p>
        <div class="social-links">
          <a href="#" class="social-btn">📸</a>
          <a href="#" class="social-btn">🐦</a>
          <a href="#" class="social-btn">💼</a>
        </div>
      </div>
    </footer>

  </div>
</template>

<script>
export default {
  name: 'HomePage',

  data() {
    return {
      isScrolled: false,
      mobileMenu: false,

      heroStats: [
        { num: '50+',  label: 'Menu Items'     },
        { num: '4.9★', label: 'Average Rating' },
        { num: '10K+', label: 'Happy Guests'   },
      ],

      features: [
        { icon: '👨‍🍳', title: 'Master Chefs',       desc: 'Our team brings decades of culinary expertise from Italy and India, crafting every dish with precision.' },
        { icon: '🌿', title: 'Fresh Ingredients',   desc: 'We source only the freshest, locally-grown produce and premium imported ingredients daily.' },
        { icon: '🚀', title: 'Fast Delivery',        desc: 'Hot food at your doorstep in under 40 minutes — guaranteed fresh and perfectly packed.' },
        { icon: '🛡️', title: 'Hygiene First',        desc: 'Our kitchen holds a 5-star hygiene rating. Cleanliness and food safety are non-negotiable for us.' },
        { icon: '🎉', title: 'Private Events',       desc: 'Host your next birthday, anniversary, or corporate event in our private dining space.' },
        { icon: '♿', title: 'Fully Accessible',     desc: 'Our restaurant is wheelchair-friendly with accessible seating throughout the venue.' },
      ],

      specials: [
        { id: 1, name: 'Truffle Margherita',      emoji: '🍕', price: 449, badge: "Chef's Pick", tags: ['Veg', 'Bestseller'], desc: 'Black truffle shavings, fresh mozzarella di bufala, cherry tomatoes on a sourdough base.' },
        { id: 2, name: 'Smoky BBQ Burger',        emoji: '🍔', price: 299, badge: 'New',          tags: ['Non-Veg'],           desc: 'Double smash patty, aged cheddar, crispy onions, chipotle mayo on a toasted brioche bun.' },
        { id: 3, name: 'Lobster Bisque Pasta',    emoji: '🍝', price: 599, badge: 'Premium',      tags: ['Non-Veg', 'Luxury'], desc: 'Linguine in a rich lobster bisque reduction with cognac butter and fresh dill.' },
        { id: 4, name: 'Tiramisu Classico',       emoji: '🍰', price: 199, badge: null,            tags: ['Veg', 'Dessert'],    desc: 'Traditional tiramisu with mascarpone cream, espresso-soaked savoiardi and cocoa dust.' },
      ],

      reviews: [
        { name: 'Priya Mehta',    rating: 5, date: 'March 2024',    text: 'Absolute perfection. The truffle pizza is something I\'d fly back to Delhi for. Every detail, from the crust to the ambience, was flawless.' },
        { name: 'Arjun Khanna',  rating: 5, date: 'February 2024', text: 'Best Italian in the capital, hands down. The pasta was cooked to a perfect al dente and the staff made us feel genuinely welcome.' },
        { name: 'Sneha Gupta',   rating: 5, date: 'January 2024',  text: 'Brought my parents here for their anniversary. The team set up the table beautifully. The tiramisu was an absolute showstopper.' },
      ],
    }
  },

  mounted() {
    window.addEventListener('scroll', this.handleScroll)
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    handleScroll() {
      this.isScrolled = window.scrollY > 40
    },
  },
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500;600;700&display=swap');

/* ─── Base ─── */
* { box-sizing: border-box; margin: 0; padding: 0; }

.home-page {
  min-height: 100vh;
  background: #0f0e0c;
  color: #f0ebe3;
  font-family: 'DM Sans', sans-serif;
  overflow-x: hidden;
}

.bg-base {
  position: fixed; inset: 0; z-index: 0; pointer-events: none;
  background:
    radial-gradient(ellipse 80% 60% at 70% 0%,   rgba(212,130,60,0.13) 0%, transparent 55%),
    radial-gradient(ellipse 50% 40% at 10% 100%, rgba(180,80,40,0.08) 0%, transparent 55%),
    #0f0e0c;
}
.bg-noise {
  position: fixed; inset: 0; z-index: 0; pointer-events: none; opacity: 0.4;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
}

/* ─── Navbar ─── */
.navbar {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  transition: background 0.3s, border-color 0.3s, backdrop-filter 0.3s;
  border-bottom: 1px solid transparent;
}
.navbar.scrolled {
  background: rgba(15,14,12,0.9);
  backdrop-filter: blur(16px);
  border-bottom-color: rgba(255,255,255,0.06);
}
.nav-inner {
  max-width: 1200px; margin: 0 auto;
  display: flex; align-items: center;
  padding: 20px 36px; gap: 32px;
}
.nav-brand { display: flex; align-items: center; gap: 9px; text-decoration: none; margin-right: auto; }
.nav-logo { font-size: 22px; }
.nav-name { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700; color: #f5ede0; }
.nav-links { display: flex; gap: 28px; }
.nav-link {
  font-size: 13px; font-weight: 500; color: #6b6259;
  text-decoration: none; transition: color 0.2s; position: relative;
}
.nav-link::after {
  content: ''; position: absolute; bottom: -3px; left: 0; right: 0; height: 1px;
  background: #d4823c; transform: scaleX(0); transition: transform 0.2s;
}
.nav-link:hover, .nav-link.active { color: #f0ebe3; }
.nav-link.active::after, .nav-link:hover::after { transform: scaleX(1); }
.nav-cta {
  padding: 10px 22px; border-radius: 100px;
  background: #d4823c; color: #fff;
  font-size: 13px; font-weight: 700; text-decoration: none;
  transition: background 0.2s, transform 0.15s; white-space: nowrap;
}
.nav-cta:hover { background: #c07232; transform: translateY(-1px); }
.nav-hamburger {
  display: none; flex-direction: column; gap: 5px;
  background: none; border: none; cursor: pointer; padding: 4px;
}
.nav-hamburger span { display: block; width: 22px; height: 2px; background: #f0ebe3; border-radius: 2px; }
.mobile-menu {
  display: flex; flex-direction: column; gap: 4px;
  background: rgba(15,14,12,0.97); border-top: 1px solid rgba(255,255,255,0.06);
  padding: 16px 24px 20px;
}
.mobile-link {
  padding: 11px 0; color: #8a7f72; font-size: 15px; font-weight: 500;
  text-decoration: none; border-bottom: 1px solid rgba(255,255,255,0.05);
  transition: color 0.2s;
}
.mobile-link:hover { color: #f0ebe3; }
.mobile-cta {
  margin-top: 12px; padding: 13px; text-align: center;
  background: #d4823c; color: #fff; border-radius: 10px;
  font-weight: 700; font-size: 14px; text-decoration: none;
}
.dropdown-enter-active, .dropdown-leave-active { transition: all 0.25s ease; }
.dropdown-enter-from, .dropdown-leave-to { opacity: 0; transform: translateY(-8px); }

/* ─── Hero ─── */
.hero {
  position: relative; z-index: 1;
  min-height: 100vh;
  display: flex; align-items: center;
  padding: 120px 36px 80px;
  max-width: 1200px; margin: 0 auto;
  gap: 60px;
}
.hero-glow {
  position: absolute; border-radius: 50%; pointer-events: none;
  filter: blur(80px); opacity: 0.18;
}
.hero-glow-1 { width: 600px; height: 500px; right: -100px; top: 10%; background: #d4823c; }
.hero-glow-2 { width: 300px; height: 300px; left: 5%;  bottom: 15%; background: #c07232; opacity: 0.1; }

.hero-content { flex: 1; max-width: 560px; }

.hero-pill {
  display: inline-flex; align-items: center; gap: 8px;
  border: 1px solid rgba(212,130,60,0.3); border-radius: 100px;
  padding: 7px 16px; font-size: 12px; color: #d4823c; font-weight: 600;
  margin-bottom: 28px; animation: fadeUp 0.5s ease 0.05s both;
}
.pill-dot { width: 7px; height: 7px; background: #4caf82; border-radius: 50%; animation: pulse 2s infinite; }
@keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(1.3)} }

.hero-headline {
  display: flex; flex-direction: column;
  font-family: 'Playfair Display', serif;
  font-size: clamp(48px, 6.5vw, 82px);
  font-weight: 700; line-height: 1.08; letter-spacing: -1.5px;
  color: #f5ede0; margin-bottom: 24px;
}
.line-italic { font-style: italic; color: #d4823c; }
.line-reveal { display: block; animation: fadeUp 0.6s ease both; }

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

.hero-body {
  font-size: 16px; color: #6b6259; line-height: 1.8;
  margin-bottom: 36px;
  animation: fadeUp 0.6s ease 0.5s both;
}

.hero-actions {
  display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 52px;
  animation: fadeUp 0.6s ease 0.6s both;
}

.btn-primary {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 14px 28px; background: #d4823c; color: #fff;
  border-radius: 100px; font-family: 'DM Sans', sans-serif;
  font-size: 14px; font-weight: 700; text-decoration: none;
  transition: background 0.2s, transform 0.15s, box-shadow 0.2s; border: none; cursor: pointer;
}
.btn-primary:hover { background: #c07232; transform: translateY(-2px); box-shadow: 0 10px 30px rgba(212,130,60,0.4); }

.btn-ghost {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 14px 24px; border: 1.5px solid rgba(255,255,255,0.12); color: #8a7f72;
  border-radius: 100px; font-family: 'DM Sans', sans-serif;
  font-size: 14px; font-weight: 600; text-decoration: none;
  transition: all 0.2s; background: transparent; cursor: pointer;
}
.btn-ghost:hover { border-color: rgba(255,255,255,0.25); color: #f0ebe3; }

.hero-stats {
  display: flex; align-items: center; gap: 0;
  animation: fadeUp 0.6s ease 0.75s both;
}
.stat { padding: 0 28px; }
.stat:first-child { padding-left: 0; }
.stat-num { display: block; font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 700; color: #f0ebe3; }
.stat-lbl { font-size: 11px; color: #4a4540; text-transform: uppercase; letter-spacing: 1.5px; font-weight: 500; }
.stat-divider { width: 1px; height: 40px; background: rgba(255,255,255,0.08); }

/* ─── Hero Visual ─── */
.hero-visual {
  flex: 0 0 420px; height: 420px;
  position: relative; display: flex; align-items: center; justify-content: center;
  animation: fadeUp 0.7s ease 0.3s both;
}
@media (max-width: 900px) { .hero-visual { display: none; } }

.visual-ring {
  position: absolute; border-radius: 50%;
  border: 1px solid rgba(212,130,60,0.15); animation: spin linear infinite;
}
.visual-ring-1 { width: 380px; height: 380px; animation-duration: 30s; }
.visual-ring-2 { width: 300px; height: 300px; animation-duration: 20s; animation-direction: reverse; border-color: rgba(212,130,60,0.1); }
.visual-ring-3 { width: 220px; height: 220px; animation-duration: 40s; border-color: rgba(212,130,60,0.08); }
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

.visual-plate {
  width: 160px; height: 160px; border-radius: 50%;
  background: radial-gradient(circle at 40% 35%, #2a2420, #1a1714);
  border: 1px solid rgba(212,130,60,0.25);
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 0 60px rgba(212,130,60,0.15), 0 20px 60px rgba(0,0,0,0.5);
  position: relative;
}
.plate-emoji { font-size: 64px; }

.floating-tag {
  position: absolute; background: rgba(26,23,20,0.95);
  border: 1px solid rgba(212,130,60,0.25); border-radius: 12px;
  padding: 10px 14px; display: flex; flex-direction: column; gap: 2px;
  font-size: 13px; font-weight: 700; color: #f0ebe3; white-space: nowrap;
  backdrop-filter: blur(8px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.3);
}
.tag-sub { font-size: 10px; color: #6b6259; font-weight: 400; }
.tag-1 { top: 20px; right: -20px; animation: float 4s ease-in-out infinite; }
.tag-2 { bottom: 40px; left: -30px; animation: float 4s ease-in-out 2s infinite; }
@keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }

.scroll-hint {
  position: absolute; bottom: 32px; left: 36px;
  display: flex; align-items: center; gap: 12px;
  font-size: 11px; letter-spacing: 2px; color: #3a342e; text-transform: uppercase;
}
.scroll-line { width: 40px; height: 1px; background: rgba(255,255,255,0.1); }

/* ─── Sections Common ─── */
.section-eyebrow {
  font-size: 10px; letter-spacing: 4px; text-transform: uppercase;
  color: #d4823c; font-weight: 700; margin-bottom: 12px;
  display: flex; align-items: center; gap: 8px;
}
.section-eyebrow::before { content: ''; display: block; width: 28px; height: 1px; background: #d4823c; }
.section-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(30px, 4vw, 46px);
  font-weight: 700; color: #f5ede0; line-height: 1.15;
  letter-spacing: -0.5px; margin-bottom: 48px;
}
.section-title em { font-style: italic; color: #d4823c; }

/* ─── Features ─── */
.features-section {
  position: relative; z-index: 1;
  max-width: 1200px; margin: 0 auto;
  padding: 80px 36px;
  border-top: 1px solid rgba(255,255,255,0.05);
}
.features-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}
.feature-card {
  background: #1a1714; border: 1px solid rgba(255,255,255,0.06);
  border-radius: 18px; padding: 28px;
  transition: border-color 0.22s, transform 0.22s, box-shadow 0.22s;
  animation: fadeUp 0.5s ease both;
}
.feature-card:hover {
  border-color: rgba(212,130,60,0.25); transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(0,0,0,0.3);
}
.feature-icon-wrap {
  width: 52px; height: 52px; border-radius: 14px;
  background: rgba(212,130,60,0.1); border: 1px solid rgba(212,130,60,0.2);
  display: grid; place-items: center; font-size: 24px; margin-bottom: 18px;
}
.feature-title { font-family: 'Playfair Display', serif; font-size: 17px; font-weight: 500; color: #f0ebe3; margin-bottom: 10px; }
.feature-desc { font-size: 13px; color: #6b6259; line-height: 1.7; }

/* ─── Specials ─── */
.specials-section {
  position: relative; z-index: 1;
  max-width: 1200px; margin: 0 auto;
  padding: 80px 36px;
  border-top: 1px solid rgba(255,255,255,0.05);
}
.specials-header { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 0; gap: 20px; }
.specials-header .section-title { margin-bottom: 48px; }
.view-all-link { font-size: 13px; font-weight: 700; color: #d4823c; text-decoration: none; white-space: nowrap; padding-bottom: 48px; transition: opacity 0.2s; }
.view-all-link:hover { opacity: 0.7; }

.specials-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 18px;
}
.special-card {
  background: #1a1714; border: 1px solid rgba(255,255,255,0.06);
  border-radius: 20px; overflow: hidden;
  transition: border-color 0.22s, transform 0.22s, box-shadow 0.22s;
  animation: fadeUp 0.5s ease both;
}
.special-card:hover {
  border-color: rgba(212,130,60,0.3); transform: translateY(-4px);
  box-shadow: 0 14px 44px rgba(0,0,0,0.35);
}
.special-card.featured { border-color: rgba(212,130,60,0.25); }
.special-emoji-wrap {
  position: relative; text-align: center; padding: 28px 20px 14px;
  background: radial-gradient(ellipse at center, rgba(212,130,60,0.07), transparent 70%);
}
.special-emoji { font-size: 54px; display: block; }
.special-badge {
  position: absolute; top: 14px; right: 14px;
  background: #d4823c; color: #fff;
  font-size: 9px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase;
  padding: 4px 10px; border-radius: 100px;
}
.special-body { padding: 4px 18px 18px; }
.special-tags { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 8px; }
.s-tag {
  font-size: 10px; font-weight: 700; padding: 3px 8px; border-radius: 4px;
  background: rgba(212,130,60,0.1); color: #d4823c; border: 1px solid rgba(212,130,60,0.18);
}
.special-name { font-family: 'Playfair Display', serif; font-size: 17px; color: #f0ebe3; margin-bottom: 8px; }
.special-desc { font-size: 12px; color: #6b6259; line-height: 1.65; margin-bottom: 16px; }
.special-footer { display: flex; align-items: center; justify-content: space-between; }
.special-price { font-family: 'Playfair Display', serif; font-size: 22px; font-weight: 700; color: #f0ebe3; }
.special-price::before { content: '₹'; font-size: 14px; color: #d4823c; font-family: 'DM Sans', sans-serif; vertical-align: top; margin-top: 5px; display: inline-block; }
.add-btn {
  display: flex; align-items: center; gap: 5px; padding: 9px 16px;
  border: 1.5px solid #d4823c; background: transparent; color: #d4823c;
  border-radius: 100px; font-family: 'DM Sans', sans-serif;
  font-size: 12px; font-weight: 700; cursor: pointer; transition: all 0.2s;
}
.add-btn:hover { background: #d4823c; color: #fff; }

/* ─── Testimonials ─── */
.testimonials-section {
  position: relative; z-index: 1;
  max-width: 1200px; margin: 0 auto;
  padding: 80px 36px;
  border-top: 1px solid rgba(255,255,255,0.05);
}
.reviews-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 18px;
}
.review-card {
  background: #1a1714; border: 1px solid rgba(255,255,255,0.06);
  border-radius: 18px; padding: 26px;
  transition: border-color 0.2s, transform 0.2s;
  animation: fadeUp 0.5s ease both;
}
.review-card:hover { border-color: rgba(212,130,60,0.2); transform: translateY(-3px); }
.review-stars { color: #d4823c; font-size: 14px; letter-spacing: 2px; margin-bottom: 14px; }
.review-text { font-family: 'Playfair Display', serif; font-size: 14px; font-style: italic; color: #c0b8ae; line-height: 1.7; margin-bottom: 20px; }
.review-author { display: flex; align-items: center; gap: 11px; }
.review-avatar {
  width: 38px; height: 38px; border-radius: 50%;
  background: rgba(212,130,60,0.15); border: 1px solid rgba(212,130,60,0.25);
  display: grid; place-items: center; font-weight: 700; font-size: 15px; color: #d4823c;
}
.review-name { font-size: 13px; font-weight: 700; color: #f0ebe3; }
.review-date { font-size: 11px; color: #4a4540; margin-top: 2px; }

/* ─── CTA ─── */
.cta-section {
  position: relative; z-index: 1;
  margin: 0 36px 80px; border-radius: 24px; overflow: hidden;
  background: linear-gradient(135deg, #1e1b17, #241f1a);
  border: 1px solid rgba(212,130,60,0.2);
  padding: 72px 48px; text-align: center;
}
.cta-glow {
  position: absolute; width: 400px; height: 300px;
  left: 50%; top: 50%; transform: translate(-50%, -50%);
  background: radial-gradient(ellipse, rgba(212,130,60,0.12), transparent 70%);
  pointer-events: none;
}
.cta-inner { position: relative; z-index: 1; }
.cta-eyebrow { display: inline-block; font-size: 12px; color: #d4823c; font-weight: 600; letter-spacing: 2px; margin-bottom: 16px; }
.cta-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(32px, 5vw, 52px);
  font-weight: 700; color: #f5ede0;
  line-height: 1.15; letter-spacing: -0.5px; margin-bottom: 16px;
}
.cta-title em { font-style: italic; color: #d4823c; }
.cta-sub { font-size: 15px; color: #6b6259; margin-bottom: 36px; }
.cta-actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
.btn-large { padding: 16px 32px; font-size: 15px; }

/* ─── Footer ─── */
.footer {
  position: relative; z-index: 1;
  border-top: 1px solid rgba(255,255,255,0.05);
  padding: 60px 36px 32px;
}
.footer-inner {
  max-width: 1200px; margin: 0 auto 48px;
  display: grid; grid-template-columns: 2fr 1fr 1.5fr 1fr;
  gap: 40px;
}
@media (max-width: 800px) { .footer-inner { grid-template-columns: 1fr 1fr; } }
@media (max-width: 500px) { .footer-inner { grid-template-columns: 1fr; } }
.footer-logo { font-size: 28px; display: block; margin-bottom: 10px; }
.footer-name { font-family: 'Playfair Display', serif; font-size: 18px; font-weight: 700; color: #f5ede0; margin-bottom: 8px; }
.footer-tagline { font-size: 13px; color: #4a4540; font-style: italic; }
.footer-heading { font-size: 10px; letter-spacing: 2.5px; text-transform: uppercase; color: #4a4540; font-weight: 700; margin-bottom: 16px; }
.footer-links { display: flex; flex-direction: column; gap: 10px; }
.footer-link { font-size: 13px; color: #6b6259; text-decoration: none; transition: color 0.2s; line-height: 1.5; }
.footer-link:hover { color: #d4823c; }
.footer-bottom {
  max-width: 1200px; margin: 0 auto;
  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;
  border-top: 1px solid rgba(255,255,255,0.05); padding-top: 24px;
  font-size: 12px; color: #3a342e;
}
.social-links { display: flex; gap: 8px; }
.social-btn {
  width: 36px; height: 36px; border-radius: 50%;
  background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
  display: grid; place-items: center; font-size: 14px; text-decoration: none;
  transition: background 0.2s, border-color 0.2s;
}
.social-btn:hover { background: rgba(212,130,60,0.1); border-color: rgba(212,130,60,0.3); }

/* ─── Responsive ─── */
@media (max-width: 900px) {
  .hero { flex-direction: column; padding: 100px 24px 60px; text-align: center; }
  .hero-stats { justify-content: center; }
  .hero-actions { justify-content: center; }
  .scroll-hint { display: none; }
}
@media (max-width: 600px) {
  .nav-links, .nav-cta { display: none; }
  .nav-hamburger { display: flex; }
  .features-section, .specials-section, .testimonials-section { padding: 60px 20px; }
  .cta-section { margin: 0 20px 60px; padding: 48px 24px; }
  .footer { padding: 48px 20px 28px; }
}
</style>