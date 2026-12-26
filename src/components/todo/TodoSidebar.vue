<script setup>

</script>

<template>
    <aside>
        <h1>Todo projects</h1>
        <ul>
            <li>
                <RouterLink :to="{name:'project', params: {id: 'shopping', title:'Shopping'}}" props="{title:'Shopping'}" active-class="w3-yellow">Shopping</RouterLink>
            </li>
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