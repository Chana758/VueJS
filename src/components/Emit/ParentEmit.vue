<template>
    <h1>Hello is Parent</h1>
  <ChildEmit @SayHello="getData"/>
</template>

<script setup>
    import ChildEmit from './ChildEmit.vue';
    function getData(name){
        alert(name);
    }
</script>

