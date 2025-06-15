<template>
    <div>
      <h2>Admin Dashboard</h2>
      <p>Manage your dishes here.</p>
    </div>
  </template>
  
  <script>
  export default {
    created() {
      if (!localStorage.getItem('auth')) {
        this.$router.push('/login');
      }
    }
  };
  </script>
  