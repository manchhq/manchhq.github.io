use katha::EventWrite;
use katha_macros::EventName;
use uuid::Uuid;

#[derive(EventName)]
struct MessageRecorded {
    text: String,
}

fn main() {
    let payload = MessageRecorded {
        text: "The story starts here.".into(),
    };
    let event: EventWrite<_, ()> = EventWrite::from_payload(
        Uuid::new_v4(), None, None, payload, None,
    );
    assert_eq!(event.name, "MessageRecorded");
    println!("{}: {}", event.name, event.data.text);
}
