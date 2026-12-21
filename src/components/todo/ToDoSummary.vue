<script setup>
	import { ref, computed } from "vue"
	import todoService from "@/services/todo"

	const props = defineProps({
		items: {
			type: Array,
			default: () => []
		}
	});
	const status = computed(() => {// подсчет кол-ва. задач для каждого статуса
		let status = {};

		todoService.getStatusList().forEach(stat => {//пичкаем в status в виде ключей все значения айдишников из массива, возращауемого getStatusList()

			status[stat.id] = 0;// и присваиваем им всем значение 0
			// status становится равным {
									//   "not_started": 1,
									//   "in_progress": 0,
									//   "completed": 0
									// }
		});

		props.items.forEach(item => {//перебираем весь массив задач, переданный в наш компонент
			status[item.status] += 1;// к значению в нашем массиве, если совпадет название ключа со значением ключа в переданном объекте - прибавляем единицу
		});
		return status;
	})
</script>

<template>
	<div class="summary">
		<div class="summary__item">
			<div class="summary__name">Pending</div>
			<h2 class="summary__val">{{ status?.not_started }}</h2>
		</div>
		<div class="summary__item summary__item--progr">
			<div class="summary__name">In progress</div>
			<h2 class="summary__val">{{ status?.in_progress }}</h2>
		</div>
		<div class="summary__item summary__item--comp">
			<div class="summary__name">Completed</div>
			<h2 class="summary__val">{{ status?.completed }}</h2>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.summary {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 10px;
	background-color: #fff;
}
.summary__item {
	padding: 15px;
	background-color: #F1F1F1;
}
.summary__item--progr {
	background-color: #009688;
	color: #fff;
}
.summary__item--comp {
	color: #fff;
	background-color: #4CAF50;
}
.summary__name {
	margin-bottom: 2px;
	font-size: 20px;
	font-weight: bold;
}
.summary__val {
	margin-bottom: 0;
	font-size: 48px;
}

</style>