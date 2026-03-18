mod app;
mod features;
mod utils;

use app::register::register_handlers;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(register_handlers())
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
