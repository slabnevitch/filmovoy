<script setup >
    import todoService from '@/services/todo';

    const $props = defineProps({
        todos: {
            type: Array,
            default: () => []
        }
    });
    const $emit = defineEmits(['edit', 'toggle', 'delete']);

    function emits(emit, payload){
        console.log(payload)
        $emit(emit, payload);
    }
</script>

<template>
    <div>
        <h2>List</h2>
        
    </div>
    <table>
        <thead>
            <tr>
                <th>№</th>
                <th>Status</th>
                <th>Task</th>
                <th><slot></slot></th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="(todo, i) in todos" :key="todo.id">
                <td>
                    {{ i+1 }}
                </td>
                <td>
                    <button @click="emits('toggle', todo)">
                        <i class="fa-solid fa-2x fa-square w3-text-light-gray"
                            :class="{
                                'fa-square': todo.status=='not_started',
                                'fa-square-minus': todo.status=='in_progress',
                                'fa-square-check': todo.status=='completed'
                            }"></i>
                        <!-- <i class="fa-solid fa-2x fa-square-minus w3-text-teal" v-if="todo.status=='in_progress'"></i>
                        <i class="fa-solid fa-2x fa-square-check w3-text-green" v-if="todo.status=='completed'"></i> -->
                    </button>

                </td>
                <td>{{ todo.text }}</td>
                <td>
                    <button @click="emits('edit', todo)">
                        <i class="fa-solid fa-pen-to-square"></i>
                            Edit
                    </button>
                    <button @click="emits('delete', todo)">
                        <i class="fa-solid fa-trash-can"></i>
                            Delete
                    </button>
                </td>
            </tr>
        </tbody>
    </table>
</template>

<style lang="scss" scoped>
table{
    width: 100%;
}
thead th{
    padding-bottom: 10px;
    border-bottom: 1px solid;
}
tbody{
    td{
        &:last-child{
            display: flex;
            justify-content: flex-end;
            gap: 7px;
        }
    }
}
td, th{
    text-align: left;

    &:last-child{
        text-align: right;
    }
}
</style>