import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import {useMoviesStore} from './../stores/moviesStore.js'

const URL = 'https://api.themoviedb.org/3/search/movie?query=';
const API_KEY = 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmYTE5MDYwZTcyMDZjZGU2NDY5NmU5M2U2OWFhNDU2ZSIsIm5iZiI6MTc5NjkwMDk1Ni4zNTgsInN1YiI6IjZiMWE4ODVjM2ZjOGJhODBmN2RjMmY0YiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.4qeikhXpEVfgotLsk_l6a6opImh_fxcRT1Q8NPVOx7o';

export const useSearchMoviesStore = defineStore('search', () => {
	const moviesStore = useMoviesStore();
	const movies = ref([]);
	const isLoading = ref(false);

	const loadMovies = async (searchQuery) => {

		isLoading.value = true;
		let response = await fetch(`${URL}${searchQuery}`, {
			method: 'GET',
			headers: {
				accept: 'application/json',
				Authorization: API_KEY
			}
		});

      if (response.ok) { // если HTTP-статус в диапазоне 200-299
        // получаем тело ответа (см. про этот метод ниже)
      	console.log('OK')
      	let json = await response.json();
      	console.log(json)
      	movies.value = json.results;
      	isLoading.value = false;
      } else {
      	console.log('error')
      	alert("Ошибка HTTP: " + response.status);
      }
  }
  const addToFavorites = (movie) => {
  	moviesStore.movies.unshift({...movie, isWatched: false});
  } 

  return{
  	movies,
  	loadMovies,
  	isLoading,
  	addToFavorites
  }
});