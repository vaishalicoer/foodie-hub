<template>
  <div class="register-page">

    <!-- Background -->
    <div class="bg-base"></div>
    <div class="bg-grid"></div>

    <!-- Left Panel — Form -->
    <div class="form-panel">
      <div class="form-panel-inner">

        <!-- Mobile brand -->
        <div class="mobile-brand">
          <span>🍽️</span>
          <span class="mobile-brand-name">La Cucina</span>
        </div>

        <!-- Header -->
        <div class="form-header">
          <span class="form-eyebrow">Join the Family</span>
          <h2 class="form-title">Create Your <em>Account</em></h2>
          <p class="form-subtitle">Sign up to order, track, and manage your favourites.</p>
        </div>

        <!-- Error Banner -->
        <transition name="shake">
          <div class="error-banner" v-if="errorMsg">
            <span>⚠️</span>
            <span>{{ errorMsg }}</span>
            <button class="err-close" @click="errorMsg = ''">✕</button>
          </div>
        </transition>

        <!-- Success Banner -->
        <transition name="fade">
          <div class="success-banner" v-if="successMsg">
            <span>✅</span>
            <span>{{ successMsg }}</span>
          </div>
        </transition>

        <!-- Form Fields -->
        <div class="form-body">

          <!-- Full Name -->
          <div class="field-group" :class="{ error: fieldErrors.name, focused: focusedField === 'name' }">
            <label class="field-label">Full Name</label>
            <div class="input-wrap">
              <span class="input-icon">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </span>
              <input
                v-model="form.name"
                type="text"
                class="field-input"
                placeholder="Rahul Sharma"
                autocomplete="name"
                @focus="focusedField = 'name'; clearError('name')"
                @blur="focusedField = null; validateField('name')"
                @keyup.enter="register"
              />
              <span class="field-valid" v-if="fieldValid.name">✓</span>
            </div>
            <p class="field-error-msg" v-if="fieldErrors.name">{{ fieldErrors.name }}</p>
          </div>

          <!-- Email -->
          <div class="field-group" :class="{ error: fieldErrors.email, focused: focusedField === 'email' }">
            <label class="field-label">Email Address</label>
            <div class="input-wrap">
              <span class="input-icon">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </span>
              <input
                v-model="form.email"
                type="email"
                class="field-input"
                placeholder="rahul@example.com"
                autocomplete="email"
                @focus="focusedField = 'email'; clearError('email')"
                @blur="focusedField = null; validateField('email')"
                @keyup.enter="register"
              />
              <span class="field-valid" v-if="fieldValid.email">✓</span>
            </div>
            <p class="field-error-msg" v-if="fieldErrors.email">{{ fieldErrors.email }}</p>
          </div>

          <!-- Phone -->
          <div class="field-group" :class="{ error: fieldErrors.phone, focused: focusedField === 'phone' }">
            <label class="field-label">Phone Number <span class="optional">(optional)</span></label>
            <div class="input-wrap">
              <span class="input-icon">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.62 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </span>
              <input
                v-model="form.phone"
                type="tel"
                class="field-input"
                placeholder="+91 98765 43210"
                @focus="focusedField = 'phone'; clearError('phone')"
                @blur="focusedField = null"
                @keyup.enter="register"
              />
            </div>
          </div>

          <!-- Password -->
          <div class="field-group" :class="{ error: fieldErrors.password, focused: focusedField === 'password' }">
            <label class="field-label">Password</label>
            <div class="input-wrap">
              <span class="input-icon">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              </span>
              <input
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                class="field-input"
                placeholder="Min. 8 characters"
                autocomplete="new-password"
                @focus="focusedField = 'password'; clearError('password')"
                @blur="focusedField = null; validateField('password')"
                @keyup.enter="register"
              />
              <button class="toggle-pw" type="button" @click="showPassword = !showPassword">
                <svg v-if="!showPassword" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                <svg v-else width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
              </button>
            </div>

            <!-- Password Strength Bar -->
            <div class="pw-strength" v-if="form.password">
              <div class="pw-bars">
                <div
                  class="pw-bar"
                  v-for="i in 4" :key="i"
                  :class="{ active: i <= passwordStrength.score, [passwordStrength.level]: i <= passwordStrength.score }"
                ></div>
              </div>
              <span class="pw-label" :class="passwordStrength.level">{{ passwordStrength.label }}</span>
            </div>

            <p class="field-error-msg" v-if="fieldErrors.password">{{ fieldErrors.password }}</p>
          </div>

          <!-- Confirm Password -->
          <div class="field-group" :class="{ error: fieldErrors.confirmPassword, focused: focusedField === 'confirmPassword' }">
            <label class="field-label">Confirm Password</label>
            <div class="input-wrap">
              <span class="input-icon">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </span>
              <input
                v-model="form.confirmPassword"
                :type="showConfirm ? 'text' : 'password'"
                class="field-input"
                placeholder="Re-enter your password"
                autocomplete="new-password"
                @focus="focusedField = 'confirmPassword'; clearError('confirmPassword')"
                @blur="focusedField = null; validateField('confirmPassword')"
                @keyup.enter="register"
              />
              <button class="toggle-pw" type="button" @click="showConfirm = !showConfirm">
                <svg v-if="!showConfirm" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                <svg v-else width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
              </button>
              <span class="field-valid" v-if="fieldValid.confirmPassword">✓</span>
            </div>
            <p class="field-error-msg" v-if="fieldErrors.confirmPassword">{{ fieldErrors.confirmPassword }}</p>
          </div>

          <!-- Terms -->
          <div class="terms-row" :class="{ error: fieldErrors.terms }">
            <div class="checkbox" :class="{ checked: form.agreeTerms }" @click="form.agreeTerms = !form.agreeTerms; clearError('terms')">
              <svg v-if="form.agreeTerms" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3.5"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <span class="terms-text">
              I agree to the <a href="#" class="terms-link">Terms of Service</a> and <a href="#" class="terms-link">Privacy Policy</a>
            </span>
          </div>
          <p class="field-error-msg terms-err" v-if="fieldErrors.terms">{{ fieldErrors.terms }}</p>

          <!-- Submit Button -->
          <button
            class="register-btn"
            :class="{ loading: isLoading, success: registerSuccess }"
            @click="register"
            :disabled="isLoading"
          >
            <span v-if="!isLoading && !registerSuccess" class="btn-content">
              Create Account
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>
            </span>
            <span v-else-if="isLoading" class="btn-content">
              <span class="spinner"></span>
              Creating Account…
            </span>
            <span v-else class="btn-content">
              ✓ Account Created!
            </span>
          </button>

          <!-- Login Link -->
          <p class="login-redirect">
            Already have an account?
            <a href="#" class="login-link" @click.prevent="$router.push('/login')">Sign in →</a>
          </p>

        </div>

        <p class="form-footer">© 2024 La Cucina · All rights reserved.</p>
      </div>
    </div>

    <!-- Right Panel — Brand / Perks -->
    <div class="brand-panel">
      <div class="brand-panel-inner">

        <!-- Top logo -->
        <div class="brand-logo-wrap">
          <div class="brand-ring brand-ring-1"></div>
          <div class="brand-ring brand-ring-2"></div>
          <div class="brand-plate">
            <span>🍽️</span>
          </div>
        </div>
        <h1 class="brand-name">La Cucina</h1>
        <p class="brand-tagline">Crafted with passion, served with love.</p>

        <!-- Divider -->
        <div class="brand-divider"></div>

        <!-- Perks -->
        <p class="perks-heading">Why Join Us?</p>
        <div class="perks-list">
          <div class="perk-item" v-for="(p, i) in perks" :key="p.title" :style="{ animationDelay: i * 0.1 + 's' }">
            <div class="perk-icon-wrap">
              <span class="perk-icon">{{ p.icon }}</span>
            </div>
            <div>
              <p class="perk-title">{{ p.title }}</p>
              <p class="perk-desc">{{ p.desc }}</p>
            </div>
          </div>
        </div>

        <!-- Bottom testimonial -->
        <div class="brand-review">
          <div class="review-stars">★★★★★</div>
          <p class="review-quote">"Signing up was worth it — I get early access to new dishes every week. Absolute game-changer!"</p>
          <div class="review-author">
            <div class="review-avatar">P</div>
            <div>
              <p class="review-name">Priya Mehta</p>
              <p class="review-meta">Member since Jan 2024</p>
            </div>
          </div>
        </div>

      </div>
    </div>

  </div>
