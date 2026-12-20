<script setup>
  import SingleMovie from './SingleMovie.vue'
  import { storeToRefs } from 'pinia'
  import {useMoviesStore} from './../stores/moviesStore.js'

  const moviesStore = useMoviesStore();
  const { movies, loading, getMovies, getWatchedMovies } = storeToRefs(moviesStore);
</script>

<template>
    <h1 class="green">Favorites</h1>
    <h4>Просмотрено: {{getWatchedMovies.length}}</h4>
    <div class="movies__list">
      <single-movie v-for="movie in getWatchedMovies" :movie :key="movie.id"></single-movie>
    </div>
    <hr>
    <h4>Всего фильмов: {{getMovies.length}}</h4>
    <div class="movies__list">
      <single-movie v-for="movie in getMovies" :movie :key="movie.id"></single-movie>
    </div>
</template>

<style scoped>
h1 {
  font-weight: 500;
  font-size: 2.6rem;
  position: relative;
  top: -10px;
}

h3 {
  font-size: 1.2rem;
}

</style>
