<script setup lang="ts">
  import { useQuery } from '@tanstack/vue-query';

  import { getNodeVersion } from '../api';

  const { data: nodeVersion, isLoading } = useQuery({
    queryKey: ['nvmList'],
    queryFn: async () => {
      const res = await getNodeVersion();
      return res;
    },
  });
</script>

<template>
  <main>
    <div v-if="!isLoading">当前node版本：{{ nodeVersion }}</div>
  </main>
</template>

<style></style>
