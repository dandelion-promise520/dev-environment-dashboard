import { invoke } from '@tauri-apps/api/core';

export const getNodeVersion = () => invoke<string>('get_node_version');
