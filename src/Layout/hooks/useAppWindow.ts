import { Window } from '@tauri-apps/api/window';
import { onMounted, onUnmounted, ref } from 'vue';

const appWindow = new Window('main');

export const useAppWindow = () => {
  const isMaximized = ref<boolean>(false);

  const updateMaximizedState = async () => {
    isMaximized.value = await appWindow.isMaximized();
  };

  let unListen: () => void;

  onMounted(async () => {
    await updateMaximizedState();
    // 挂载时开始监听OnResized事件，并赋值给unListen
    unListen = await appWindow.onResized(() => {
      updateMaximizedState();
    });
  });

  // 卸载时取消此事件的监听
  onUnmounted(() => {
    unListen?.();
  });

  const handleMinimize = () => {
    appWindow.minimize();
  };

  const handleToggleMaximize = () => {
    appWindow.toggleMaximize();
  };

  const handleClose = () => {
    appWindow.close();
  };

  return { handleClose, handleMinimize, handleToggleMaximize, isMaximized };
};
