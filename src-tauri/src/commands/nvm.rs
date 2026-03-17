use crate::utils::run_command::run_cmd;

#[tauri::command]
pub fn nvm_ls() -> Result<String, String> {
    run_cmd("nvm ls")
}

#[tauri::command]
pub fn nvm_available() -> Result<String, String> {
    run_cmd("nvm list available")
}

#[tauri::command]
pub fn nvm_install(version: String) -> Result<String, String> {
    run_cmd(&format!("nvm install {}", version))
}

#[tauri::command]
pub fn nvm_use(version: String) -> Result<String, String> {
    run_cmd(&format!("nvm use {}", version))
}
