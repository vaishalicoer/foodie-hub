<template>
  <div class="menu-page">

    <!-- Hero Header -->
    <header class="hero">
      <div class="hero-bg"></div>
      <div class="hero-content">
        <span class="tagline">EST. 2024 · DELHI, INDIA</span>
        <h1 class="restaurant-name">La Cucina</h1>
        <p class="hero-subtitle">Crafted with passion, served with love</p>
      </div>
    </header>

    <!-- Category Filter -->
    <nav class="category-nav">
      <button
        v-for="cat in categories"
        :key="cat.id"
        class="cat-btn"
        :class="{ active: selectedCategory === cat.id }"
        @click="selectedCategory = cat.id"
      >
        <span class="cat-icon">{{ cat.icon }}</span>
        {{ cat.label }}
      </button>
    </nav>

    <!-- Section Title -->
    <section class="menu-section">
      <div class="section-header">
        <div class="section-line"></div>
        <h2 class="section-title">{{ currentCategoryLabel }}</h2>
        <div class="section-line"></div>
      </div>

      <!-- Food Grid -->
      <div class="food-grid">
        <div
          class="food-card"
          v-for="(food, index) in filteredFoods"
          :key="food.id"
          :style="{ animationDelay: index * 0.08 + 's' }"
        >
          <div class="card-badge" v-if="food.badge">{{ food.badge }}</div>
          <div class="card-emoji">{{ food.emoji }}</div>

          <div class="card-body">
            <div class="card-top">
              <h3 class="food-name">{{ food.name }}</h3>
              <div class="food-meta">
                <span class="food-tag" v-for="tag in food.tags" :key="tag">{{ tag }}</span>
              </div>
              <p class="food-desc">{{ food.description }}</p>
            </div>

            <div class="card-bottom">
              <div class="price-block">
                <span class="currency">₹</span>
                <span class="price">{{ food.price }}</span>
              </div>
              <button
                class="add-btn"
                :class="{ added: cartMap[food.id] }"
                @click="toggleCart(food)"
              >
                <span v-if="!cartMap[food.id]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                  Add
                </span>
                <span v-else>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  Added
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Cart Floating Button -->
    <div class="cart-fab" v-if="cartCount > 0" @click="showCart = !showCart">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
      <span>View Cart</span>
      <span class="cart-count">{{ cartCount }}</span>
    </div>

    <!-- Cart Drawer -->
    <transition name="slide-up">
      <div class="cart-drawer" v-if="showCart">
        <div class="drawer-header">
          <h3>Your Order</h3>
          <button class="close-btn" @click="showCart = false">✕</button>
        </div>
        <div class="drawer-items">
          <div class="drawer-item" v-for="item in cartItems" :key="item.id">
            <span class="item-emoji">{{ item.emoji }}</span>
            <div class="item-info">
              <span class="item-name">{{ item.name }}</span>
              <span class="item-price">₹{{ item.price }}</span>
            </div>
            <div class="item-qty">
              <button @click="decreaseQty(item)">−</button>
              <span>{{ item.qty }}</span>
              <button @click="increaseQty(item)">+</button>
            </div>
          </div>
        </div>
        <div class="drawer-footer">
          <div class="total-row">
            <span>Total</span>
            <span class="total-price">₹{{ cartTotal }}</span>
          </div>
          <button class="checkout-btn">Place Order →</button>
        </div>
      </div>
    </transition>

    <div class="overlay" v-if="showCart" @click="showCart = false"></div>
  </div>
</template>

