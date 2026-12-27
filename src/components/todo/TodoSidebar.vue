<script setup>
    import todoService from '@/services/todo';
    import {ref, watch, toRefs} from 'vue';
    import {useSavedEvent} from '@/services/todoEvent';

    const projects = ref([]);
    const {lastEvent} = toRefs(useSavedEvent());
    loadSidebarMenu();
   

    watch(() => lastEvent.value?.seq, (newValue) => {
        loadSidebarMenu()
    })

    function loadSidebarMenu(){
       projects.value = todoService.loadProjects();
    }
</script>

<template>
    <aside>
        <h1>Todo projects</h1>
        <ul>
            <li>
                <RouterLink :to="{name:'landing'}" active-class="w3-yellow">Home</RouterLink>
            </li>
    
            <li v-for="item in projects" :key="item.id">
                <RouterLink :to="{name:'project', params: {id: item.id}}" active-class="w3-yellow">{{item.name}}</RouterLink>
            </li>
            <!-- <li>
                <RouterLink :to="{name:'project', params: {id: 'workout'}}" active-class="w3-yellow">Workout</RouterLink>
            </li> -->
        </ul>
    </aside>
</template>

<style lang="scss" scoped>
h1{
    font-weight: bold;
    font-size: 20px;
}
aside{
    padding: 15px;
    background-color: $accent;
color: #fff;
}   
</style>