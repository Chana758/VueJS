<template>
      <!-- Search -->
    <div class="flex items-center justify-center h-[100px] mt-5 py-6">
        <input type="text" class="w-[50%] h-full px-10 border-1 outline-0 shadow rounded-md " placeholder="Enter for search" v-model="search">
    </div>
    <!-- Main Cards Container -->
    <div class="w-full flex flex-wrap justify-center gap-6 py-10 bg-gray-100">
  
        <!-- Card 1 -->
        <div  v-for="p in SearchProduct"
  :key="p.id"
  class="w-full md:w-[48%] lg:w-[23%] bg-white rounded-md shadow h-[400px] shadow-black overflow-hidden hover:shadow-lg transition-shadow duration-300">
         <!-- img -->
            <div class="w-full h-[60%] bg-gray-200 flex items-center justify-center">
                <img :src="p.imageUrl" alt="Product 1" class="object-cover h-full w-full">
            </div>
            <div class="w-full h[40%] p-2">
                <h2 class="text-2xl ">{{ p.title }}</h2>
                <p class="text-gray-600 mb-4 text-sm">{{ p.description }}</p>
                <button class="w-full bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg transition">
                    Add to cart
                </button>
            </div>
        </div>
    </div>

</template>

<script setup>
import {computed, ref} from "vue";
// make stat or is function stat
const search =ref("");  

const SearchProduct=computed(()=>{
                    if(!search.value) return carProducts;
                    return carProducts.filter((p)=>
                    // p.title===search.value //បង្ហាញបានលុះត្រាតែ​ សសេរអក្សរត្រូវពេញ
                    p.title.toLowerCase().includes(search.value.toLowerCase())
                  
                  )
})

const carProducts = [
  {
    id: 1,
    imageUrl: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800",
    title: "2024 Sports Coupe",
    description: "High-performance luxury sports car with aerodynamic design."
  },
  {
    id: 2,
    imageUrl: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800",
    title: "Electric SUV Pro",
    description: "Modern electric SUV with long range capability."
  },
  {
    id: 3,
    imageUrl: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800",
    title: "Classic Muscle Car",
    description: "Restored vintage muscle car with powerful engine."
  },
  {
    id: 4,
    imageUrl: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800",
    title: "Luxury Sedan Elite",
    description: "Premium executive sedan with handcrafted luxury interior."
  },
  {
    id: 5,
    imageUrl: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800",
    title: "Compact City Car",
    description: "Fuel-efficient urban commuter with smart parking assist."
  },
  {
    id: 6,
    imageUrl: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800",
    title: "Off-Road Adventure 4x4",
    description: "Rugged all-terrain vehicle for extreme outdoor adventures."
  },
  {
    id: 7,
    imageUrl: "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=800",
    title: "Convertible Roadster",
    description: "Open-top roadster delivering pure driving pleasure experience."
  },
  {
    id: 8,
    imageUrl: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800",
    title: "Hybrid Family Wagon",
    description: "Versatile wagon combining gasoline and electric power."
  }
];
</script>
