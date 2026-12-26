<script setup >
    import ToDoProject from '@/components/todo/ToDoProject.vue';
    import {ref, inject} from 'vue';
    import todoService from '@/services/todo';
    import ToDoItemForm from '@/components/todo/ToDoItemForm.vue';
    
    const $modals = inject("$modals");
    const projectItem = ref(todoService.getDefaultProject());//создаем реактивный пустой шаблон прокта
    const projectsList = ref([]);

    function showModal(new_item = true, item = {}) {
		if (new_item) {
			console.log('IF')

			projectItem.value = todoService.getDefaultProject()
		} else {

			// emptyItem.value = todoService.makeCopy(item);
		}

    // Open the modal
		$modals.show("newProjectItem").then(() => {
			if (new_item) {
            // Add to the list
				projectsList.value.push(projectItem.value)
			} else {
            // Replace item
				let index = getIndex(item);
				if (index >= 0) {
					projectsList.value[index] = projectItem.value
				} else {
					alert("Error updating the item")
				}
			}
		}, () => {
        // Handle cancellation, in this case, just ignore.
		})
	}
</script>

<template>
    <div class="landing">
       <div class="landing__container">
            <div class="landing__content">
                <div class="landing__header">
                    <i class="todo__logo fa-solid fa-clipboard-list"></i>
                    <h1 class="langing__title">Landing page</h1>
                </div>
                <div class="landing__text">
                    <p>You can create a new project or select one of the sidebar</p>
                    <p>This route difined as static in you router</p>
                    <button @click="showModal">New project</button>
                </div>
            </div>
       </div>
       <Modal name="newProjectItem" title="Set new ToDo project">
            <to-do-item-form v-model="projectItem" :isStatusSelect="false"></to-do-item-form>
        </Modal>
    </div>
</template>

<style lang="scss" scoped>
.landing {
    height: 100%;
    display: grid;
    place-items: center;
}
.landing__container {
}
.landing__content {
}
.landing__header {
    display: flex;
    align-items: flex-start;
    column-gap: 10px;
    border-bottom: 5px solid gray;
}
.todo__logo {
    font-size: 50px;
    color: orchid;
}
.fa-solid {
}
.fa-clipboard-list {
}
.langing__title {
    margin: 0;
    font-size: 50px;
}
.landing__text {
}
</style>