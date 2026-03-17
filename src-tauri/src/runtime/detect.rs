use crate::utils::run_command::run_cmd;

#[tauri::command]
pub fn detect_node() -> Result<String, String> {
    run_cmd("node -v")
}

#[tauri::command]
pub fn detect_pnpm() -> Result<String, String> {
    run_cmd("pnpm -v")
}

#[tauri::command]
pub fn detect_bun() -> Result<String, String> {
    run_cmd("bun -v")
}
