## [problem] Combine optional responsibilities

A text view may need scrolling, a border or both. Creating a subclass for each combination multiplies classes whenever another feature is introduced. A [[wrapper|decorator]] can wrap an individual view at runtime. Both the plain view and the decorated view satisfy VisualComponent. The caller draws either one in the same way. A different view can remain plain.

## [flow] Trace the call through the layers

A decorator implements Component and stores another Component. A concrete decorator adds work before or after forwarding an operation. With Border around Scroll around TextView, draw enters Border first. Any work performed after delegation runs as the calls return in reverse order. Therefore order matters for transformations such as compression and encoding. The outer reference identifies a wrapper, so comparing it with the original object by identity can give a different result.

Keep Component small enough that wrappers can forward its full contract. Putting child references or decorator-only methods on every leaf makes the shared interface harder to honor.

## [examples] Calculate a decorated result

A basic coffee returns its price. Milk asks the wrapped coffee for its price and adds the milk charge. Sugar can repeat that step around Milk. The caller holds a coffee throughout and can construct a different order without editing the base product. In the stream example buffering adds read behavior to an existing stream. Adapter changes the expected interface, Proxy controls access and Composite groups children. Match the intent before choosing among similar wrapper diagrams.
