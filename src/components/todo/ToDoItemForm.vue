<script setup >
    import {ref} from 'vue';
    import todoService from '@/services/todo';

    const currentItem = defineModel();
    // const $props = defineProps({
    //     transitionedItem:{
    //         type: Object,
    //         default: () => {}
    //     }
    // })
    const item = ref({});

    function selectChange(){

    }
</script>

<template>
    {{ currentItem.status }}
    <div class="item-form">
        <div class="item-form__col">
            <div class="item-form__label">Задание</div>
            <input class="item-form__inp" type="text" v-model="currentItem.text">
        </div>
        <div class="item-form__col">
            <div class="item-form__label">Статус задания</div>
            <select 
                v-model="currentItem.status" 
                @change="selectChange">
                <option v-for="item in todoService.getStatusList()" 
                    :key="item.id" 
                    :value="item.id">
                        {{ item.label }}
                </option>
            </select>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.item-form {
    display: grid;
    grid-template-columns: 60% 40%;
    gap: 16px;
}
.item-form__col {
    font-weight: bold;
}
.item-form__label {
    margin-bottom: 8px;
}
.item-form__inp {
    display: block;
    width: 100%;
}
</style>