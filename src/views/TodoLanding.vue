<script setup >
    import {ref, inject} from 'vue';
    import todoService from '@/services/todo';
    import { useSavedEvent } from '@/services/todoEvent';
    
    const $modals = inject("$modals");
    const projectName = ref('');
    const { emitSaved } = useSavedEvent();

    function showModal(new_item = true, item = {}) {
    // Open the modal
		$modals.show("newProjectItem").then(() => {
            if(todoService.validateTodo({text: projectName.value})){
                todoService.createProject(projectName);
                emitSaved();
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
            <label>
                <span>Project name:</span>
                <input type="text" v-model="projectName">
            </label>
          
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