</template>

<script>
export default {
  name: 'RegisterPage',

  data() {
    return {
      focusedField: null,
      showPassword: false,
      showConfirm: false,
      isLoading: false,
      registerSuccess: false,
      errorMsg: '',
      successMsg: '',

      form: {
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        agreeTerms: false,
      },

      fieldErrors: {
        name: '', email: '', password: '', confirmPassword: '', terms: '',
      },
      fieldValid: {
        name: false, email: false, confirmPassword: false,
      },

      perks: [
        { icon: '🎁', title: 'Exclusive Offers',    desc: 'Members-only discounts and early access to seasonal specials.' },
        { icon: '🚀', title: 'Priority Delivery',   desc: 'Skip the queue — your orders get handled first, every time.' },
        { icon: '📋', title: 'Order History',        desc: 'Track past orders and reorder your favourites in one tap.' },
        { icon: '⭐', title: 'Loyalty Rewards',      desc: 'Earn points with every order and redeem for free dishes.' },
        { icon: '🔔', title: 'Live Notifications',  desc: 'Real-time updates on your order from kitchen to doorstep.' },
      ],
    }
  },

  computed: {
    passwordStrength() {
      const pw = this.form.password
      if (!pw) return { score: 0, label: '', level: '' }
      let score = 0
      if (pw.length >= 8)  score++
      if (/[A-Z]/.test(pw)) score++
      if (/[0-9]/.test(pw)) score++
      if (/[^A-Za-z0-9]/.test(pw)) score++
      const levels = [
        { score: 1, label: 'Weak',    level: 'weak'    },
        { score: 2, label: 'Fair',    level: 'fair'    },
        { score: 3, label: 'Good',    level: 'good'    },
        { score: 4, label: 'Strong',  level: 'strong'  },
      ]
      return levels[Math.min(score - 1, 3)] || { score: 1, label: 'Weak', level: 'weak' }
    },
  },

  methods: {
    clearError(field) {
      if (this.fieldErrors[field] !== undefined) this.fieldErrors[field] = ''
    },
    validateField(field) {
      switch (field) {
        case 'name':
          if (!this.form.name.trim()) { this.fieldErrors.name = 'Full name is required.'; this.fieldValid.name = false }
          else if (this.form.name.trim().length < 2) { this.fieldErrors.name = 'Name must be at least 2 characters.'; this.fieldValid.name = false }
          else { this.fieldErrors.name = ''; this.fieldValid.name = true }
          break
        case 'email':
          if (!this.form.email.trim()) { this.fieldErrors.email = 'Email address is required.'; this.fieldValid.email = false }
          else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.form.email)) { this.fieldErrors.email = 'Please enter a valid email.'; this.fieldValid.email = false }
          else { this.fieldErrors.email = ''; this.fieldValid.email = true }
          break
        case 'password':
          if (!this.form.password) { this.fieldErrors.password = 'Password is required.' }
          else if (this.form.password.length < 8) { this.fieldErrors.password = 'Password must be at least 8 characters.' }
          else { this.fieldErrors.password = '' }
          break
        case 'confirmPassword':
          if (!this.form.confirmPassword) { this.fieldErrors.confirmPassword = 'Please confirm your password.'; this.fieldValid.confirmPassword = false }
          else if (this.form.password !== this.form.confirmPassword) { this.fieldErrors.confirmPassword = 'Passwords do not match.'; this.fieldValid.confirmPassword = false }
          else { this.fieldErrors.confirmPassword = ''; this.fieldValid.confirmPassword = true }
          break
      }
    },
    validateAll() {
      ['name', 'email', 'password', 'confirmPassword'].forEach(f => this.validateField(f))
      if (!this.form.agreeTerms) this.fieldErrors.terms = 'You must agree to the terms to continue.'
      else this.fieldErrors.terms = ''
      return Object.values(this.fieldErrors).every(e => !e)
    },
    async register() {
      this.errorMsg = ''
      if (!this.validateAll()) {
        this.errorMsg = 'Please fix the errors below before continuing.'
        return
      }
      this.isLoading = true
      await new Promise(r => setTimeout(r, 1400))
      this.isLoading = false
      this.registerSuccess = true
      this.successMsg = `Welcome aboard, ${this.form.name.split(' ')[0]}! Redirecting to login…`
      await new Promise(r => setTimeout(r, 1800))
      this.$router.push('/login')
    },
  },
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;1,500&family=DM+Sans:wght@300;400;500;600;700&display=swap');

