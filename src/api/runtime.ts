import { invoke } from '@tauri-apps/api/core';

export const getNodeVersion = () => invoke<string>('detect_node');
export const getPnpmVersion = () => invoke('detect_pnpm');
export const getBunVersion = () => invoke('detect_bun');
