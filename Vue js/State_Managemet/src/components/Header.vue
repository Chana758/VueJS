<template>
    <header>
        <h1>This Is Header Pages</h1>
        <p>Cuurent Theme: {{ theme }}</p>
        <button @click="toggleTheme">toggleTheme</button>
    </header>
  
</template>

<script setup>
import { inject } from 'vue';

    const theme=inject("them");
    const toggleTheme=inject("toggleTheme");
</script>

<style>

</style>