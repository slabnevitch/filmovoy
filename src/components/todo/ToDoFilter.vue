<script setup>
	import {watch, toRef} from 'vue'
	const model = defineModel();
	console.log(toRef(model.value))
	function clear(){
		model.value="";
	}
	
</script>

<template>
	<div class="todo__search-form">
		<input
			v-model="model"
			type="text" name="name" class="todo__input" placeholder="Type here your to-do item">
		<button 
			@click="clear"
			class="todo__search-btn button-clear"><i class="fa-solid fa-x"></i></button>
	</div>
</template>
<style lang="css" scoped>
	.todo__search-form {
		padding: 5px;
		display: grid;
		grid-template-columns: 1fr 32px;
		background-color: #F1F1F1;
	}
	.todo__input {
		height: 40px;
		font-size: 20px;
	}
	.todo__search-btn{
		aspect-ratio: 1;
		@include but-null();
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
	}
	.button-clear {
		background-color: #A1A1A1;
		color: #000;
	}
</style>