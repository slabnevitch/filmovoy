<script setup>
	import {ref, computed, inject, provide} from 'vue';
	import { useRoute, useRouter } from "vue-router"
	import todoService from '@/services/todo';
	import ToDoSummary from '@/components/todo/ToDoSummary.vue';
	import ToDoFilter from '@/components/todo/ToDoFilter.vue';
	import ToDoItemForm from '@/components/todo/ToDoItemForm.vue';
	import MainHeader from "@/components/todo/headers/MainHeader.vue"
	import ToDoList from '@/components/todo/ToDoList.vue';

	const $props = defineProps({
		id: {
			type: String,
			default: ''
		}	
	});
	console.log($props.id)
	const $modals = inject("$modals");
	const filter = ref('');//строка поиска по названию
	const emptyItem = ref(todoService.getDefault());//создаем реактивный пустой шаблон айтема
	const todoList = ref([]);
	
	const modalToClose = ref(false);

	function updateCloseModal() {
	modalToClose.value = true;
	}

	provide('location', {
		modalToClose,
		updateCloseModal
	});

	function showModal(new_item = true, item = {}) {
		if (new_item) {
			console.log('IF')
        // Prepare a new item
			emptyItem.value = todoService.getDefault();
			emptyItem.value.projectId = $props.id;
		} else {
        // Make a copy of the item for editing
			emptyItem.value = todoService.makeCopy(item);
		}

    // Open the modal
		$modals.show("newEditItem").then(() => {
			if (new_item) {
            // Add to the list
				todoList.value.push(emptyItem.value)
			} else {
            // Replace item
				let index = getIndex(item);
				if (index >= 0) {
					todoList.value[index] = emptyItem.value
				} else {
					alert("Error updating the item")
				}
			}
		}, () => {
        // Handle cancellation, in this case, just ignore.
		})
	}

	function deleteItem(item) {
		console.log(item)
	    $modals.show("deleteItem").then(() => {
	        let index = getIndex(item);
	        if (index >= 0) {
	           todoList.value.splice(index, 1)
	        }
	    }, () => { })
	}

	function getIndex(item) {
	    let index = todoList.value.findIndex(it => {
	        return it.id == item.id
	    })
	    if (index == -1) {
	        return false
	    } else {
	        return index
	    }
	}

	function toggleStatus(item){
	    item.status=todoService.toggleStatus(item.status)
	}

	// const todoText = ref('');
	// const todoList = ref([]);
	// const pending = computed(() => todoList.value.filter(item => !item.checked));
	// const done = computed(() => todoList.value.filter(item => item.checked));

	// const clearTodoText = () => todoText.value = '';
	
	// function addToDo(){
	// 	console.log('addToDo');
		
	// 	if(todoText.value && todoText.value !== ''){
	// 		todoList.value.push({
	// 			id: new Date().valueOf(),
	// 			text: todoText.value,
	// 			checked: false
	// 		});

	// 		clearTodoText();
	// 	} 
	// }
</script>

<template>
	<div class="todo">
      <main-header
		:projectId="id"
	  	:projectName="todoService.loadProjects().find(proj => proj.id.toString() === id).name "></main-header>
	   <!-- <div style="background-color: #fff;">
		   <code style="background-color: #fff;">{{ todoList }}</code>

	   </div> -->
	   
      <div class="todo__body">
			<to-do-summary
				:items="todoList"></to-do-summary>
			<to-do-filter v-model="filter"></to-do-filter>
			<!-- <div>{{ todoList }}</div> -->
			<to-do-list
				:todos="todoList.filter(todo => todo.projectId === id)"
				:filter
				@toggle="toggleStatus"
				@delete="deleteItem"
				@edit="showModal(false, $event)"
				>
				<button class="btn-new-item" @click="showModal(true)">New item</button>
			</to-do-list>
			<!-- Modals -->
			<Modal name="newEditItem" title="To Do Item" :modalToClose @updateModalToClose="modalToClose = false">
				<to-do-item-form v-model="emptyItem"></to-do-item-form>
			</Modal>
			
			<Modal name="deleteItem" title="Delete Item">
				<!-- <to-do-item-form v-model="emptyItem"></to-do-item-form> -->
			</Modal>

	
			<!-- <div class="todo__list list-todo">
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
			</div>-->
		</div>
    </div>
		
</template>



<style lang="scss" scoped>
	.todo {
		height: 100%;
		display: grid;
		grid-template-rows: auto 1fr;
    align-content: center;
		background-color: #607D8B;
	}
	
	// .todo__wrap {
		// 	max-width: 500px;
		// 	margin-inline: auto;
		// }
	.todo__body {
			width: 100%;

		margin-inline: auto;
		border: 1px solid #97A4AA;
		background-color: lightgray;
	}
	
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
	.btn-new-item{
		@include but-null;
		padding: 10px;
		font-size: 20px;
    background-color: $accent;
    color: #fff;
}
</style>
