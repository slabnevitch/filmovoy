<script setup >
    import {ref, inject} from 'vue';
    import todoService from '@/services/todo';

    const currentItem = defineModel();
    // const defineProps = ({
    //     modalToClose: { type: Boolean, default: false }
    // })
    // const $emit = defineEmits(['inputChange']);
   
    const item = ref({});
    function taskTextChange(){
        // console.log(currentItem)
        console.log('change')
        // $emit('inputChange')
        updateCloseModal();
    }
    function selectChange(){
    }
    const { modalToClose, updateCloseModal } = inject('location')
</script>

<template>
    <div class="item-form">
        <div class="item-form__col">
            <div class="item-form__label">Задание</div>
            <input class="item-form__inp" type="text" 
                @change="taskTextChange"
                v-model="currentItem.text">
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