<template>
  <button @click="sendemit">Send Data To Parent</button>
</template>

<script setup>
    // step 1 create event emit function
    const emit=defineEmits(['SayHello']);
    const name = 'Send data to you from child';
    function sendemit(){
        emit('SayHello', name);
    }
</script>

