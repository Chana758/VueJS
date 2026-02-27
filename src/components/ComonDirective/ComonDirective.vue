<template>
    <h1>Image</h1>
    <img width="300px" v-bind:src="imageUrl" alt="">
    <img width="300px" v-bind:src="imageUrl" alt="">

    <h1>v-model</h1>
    <input v-model="text" type="text">
    <h1>V-model: {{ text }}</h1>

    <h1 v-if="islogin">Wellcome to Admin</h1>
    <h1 v-else>Welcome to user</h1>

    <ul>
        <li v-for="item in arr " :key="item">{{ item }}</li>
    </ul>

    <button v-on:click="change">ChangeImage</button>
    <button @click="change">ChangeImage</button>
</template>

<script setup>
import { ref, Text } from 'vue';

    const imageUrl="https://i.pinimg.com/736x/6a/b8/1c/6ab81c449e1b4c129e958cd48366f87a.jpg";
    const text=ref("");

    const islogin=ref(false);

    let arr=["Vannda","Yuhai","Goofy"];

    function change(){
        alert("Hello");
    }
</script>
<style>
img{
    margin: 20px;
}
</style>
