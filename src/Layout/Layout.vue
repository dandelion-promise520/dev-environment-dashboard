<script setup lang="ts">
  import type { MenuItemType } from 'antdv-next';

  import { MenuFoldOutlined, MenuUnfoldOutlined } from '@antdv-next/icons';
  import { Icon } from '@iconify/vue';
  import {
    Layout,
    theme,
    LayoutSider,
    Menu,
    LayoutHeader,
    Button,
    LayoutContent,
    ConfigProvider,
  } from 'antdv-next';
  import { ref, h } from 'vue';
  import { RouterView, useRouter } from 'vue-router';

  import { useAppWindow } from './hooks';

  const { currentRoute, push } = useRouter();

  const { handleClose, handleMinimize, handleToggleMaximize, isMaximized } = useAppWindow();

  const { token } = theme.useToken();

  const collapsed = ref(false);

  function toggleCollapsed() {
    collapsed.value = !collapsed.value;
  }

  const items: MenuItemType[] = [
    { key: '/', icon: () => h(Icon, { icon: 'material-icon-theme:nodejs-alt' }), label: 'Node版本' },
    {
      key: '/NpmPackage',
      icon: () => h(Icon, { icon: 'material-icon-theme:npm' }),
      label: 'Node全局依赖',
    },
  ];
</script>

<template>
  <Layout style="height: 100dvh">
    <!-- 侧边栏 -->
    <LayoutSider v-model:collapsed="collapsed" collapsible theme="light">
      <div class="ml-4 flex flex-nowrap items-center">
        <img src="@/assets/images/dandelion.png" class="size-14 shrink-0" />
        <span
          class="flex-1 font-['MapleMono'] text-nowrap transition-opacity duration-150 select-none"
          :class="collapsed ? 'opacity-0' : 'opacity-100'"
          >开发环境看板</span
        >
      </div>
      <Menu
        theme="light"
        mode="inline"
        :selected-keys="[currentRoute.path]"
        :default-selected-keys="['/']"
        :items="items"
        @select="
          ({ key }) => {
            push(key);
          }
        "
      />
    </LayoutSider>
    <Layout>
      <!-- 头部 -->
      <LayoutHeader
        data-tauri-drag-region
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0;
          height: auto;
        "
        :style="{ background: token.colorBgContainer }"
      >
        <!-- 收缩按钮 -->
        <Button type="text" class="header-button" @click="toggleCollapsed">
          <template #icon>
            <MenuUnfoldOutlined v-if="collapsed" />
            <MenuFoldOutlined v-else />
          </template>
        </Button>

        <!-- 窗口行为 -->
        <div class="flex">
          <Button type="text" class="header-button" @click="handleMinimize">
            <Icon icon="qlementine-icons:windows-minimize-16" />
          </Button>
          <Button type="text" class="header-button" @click="handleToggleMaximize">
            <template #icon>
              <Icon icon="qlementine-icons:windows-maximize-16" v-if="!isMaximized" />
              <Icon icon="qlementine-icons:windows-unmaximize-16" v-else />
            </template>
          </Button>
          <ConfigProvider
            :theme="{
              components: {
                Button: {
                  textHoverBg: '#ed4c4c',
                },
              },
            }"
          >
            <Button type="text" class="header-button" @click="handleClose">
              <Icon icon="qlementine-icons:windows-close-16" />
            </Button>
          </ConfigProvider>
        </div>
      </LayoutHeader>
      <!-- 内容 -->
      <LayoutContent
        style="margin: 24px 16px; padding: 20px; flex: 1"
        :style="{
          background: token.colorBgContainer,
          borderRadius: `${token.borderRadiusLG}px`,
        }"
      >
        <RouterView />
      </LayoutContent>
    </Layout>
  </Layout>
</template>

<style scoped>
  .header-button {
    width: 48px;
    height: 48px;
    font-size: 16px;
  }
</style>
