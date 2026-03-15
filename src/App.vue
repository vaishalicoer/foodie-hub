<template>
  <div id="app" :class="{ 'no-scroll': mobileMenuOpen }">

    <!-- ─── Global Navbar ─── -->
    <header class="navbar" :class="{ scrolled: isScrolled, 'menu-open': mobileMenuOpen }">
      <div class="nav-inner">

        <!-- Brand -->
        <router-link to="/" class="nav-brand" @click="closeMobileMenu">
          <span class="nav-logo">🍽️</span>
          <span class="nav-name">La Cucina</span>
        </router-link>

        <!-- Desktop Links -->
        <nav class="nav-links">
          <router-link
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="nav-link"
            :class="{ active: $route.path === link.to || ($route.path.startsWith(link.to) && link.to !== '/') }"
          >
            <span class="link-icon">{{ link.icon }}</span>
            {{ link.label }}
          </router-link>
        </nav>

        <!-- Desktop Right Actions -->
        <div class="nav-actions">
          <router-link to="/login" class="btn-ghost-nav" v-if="!isLoggedIn">
            Sign In
          </router-link>
          <router-link to="/register" class="btn-primary-nav" v-if="!isLoggedIn">
            Join Us
          </router-link>
          <div class="user-menu" v-if="isLoggedIn" @click="userDropdown = !userDropdown">
            <div class="user-avatar">A</div>
            <span class="user-name">Admin</span>
            <span class="dropdown-arrow" :class="{ open: userDropdown }">▾</span>
            <transition name="dropdown">
              <div class="user-dropdown" v-if="userDropdown" @click.stop>
                <router-link to="/admin" class="dropdown-item" @click="userDropdown = false">
                  ⚙️ Dashboard
                </router-link>
                <div class="dropdown-divider"></div>
                <button class="dropdown-item logout" @click="logout">🚪 Log Out</button>
              </div>
            </transition>
          </div>
        </div>

        <!-- Hamburger -->
        <button
          class="hamburger"
          :class="{ open: mobileMenuOpen }"
          @click="mobileMenuOpen = !mobileMenuOpen"
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>

      <!-- Mobile Menu -->
      <transition name="mobile-slide">
        <div class="mobile-menu" v-if="mobileMenuOpen">
          <div class="mobile-links">
            <router-link
              v-for="link in navLinks"
              :key="link.to"
              :to="link.to"
              class="mobile-link"
              :class="{ active: $route.path === link.to }"
              @click="closeMobileMenu"
            >
              <span class="mobile-link-icon">{{ link.icon }}</span>
              {{ link.label }}
              <span class="mobile-link-arrow">→</span>
            </router-link>
          </div>
          <div class="mobile-actions">
            <template v-if="!isLoggedIn">
              <router-link to="/login"    class="btn-ghost-nav  mobile-btn" @click="closeMobileMenu">Sign In</router-link>
              <router-link to="/register" class="btn-primary-nav mobile-btn" @click="closeMobileMenu">Join Us</router-link>
            </template>
            <template v-else>
              <router-link to="/admin" class="btn-ghost-nav mobile-btn" @click="closeMobileMenu">⚙️ Dashboard</router-link>
              <button class="btn-primary-nav mobile-btn" @click="logout">🚪 Log Out</button>
            </template>
          </div>
        </div>
      </transition>
    </header>

    <!-- Mobile Overlay -->
    <transition name="fade">
      <div class="mobile-overlay" v-if="mobileMenuOpen" @click="closeMobileMenu"></div>
    </transition>

    <!-- ─── Page Content with Transitions ─── -->
    <main class="page-main">
      <router-view v-slot="{ Component, route }">
        <transition :name="transitionName" mode="out-in">
          <component :is="Component" :key="route.path" />
        </transition>
      </router-view>
    </main>

    <!-- ─── Toast Notification ─── -->
    <transition name="toast-slide">
      <div class="toast" v-if="toast.show" :class="toast.type">
        <span class="toast-icon">{{ toast.icon }}</span>
        <span>{{ toast.message }}</span>
      </div>
    </transition>

  </div>
