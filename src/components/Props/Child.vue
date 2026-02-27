<template>
  <div>
    <h1>{{ id }}</h1>
    <h1>{{ name }}</h1>
    <h1>{{ gender }}</h1>
  </div>
</template>

<script setup>
// Opion 1
    defineProps({
        id:String,
        name:String,
        gender:String, 
    })
</script>
