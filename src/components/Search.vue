<script setup>
  import { useSearchMoviesStore } from './../stores/searchStore.js'
  import {ref} from 'vue'
  import { storeToRefs } from 'pinia'
  import SingleMovie from './SingleMovie.vue'

  const serchStore = useSearchMoviesStore();
  const {movies, isLoading} = storeToRefs(serchStore);
  const serchQuery = ref('');
 </script>

<template>
  <h1>Search</h1>
  <form @submit.prevent="serchStore.loadMovies(searchQuery)">
    <input type="text" v-model="searchQuery" placeholder="Enter film name">
    <button type="submit">Search</button>
  </form>
  <hr>
  <div class="preloader" v-if="isLoading">Loading...</div>
  <div class="movies__list">
      <single-movie v-for="movie in movies" :movie :key="movie.id" :isSearch="true"></single-movie>
    </div>
</template>
<style>
  .preloader{
    font-size: 24px;
    font-weight: bold;
    color: greenyellow;
  }
</style>