<script>
export default {
  name: 'MenuPage',

  data() {
    return {
      selectedCategory: 'all',
      showCart: false,
      cart: {},

      categories: [
        { id: 'all',    label: 'All',       icon: '🍽️' },
        { id: 'main',   label: 'Mains',     icon: '🍕' },
        { id: 'snacks', label: 'Snacks',    icon: '🥪' },
        { id: 'pasta',  label: 'Pasta',     icon: '🍝' },
        { id: 'drinks', label: 'Drinks',    icon: '🥤' },
      ],

      foods: [
        {
          id: 1, name: 'Margherita Pizza', price: 299, category: 'main',
          emoji: '🍕', badge: 'Chef\'s Pick',
          description: 'San Marzano tomato, fresh mozzarella, basil, extra virgin olive oil',
          tags: ['Veg', 'Bestseller'],
        },
        {
          id: 2, name: 'Classic Burger', price: 199, category: 'snacks',
          emoji: '🍔', badge: null,
          description: 'Juicy patty, cheddar, caramelized onions, house sauce, brioche bun',
          tags: ['Non-Veg'],
        },
        {
          id: 3, name: 'Penne Arrabbiata', price: 249, category: 'pasta',
          emoji: '🍝', badge: 'Spicy',
          description: 'Penne pasta in a fiery tomato-garlic sauce with fresh parsley',
          tags: ['Veg', 'Spicy'],
        },
        {
          id: 4, name: 'Club Sandwich', price: 179, category: 'snacks',
          emoji: '🥪', badge: null,
          description: 'Triple-layered with chicken, egg, lettuce, tomato & mustard aioli',
          tags: ['Non-Veg'],
        },
        {
          id: 5, name: 'BBQ Chicken Pizza', price: 349, category: 'main',
          emoji: '🍕', badge: 'New',
          description: 'Smoky BBQ base, grilled chicken, red onion, jalapeño, mozzarella',
          tags: ['Non-Veg', 'New'],
        },
        {
          id: 6, name: 'Creamy Alfredo', price: 269, category: 'pasta',
          emoji: '🍜', badge: null,
          description: 'Fettuccine tossed in a silky parmesan cream sauce with mushrooms',
          tags: ['Veg'],
        },
        {
          id: 7, name: 'Virgin Mojito', price: 99, category: 'drinks',
          emoji: '🥤', badge: null,
          description: 'Fresh lime, mint, sugar syrup, soda — cool and refreshing',
          tags: ['Veg', 'Cold'],
        },
        {
          id: 8, name: 'Mango Shake', price: 129, category: 'drinks',
          emoji: '🥭', badge: 'Seasonal',
          description: 'Thick Alphonso mango blended with chilled milk and a pinch of cardamom',
          tags: ['Veg', 'Sweet'],
        },
      ],
    }
  },

  computed: {
    filteredFoods() {
      if (this.selectedCategory === 'all') return this.foods
      return this.foods.filter(f => f.category === this.selectedCategory)
    },
    currentCategoryLabel() {
      const cat = this.categories.find(c => c.id === this.selectedCategory)
      return cat ? cat.label : 'Menu'
    },
    cartMap() {
      const map = {}
      Object.values(this.cart).forEach(item => { map[item.id] = true })
      return map
    },
    cartItems() {
      return Object.values(this.cart)
    },
    cartCount() {
      return this.cartItems.reduce((s, i) => s + i.qty, 0)
    },
    cartTotal() {
      return this.cartItems.reduce((s, i) => s + i.price * i.qty, 0)
    },
  },

  methods: {
    toggleCart(food) {
      if (this.cart[food.id]) {
        const updated = { ...this.cart }
        delete updated[food.id]
        this.cart = updated
      } else {
        this.cart = { ...this.cart, [food.id]: { ...food, qty: 1 } }
      }
    },
    increaseQty(item) {
      this.cart = { ...this.cart, [item.id]: { ...item, qty: item.qty + 1 } }
    },
    decreaseQty(item) {
      if (item.qty <= 1) {
        const updated = { ...this.cart }
        delete updated[item.id]
        this.cart = updated
        if (Object.keys(this.cart).length === 0) this.showCart = false
      } else {
        this.cart = { ...this.cart, [item.id]: { ...item, qty: item.qty - 1 } }
      }
    },
  },
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;1,500&family=DM+Sans:wght@300;400;500&display=swap');

/* ─── Reset & Base ─── */
* { box-sizing: border-box; margin: 0; padding: 0; }

.menu-page {
  min-height: 100vh;
  background: #0f0e0c;
  color: #f0ebe3;
  font-family: 'DM Sans', sans-serif;
}

/* ─── Hero ─── */
.hero {
  position: relative;
  height: 320px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 80% 60% at 50% 120%, rgba(212, 130, 60, 0.35) 0%, transparent 70%),
    radial-gradient(ellipse 60% 40% at 20% 20%, rgba(180, 80, 40, 0.2) 0%, transparent 60%),
    #0f0e0c;
}

