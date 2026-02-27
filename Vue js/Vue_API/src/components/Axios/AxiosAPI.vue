<template>
    <div v-for="courses in data" :key="courses.id">
        <h1>{{ courses.id }}</h1>
        <h1>{{ courses.title }}</h1>
        <img :src="courses.thumbnail" alt="">


    </div>
  
</template>

<script setup>
import axios from 'axios';
import { onMounted, ref } from 'vue';
const data =ref([]);

    onMounted(async()=>{
       try {
        const respone=await axios.get("http://192.168.62.7:8000/api/courses");
        data.value=respone.data.data;
       } catch (error) {
            console.log(error);
            
       }
    })
</script>

<style>

</style>