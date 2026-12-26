<script setup>
import Favorites from './components/Favorites.vue'
import Search from './components/Search.vue'
import Sneakers from '@/components/Sneakers.vue'
// import ToDoProject from "@/components/todo/ToDoProject.vue"
// import MainHeader from "@/components/todo/headers/MainHeader.vue"
import TodoSidebar from "@/components/todo/TodoSidebar.vue"

import {ref, shallowRef,  provide, inject } from 'vue'

const data = ref({name: 'Skotnik', lastname: 'bredov'})

// provide("provision_key_name", data)

// const $modals = inject("$modals");

// $modals.show("myModal").then(() => {
//        // Модал принят.
// }, () => {
//        //Модал отменен.
// })

// const tabs = {
//   favorites: Favorites,
//   search: Search,
//   sneakers: Sneakers
// }
// const currentTab=shallowRef(tabs.favorites);

</script>

<template>
    <div class="todo-app">
      <todo-sidebar></todo-sidebar>
      <main>
        <router-view></router-view>
      </main>
    </div>

    <!-- <i class="fa-brands fa-vuejs"></i> -->

    <!-- <h1>My favorites movies</h1>
    <div>
      <button @click="currentTab=tabs.favorites">Favorites</button>
      <button @click="currentTab=tabs.search">Search</button>  
      <button @click="currentTab=tabs.sneakers">Sneakers</button>  
    </div> -->
    
    <!-- <component :is="currentTab" /> -->


</template>

<style lang="scss">
  .todo-app{
    height: 100%;
    display: grid;
    grid-template-columns: 200px 1fr;
  }
  main{
    
  }
  .movies__list{
   display: grid;
   gap: 30px;
   margin-bottom: 40px;
  }
  .todo {
		height: 100%;
		display: grid;
		grid-template-rows: 50px 1fr;
    align-content: center;
		background-color: #607D8B;
	}
  #app{
    height: 100dvh;
  }
</style>
