use std::process::Command;

pub fn run_cmd(cmd: &str) -> Result<String, String> {
    let output = if cfg!(target_os = "windows") {
        Command::new("cmd").args(["/c", cmd]).output()
    } else {
        Command::new("bash").args(["-c", cmd]).output()
    }
    .map_err(|e| e.to_string())?;

    Ok(String::from_utf8_lossy(&output.stdout).to_string())
}