.hero-bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.015'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/svg%3E");
}

.hero-content {
  position: relative;
  text-align: center;
}

.tagline {
  display: block;
  font-size: 11px;
  letter-spacing: 4px;
  color: #d4823c;
  text-transform: uppercase;
  margin-bottom: 14px;
  font-weight: 500;
}

.restaurant-name {
  font-family: 'Playfair Display', serif;
  font-size: clamp(48px, 8vw, 80px);
  font-weight: 700;
  color: #f5ede0;
  line-height: 1;
  letter-spacing: -1px;
}

.hero-subtitle {
  font-size: 14px;
  color: #8a7f72;
  margin-top: 10px;
  font-style: italic;
  font-family: 'Playfair Display', serif;
}

/* ─── Category Nav ─── */
.category-nav {
  display: flex;
  gap: 10px;
  padding: 24px 32px;
  overflow-x: auto;
  border-bottom: 1px solid rgba(255,255,255,0.06);
  scrollbar-width: none;
}
.category-nav::-webkit-scrollbar { display: none; }

.cat-btn {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 10px 20px;
  border-radius: 100px;
  border: 1px solid rgba(255,255,255,0.1);
  background: transparent;
  color: #8a7f72;
  font-family: 'DM Sans', sans-serif;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.22s ease;
}
.cat-btn:hover {
  border-color: rgba(212,130,60,0.4);
  color: #d4823c;
}
.cat-btn.active {
  background: #d4823c;
  border-color: #d4823c;
  color: #fff;
  font-weight: 600;
}
.cat-icon { font-size: 15px; }

/* ─── Menu Section ─── */
.menu-section { padding: 40px 32px 120px; }

.section-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 36px;
}
.section-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(to right, transparent, rgba(212,130,60,0.3), transparent);
}
.section-title {
  font-family: 'Playfair Display', serif;
  font-size: 22px;
  font-weight: 500;
  color: #d4823c;
  white-space: nowrap;
}

/* ─── Food Grid ─── */
.food-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.food-card {
  background: #1a1714;
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 18px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  position: relative;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
  animation: fadeUp 0.45s ease both;
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
}

.food-card:hover {
  transform: translateY(-4px);
  border-color: rgba(212,130,60,0.3);
  box-shadow: 0 12px 40px rgba(0,0,0,0.35);
}

.card-badge {
  position: absolute;
  top: 14px;
  right: 14px;
  background: #d4823c;
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  padding: 4px 10px;
  border-radius: 100px;
  z-index: 1;
}

.card-emoji {
  font-size: 56px;
  text-align: center;
  padding: 28px 20px 12px;
  line-height: 1;
  background: radial-gradient(ellipse at center bottom, rgba(212,130,60,0.08), transparent 70%);
}

.card-body {
  padding: 0 20px 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.card-top { flex: 1; }

.food-name {
  font-family: 'Playfair Display', serif;
  font-size: 18px;
  font-weight: 500;
  color: #f0ebe3;
  margin-bottom: 8px;
  line-height: 1.3;
}

.food-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 8px;
}

.food-tag {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.5px;
  padding: 3px 8px;
  border-radius: 4px;
  background: rgba(212,130,60,0.12);
  color: #d4823c;
  border: 1px solid rgba(212,130,60,0.2);
}

.food-desc {
  font-size: 12.5px;
  color: #6b6259;
  line-height: 1.6;
  margin-bottom: 18px;
}