* { box-sizing: border-box; margin: 0; padding: 0; }

/* ─── Shell ─── */
.register-page {
  display: flex;
  min-height: 100vh;
  background: #0f0e0c;
  color: #f0ebe3;
  font-family: 'DM Sans', sans-serif;
  position: relative;
  overflow: hidden;
}
.bg-base {
  position: fixed; inset: 0; z-index: 0; pointer-events: none;
  background:
    radial-gradient(ellipse 65% 55% at 85% 50%, rgba(212,130,60,0.12) 0%, transparent 60%),
    radial-gradient(ellipse 40% 45% at 10% 15%, rgba(180,80,40,0.07) 0%, transparent 55%),
    #0f0e0c;
}
.bg-grid {
  position: fixed; inset: 0; z-index: 0; pointer-events: none;
  background-image:
    linear-gradient(rgba(255,255,255,0.016) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.016) 1px, transparent 1px);
  background-size: 56px 56px;
}

/* ─── Form Panel (Left) ─── */
.form-panel {
  width: 520px; flex-shrink: 0;
  display: flex; align-items: flex-start; justify-content: center;
  position: relative; z-index: 1;
  padding: 48px 44px;
  overflow-y: auto;
  border-right: 1px solid rgba(255,255,255,0.05);
}
@media (max-width: 920px) { .form-panel { width: 100%; border-right: none; } }

