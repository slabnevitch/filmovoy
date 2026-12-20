<template>
	<div class="todo">
		<!-- <h1>todos</h1>
		<div>{{todoList}}</div>
		<div>{{todoText}}</div> -->

		<div class="todo__wrap">
			<div class="todo__header">
				<i class="todo__logo fa-solid fa-clipboard-list"></i>
				<h2>To-do list</h2>
			</div>
			<div class="todo__body">
				<div class="todo__search-form">
					<input
						v-model="todoText"
						@keyup.enter="addToDo"
						type="text" name="name" class="todo__input" placeholder="Type here your to-do item">
					<button 
						@click="clearTodoText"
						class="todo__search-btn button-clear"><i class="fa-solid fa-x"></i></button>
					<button 
						@click="addToDo"
						class="todo__search-btn button-add"><i class="fa-sharp fa-solid fa-plus"></i></button>
				</div>
				<div class="todo__list list-todo">
					<div class="list-todo__chapter">
						<div class="list-todo__header">Pending ({{pending.length}})</div>
						<ul class="list-todo__list">
							<li v-for="item in pending"
								:key="item.id"
								class="list-todo__item">
									<input v-model="item.checked"
										type="checkbox" name="checkitem" class="list-todo__check">
									<div class="list-todo__name">{{item.text}}</div>
							</li>
							<li v-if="pending.length == 0" class="list-todo__item">
								<h4>No tasks pending</h4>
							</li>
						</ul>
					</div>

					<div class="list-todo__chapter">
						<div class="list-todo__header">Completed ({{done.length}})</div>
						<ul class="list-todo__list">
							<li v-for="item in done"
								:key="item.id"
								class="list-todo__item">
								<input v-model="item.checked"
									type="checkbox" name="checkitem" class="list-todo__check">
								<div class="list-todo__name">{{item.text}}</div>
							</li>
							<li v-if="done.length == 0" class="list-todo__item">
								<h4>No tasks done</h4>
							</li>
						</ul>
					</div>
				</div>
			</div>
			
		</div>
	</div>
</template>

<script setup>
	import {ref, computed} from 'vue';

	const todoText = ref('');
	const todoList = ref([]);
	const pending = computed(() => todoList.value.filter(item => !item.checked));
	const done = computed(() => todoList.value.filter(item => item.checked));

	const clearTodoText = () => todoText.value = '';
	
	function addToDo(){
		console.log('addToDo');
		
		if(todoText.value && todoText.value !== ''){
			todoList.value.push({
				id: new Date().valueOf(),
				text: todoText.value,
				checked: false
			});

			clearTodoText();
		} 
	}
</script>

<style lang="scss" scoped>
	.todo {
		height: 100%;
		display: grid;
		place-items: center;
		background-color: #607D8B;
	}
	.todo__wrap {
		width: 100%;
		max-width: 500px;
		margin-inline: auto;
	}
	.todo__header {
		padding: 15px;
		display: flex;
		align-items: center;
		background-color: #000000;
		color: #fff;
		border-bottom: 6px solid #2196F3;

		h2{
			font-size: 40px;
		}
	}
	.todo__logo {
		font-size: 40px;
		flex-shrink: 0;
	}
	.fa-solid {}
	.fa-clipboard-list {}
	.todo__body {
		border: 1px solid #97A4AA;
	}
	.todo__search-form {
		padding: 5px;
		display: grid;
		grid-template-columns: 1fr 32px 32px;
		background-color: #F1F1F1;
	}
	.todo__input {}
	.todo__search-btn{
		aspect-ratio: 1;
		@include but-null();
		display: flex;
		align-items: center;
		justify-content: center;

	}
	.todo__search-btn {}
	.button-clear {
		background-color: #A1A1A1;
		color: #000;
	}
	.button-add {
		background-color: #2196F3;
		color: #fff;
	}
	.fa-x {}
	.fa-sharp {}
	.fa-plus {}
	.todo__list {}
	.list-todo {}
	.list-todo__chapter {}
	.list-todo__header {
		padding: 5px 15px;
		background-color: #2196F3;
		color: #fff;
		font-weight: bold;
	}
	.list-todo__list {
		background-color: #fff;
	}
	.list-todo__item {
		padding: 5px 15px;
		list-style-type: none;
		display: flex;
		align-items: flex-start;
		justify-content: flex-start;
		column-gap: 10px;
		text-align-last: left;
	}
	.list-todo__check{
		width: auto;
	}
	.list-todo__name {

	}
</style>