.card-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
}

.price-block {
  display: flex;
  align-items: baseline;
  gap: 1px;
}
.currency {
  font-size: 13px;
  color: #d4823c;
  font-weight: 600;
}
.price {
  font-size: 24px;
  font-weight: 700;
  color: #f0ebe3;
  font-family: 'Playfair Display', serif;
}

.add-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 18px;
  border-radius: 100px;
  border: 1.5px solid #d4823c;
  background: transparent;
  color: #d4823c;
  font-family: 'DM Sans', sans-serif;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}
.add-btn:hover, .add-btn.added {
  background: #d4823c;
  color: #fff;
}
.add-btn.added { border-color: #d4823c; }
.add-btn span { display: flex; align-items: center; gap: 5px; }

/* ─── Cart FAB ─── */
.cart-fab {
  position: fixed;
  bottom: 28px;
  left: 50%;
  transform: translateX(-50%);
  background: #d4823c;
  color: #fff;
  padding: 14px 28px;
  border-radius: 100px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 8px 32px rgba(212,130,60,0.5);
  z-index: 100;
  animation: popIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  white-space: nowrap;
}
@keyframes popIn {
  from { transform: translateX(-50%) scale(0.8); opacity: 0; }
  to   { transform: translateX(-50%) scale(1);   opacity: 1; }
}
.cart-count {
  background: rgba(0,0,0,0.2);
  border-radius: 100px;
  padding: 2px 9px;
  font-size: 12px;
}

/* ─── Cart Drawer ─── */
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.6);
  z-index: 199;
}
.cart-drawer {
  position: fixed;
  bottom: 0;
  left: 0; right: 0;
  background: #1a1714;
  border-top: 1px solid rgba(255,255,255,0.08);
  border-radius: 24px 24px 0 0;
  padding: 24px;
  z-index: 200;
  max-height: 70vh;
  overflow-y: auto;
}
.slide-up-enter-active, .slide-up-leave-active {
  transition: transform 0.32s cubic-bezier(0.32, 0.72, 0, 1);
}
.slide-up-enter-from, .slide-up-leave-to {
  transform: translateY(100%);
}

.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}
.drawer-header h3 {
  font-family: 'Playfair Display', serif;
  font-size: 20px;
  color: #f0ebe3;
}
.close-btn {
  background: rgba(255,255,255,0.08);
  border: none;
  color: #8a7f72;
  width: 32px; height: 32px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 13px;
  display: grid; place-items: center;
}

.drawer-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}
.item-emoji { font-size: 28px; }
.item-info { flex: 1; }
.item-name { display: block; font-size: 14px; font-weight: 500; color: #f0ebe3; }
.item-price { font-size: 13px; color: #d4823c; }
.item-qty {
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(255,255,255,0.06);
  border-radius: 100px;
  padding: 4px 12px;
}
.item-qty button {
  background: none; border: none; color: #d4823c;
  font-size: 18px; cursor: pointer; line-height: 1;
}
.item-qty span { font-size: 14px; font-weight: 600; color: #f0ebe3; min-width: 16px; text-align: center; }

.drawer-footer { margin-top: 20px; }
.total-row {
  display: flex;
  justify-content: space-between;
  font-size: 15px;
  font-weight: 500;
  color: #8a7f72;
  margin-bottom: 16px;
}
.total-price { font-size: 22px; font-weight: 700; color: #f0ebe3; font-family: 'Playfair Display', serif; }
.checkout-btn {
  width: 100%;
  padding: 16px;
  background: #d4823c;
  color: #fff;
  border: none;
  border-radius: 14px;
  font-family: 'DM Sans', sans-serif;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s;
}
.checkout-btn:hover { background: #c07232; }

/* ─── Responsive ─── */
@media (max-width: 600px) {
  .menu-section { padding: 28px 16px 120px; }
  .category-nav { padding: 16px; }
  .food-grid { grid-template-columns: 1fr; }
}
</style>