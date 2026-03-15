<template>
  <div class="login-page">

    <!-- Background -->
    <div class="bg-base"></div>
    <div class="bg-grid"></div>

    <!-- Left Panel — Brand Side -->
    <div class="brand-panel">
      <div class="brand-panel-inner">

        <!-- Floating food cards -->
        <div class="float-card float-card-1">
          <span class="fc-emoji">🍕</span>
          <div>
            <p class="fc-name">Truffle Margherita</p>
            <p class="fc-meta">⭐ 4.9 · Chef's Pick</p>
          </div>
        </div>
        <div class="float-card float-card-2">
          <span class="fc-emoji">🍝</span>
          <div>
            <p class="fc-name">Lobster Bisque Pasta</p>
            <p class="fc-meta">🔥 Trending Today</p>
          </div>
        </div>
        <div class="float-card float-card-3">
          <span class="fc-emoji">🥤</span>
          <div>
            <p class="fc-name">Virgin Mojito</p>
            <p class="fc-meta">✨ Fan Favourite</p>
          </div>
        </div>

        <!-- Central Logo -->
        <div class="brand-center">
          <div class="brand-ring brand-ring-1"></div>
          <div class="brand-ring brand-ring-2"></div>
          <div class="brand-plate">
            <span class="brand-plate-emoji">🍽️</span>
          </div>
          <div class="brand-text">
            <h1 class="brand-name">La Cucina</h1>
            <p class="brand-tagline">Crafted with passion, served with love</p>
          </div>
        </div>

        <!-- Bottom stat strip -->
        <div class="brand-stats">
          <div class="b-stat" v-for="s in brandStats" :key="s.label">
            <span class="b-stat-num">{{ s.num }}</span>
            <span class="b-stat-lbl">{{ s.label }}</span>
          </div>
        </div>

      </div>
    </div>

    <!-- Right Panel — Login Form -->
    <div class="form-panel">
      <div class="form-panel-inner">

        <!-- Mobile brand -->
        <div class="mobile-brand">
          <span>🍽️</span>
          <span class="mobile-brand-name">La Cucina</span>
        </div>

        <div class="form-header">
          <span class="form-eyebrow">Admin Access</span>
          <h2 class="form-title">Welcome <em>Back</em></h2>
          <p class="form-subtitle">Sign in to manage your restaurant dashboard.</p>
        </div>

        <!-- Error Banner -->
        <transition name="shake">
          <div class="error-banner" v-if="errorMsg">
            <span>⚠️</span>
            <span>{{ errorMsg }}</span>
            <button class="err-close" @click="errorMsg = ''">✕</button>
          </div>
        </transition>

        <!-- Form -->
        <div class="form-body">

          <div class="field-group" :class="{ error: fieldErrors.username, focused: focusedField === 'username' }">
            <label class="field-label">Username</label>
            <div class="input-wrap">
              <span class="input-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </span>
              <input
                v-model="username"
                type="text"
                class="field-input"
                placeholder="Enter your username"
                autocomplete="username"
                @focus="focusedField = 'username'; fieldErrors.username = ''"
                @blur="focusedField = null"
                @keyup.enter="loginUser"
              />
            </div>
            <p class="field-error" v-if="fieldErrors.username">{{ fieldErrors.username }}</p>
          </div>

          <div class="field-group" :class="{ error: fieldErrors.password, focused: focusedField === 'password' }">
            <label class="field-label">Password</label>
            <div class="input-wrap">
              <span class="input-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              </span>
              <input
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                class="field-input"
                placeholder="Enter your password"
                autocomplete="current-password"
                @focus="focusedField = 'password'; fieldErrors.password = ''"
                @blur="focusedField = null"
                @keyup.enter="loginUser"
              />
              <button class="toggle-pw" type="button" @click="showPassword = !showPassword" :title="showPassword ? 'Hide password' : 'Show password'">
                <!-- Eye open -->
                <svg v-if="!showPassword" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                <!-- Eye closed -->
                <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
              </button>
            </div>
            <p class="field-error" v-if="fieldErrors.password">{{ fieldErrors.password }}</p>
          </div>

          <div class="form-options">
            <label class="remember-label">
              <div class="checkbox" :class="{ checked: rememberMe }" @click="rememberMe = !rememberMe">
                <svg v-if="rememberMe" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3.5"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              Remember me
            </label>
            <a href="#" class="forgot-link">Forgot password?</a>
          </div>

          <button
            class="login-btn"
            :class="{ loading: isLoading, success: loginSuccess }"
            @click="loginUser"
            :disabled="isLoading"
          >
            <span v-if="!isLoading && !loginSuccess" class="btn-content">
              Sign In
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
            </span>
            <span v-else-if="isLoading" class="btn-content">
              <span class="spinner"></span>
              Signing in…
            </span>
            <span v-else class="btn-content">
              ✓ Redirecting…
            </span>
          </button>

          <div class="login-hint">
            <span class="hint-icon">💡</span>
            <span>Use <strong>admin</strong> / <strong>admin</strong> for demo access</span>
          </div>
        </div>

        <p class="form-footer">
          © 2024 La Cucina · Admin Portal
        </p>
      </div>
    </div>

  </div>
