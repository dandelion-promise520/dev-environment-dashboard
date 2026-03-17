mod commands;
mod runtime;
mod utils;

use commands::nvm::*;
use runtime::detect::*;

#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            greet,
            // nvm
            nvm_ls,
            nvm_available,
            nvm_install,
            nvm_use,
            // runtime detect
            detect_node,
            detect_bun,
            detect_pnpm
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
