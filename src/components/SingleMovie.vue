<script setup>
  import {useMoviesStore} from './../stores/moviesStore.js'
  import { useSearchMoviesStore } from './../stores/searchStore.js'
  const IMG_URL = 'https://image.tmdb.org/t/p/w300';

  const props = defineProps({
    movie: {
      type: Object,
      required: true,
      default: () => {}
    },
    isSearch: {
      type: Boolean,
      default: false
    }
  })
  
  const searchMovieStore = useSearchMoviesStore();
  const moviesStore = useMoviesStore();
</script>


<template>
  <div class="movie">
    <figure class="movie__pict">
      <img :src="`${IMG_URL}${movie.poster_path}`" :alt="movie.original_title" class="movie__img">
    </figure>
    <div class="movie__body">
      <h2 class="movie__title">{{movie.original_title}}</h2>
      <time class="movie__release" :datetime="movie.release_date">{{movie.release_date}}</time>
      <div class="movie__overview">
        <p>{{movie.overview}}</p>
      </div>
      <figure>
        <img :src="`${IMG_URL}${movie.backdrop_path}`" :alt="`${movie.original_title} - poster`">
      </figure>
      <div class="movie__btns">
        <button v-if="!isSearch" v-text="movie.isWatched?'Просмотрено':'Не просмотрено'"
          @click="moviesStore.toggleMovieWatched(movie.id)"></button>
        <button v-if="!isSearch" @click="moviesStore.removeMovie(movie.id)">delete</button>
        <button v-else
          @click="searchMovieStore.addToFavorites(movie)">Add to Favorites</button>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
  // @use '@/assets/scss/_mixins.scss' as * ;
  .movie{
    padding: 32px;
    display: flex;
    align-items: flex-start;
    gap: 30px;
    overflow: hidden;
    
    .movie__pict{
      flex: 0 0 200px;
      aspect-ratio: 1;
      border-radius: 50%;
      overflow: hidden;
    }
  }
  .movie__img{
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .movie__body{
    max-width: 100%;
  }
  .movie__overview{
      @include dots-family;
    overflow: hidden;
    font-size: 20px;
    p{

      @include dots-family;
    }
  }
</style>
