<template>
    <div>
        <h1>users Profile</h1>
        <h1>ឈ្មោះ​ ៖ {{ profile.name }}</h1>
        <h1> មុខតំណែង​ ៖ {{ profile.role }}</h1>
    </div>
</template>

<script setup>
import { inject } from 'vue';

    const profile=inject("users");
</script>

<style>

</style>