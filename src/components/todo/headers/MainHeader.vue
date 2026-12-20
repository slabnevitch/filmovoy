<script setup>

</script>

<template>
    <div class="todo__header">
        <i class="todo__logo fa-solid fa-clipboard-list"></i>
        <h2>To-do list</h2>
    </div>
</template>

<style lang="scss" scoped>
    .todo__header {
		padding: 15px;
		display: flex;
		align-items: center;
		background-color: $accent;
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
</style>