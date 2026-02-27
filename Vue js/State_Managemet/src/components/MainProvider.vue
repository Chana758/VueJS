<template>
    <div :class="theme">
        <div>
            <Header/>
            <Profile/>
        </div>

    </div>
  
</template>

<script setup>
import { provide, ref } from 'vue';
import Profile from './Profile.vue';
import Header from './Header.vue';

    const theme=ref('light');
    const users=ref({name:"ហ៊ុក វ៉ាន់ធីវ", role:"Teacher"});

    function toggleTheme(){
        theme.value=theme.value=="light"?"dark":"light";
    }
    provide("theme",theme)
    provide("users",users)
    provide("toggleTheme",toggleTheme)
</script>

<style>
.dark{
    background-color: black;
    color: white;
}
.light{
    background-color: white;
    color: black;
}

</style>