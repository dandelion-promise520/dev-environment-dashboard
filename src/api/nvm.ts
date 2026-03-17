import { invoke } from '@tauri-apps/api/core';

export const getNvmList = () => invoke<string>('nvm_ls');
export const getNvmAvailable = () => invoke<string>('nvm_available');
export const nvmInstall = (version: string) => invoke('nvm_install', { version });
export const nvmUse = (version: string) => invoke('nvm_use', { version });