</template>

<script>
export default {
  name: 'App',

  data() {
    return {
      isScrolled: false,
      mobileMenuOpen: false,
      userDropdown: false,
      isLoggedIn: false,
      transitionName: 'page-fade',

      toast: { show: false, message: '', type: 'info', icon: 'ℹ️' },

      navLinks: [
        { to: '/',        label: 'Home',    icon: '🏠' },
        { to: '/menu',    label: 'Menu',    icon: '🍕' },
        { to: '/contact', label: 'Contact', icon: '📞' },
      ],
    }
  },

  watch: {
    $route(to, from) {
      // Close menus on route change
      this.closeMobileMenu()
      this.userDropdown = false

      // Check login state from localStorage
      this.isLoggedIn = !!localStorage.getItem('lc_user')

      // Choose transition direction
      const order = ['/', '/menu', '/contact', '/login', '/register', '/admin']
      const toIdx   = order.indexOf(to.path)
      const fromIdx = order.indexOf(from.path)
      this.transitionName = toIdx > fromIdx ? 'slide-left' : 'slide-right'
    },
  },

  mounted() {
    window.addEventListener('scroll', this.handleScroll)
    document.addEventListener('click', this.handleOutsideClick)
    this.isLoggedIn = !!localStorage.getItem('lc_user')
  },

  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll)
    document.removeEventListener('click', this.handleOutsideClick)
  },

  methods: {
    handleScroll() {
      this.isScrolled = window.scrollY > 40
    },
    handleOutsideClick(e) {
      if (!e.target.closest('.user-menu')) this.userDropdown = false
    },
    closeMobileMenu() {
      this.mobileMenuOpen = false
    },
    logout() {
      localStorage.removeItem('lc_user')
      this.isLoggedIn = false
      this.userDropdown = false
      this.closeMobileMenu()
      this.showToast('You\'ve been logged out.', 'info', '👋')
      this.$router.push('/')
    },
    showToast(message, type = 'info', icon = 'ℹ️') {
      this.toast = { show: true, message, type, icon }
      setTimeout(() => { this.toast.show = false }, 3200)
    },
  },
}
</script>

<style>
/* ─── Google Fonts ─── */
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;1,500&family=DM+Sans:wght@300;400;500;600;700&display=swap');

/* ─── Global Reset ─── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html {
  scroll-behavior: smooth;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  background: #0f0e0c;
  color: #f0ebe3;
  font-family: 'DM Sans', sans-serif;
  min-height: 100vh;
  overflow-x: hidden;
}

#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
#app.no-scroll { overflow: hidden; }

a { text-decoration: none; color: inherit; }
button { font-family: 'DM Sans', sans-serif; }
img { max-width: 100%; display: block; }

/* ─── Scrollbar ─── */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: #0f0e0c; }
::-webkit-scrollbar-thumb { background: rgba(212,130,60,0.3); border-radius: 6px; }
::-webkit-scrollbar-thumb:hover { background: rgba(212,130,60,0.5); }

/* ─── Navbar ─── */
.navbar {
  position: fixed; top: 0; left: 0; right: 0; z-index: 200;
  transition: background 0.3s, border-color 0.3s, backdrop-filter 0.3s;
  border-bottom: 1px solid transparent;
}
.navbar.scrolled,
.navbar.menu-open {
  background: rgba(15,14,12,0.95);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom-color: rgba(255,255,255,0.06);
}

.nav-inner {
  max-width: 1200px; margin: 0 auto;
  display: flex; align-items: center;
  padding: 0 36px; height: 68px; gap: 24px;
}

/* Brand */
.nav-brand {
  display: flex; align-items: center; gap: 9px;
  text-decoration: none; margin-right: auto; flex-shrink: 0;
}
.nav-logo { font-size: 22px; }
.nav-name {
  font-family: 'Playfair Display', serif;
  font-size: 20px; font-weight: 700; color: #f5ede0;
}

