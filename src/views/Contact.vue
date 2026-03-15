<template>
  <div class="contact-page">

    <!-- Background layers -->
    <div class="bg-glow"></div>
    <div class="bg-grid"></div>

    <!-- Header -->
    <header class="page-header">
      <span class="page-label">GET IN TOUCH</span>
      <h1 class="page-title">Contact <em>Us</em></h1>
      <p class="page-sub">We'd love to hear from you — reservations, feedback, or just a hello.</p>
    </header>

    <!-- Main Content -->
    <main class="contact-main">

      <!-- Info Cards -->
      <div class="info-column">

        <div class="info-card" v-for="(item, i) in contactInfo" :key="item.id"
             :style="{ animationDelay: i * 0.1 + 's' }">
          <div class="info-icon-wrap">
            <span class="info-icon">{{ item.icon }}</span>
          </div>
          <div class="info-body">
            <span class="info-label">{{ item.label }}</span>
            <a :href="item.href" class="info-value" :target="item.external ? '_blank' : null">
              {{ item.value }}
            </a>
          </div>
          <div class="info-arrow">→</div>
        </div>

        <!-- Hours Card -->
        <div class="hours-card" style="animation-delay: 0.4s">
          <div class="hours-header">
            <span class="hours-icon">🕐</span>
            <span class="info-label">Opening Hours</span>
          </div>
          <div class="hours-list">
            <div class="hours-row" v-for="h in hours" :key="h.day">
              <span class="hours-day">{{ h.day }}</span>
              <span class="hours-dots"></span>
              <span class="hours-time" :class="{ closed: h.time === 'Closed' }">{{ h.time }}</span>
            </div>
          </div>
        </div>

      </div>

      <!-- Contact Form -->
      <div class="form-column">
        <div class="form-card">
          <h2 class="form-title">Send a Message</h2>
          <p class="form-subtitle">We typically respond within 2 hours.</p>

          <div class="form-group">
            <label class="form-label">Your Name</label>
            <input
              v-model="form.name"
              class="form-input"
              type="text"
              placeholder="Rahul Sharma"
              @focus="focusedField = 'name'"
              @blur="focusedField = null"
              :class="{ focused: focusedField === 'name' }"
            />
          </div>

          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input
              v-model="form.email"
              class="form-input"
              type="email"
              placeholder="rahul@example.com"
              @focus="focusedField = 'email'"
              @blur="focusedField = null"
              :class="{ focused: focusedField === 'email' }"
            />
          </div>

          <div class="form-group">
            <label class="form-label">Subject</label>
            <div class="select-wrap">
              <select
                v-model="form.subject"
                class="form-input form-select"
                @focus="focusedField = 'subject'"
                @blur="focusedField = null"
                :class="{ focused: focusedField === 'subject' }"
              >
                <option value="" disabled>Select a subject</option>
                <option value="reservation">Table Reservation</option>
                <option value="feedback">Feedback</option>
                <option value="catering">Catering Enquiry</option>
                <option value="other">Other</option>
              </select>
              <span class="select-arrow">▾</span>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Message</label>
            <textarea
              v-model="form.message"
              class="form-input form-textarea"
              placeholder="Tell us how we can help you..."
              rows="4"
              @focus="focusedField = 'message'"
              @blur="focusedField = null"
              :class="{ focused: focusedField === 'message' }"
            ></textarea>
          </div>

          <button class="submit-btn" @click="handleSubmit" :class="{ sent: submitted }">
            <span v-if="!submitted">
              Send Message
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </span>
            <span v-else>
              ✓ Message Sent!
            </span>
          </button>
        </div>
      </div>

    </main>

    <!-- Map Strip -->
    <div class="map-strip">
      <div class="map-info">
        <span class="map-label">📍 Find Us Here</span>
        <p class="map-address">12, Connaught Place, New Delhi – 110001</p>
      </div>
      <a
        href="https://maps.google.com/?q=Connaught+Place,+New+Delhi"
        target="_blank"
        class="map-link"
      >
        Open in Maps →
      </a>
    </div>

  </div>
</template>