</template>

<script>
export default {
  name: 'LoginPage',

  data() {
    return {
      username: '',
      password: '',
      showPassword: false,
      rememberMe: false,
      focusedField: null,
      isLoading: false,
      loginSuccess: false,
      errorMsg: '',
      fieldErrors: {
        username: '',
        password: '',
      },
      brandStats: [
        { num: '50+',  label: 'Menu Items'  },
        { num: '4.9★', label: 'Rating'      },
        { num: '10K+', label: 'Guests Served'},
      ],
    }
  },

  methods: {
    validate() {
      let valid = true
      this.fieldErrors = { username: '', password: '' }
      if (!this.username.trim()) {
        this.fieldErrors.username = 'Username is required.'
        valid = false
      }
      if (!this.password) {
        this.fieldErrors.password = 'Password is required.'
        valid = false
      }
      return valid
    },

    async loginUser() {
      this.errorMsg = ''
      if (!this.validate()) return

      this.isLoading = true
      // Simulate network delay
      await new Promise(r => setTimeout(r, 1200))
      this.isLoading = false

      if (this.username === 'admin' && this.password === 'admin') {
        this.loginSuccess = true
        await new Promise(r => setTimeout(r, 800))
        this.$router.push('/admin')
      } else {
        this.errorMsg = 'Invalid username or password. Please try again.'
        this.password = ''
      }
    },
  },
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;1,500&family=DM+Sans:wght@300;400;500;600;700&display=swap');

* { box-sizing: border-box; margin: 0; padding: 0; }

/* ─── Page Shell ─── */
.login-page {
  display: flex;
  min-height: 100vh;
  background: #0f0e0c;
  font-family: 'DM Sans', sans-serif;
  color: #f0ebe3;
  position: relative;
  overflow: hidden;
}
.bg-base {
  position: fixed; inset: 0; z-index: 0; pointer-events: none;
  background:
    radial-gradient(ellipse 70% 60% at 25% 50%, rgba(212,130,60,0.14) 0%, transparent 60%),
    radial-gradient(ellipse 40% 50% at 85% 80%, rgba(180,80,40,0.07) 0%, transparent 55%),
    #0f0e0c;
}
.bg-grid {
  position: fixed; inset: 0; z-index: 0; pointer-events: none;
  background-image:
    linear-gradient(rgba(255,255,255,0.016) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.016) 1px, transparent 1px);
  background-size: 56px 56px;
}

/* ─── Brand Panel (Left) ─── */
.brand-panel {
  flex: 1;
  display: flex; align-items: center; justify-content: center;
  position: relative; z-index: 1;
  border-right: 1px solid rgba(255,255,255,0.05);
  padding: 48px;
  overflow: hidden;
}
@media (max-width: 860px) { .brand-panel { display: none; } }

.brand-panel-inner {
  position: relative;
  width: 100%; max-width: 480px;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  min-height: 500px;
}

