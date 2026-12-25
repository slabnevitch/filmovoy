<template>
	<div class="viewport-wrapper" v-if="_show">                
		<div class="dialog-wrapper">
			<header>{{$props.title}}</header>                    
			<main><slot></slot></main>                               
			<footer class="viewport-footer">
				<button @click="closeModal(true)">Accept</button>      
				<button @click="closeModal(false)">Cancel</button>
			</footer>
		</div>
	</div>
</template>

<script setup>
	import { inject, computed, watch} from "vue";

	const $emit = defineEmits(['updateModalToClose'])
	const $props = defineProps({                                      
    	name: { type: String, default: "" },
    	title: { type: String, default: "Модальный диалог" },
		modalToClose: { type: Boolean, default: false }
    }),
    $modals = inject("$modals"),                                
	_show = computed(() => {                                    
		return $modals.active() == $props.name;
    });
	console.log($props.modalToClose)
	
	watch(() => $props.modalToClose, (newVal, oldVal) => {
		console.log('watch')
		if(newVal ) closeModal(true)
	});
    function closeModal(accept = false) {
		console.log('close modal!')
	   accept ? $modals.accept() : $modals.cancel();
	   $emit('updateModalToClose');    
	}
</script>

<style lang="scss" scoped>
	.viewport-wrapper{
		position: fixed;
		left: 0;
		top: 0;
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		background-color: rgba(#000, .6);
	}
	.dialog-wrapper{
		width: 100%;
		max-width: 500px;
		padding: 0 30px 30px 30px;
		background-color: #E7F6FF;
		/* box-shadow: ; */
	}
	header{
		margin-bottom: 15px;
		margin-inline: -30px;
		padding-block: 24px;
		padding-inline: 30px;
		background-color: $accent;
		color: #fff;
	}
	.viewport-footer{
		padding-top: 20px;
	}
</style>