<script>
export default {
  name: 'ContactPage',

  data() {
    return {
      focusedField: null,
      submitted: false,

      form: {
        name: '',
        email: '',
        subject: '',
        message: '',
      },

      contactInfo: [
        {
          id: 'phone',
          icon: '📞',
          label: 'Call Us',
          value: '+91 98765 43210',
          href: 'tel:+919876543210',
          external: false,
        },
        {
          id: 'email',
          icon: '✉️',
          label: 'Email Us',
          value: 'support@foodiehub.com',
          href: 'mailto:support@foodiehub.com',
          external: false,
        },
        {
          id: 'location',
          icon: '📍',
          label: 'Visit Us',
          value: 'Connaught Place, New Delhi',
          href: 'https://maps.google.com/?q=Connaught+Place,+New+Delhi',
          external: true,
        },
        {
          id: 'instagram',
          icon: '📸',
          label: 'Instagram',
          value: '@lacucina.delhi',
          href: 'https://instagram.com',
          external: true,
        },
      ],

      hours: [
        { day: 'Mon – Thu', time: '11:00 AM – 10:00 PM' },
        { day: 'Fri – Sat', time: '11:00 AM – 11:30 PM' },
        { day: 'Sunday',    time: '12:00 PM – 09:00 PM' },
      ],
    }
  },

  methods: {
    handleSubmit() {
      if (!this.form.name || !this.form.email || !this.form.message) return
      this.submitted = true
      setTimeout(() => {
        this.submitted = false
        this.form = { name: '', email: '', subject: '', message: '' }
      }, 3000)
    },
  },
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;1,500&family=DM+Sans:wght@300;400;500;600&display=swap');

* { box-sizing: border-box; margin: 0; padding: 0; }

/* ─── Page Shell ─── */
.contact-page {
  min-height: 100vh;
  background: #0f0e0c;
  color: #f0ebe3;
  font-family: 'DM Sans', sans-serif;
  position: relative;
  overflow-x: hidden;
}

/* ─── Background ─── */
.bg-glow {
  position: fixed;
  inset: 0;
  background:
    radial-gradient(ellipse 70% 50% at 80% 10%, rgba(212, 130, 60, 0.12) 0%, transparent 60%),
    radial-gradient(ellipse 50% 40% at 10% 80%, rgba(180, 80, 40, 0.08) 0%, transparent 60%);
  pointer-events: none;
  z-index: 0;
}
.bg-grid {
  position: fixed;
  inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px);
  background-size: 60px 60px;
  pointer-events: none;
  z-index: 0;
}

/* ─── Header ─── */
.page-header {
  position: relative;
  z-index: 1;
  text-align: center;
  padding: 72px 24px 48px;
}
.page-label {
  display: inline-block;
  font-size: 10px;
  letter-spacing: 5px;
  color: #d4823c;
  font-weight: 600;
  text-transform: uppercase;
  margin-bottom: 16px;
  border: 1px solid rgba(212,130,60,0.25);
  padding: 5px 14px;
  border-radius: 100px;
}
.page-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(40px, 7vw, 68px);
  font-weight: 700;
  color: #f5ede0;
  line-height: 1.1;
  letter-spacing: -1px;
}
.page-title em {
  font-style: italic;
  color: #d4823c;
}
.page-sub {
  margin-top: 14px;
  font-size: 15px;
  color: #6b6259;
  max-width: 400px;
  margin-inline: auto;
  line-height: 1.7;
}

/* ─── Main Layout ─── */
.contact-main {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
  max-width: 1060px;
  margin: 0 auto;
  padding: 0 28px 60px;
}
@media (max-width: 780px) {
  .contact-main { grid-template-columns: 1fr; }
}

/* ─── Info Cards ─── */
.info-column { display: flex; flex-direction: column; gap: 14px; }

.info-card {
  display: flex;
  align-items: center;
  gap: 16px;
  background: #1a1714;
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 16px;
  padding: 18px 20px;
  cursor: pointer;
  transition: border-color 0.22s, transform 0.22s, box-shadow 0.22s;
  text-decoration: none;
  animation: fadeUp 0.45s ease both;
}
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}
.info-card:hover {
  border-color: rgba(212,130,60,0.35);
  transform: translateX(4px);
  box-shadow: 0 8px 32px rgba(0,0,0,0.25);
}