/* Floating cards */
.float-card {
  position: absolute;
  display: flex; align-items: center; gap: 10px;
  background: rgba(26,23,20,0.9);
  border: 1px solid rgba(212,130,60,0.2);
  border-radius: 14px; padding: 12px 16px;
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 28px rgba(0,0,0,0.35);
  animation: float linear infinite alternate;
}
.float-card-1 { top: 5%;  left: -10px; animation-duration: 4s; animation-delay: 0s; }
.float-card-2 { top: 42%; right: -10px; animation-duration: 5s; animation-delay: 1.2s; }
.float-card-3 { bottom: 6%; left: 5%;   animation-duration: 4.5s; animation-delay: 0.6s; }
@keyframes float { from { transform: translateY(0px);  } to { transform: translateY(-10px); } }
.fc-emoji { font-size: 28px; }
.fc-name { font-size: 13px; font-weight: 600; color: #f0ebe3; }
.fc-meta { font-size: 11px; color: #d4823c; margin-top: 2px; }

/* Center logo */
.brand-center { display: flex; flex-direction: column; align-items: center; gap: 20px; position: relative; }
.brand-ring {
  position: absolute; border-radius: 50%;
  border: 1px solid rgba(212,130,60,0.12);
  animation: spin linear infinite;
}
.brand-ring-1 { width: 240px; height: 240px; animation-duration: 25s; }
.brand-ring-2 { width: 180px; height: 180px; animation-duration: 18s; animation-direction: reverse; border-color: rgba(212,130,60,0.08); }
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
.brand-plate {
  width: 110px; height: 110px; border-radius: 50%;
  background: radial-gradient(circle at 40% 35%, #2a2420, #1a1714);
  border: 1px solid rgba(212,130,60,0.3);
  display: grid; place-items: center;
  box-shadow: 0 0 50px rgba(212,130,60,0.18), 0 16px 48px rgba(0,0,0,0.5);
  position: relative; z-index: 1;
}
.brand-plate-emoji { font-size: 48px; }
.brand-text { text-align: center; position: relative; z-index: 1; }
.brand-name { font-family: 'Playfair Display', serif; font-size: 36px; font-weight: 700; color: #f5ede0; letter-spacing: -0.5px; }
.brand-tagline { font-size: 13px; color: #6b6259; font-style: italic; margin-top: 5px; font-family: 'Playfair Display', serif; }

/* Brand stats */
.brand-stats {
  position: absolute; bottom: 0; left: 0; right: 0;
  display: flex; justify-content: center; gap: 0;
  background: rgba(15,14,12,0.6); border: 1px solid rgba(255,255,255,0.06);
  border-radius: 14px; padding: 16px 0;
  backdrop-filter: blur(8px);
}
.b-stat { flex: 1; text-align: center; border-right: 1px solid rgba(255,255,255,0.07); }
.b-stat:last-child { border-right: none; }
.b-stat-num { display: block; font-family: 'Playfair Display', serif; font-size: 22px; font-weight: 700; color: #f0ebe3; }
.b-stat-lbl { font-size: 10px; color: #4a4540; text-transform: uppercase; letter-spacing: 1.5px; }

/* ─── Form Panel (Right) ─── */
.form-panel {
  width: 480px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  position: relative; z-index: 1;
  padding: 48px 40px;
}
@media (max-width: 860px) { .form-panel { width: 100%; padding: 40px 28px; } }

.form-panel-inner { width: 100%; max-width: 380px; }

.mobile-brand {
  display: none; align-items: center; gap: 8px;
  font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700;
  color: #f5ede0; margin-bottom: 36px;
}
.mobile-brand span:first-child { font-size: 24px; }
@media (max-width: 860px) { .mobile-brand { display: flex; } }

/* Header */
.form-eyebrow {
  display: inline-block; font-size: 10px; letter-spacing: 4px; text-transform: uppercase;
  color: #d4823c; font-weight: 700;
  border: 1px solid rgba(212,130,60,0.25); padding: 4px 12px; border-radius: 100px;
  margin-bottom: 16px;
}
.form-title {
  font-family: 'Playfair Display', serif;
  font-size: 38px; font-weight: 700; color: #f5ede0;
  line-height: 1.1; letter-spacing: -0.5px; margin-bottom: 8px;
}
.form-title em { font-style: italic; color: #d4823c; }
.form-subtitle { font-size: 14px; color: #6b6259; margin-bottom: 28px; }

/* Error Banner */
.error-banner {
  display: flex; align-items: center; gap: 10px;
  background: rgba(192,57,43,0.12); border: 1px solid rgba(192,57,43,0.3);
  border-radius: 10px; padding: 12px 14px;
  font-size: 13px; color: #e07060; margin-bottom: 20px;
}
.err-close { margin-left: auto; background: none; border: none; color: #e07060; cursor: pointer; font-size: 13px; }
.shake-enter-active { animation: shake 0.4s ease; }
@keyframes shake {
  0%,100% { transform: translateX(0); }
  20%      { transform: translateX(-6px); }
  40%      { transform: translateX(6px); }
  60%      { transform: translateX(-4px); }
  80%      { transform: translateX(4px); }
}

/* Fields */
.form-body { display: flex; flex-direction: column; gap: 0; }
.field-group { margin-bottom: 18px; }
.field-label {
  display: block; font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase;
  color: #6b6259; font-weight: 600; margin-bottom: 8px;
  transition: color 0.2s;
}
.field-group.focused .field-label { color: #d4823c; }
.field-group.error .field-label   { color: #e07060; }

.input-wrap { position: relative; }
.input-icon {
  position: absolute; left: 14px; top: 50%; transform: translateY(-50%);
  color: #3a342e; pointer-events: none; transition: color 0.2s;
  display: flex; align-items: center;
}
.field-group.focused .input-icon { color: #d4823c; }
.field-group.error   .input-icon { color: #e07060; }

.field-input {
  width: 100%; background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08); border-radius: 11px;
  padding: 13px 44px 13px 42px;
  color: #f0ebe3; font-family: 'DM Sans', sans-serif; font-size: 14px;
  outline: none; transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
}
.field-input::placeholder { color: #3a342e; }
.field-group.focused .field-input {
  border-color: rgba(212,130,60,0.5);
  background: rgba(212,130,60,0.04);
  box-shadow: 0 0 0 3px rgba(212,130,60,0.08);
}
.field-group.error .field-input {
  border-color: rgba(192,57,43,0.5);
  box-shadow: 0 0 0 3px rgba(192,57,43,0.08);
}

.toggle-pw {
  position: absolute; right: 14px; top: 50%; transform: translateY(-50%);
  background: none; border: none; cursor: pointer; color: #4a4540;
  display: flex; align-items: center; padding: 2px;
  transition: color 0.2s;
}
.toggle-pw:hover { color: #d4823c; }

.field-error { font-size: 11px; color: #e07060; margin-top: 6px; }

/* Options row */
.form-options {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 24px;
}
.remember-label {
  display: flex; align-items: center; gap: 9px;
  font-size: 13px; color: #6b6259; cursor: pointer;
}
.checkbox {
  width: 18px; height: 18px; border-radius: 5px;
  border: 1.5px solid rgba(255,255,255,0.12);
  background: rgba(255,255,255,0.04);
  display: grid; place-items: center;
  transition: all 0.2s; cursor: pointer;
}
.checkbox.checked { background: #d4823c; border-color: #d4823c; }
.forgot-link { font-size: 13px; color: #d4823c; text-decoration: none; font-weight: 500; transition: opacity 0.2s; }
.forgot-link:hover { opacity: 0.7; }

/* Login Button */
.login-btn {
  width: 100%; padding: 15px 24px;
  background: #d4823c; color: #fff;
  border: none; border-radius: 12px;
  font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700;
  cursor: pointer; transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
  display: flex; align-items: center; justify-content: center;
  letter-spacing: 0.3px; margin-bottom: 20px;
}
.login-btn:hover:not(:disabled) {
  background: #c07232; transform: translateY(-1px);
  box-shadow: 0 8px 28px rgba(212,130,60,0.4);
}
.login-btn:disabled { opacity: 0.7; cursor: not-allowed; }
.login-btn.success { background: #2a7a4a; }
.btn-content { display: flex; align-items: center; gap: 8px; }

/* Spinner */
.spinner {
  width: 16px; height: 16px; border-radius: 50%;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: #fff;
  animation: spin 0.7s linear infinite;
}

/* Hint */
.login-hint {
  display: flex; align-items: center; gap: 8px;
  font-size: 12px; color: #4a4540;
  background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06);
  border-radius: 8px; padding: 10px 14px;
}
.hint-icon { font-size: 14px; }
.login-hint strong { color: #8a7f72; }

/* Footer */
.form-footer {
  margin-top: 32px; font-size: 11px; color: #3a342e; text-align: center; letter-spacing: 0.5px;
}

/* ─── Animations ─── */
.form-header, .form-body { animation: fadeUp 0.5s ease both; }
.form-header { animation-delay: 0.1s; }
.form-body   { animation-delay: 0.2s; }
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}
</style>