<script setup>
	import {ref, toRefs, computed, inject, provide, watch, watchEffect} from 'vue';
	import { useRoute, useRouter } from "vue-router"
	import todoService from '@/services/todo';
	// import useGetProjects from '@/services/getProjects';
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

	// const {projects} = toRefs(useGetProjects());
	// watch(() => projects.value, (newValue) => {
	// 	myProjects.value = projects.value;
	// }, {immediate: true})
	// console.log(projects);
	const $modals = inject("$modals");
	const filter = ref('');//строка поиска по названию
	const emptyItem = ref(todoService.getDefault());//создаем реактивный пустой шаблон айтема
	const projects = ref([]);
	const todoList = ref([]);
	
	const modalToClose = ref(false);

	function updateProjects(){
		projects.value = todoService.loadProjects();
	}

	updateProjects();
	console.log(projects.value);
	watchEffect(() => projects.value, (newValue) => {
		console.log('projects is Changed!')
	})
	const getCurrentProject = computed(() => projects.value.find(proj => proj.id.toString() === $props.id));

	function updateCloseModal() {
	modalToClose.value = true;
	}

	provide('location', {
		modalToClose,
		updateCloseModal
	});

	function showModal(new_item = true, item = {}) {
		if (new_item) {
			
        // Prepare a new item
			emptyItem.value = todoService.getDefault();
			emptyItem.value.projectId = $props.id;
		} else {
        // Make a copy of the item for editing
			emptyItem.value = todoService.makeCopy(item);
			console.log(emptyItem.value );
		}

    // Open the modal
		$modals.show("newEditItem").then(() => {
			if (new_item) {
            // Add to the list
				// todoList.value.push(emptyItem.value);
				todoService.addTodo(emptyItem.value, $props.id)
				updateProjects();
			} else {
            // Replace item
					var currentTodo = getCurrentProject.value.projectTodoList.find(todo => todo.id === item.id);
					getCurrentProject.value.projectTodoList[getIndex(currentTodo, getCurrentProject.value.projectTodoList)] = emptyItem.value;
					todoService.saveProjects(projects.value);
			}
		}, () => {
        // Handle cancellation, in this case, just ignore.
		})
	}

	function deleteItem(item) {
	    $modals.show("deleteItem").then(() => {
			var currentTodo = getCurrentProject.value.projectTodoList.find(todo => todo.id === item.id);
	        let index = getIndex(currentTodo, getCurrentProject.value.projectTodoList);
			getCurrentProject.value.projectTodoList.splice(index, 1);
			todoService.saveProjects(projects.value);
	    }, () => { })
	}

	function getIndex(item, arr) {
	    let index = arr.findIndex(it => {
	        return it.id == item.id
	    })
	    if (index == -1) {
	        return false
	    } else {
	        return index
	    }
	}
	
	// function getIndex(item) {
	//     let index = projects.value.findIndex(it => {
	//         return it.id == item.id
	//     })
	//     if (index == -1) {
	//         return false
	//     } else {
	//         return index
	//     }
	// }

	function toggleStatus(item){
	    item.status=todoService.toggleStatus(item.status);
		todoService.saveProjects(projects.value);
	}
</script>

<template>
	<div class="todo">
	<div>{{ projects }}</div>
		<main-header
			:projectId="id"
			:projectName="getCurrentProject.name ">
		</main-header>
	   
      <div class="todo__body">
			<to-do-summary
				:items="todoList">
			</to-do-summary>
			
			<to-do-filter v-model="filter"></to-do-filter>

			<to-do-list
				:todos="projects.find(proj => proj.id.toString() === $props.id).projectTodoList"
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
