use std::sync::Arc;
use manch_core::{Manch, MemStore};

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let runtime = Manch::builder()
        .memory(Arc::new(MemStore::new()))
        .build()?;

    // Register agents, tools, and channels on the builder.
    // This minimal runtime makes no provider calls.
    println!("{runtime:?}");
    Ok(())
}
