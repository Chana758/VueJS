<template>
    <div>
        <h1>Count: {{ counter.count }}</h1>
        <h1>Product count: {{ counter.name }}</h1>
        <h1>Double count :{{ counter.double }}</h1>
        <button  @click="counter.increment">+</button>
        <button @click="counter.decrement">-</button>

    </div>
</template>

<script setup>
import { useCounterStore } from './Store/Counter';

    const counter = useCounterStore();
</script>

<style>

</style>