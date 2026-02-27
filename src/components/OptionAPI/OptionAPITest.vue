<template>
<h1>Nmae: {{ name }}</h1>
<h1>Age: {{ age }}</h1>
<h1>Status: {{ status }}</h1>
<h1>AgePlusTen{{ agePlusTen }}</h1>
<button @click="counAge">CountAge</button>
</template>

<script>
export default {
    data(){
        return{
            name:"Channa",
            age:20,
            status:" ",
        }
    },
    methods:{
        counAge(){
            this.age++;
        }
    },
    computed:{
        agePlusTen(){
            return this.age + 10;
        }
    },
    watch:{
        age(NewAge){
            if(NewAge<8){
                this.status="ក្មេងតូច";
            }else if(NewAge>=18 && NewAge<60){
                this.status="ពេញវ័យ";
            }else{
                this.status="ទៅវត្តហើយ";
            }
        }
    },
    created(){
        this.status= this.age>18 ? "ពេញវ័យ":"kun kmeng" ;
    }
}
</script>

<style>

</style>