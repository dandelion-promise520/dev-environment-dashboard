<script setup lang="ts">
  import { onMounted, ref } from 'vue';

  import { getNvmList, getNvmAvailable } from '@/api';
  import { getNodeVersion } from '@/api/runtime';

  const nvmList = ref('');
  const nvmAvailableList = ref('');
  const nodeVersion = ref('');

  onMounted(async () => {
    nvmList.value = await getNvmList();
    nvmAvailableList.value = await getNvmAvailable();
    nodeVersion.value = await getNodeVersion();
  });
</script>

<template>
  <main>
    <div>当前node版本：{{ nodeVersion }}</div>
    <div>当前可用node版本：{{ nvmList }}</div>
    <div>可下载node版本：{{ nvmAvailableList }}</div>
  </main>
</template>

<style></style>
