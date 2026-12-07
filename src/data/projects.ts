export const projects = [
  {
    slug: 'manch',
    name: 'Manch',
    devanagari: 'मंच',
    meaning: 'The stage',
    verb: 'presents',
    title: 'A home for your agents.',
    description:
      'Reusable Rust infrastructure for hosting AI agents. Embed the runtime, bring your agents and tools, and keep domain logic in your application.',
    short:
      'Host AI agents behind shared Rust contracts. Bring your own providers, tools, and application.',
    status: 'Unreleased · APIs evolving',
    use: 'You are building an application that hosts agents and need a common boundary for providers, tools, memory, and user interaction.',
    problem:
      'Agent applications need more than a model request. They need somewhere to register tools, keep conversation history, drive turns, and ask for approval. Manch puts those responsibilities behind reusable contracts.',
    approach:
      'The agent runtime is a library you embed. Its Agent, Tool, Channel, and MemoryStore traits are extension points for your application. The Tauri desktop app and ConnectRPC server are optional consumers of the same core.',
    maturity:
      'Manch is active development work, with no published crates. The source includes a prompt/tool loop, approval boundaries, memory storage, provider clients, and an ACP adapter. The README still labels the project “design + skeleton”; APIs are not stable. A manifest or adapter name is not a promise of a complete integration.',
    limits:
      'Do not assume a stable SDK or production support. Read the source and tests for the capability you need. Product-specific behavior belongs in consuming applications; wider provider and transport coverage continues to evolve.',
    exampleTitle: 'Build the smallest runtime',
    exampleIntro:
      'An in-memory runtime needs no server, model credentials, or desktop shell. This example constructs the core only; add your agents, tools, and channels through the builder to host a conversation.',
    exampleNote:
      'Unreleased source example. Compiled against the pinned Manch revision in the example manifest; it makes no provider calls.',
    start: 'Start from source',
    steps: [
      'Clone the repository and inspect the workspace and core tests.',
      'Implement the contracts your application needs, then register them with Manch::builder().',
      'Choose a desktop, CLI, or server consumer to fit your application.',
    ],
    docsPath: 'crates/manch-protocol/src/lib.rs',
    quickPath: 'README.md',
    examplesPath: 'crates/manch-llm/examples',
    features: [
      [
        'Contracts',
        'Agent, Tool, Channel, and MemoryStore keep integration boundaries explicit.',
      ],
      [
        'Runtime',
        'The framework-free core drives the prompt and tool loop, including approval suspension and continuation.',
      ],
      [
        'Consumers',
        'The optional desktop and server applications sit on top of the libraries.',
      ],
    ],
  },
  {
    slug: 'katha',
    name: 'Katha',
    devanagari: 'कथा',
    meaning: 'The story',
    verb: 'records',
    title: 'Keep the story of your system.',
    description:
      'Event sourcing for Rust: explicit event streams, pure domain decisions, optimistic concurrency, and a choice of storage and sync adapters.',
    short:
      'Record what happened. Build state from events with an explicit core and your choice of storage.',
    status: 'Published · Pre-1.0',
    use: 'Your application needs an event history, reproducible state, or projections, and you want to choose storage without adopting a full application framework.',
    problem:
      'A current-state row tells you where you are. An event stream also tells you how you got there. Katha supplies the traits and types for recording events and rebuilding domain state from them.',
    approach:
      'An Aggregate defines init, apply, and execute. Domain decisions stay in pure functions; EventStore and CommandStore keep I/O at the edges. ExpectedVersion provides optimistic concurrency. Choose a separate adapter for persistence.',
    maturity:
      'The core and six companion crates are published. They are pre-1.0 APIs: read release notes and test upgrades. This site verifies package availability, not a production-readiness guarantee.',
    limits:
      'Katha does not supply snapshotting, upcasting, or a complete CQRS runtime. The design favors compact event streams and explicit projection ordering. You own the application architecture.',
    exampleTitle: 'Give an event a name',
    exampleIntro:
      'Use katha-macros to derive a stable name from your payload type. EventWrite keeps the event ID, payload, and optional correlation and metadata explicit. Persistence comes from the adapter you choose.',
    exampleNote:
      'Runs against katha 0.3.0. This constructs an event; it does not write to a database.',
    start: 'Start with the core',
    steps: [
      'Add katha for the domain traits and event types.',
      'Define commands and events; use Aggregate to decide and apply changes.',
      'Choose an adapter below when you are ready to persist events.',
    ],
    docsPath: 'katha/src/lib.rs',
    quickPath: 'katha/README.md',
    examplesPath: 'katha/tests',
    features: [
      [
        'Domain',
        'Aggregate models decisions as pure functions over state, commands, and events.',
      ],
      [
        'Streams',
        'EventStore, CommandStore, and ExpectedVersion make storage and concurrency explicit.',
      ],
      [
        'Persistence',
        'Choose SQLx, libSQL, Turso, rusqlite, or a PowerSync integration to suit your data flow.',
      ],
    ],
  },
  {
    slug: 'kathputli',
    name: 'Kathputli',
    devanagari: 'कठपुतली',
    meaning: 'The puppet',
    verb: 'performs',
    title: 'Small actors. Typed messages.',
    description:
      'A minimal actor framework for Rust over Tokio. Give each actor state and a typed mailbox; add supervised actor systems when you need them.',
    short:
      'Give concurrent work a typed mailbox. Small actors over Tokio, with optional supervision.',
    status: 'Published · Pre-1.0',
    use: 'You want state owned by a single task, sequential message handling, and typed request/reply communication inside a Rust process.',
    problem:
      'Concurrent tasks become easier to reason about when each owns its state and receives a defined set of messages. Kathputli provides that actor and mailbox boundary over Tokio.',
    approach:
      'Implement Actor for a small primitive, or enable the system feature for init/update actors with supervision. tell fails immediately if a mailbox is full; ask waits for capacity and then for a reply. Messages are handled sequentially.',
    maturity:
      'Kathputli is published as one pre-1.0 crate with optional features. The system feature adds lifecycle tracking and bounded restarts. Unsupervised actors can die on panic; choose supervision when your application needs recovery.',
    limits:
      'This is an in-process actor primitive. Distribution, clustering, sharding, and transparent remoting are explicit non-goals. Persistence, restart backoff, and some supervision hooks remain planned work.',
    exampleTitle: 'Ask an actor for its state',
    exampleIntro:
      'The counter owns its state. A typed Message enum defines the mailbox, and a one-shot reply channel returns the count. No shared mutex or Manch agent runtime is needed.',
    exampleNote:
      'Runs against kathputli 0.2.1 with Tokio and async-trait. This uses the unsupervised Actor API.',
    start: 'Start with one actor',
    steps: [
      'Add kathputli, async-trait, and Tokio to your application.',
      'Define a message type and implement Actor::handle.',
      'Use spawn for a simple actor, or the system feature when you need supervision.',
    ],
    docsPath: 'kathputli/src/lib.rs',
    quickPath: 'kathputli/README.md',
    examplesPath: 'kathputli/tests',
    features: [
      [
        'Mailbox',
        'Typed messages and sequential handling keep each actor’s state private.',
      ],
      [
        'Messaging',
        'Use tell for fail-fast delivery and ask for request/reply with backpressure.',
      ],
      [
        'Supervision',
        'Opt into the system feature for init/update actors, lifecycle queries, and restart policies.',
      ],
    ],
  },
] as const;
