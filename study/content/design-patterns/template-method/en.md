## [skeleton] Keep the sequence in one place

Different document applications follow a common opening sequence but recognize different files and construct different documents. The application framework can check whether it accepts the document, create it, prepare it for opening and request a read. Subclasses supply the application-specific operations. The template method belongs to the base class, so a new document type can reuse the sequence and its preconditions.

## [steps] Distinguish required steps and hooks

A concrete operation in the base class supplies common behavior. An abstract primitive operation is compulsory for a concrete subclass. A [[hook|hook]] supplies a default, often doing nothing, and permits an optional extension. The base class controls when to call each step. This inversion of control lets subclasses specialize only the points the framework exposes.

In the sorting example, ascending and descending sorts duplicate the traversal if implemented independently. Extract the common sorting loop and vary the comparison. Restrict step visibility where the language permits it and keep the number of required overrides small.

## [examples] Trace the reusable algorithm

Chess and Monopoly share the sequence of setting up, taking turns until a termination condition and reporting the outcome. Each game defines the meaning of a turn and the end condition. Tea and coffee similarly share preparation steps while brewing and condiments differ. In data access, a common operation can coordinate connecting, fetching, processing and disconnecting while subclasses select the data. A Strategy object can instead replace an entire algorithm by composition; Template Method varies selected steps through inheritance.
