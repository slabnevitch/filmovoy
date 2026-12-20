<script setup>
    import {ref, onMounted} from 'vue'

    const sneakersArr = ref({})

    const url1 = 'https://raw.githubusercontent.com/iffi96/Shoe-store-data-json/refs/heads/master/data001.json';
    const url2 = 'https://raw.githubusercontent.com/iffi96/Shoe-store-data-json/refs/heads/master/data002.json';
    const url3 = 'https://raw.githubusercontent.com/iffi96/Shoe-store-data-json/refs/heads/master/data003.json';
    
    onMounted(async () => {
       const response = await fetch(url2);

        if (response.ok) { // если HTTP-статус в диапазоне 200-299
            // получаем тело ответа (см. про этот метод ниже)
            console.log('OK')
            let json = await response.json();
            console.log(json)
            sneakersArr.value = json;
            // isLoading.value = false;
        } else {
            console.log('error')
            alert("Ошибка HTTP: " + response.status);
        }
    });
</script>

<template>
    <h1>Sneakers</h1>
    <ol>
        <li v-for="item of sneakersArr" :key="item.id">
            <h5>{{item.name}}</h5>
            <figure style="width: 100px;">
                <img :src="item.imageURL" alt="" style="width: 100%; display: block;">
            </figure>
            <div>
                <p v-for="entry in Object.keys(item)">{{entry}}: <b>{{item[entry]}}</b></p>
            </div>
        </li>
    </ol>
</template>