.form-panel-inner { width: 100%; max-width: 400px; padding: 20px 0 40px; }

.mobile-brand {
  display: none; align-items: center; gap: 8px;
  font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700;
  color: #f5ede0; margin-bottom: 32px;
}
.mobile-brand span:first-child { font-size: 24px; }
.mobile-brand-name { font-family: 'Playfair Display', serif; }
@media (max-width: 920px) { .mobile-brand { display: flex; } }

/* Header */
.form-eyebrow {
  display: inline-block; font-size: 10px; letter-spacing: 4px; text-transform: uppercase;
  color: #d4823c; font-weight: 700;
  border: 1px solid rgba(212,130,60,0.25); padding: 4px 12px; border-radius: 100px;
  margin-bottom: 14px;
}
.form-title {
  font-family: 'Playfair Display', serif;
  font-size: 36px; font-weight: 700; color: #f5ede0;
  line-height: 1.1; letter-spacing: -0.5px; margin-bottom: 8px;
}
.form-title em { font-style: italic; color: #d4823c; }
.form-subtitle { font-size: 13px; color: #6b6259; margin-bottom: 24px; }

/* Banners */
.error-banner {
  display: flex; align-items: center; gap: 10px;
  background: rgba(192,57,43,0.1); border: 1px solid rgba(192,57,43,0.28);
  border-radius: 10px; padding: 11px 14px;
  font-size: 12.5px; color: #e07060; margin-bottom: 18px;
}
.err-close { margin-left: auto; background: none; border: none; color: #e07060; cursor: pointer; font-size: 12px; }
.success-banner {
  display: flex; align-items: center; gap: 10px;
  background: rgba(42,122,74,0.1); border: 1px solid rgba(42,122,74,0.28);
  border-radius: 10px; padding: 11px 14px;
  font-size: 12.5px; color: #4caf82; margin-bottom: 18px;
}
.shake-enter-active { animation: shake 0.4s ease; }
@keyframes shake { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-6px)} 40%{transform:translateX(6px)} 60%{transform:translateX(-4px)} 80%{transform:translateX(4px)} }
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

/* Fields */
.form-body { display: flex; flex-direction: column; }
.field-group { margin-bottom: 16px; }
.field-label {
  display: block; font-size: 10.5px; letter-spacing: 1.5px; text-transform: uppercase;
  color: #6b6259; font-weight: 600; margin-bottom: 7px; transition: color 0.2s;
}
.optional { font-size: 9.5px; color: #3a342e; text-transform: none; letter-spacing: 0; }
.field-group.focused .field-label { color: #d4823c; }
.field-group.error .field-label   { color: #e07060; }

.input-wrap { position: relative; }
.input-icon {
  position: absolute; left: 13px; top: 50%; transform: translateY(-50%);
  color: #3a342e; pointer-events: none; display: flex; align-items: center;
  transition: color 0.2s;
}
.field-group.focused .input-icon { color: #d4823c; }
.field-group.error   .input-icon { color: #e07060; }

.field-input {
  width: 100%; background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08); border-radius: 10px;
  padding: 12px 40px 12px 40px;
  color: #f0ebe3; font-family: 'DM Sans', sans-serif; font-size: 13.5px;
  outline: none; transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
  appearance: none;
}
.field-input::placeholder { color: #3a342e; }
.field-group.focused .field-input {
  border-color: rgba(212,130,60,0.5);
  background: rgba(212,130,60,0.04);
  box-shadow: 0 0 0 3px rgba(212,130,60,0.07);
}
.field-group.error .field-input {
  border-color: rgba(192,57,43,0.5);
  box-shadow: 0 0 0 3px rgba(192,57,43,0.07);
}
.toggle-pw {
  position: absolute; right: 12px; top: 50%; transform: translateY(-50%);
  background: none; border: none; cursor: pointer; color: #4a4540;
  display: flex; align-items: center; padding: 2px; transition: color 0.2s;
}
.toggle-pw:hover { color: #d4823c; }
.field-valid {
  position: absolute; right: 12px; top: 50%; transform: translateY(-50%);
  color: #4caf82; font-size: 13px; font-weight: 700; pointer-events: none;
}
.field-error-msg { font-size: 11px; color: #e07060; margin-top: 5px; }

/* Password Strength */
.pw-strength {
  display: flex; align-items: center; gap: 10px; margin-top: 8px;
}
.pw-bars { display: flex; gap: 4px; flex: 1; }
.pw-bar {
  flex: 1; height: 3px; border-radius: 100px;
  background: rgba(255,255,255,0.08); transition: background 0.3s;
}
.pw-bar.active.weak   { background: #e07060; }
.pw-bar.active.fair   { background: #d4823c; }
.pw-bar.active.good   { background: #7aabff; }
.pw-bar.active.strong { background: #4caf82; }
.pw-label { font-size: 11px; font-weight: 600; white-space: nowrap; }
.pw-label.weak   { color: #e07060; }
.pw-label.fair   { color: #d4823c; }
.pw-label.good   { color: #7aabff; }
.pw-label.strong { color: #4caf82; }

/* Terms */
.terms-row {
  display: flex; align-items: flex-start; gap: 10px;
  margin-bottom: 6px; margin-top: 4px;
}
.terms-row.error .checkbox { border-color: rgba(192,57,43,0.5); }
.checkbox {
  flex-shrink: 0; width: 18px; height: 18px; border-radius: 5px;
  border: 1.5px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.04);
  display: grid; place-items: center; cursor: pointer; margin-top: 1px;
  transition: all 0.2s;
}
.checkbox.checked { background: #d4823c; border-color: #d4823c; }
.terms-text { font-size: 12.5px; color: #6b6259; line-height: 1.5; }
.terms-link { color: #d4823c; text-decoration: none; font-weight: 600; }
.terms-link:hover { text-decoration: underline; }
.terms-err { margin-bottom: 8px; }

/* Submit Button */
.register-btn {
  width: 100%; padding: 14px 24px; margin-top: 14px;
  background: #d4823c; color: #fff;
  border: none; border-radius: 11px;
  font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 700;
  cursor: pointer; transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
  display: flex; align-items: center; justify-content: center;
}
.register-btn:hover:not(:disabled) {
  background: #c07232; transform: translateY(-1px);
  box-shadow: 0 8px 28px rgba(212,130,60,0.38);
}
.register-btn:disabled { opacity: 0.7; cursor: not-allowed; }
.register-btn.success { background: #2a7a4a; }
.btn-content { display: flex; align-items: center; gap: 8px; }
.spinner {
  width: 15px; height: 15px; border-radius: 50%;
  border: 2px solid rgba(255,255,255,0.3); border-top-color: #fff;
  animation: spin 0.7s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

.login-redirect { text-align: center; font-size: 13px; color: #6b6259; margin-top: 18px; }
.login-link { color: #d4823c; font-weight: 700; text-decoration: none; transition: opacity 0.2s; cursor: pointer; }
.login-link:hover { opacity: 0.75; }

.form-footer { margin-top: 32px; font-size: 11px; color: #3a342e; text-align: center; }

/* ─── Brand Panel (Right) ─── */
.brand-panel {
  flex: 1;
  display: flex; align-items: center; justify-content: center;
  position: relative; z-index: 1;
  padding: 60px 48px;
  border-left: 1px solid rgba(255,255,255,0.05);
  overflow-y: auto;
}
@media (max-width: 920px) { .brand-panel { display: none; } }

.brand-panel-inner {
  width: 100%; max-width: 400px;
  display: flex; flex-direction: column; align-items: center;
  text-align: center; gap: 20px;
}

/* Logo */
.brand-logo-wrap {
  position: relative; width: 100px; height: 100px;
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 4px;
}
.brand-ring {
  position: absolute; border-radius: 50%;
  border: 1px solid rgba(212,130,60,0.14);
  animation: spin2 linear infinite;
}
.brand-ring-1 { width: 96px; height: 96px; animation-duration: 22s; }
.brand-ring-2 { width: 72px; height: 72px; animation-duration: 16s; animation-direction: reverse; }
@keyframes spin2 { from{transform:rotate(0)} to{transform:rotate(360deg)} }
.brand-plate {
  width: 72px; height: 72px; border-radius: 50%;
  background: radial-gradient(circle at 38% 33%, #2a2420, #1a1714);
  border: 1px solid rgba(212,130,60,0.28);
  display: grid; place-items: center; font-size: 32px; position: relative; z-index: 1;
  box-shadow: 0 0 40px rgba(212,130,60,0.15), 0 12px 36px rgba(0,0,0,0.45);
}
.brand-name {
  font-family: 'Playfair Display', serif; font-size: 30px; font-weight: 700;
  color: #f5ede0; letter-spacing: -0.3px;
}
.brand-tagline {
  font-size: 13px; color: #6b6259; font-style: italic;
  font-family: 'Playfair Display', serif; margin-top: -10px;
}
.brand-divider {
  width: 48px; height: 1px;
  background: linear-gradient(to right, transparent, rgba(212,130,60,0.4), transparent);
}

/* Perks */
.perks-heading {
  font-size: 10px; letter-spacing: 3px; text-transform: uppercase;
  color: #4a4540; font-weight: 700; align-self: flex-start;
}
.perks-list { display: flex; flex-direction: column; gap: 14px; width: 100%; text-align: left; }
.perk-item {
  display: flex; align-items: flex-start; gap: 14px;
  animation: fadeUp 0.5s ease both;
}
@keyframes fadeUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
.perk-icon-wrap {
  flex-shrink: 0; width: 40px; height: 40px; border-radius: 10px;
  background: rgba(212,130,60,0.09); border: 1px solid rgba(212,130,60,0.18);
  display: grid; place-items: center; font-size: 18px;
}
.perk-title { font-size: 13px; font-weight: 700; color: #f0ebe3; margin-bottom: 2px; }
.perk-desc  { font-size: 12px; color: #6b6259; line-height: 1.55; }

/* Review */
.brand-review {
  width: 100%; background: #1a1714;
  border: 1px solid rgba(212,130,60,0.15); border-radius: 16px;
  padding: 20px; text-align: left; margin-top: 4px;
}
.review-stars { color: #d4823c; font-size: 13px; letter-spacing: 2px; margin-bottom: 10px; }
.review-quote {
  font-family: 'Playfair Display', serif; font-style: italic;
  font-size: 13px; color: #b0a89e; line-height: 1.65; margin-bottom: 14px;
}
.review-author { display: flex; align-items: center; gap: 10px; }
.review-avatar {
  width: 34px; height: 34px; border-radius: 50%;
  background: rgba(212,130,60,0.15); border: 1px solid rgba(212,130,60,0.25);
  display: grid; place-items: center; font-weight: 700; font-size: 14px; color: #d4823c;
}
.review-name { font-size: 13px; font-weight: 700; color: #f0ebe3; }
.review-meta { font-size: 11px; color: #4a4540; margin-top: 1px; }
</style>