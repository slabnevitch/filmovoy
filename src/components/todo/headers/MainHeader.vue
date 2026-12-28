<script setup>
	import todoService from '@/services/todo'
	 import { useSavedEvent } from '@/services/todoEvent';
	 import { useRouter } from "vue-router"
	
	 const { emitSaved } = useSavedEvent();
	 const $router=useRouter();
	const $props = defineProps({
		projectId: {
			type: String,
			default: ''
		},
		projectName: {
			type: String,
			default: ''
		}
	});

	const remove = () => {
		todoService.removeProject($props.projectId);
		 emitSaved();
		 $router.push({name: 'landing'});
	}
</script>

<template>
    <div class="todo__header">
        <i class="todo__logo fa-solid fa-clipboard-list"></i>
        <h1 class="todo__title">{{projectName }}</h1>
		<button @click="remove" class="todo__remove-proj">Delete project</button>
    </div>
</template>

<style lang="scss" scoped>
    .todo__header {
		padding: 15px;
		display: flex;
		align-items: center;
		// background-color: $accent;
		color: #fff;
		border-bottom: 6px solid #2196F3;

		h2{
			font-size: 24px;
		}
	}
    .todo__logo {
		font-size: 24px;
		flex-shrink: 0;
	}
	.todo__title{
		padding-inline: 15px;
		color: #fff;
		font-size: 30px;
	}
	.todo__remove-proj{
		margin-left: auto;
	}
</style>