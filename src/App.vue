<template>
  <div id="app">
    <AppNavbar />
    <router-view /> <!-- ✅ THIS is required to show page content -->
  </div>
</template>

<script>
import AppNavbar from './components/Navbar.vue';

export default {
  name: 'App',
  components: {
    AppNavbar
  }
};
</script>

<style>
/* Your styling */
</style>
