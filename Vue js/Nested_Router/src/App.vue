<template>
    <div>
       <nav>
          <router-link to="/">Home Page</router-link>
          <router-link to="/admin">Admin Dashboard</router-link>
       </nav>
       <main>
         <router-view/>
       </main>
    </div>
</template>

<script setup>
  import HomePage from './components/View/HomePage.vue';
</script>
