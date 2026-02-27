<template>
  <div v-for="product in data" :key="product.id">
    <img :src="product.image" :alt="product.title" class="w-40 h-40 object-contain" />
    <h3>{{ product.title }}</h3>
    <p>\${{ product.price }}</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const data = ref([])

onMounted(async () => {
  try {
    const response = await fetch("https://fakestoreapi.com/products")
    const getData = await response.json()
    data.value = getData
    console.log(data.value)
  } catch (error) {
    console.error("Error fetching data:", error)
  }
})
</script>