.info-icon-wrap {
  width: 46px; height: 46px;
  background: rgba(212,130,60,0.1);
  border: 1px solid rgba(212,130,60,0.2);
  border-radius: 12px;
  display: grid; place-items: center;
  font-size: 20px;
  flex-shrink: 0;
}
.info-body { flex: 1; }
.info-label {
  display: block;
  font-size: 10px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #6b6259;
  font-weight: 600;
  margin-bottom: 3px;
}
.info-value {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #f0ebe3;
  text-decoration: none;
  transition: color 0.2s;
}
.info-card:hover .info-value { color: #d4823c; }
.info-arrow { color: #3a342e; font-size: 18px; transition: color 0.2s, transform 0.2s; }
.info-card:hover .info-arrow { color: #d4823c; transform: translateX(3px); }

/* ─── Hours Card ─── */
.hours-card {
  background: #1a1714;
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 16px;
  padding: 20px;
  animation: fadeUp 0.45s ease both;
  flex: 1;
}
.hours-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}
.hours-icon { font-size: 20px; }
.hours-list { display: flex; flex-direction: column; gap: 10px; }
.hours-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}
.hours-day { color: #8a7f72; font-weight: 500; white-space: nowrap; }
.hours-dots {
  flex: 1;
  border-bottom: 1px dashed rgba(255,255,255,0.08);
}
.hours-time { color: #d4823c; font-weight: 600; white-space: nowrap; }
.hours-time.closed { color: #4a4540; }

/* ─── Form Card ─── */
.form-column { animation: fadeUp 0.45s ease 0.2s both; }
.form-card {
  background: #1a1714;
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 20px;
  padding: 32px;
  height: 100%;
}
.form-title {
  font-family: 'Playfair Display', serif;
  font-size: 22px;
  font-weight: 500;
  color: #f0ebe3;
  margin-bottom: 4px;
}
.form-subtitle {
  font-size: 13px;
  color: #6b6259;
  margin-bottom: 28px;
}

.form-group { margin-bottom: 18px; }
.form-label {
  display: block;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: #6b6259;
  margin-bottom: 8px;
}

.form-input {
  width: 100%;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 10px;
  padding: 12px 16px;
  color: #f0ebe3;
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
  appearance: none;
}
.form-input::placeholder { color: #3a342e; }
.form-input:hover { border-color: rgba(255,255,255,0.14); }
.form-input.focused, .form-input:focus {
  border-color: rgba(212,130,60,0.5);
  background: rgba(212,130,60,0.04);
  box-shadow: 0 0 0 3px rgba(212,130,60,0.08);
}
.form-textarea { resize: vertical; min-height: 110px; }

.select-wrap { position: relative; }
.form-select { cursor: pointer; padding-right: 40px; }
.form-select option { background: #1a1714; color: #f0ebe3; }
.select-arrow {
  position: absolute;
  right: 14px; top: 50%;
  transform: translateY(-50%);
  color: #6b6259;
  pointer-events: none;
  font-size: 12px;
}

/* ─── Submit Button ─── */
.submit-btn {
  width: 100%;
  margin-top: 6px;
  padding: 14px 24px;
  background: #d4823c;
  color: #fff;
  border: none;
  border-radius: 12px;
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.22s, transform 0.18s, box-shadow 0.22s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  letter-spacing: 0.3px;
}
.submit-btn span { display: flex; align-items: center; gap: 8px; }
.submit-btn:hover { background: #c07232; box-shadow: 0 6px 24px rgba(212,130,60,0.35); transform: translateY(-1px); }
.submit-btn:active { transform: translateY(0); }
.submit-btn.sent { background: #2a7a4a; box-shadow: 0 6px 24px rgba(42,122,74,0.3); }

/* ─── Map Strip ─── */
.map-strip {
  position: relative;
  z-index: 1;
  margin: 0 28px 40px;
  max-width: 1060px;
  margin-inline: auto;
  background: linear-gradient(135deg, #1e1b17, #241f1a);
  border: 1px solid rgba(212,130,60,0.15);
  border-radius: 18px;
  padding: 24px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 60px;
}
@media (max-width: 520px) { .map-strip { flex-direction: column; align-items: flex-start; } }

.map-label {
  display: block;
  font-size: 11px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #6b6259;
  font-weight: 600;
  margin-bottom: 5px;
}
.map-address {
  font-size: 15px;
  font-weight: 500;
  color: #f0ebe3;
}
.map-link {
  padding: 11px 22px;
  border: 1.5px solid #d4823c;
  border-radius: 100px;
  color: #d4823c;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  transition: all 0.2s;
}
.map-link:hover { background: #d4823c; color: #fff; }
</style>