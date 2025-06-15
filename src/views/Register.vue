<template>
    <div>
      <h1>Register</h1>
      <input v-model="name" placeholder="Name" />
      <input v-model="email" placeholder="Email" />
      <input v-model="password" type="password" placeholder="Password" />
      <button @click="register">Register</button>
    </div>
  </template>
  
  <script>
  export default {
    name: 'RegisterPage',
    data() {
      return {
        name: '',
        email: '',
        password: ''
      };
    },
    methods: {
      register() {
        if (this.name && this.email && this.password) {
          alert('Registered successfully!');
          this.$router.push('/login');
        } else {
          alert('Please fill all fields');
        }
      }
    }
  };
  </script>
  