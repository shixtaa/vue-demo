<template>
  <div class="mt-20px">
    <el-button type="primary" @click="login">登录</el-button>
    <div class="test"></div>
  </div>
</template>

<script setup lang="ts">
// 引入图标
import { Icon } from '@iconify/vue'
import { ref } from 'vue'
const value = ref<string>('')

import { useDark, useToggle } from '@vueuse/core'
const isDark = useDark()
const toggleDark = useToggle(isDark)

import { storeToRefs } from 'pinia'
import { useCounterStore } from '@/stores/counter';
import Child from '@/components/test.vue'
const counter = useCounterStore();
const { count } = storeToRefs(counter); //保持响应
const { increment } = counter;
const reset = () => {
  counter.$reset()
}
import { getTenants } from '@/api/system'
import dayjs from 'dayjs'
const login = async () => {
  let params = {
    password: "123456",
    username: "18862800516",
  }
  let res = await getTenants(params, 'none')
  console.log(dayjs(new Date(1775462505150)).format('YYYY-MM-DD HH:mm:ss'));

}
</script>

<style lang="scss" scoped></style>
