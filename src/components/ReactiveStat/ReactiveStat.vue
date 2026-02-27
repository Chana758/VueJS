<template>
    <div>
        <h1>Show By Ref():</h1>
        <ul>
            <li v-for="(item) in ArrayRef " :key="item">{{ item }}</li>
        </ul>
        <h1>Show By Reactive():</h1>
        <ul>
            <li v-for="(items) in ArrayReactive " :key="items">{{ items }}</li>
        </ul>

        <h1>Show object by ref():</h1>
        <h1>Name: {{ ObjRef.name }}</h1>
        <h1>Gender:{{ ObjRef.gender }}</h1>

        <h1>Show object by Rective():</h1>
        <h1>Name: {{ ObjReactive.name }}</h1>
        <h1>Gender:{{ ObjReactive.gender }}</h1>
    </div>
</template>

<script setup>
import {reactive, ref} from 'vue'
    //Declare By ref() 
    const ArrayRef = ref(["Channa","Raksmey","Vyza"]);

    // Declare By Reactive
    const ArrayReactive=reactive(["nak","sou","Sovan"]);

    // object bt ref()
    const ObjRef =ref({
        name: "Thiv",
        gender:"Male",
    })

    // ObjReactive()
    const ObjReactive= reactive({
        name:"Dara",
        gender:"Femals",
    })
</script>
