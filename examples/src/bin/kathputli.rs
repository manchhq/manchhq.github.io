use async_trait::async_trait;
use kathputli::{Actor, spawn};
use tokio::sync::oneshot;

enum Message {
    Increment,
    Read(oneshot::Sender<u64>),
}

struct Counter(u64);

#[async_trait]
impl Actor for Counter {
    type Msg = Message;

    async fn handle(&mut self, message: Message) {
        match message {
            Message::Increment => self.0 += 1,
            Message::Read(reply) => { let _ = reply.send(self.0); }
        }
    }
}

#[tokio::main]
async fn main() {
    let actor = spawn(Counter(0), 32);
    let handle = actor.handle().clone();
    handle.tell(Message::Increment).unwrap();
    let count = handle.ask(Message::Read).await.unwrap();
    assert_eq!(count, 1);
    actor.shutdown();
}
