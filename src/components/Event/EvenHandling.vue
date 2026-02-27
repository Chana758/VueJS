<template>
  <div>
    <h1>Even click</h1>
    <button @click="handling">Click Me</button>

    <h1>Even Input</h1>
    <input type="text" @input="handlingInput">
    <h1>{{ text}}</h1>

    <h1>Even submit</h1>
    <form @submit.prevent="">
        <button type="submit">submit</button>
    </form>

    <h1>Even Change</h1>
    <select @change="handlechange" name=" " id="">
        <option value="Male">Male</option>
        <option value="Female">Female</option>
    </select>
    <h1>Gender: {{ gender }}</h1>

    <h1>Even Keyup</h1>
    <input @keyup.enter="handleEnter" type="text">
  </div>
</template>

<script setup>
import {ref} from 'vue'
    const text=ref("");
    // @Click
    function handling(){
        text.value="Click Me Bro 😂"
    }
    // @Input tase pleam jenh pleam 
    function handlingInput(even){
        text.value=even.target.value;
    }
    // submit
    // function handlesubmit(e){
    //     e.preventDefault();
        
    // }
    // Change
    const gender=ref("");
    function handlechange(e){
        gender.value=e.target.value;
    }

    // Keyup enter
    function handleEnter(e){
        alert(e.target.value);
    }
</script>
