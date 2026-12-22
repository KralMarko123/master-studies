## [structure] Choose how components fit together

A structural pattern arranges classes or objects into a larger whole. A creational pattern addresses how objects are obtained, and a behavioral pattern describes how work and communication are distributed. One application can use all three groups for different decisions. For example, the creation of a renderer and its relationship to the shape it draws are separate decisions.

With [[composition|object composition]], an instance keeps references to collaborators and delegates work to them. It can often exchange a collaborator at runtime. A class relationship established through inheritance is fixed by the class definition. Most structural patterns in the GoF table use object composition. Adapter has both a class form and an object form.

## [intents] Tell seven similar structures apart

Start with the client’s problem. Adapter presents the interface a caller expects and translates calls to an existing component. Facade offers a simpler entry point to a subsystem. Decorator preserves the component interface while adding behavior, such as buffering a stream. Proxy preserves the expected interface while controlling access, for example by delaying expensive loading until first use.

Bridge separates two dimensions that change independently. If new shapes and new renderers both arrive regularly, shapes can delegate drawing to a renderer instead of requiring one subclass per combination. Composite gives leaves and nested groups the same operation, such as computing size. Flyweight shares [[intrinsic|intrinsic state]] among many logical objects. A text editor can share glyph shapes while passing each occurrence’s position separately. These choices can look similar in a diagram. Explain what each client gains from the relationship.

## [cost] Justify the extra layer

The lecture connects structural patterns to familiar APIs. A byte-to-character reader adapts a byte source to a character-oriented consumer. A component tree lets operations reach descendants. A gateway can coordinate several services behind a task-specific request. At each scale, ask who owns the translation, traversal or coordination after the change.

Every intermediary adds something to read, test and maintain. Adapter earns its place when an established caller must work with an incompatible interface. Flyweight earns its place when duplicated immutable data is large enough to justify sharing it. Measure the cost of the original problem and identify a change that will become easier before introducing a layer.
