<template>
  <div>子：{{ counter.doubleCount }}</div>
</template>
<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { useCounterStore } from '@/stores/counter'
const counter = useCounterStore();
counter.$subscribe((mutation, state) => {
  console.log(mutation, state);
})
onMounted(() => {

})
</script>
<style lang='less' scoped></style>