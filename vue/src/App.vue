<script setup>
  import MyComponent from './components/mycomponent.vue'
  import Login from './components/login.vue'
</script>

<template>
  <Login />
  <MyComponent :msg="'Hello from App.vue'"/>
</template>

<style scoped></style>
