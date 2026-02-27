<template>
  <div>
    <h1>CompositionAPI</h1>
    <h1>My Name: {{ name }}</h1>
    <h1>age : {{ age }}</h1>
    <h1>Status:{{ status }}</h1>
    <h1>Count Age:{{ CountAge }}</h1>
    <button @click="ChangeName">ChangeName</button>
  </div>
</template>

<script setup>
import {computed, onMounted, ref, watch} from 'vue';
    // const name="Channa";
    const name=ref("Channa");
    const age= ref(20);
    const status=ref("");

    function ChangeName(){
        name.value="ThiDa";
        age.value +=10;
    }
    // Computed property
    const CountAge= computed(()=>age.value*2);
    // watch
    watch(age,(newAge)=>{
        if(newAge<18){
            status.value="ក្មេងតូច";
        }else if(newAge>=18 && newAge<60){
            status.value="ពេញវ័យ"
        }else{
            status.value="ទោវត្តទៅចាស់ហើយ";
        }
    })
    // onMounted
    onMounted(()=>{
        status.value=age<18? "ក្មេងតូច" : "ពេញវ័យ";
    })


</script>

<style>

</style>