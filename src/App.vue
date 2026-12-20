<script setup>
import Favorites from './components/Favorites.vue'
import Search from './components/Search.vue'
import Sneakers from '@/components/Sneakers.vue'
import ToDos from "@/components/todo/ToDos.vue"

import {ref, shallowRef,  provide, inject } from 'vue'

const data = ref({name: 'Skotnik', lastname: 'bredov'})

provide("provision_key_name", data)

const $modals = inject("$modals");

$modals.show("myModal").then(() => {
       // Модал принят.
}, () => {
       //Модал отменен.
})

// const tabs = {
//   favorites: Favorites,
//   search: Search,
//   sneakers: Sneakers
// }
// const currentTab=shallowRef(tabs.favorites);

</script>

<template>
    <Modal name="myModal" title="Пример модального компонента">
         Здесь есть важное содержание
  </Modal>

    <!-- <i class="fa-brands fa-vuejs"></i> -->
    <to-dos></to-dos> 
    <h2>parent componetnt</h2>
    <div>{{data}}</div>
    <!-- <h1>My favorites movies</h1>
    <div>
      <button @click="currentTab=tabs.favorites">Favorites</button>
      <button @click="currentTab=tabs.search">Search</button>  
      <button @click="currentTab=tabs.sneakers">Sneakers</button>  
    </div> -->
    
    <!-- <component :is="currentTab" /> -->


</template>

<style lang="scss">
  .movies__list{
   display: grid;
   gap: 30px;
   margin-bottom: 40px;
  }
</style>