/* Desktop Links */
.nav-links { display: flex; gap: 4px; }
.nav-link {
  display: flex; align-items: center; gap: 6px;
  padding: 7px 14px; border-radius: 8px;
  font-size: 13px; font-weight: 500; color: #6b6259;
  text-decoration: none; transition: all 0.2s; white-space: nowrap;
}
.nav-link:hover { color: #f0ebe3; background: rgba(255,255,255,0.04); }
.nav-link.active { color: #d4823c; background: rgba(212,130,60,0.08); font-weight: 600; }
.link-icon { font-size: 14px; }

/* Nav Actions */
.nav-actions { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }

.btn-ghost-nav {
  padding: 8px 18px; border-radius: 100px;
  border: 1.5px solid rgba(255,255,255,0.12); color: #8a7f72;
  font-size: 13px; font-weight: 600; text-decoration: none;
  transition: all 0.2s; background: transparent; cursor: pointer;
  white-space: nowrap;
}
.btn-ghost-nav:hover { border-color: rgba(255,255,255,0.25); color: #f0ebe3; }

.btn-primary-nav {
  padding: 8px 20px; border-radius: 100px;
  background: #d4823c; color: #fff;
  font-size: 13px; font-weight: 700; text-decoration: none;
  transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
  border: none; cursor: pointer; white-space: nowrap;
}
.btn-primary-nav:hover {
  background: #c07232; transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(212,130,60,0.35);
}

/* User Menu */
.user-menu {
  position: relative;
  display: flex; align-items: center; gap: 8px;
  padding: 6px 12px 6px 6px; border-radius: 100px;
  border: 1px solid rgba(255,255,255,0.08);
  background: rgba(255,255,255,0.04);
  cursor: pointer; transition: border-color 0.2s;
}
.user-menu:hover { border-color: rgba(212,130,60,0.3); }
.user-avatar {
  width: 28px; height: 28px; border-radius: 50%;
  background: #d4823c; color: #fff;
  display: grid; place-items: center;
  font-size: 12px; font-weight: 700;
}
.user-name { font-size: 13px; font-weight: 600; color: #f0ebe3; }
.dropdown-arrow { font-size: 11px; color: #6b6259; transition: transform 0.2s; }
.dropdown-arrow.open { transform: rotate(180deg); }

.user-dropdown {
  position: absolute; top: calc(100% + 10px); right: 0;
  background: #1a1714; border: 1px solid rgba(255,255,255,0.08);
  border-radius: 12px; padding: 6px; min-width: 160px;
  box-shadow: 0 12px 36px rgba(0,0,0,0.45);
  z-index: 50;
}
.dropdown-item {
  display: flex; align-items: center; gap: 8px;
  padding: 10px 12px; border-radius: 8px;
  font-size: 13px; font-weight: 500; color: #8a7f72;
  text-decoration: none; transition: all 0.15s;
  background: none; border: none; width: 100%; cursor: pointer; text-align: left;
}
.dropdown-item:hover { background: rgba(255,255,255,0.05); color: #f0ebe3; }
.dropdown-item.logout:hover { background: rgba(192,57,43,0.1); color: #e07060; }
.dropdown-divider { height: 1px; background: rgba(255,255,255,0.06); margin: 4px 0; }

/* Hamburger */
.hamburger {
  display: none; flex-direction: column; justify-content: center;
  gap: 5px; width: 36px; height: 36px;
  background: none; border: none; cursor: pointer; padding: 4px;
  border-radius: 8px; transition: background 0.2s;
}
.hamburger:hover { background: rgba(255,255,255,0.05); }
.hamburger span {
  display: block; width: 22px; height: 2px;
  background: #f0ebe3; border-radius: 2px;
  transition: transform 0.3s, opacity 0.3s, width 0.3s;
  transform-origin: center;
}
.hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.hamburger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
.hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

/* Mobile Menu */
.mobile-menu {
  background: rgba(15,14,12,0.98);
  border-top: 1px solid rgba(255,255,255,0.06);
  padding: 16px 24px 28px;
}
.mobile-links { display: flex; flex-direction: column; gap: 2px; margin-bottom: 20px; }
.mobile-link {
  display: flex; align-items: center; gap: 12px;
  padding: 13px 12px; border-radius: 10px;
  font-size: 15px; font-weight: 500; color: #8a7f72;
  text-decoration: none; transition: all 0.18s;
}
.mobile-link:hover, .mobile-link.active {
  background: rgba(212,130,60,0.08); color: #d4823c;
}
.mobile-link-icon { font-size: 18px; }
.mobile-link-arrow { margin-left: auto; color: #3a342e; transition: transform 0.2s; }
.mobile-link:hover .mobile-link-arrow { transform: translateX(3px); color: #d4823c; }
.mobile-actions { display: flex; flex-direction: column; gap: 10px; }
.mobile-btn { display: block; text-align: center; width: 100%; padding: 13px 20px; border-radius: 11px; font-size: 14px; }

/* Mobile Overlay */
.mobile-overlay {
  position: fixed; inset: 0; z-index: 199;
  background: rgba(0,0,0,0.5);
  backdrop-filter: blur(4px);
}

/* ─── Page Main ─── */
.page-main {
  flex: 1;
  padding-top: 68px; /* navbar height */
}

/* ─── Page Transitions ─── */
.page-fade-enter-active,
.page-fade-leave-active { transition: opacity 0.25s ease; }
.page-fade-enter-from,
.page-fade-leave-to { opacity: 0; }

.slide-left-enter-active,
.slide-left-leave-active { transition: all 0.28s cubic-bezier(0.4, 0, 0.2, 1); }
.slide-left-enter-from  { opacity: 0; transform: translateX(32px); }
.slide-left-leave-to    { opacity: 0; transform: translateX(-32px); }

.slide-right-enter-active,
.slide-right-leave-active { transition: all 0.28s cubic-bezier(0.4, 0, 0.2, 1); }
.slide-right-enter-from   { opacity: 0; transform: translateX(-32px); }
.slide-right-leave-to     { opacity: 0; transform: translateX(32px); }

/* ─── Dropdown Transition ─── */
.dropdown-enter-active, .dropdown-leave-active { transition: all 0.18s ease; }
.dropdown-enter-from, .dropdown-leave-to { opacity: 0; transform: translateY(-6px); }

/* ─── Mobile Menu Transition ─── */
.mobile-slide-enter-active, .mobile-slide-leave-active { transition: all 0.28s ease; }
.mobile-slide-enter-from, .mobile-slide-leave-to { opacity: 0; transform: translateY(-12px); }

/* ─── Fade ─── */
.fade-enter-active, .fade-leave-active { transition: opacity 0.22s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

/* ─── Toast ─── */
.toast {
  position: fixed; bottom: 28px; left: 50%;
  transform: translateX(-50%);
  display: flex; align-items: center; gap: 10px;
  padding: 13px 22px; border-radius: 100px;
  font-size: 13px; font-weight: 600;
  backdrop-filter: blur(12px);
  box-shadow: 0 8px 28px rgba(0,0,0,0.4);
  z-index: 9999; white-space: nowrap;
  border: 1px solid rgba(255,255,255,0.1);
  background: rgba(26,23,20,0.95); color: #f0ebe3;
}
.toast.success { border-color: rgba(76,175,130,0.3); color: #4caf82; }
.toast.error   { border-color: rgba(192,57,43,0.3);  color: #e07060; }
.toast.info    { border-color: rgba(212,130,60,0.3);  color: #d4823c; }
.toast-icon    { font-size: 16px; }

.toast-slide-enter-active, .toast-slide-leave-active { transition: all 0.3s cubic-bezier(0.34,1.56,0.64,1); }
.toast-slide-enter-from, .toast-slide-leave-to { opacity: 0; transform: translateX(-50%) translateY(16px); }

/* ─── Responsive ─── */
@media (max-width: 768px) {
  .nav-links, .nav-actions { display: none; }
  .hamburger { display: flex; }
  .nav-inner { padding: 0 20px; }
}
</style>