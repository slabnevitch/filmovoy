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
	import { inject, computed} from "vue";

	const $props = defineProps({                                      
    	name: { type: String, default: "" },
    	title: { type: String, default: "Модальный диалог" }
    }),
    $modals = inject("$modals"),                                
	    _show = computed(() => {                                    
	    	return $modals.active() == $props.name;
    });
    function closeModal(accept = false) {
	   accept ? $modals.accept() : $modals.cancel();            
	}
</script>

<style lang="css" scoped>
	.viewport-wrapper{
		position: fixed;
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		background-color: rgba(#000, .9);
	}
	.dialog-wrapper{
		padding: 30px;
		background-color: #E7F6FF;
		/* box-shadow: ; */
	}
	.viewport-footer{
		padding-top: 20px;
	}
</style>
