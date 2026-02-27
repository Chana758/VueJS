<template>
  <h1>Learn Vue with Thiv</h1>
  <h1>Count:{{ count }}</h1>
  <h1>Double Count: {{ doublecount }}</h1>
  <button @click="increment">+</button>
  <button @click="descrement">-</button>

</template>

<script>
export default {
  data(){
    return{
      count : 0,
    }
  },
  methods:{
    increment(){
      this.count++;
    },
    descrement(){
      this.count--;
    }
  },
  computed:{
    doublecount(){
      return this.count * 2;
    }
  },
  watch:{
    count(Newval,oldval){
      alert(`change count from ${oldval} to Newvalue ${Newval}`);
    }
  },
  created(){
    alert("Components is render");
  }
}
</script>

<style>

</style>