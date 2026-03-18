use tauri::ipc::Invoke;

use crate::features::node::controller as node_controller;

pub fn register_handlers() -> impl Fn(Invoke) -> bool + Send + Sync + 'static {
    tauri::generate_handler![
        // node
        node_controller::get_node_version
    ]
}
