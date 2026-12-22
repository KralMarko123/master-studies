## [boundary] Define the client’s task

A guest asks the hotel reception desk to arrange a service. The guest need not know which departments must cooperate. A software [[facade|facade]] similarly exposes operations in the language of common client tasks and delegates to the subsystem classes that do the work. The client depends on this smaller interface. The underlying classes can retain their own public operations for more specialized users.

The dependency has a direction. The facade knows which subsystem objects to contact and in what order. Those objects can fulfill their responsibilities without calling back through the facade. When an internal interface changes, updating the facade can preserve its external contract. An abstract facade interface and supplied collaborators can also allow another implementation behind the same entry point.

## [workflow] Trace a home-theater request

Starting a movie requires several coordinated actions. The screen lowers, the lights dim, the projector selects its input, the amplifier configures sound and the player starts the film. If every caller repeats those steps, a new projector can force edits in many places. HomeTheaterFacade receives the equipment and exposes watchMovie and endMovie. These operations perform [[orchestration|orchestration]] while the individual devices retain their own behavior.

For a sequence diagram, start with the single client request, then draw the calls from the facade to each device. End the movie by tracing the corresponding shutdown sequence. The C# subsystem example and the C++ smart-home example use different classes but the same division of responsibility. The number of lines in the facade matters less than whether its operation represents a coherent task.

## [compare] Distinguish related patterns

Facade gathers common subsystem interactions behind a task-oriented API. Adapter translates an existing component into a contract that a caller already expects. Proxy provides a stand-in for a particular object and controls access through its expected interface. Mediator coordinates interaction among peers that know about their mediator. For Facade the ordinary subsystem objects can stay unaware of their client-facing coordinator.

A facade may use a factory to obtain components, execute a Command, or expose subscription operations. Those choices answer separate questions about creation, representing a request or delivering notifications. An application may have multiple facades for different clients or domains. A convenient entry point imposes no singleton requirement.

## [scale] Keep the facade focused

An exam-enrolment operation can look up a student, request a payment, reserve a slot and arrange a notification. The facade coordinates these services. Payment rules belong to the payment service and scheduling rules to the scheduler. Copying all the rules into the facade creates conflicting sources of truth. If unrelated workflows accumulate, split entry points along domain boundaries.

An API gateway can offer one entrance to several services. A backend for frontends (BFF) tailors an interface to one client experience, such as a mobile screen that needs fewer fields than a desktop dashboard. The extra interface has its own maintenance and communication costs. Use it when it removes repeated knowledge or serves a concrete client need.
