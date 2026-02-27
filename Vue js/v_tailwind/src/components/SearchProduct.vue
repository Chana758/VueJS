<template>
    <nav class="w-full h-30 bg-yellow-800 text-white text-center text-3xl pt-10">Navnar</nav>
      <!-- Search -->
    <div class="flex items-center justify-center h-[100px] mt-5 py-6">
        <input type="text" class="w-[50%] h-full px-10 border-1 outline-0 shadow rounded-md " placeholder="Enter for search" v-model="search">
    </div>
    <!-- Main Cards Container -->
    <div class="w-full flex flex-wrap justify-center gap-6 py-10 bg-gray-100">
  
        <!-- Card 1 -->
        <div  v-for="p in SearchProduct"
                :key="p.id"
                class="w-full md:w-[48%] lg:w-[23%] bg-white rounded-md shadow h-[400px] shadow-black/5 overflow-hidden hover:shadow-md transition-shadow duration-300">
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
                    if(!search.value) return AllProduct;
                    return AllProduct.filter((p)=>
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
const productsSkincare = [
  {
    id: 1,
    imageUrl: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800",
    title: "Vitamin C Serum",
    description: "Brightening serum with powerful antioxidants for radiant skin."
  },
  {
    id: 2,
    imageUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800",
    title: "Hydrating Face Cream",
    description: "Intensive moisture cream with hyaluronic acid for all-day hydration."
  },
  {
    id: 3,
    imageUrl: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800",
    title: "Retinol Night Treatment",
    description: "Anti-aging overnight treatment reducing fine lines and wrinkles."
  },
  {
    id: 4,
    imageUrl: "https://images.unsplash.com/photo-1570554886111-e80fcca6a029?w=800",
    title: "Gentle Foam Cleanser",
    description: "pH-balanced cleanser removing impurities without stripping skin."
  },
  {
    id: 5,
    imageUrl: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800",
    title: "Exfoliating Toner",
    description: "AHA/BHA toner gently exfoliating for smoother complexion."
  },
  {
    id: 6,
    imageUrl: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800",
    title: "SPF 50 Sunscreen",
    description: "Broad-spectrum UV protection with lightweight non-greasy formula."
  },
  {
    id: 7,
    imageUrl: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800",
    title: "Eye Cream Revitalizer",
    description: "Targeted treatment reducing dark circles and puffiness."
  },
  {
    id: 8,
    imageUrl: "https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=800",
    title: "Clay Face Mask",
    description: "Detoxifying mask drawing out impurities and minimizing pores."
  }
];

const productsMovie = [
  {
    id: 1,
    imageUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800",
    title: "Cosmic Odyssey",
    description: "Epic space adventure exploring the mysteries of distant galaxies."
  },
  {
    id: 2,
    imageUrl: "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=800",
    title: "Midnight Detective",
    description: "Gripping noir thriller unraveling secrets in city's dark underbelly."
  },
  {
    id: 3,
    imageUrl: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800",
    title: "Summer Romance",
    description: "Heartwarming love story set on beautiful Mediterranean coast."
  },
  {
    id: 4,
    imageUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800",
    title: "Action Force Alpha",
    description: "High-octane action blockbuster with explosive stunts and chases."
  },
  {
    id: 5,
    imageUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800",
    title: "Haunted Manor",
    description: "Spine-chilling horror set in abandoned Victorian estate."
  },
  {
    id: 6,
    imageUrl: "https://images.unsplash.com/photo-1574267432644-f610f5e18edc?w=800",
    title: "Laugh Factory",
    description: "Side-splitting comedy following misadventures of quirky family."
  },
  {
    id: 7,
    imageUrl: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=800",
    title: "Dragon's Kingdom",
    description: "Fantasy epic featuring mythical creatures and legendary heroes."
  },
  {
    id: 8,
    imageUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800",
    title: "Documentary: Ocean Life",
    description: "Stunning underwater documentary revealing ocean's hidden wonders."
  }
];
const AllProduct=[
    ... carProducts,
    ...productsSkincare,
    ...productsMovie,
]
</script>

