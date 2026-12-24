import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
// import { useLocalStorage } from '@vueuse/core'

export const useMoviesStore = defineStore('movies', () => {
  const movies = ref([]);

  const storage = localStorage.getItem('favorites-movies');
  if(storage){
    console.log(storage)

    movies.value = JSON.parse(storage);
  }
  // else{
  //   storage = useLocalStorage('favorites-movies', movies.value);
  // }

  watch(movies, (changedValue) => {
    console.log('watcher')
    localStorage.setItem('favorites-movies', JSON.stringify(changedValue));
  }, {deep: true});

  const loading = ref(false);
  const getMovies = computed(() => movies.value);
  const getWatchedMovies = computed(() => movies.value.filter((movie) => movie.isWatched));
  const toggleMovieWatched = (id) => {
    const ind = movies.value.findIndex((movie) => movie.id === id);
    movies.value[ind].isWatched = !movies.value[ind].isWatched;
  }
  const removeMovie = (id) => {
    movies.value = movies.value.filter((movie) => movie.id != id);
  }
  

  return { movies, loading,
    getMovies,
    getWatchedMovies,
    toggleMovieWatched,
    removeMovie }
})
