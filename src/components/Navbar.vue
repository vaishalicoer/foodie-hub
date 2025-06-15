<template>
  <nav>
    <button @click="goTo('/')">Home</button>
    <button @click="goTo('/menu')">Menu</button>
    <button @click="goTo('/contact')">Contact</button>
    <button v-if="!isLoggedIn" @click="goTo('/login')">Login</button>
    <button v-if="!isLoggedIn" @click="goTo('/register')">Register</button>
    <button v-if="isLoggedIn" @click="logout">Logout</button>
  </nav>
</template>

<script>
export default {
  name: 'AppNavbar',
  computed: {
    isLoggedIn() {
      return !!localStorage.getItem('auth');
    }
  },
  methods: {
    goTo(path) {
      this.$router.push(path); // ✅ goTo is now correctly defined
    },
    logout() {
      localStorage.removeItem('auth');
      this.$router.push('/');
    }
  }
};
</script>

<style scoped>
nav {
  display: flex;
  gap: 10px;
  padding: 10px;
  background-color: #f4f4f4;
}
button {
  padding: 6px 12px;
  cursor: pointer;
}
</style>
