## [creation] Locate the creation decision

A client can work with an interface yet still depend on a concrete class every time it calls that class’s constructor. A [[creational|creational pattern]] gives the creation decision a deliberate home. Client code can then use the resulting object through its interface. To identify what changed, ask what object is produced, who chooses it, how it is assembled and when the choice becomes fixed.

A class creational pattern uses inheritance to vary the product selected by a creator subclass. Object creational patterns assign creation responsibilities to collaborating objects. A configuration can be fixed when the application is built or selected at runtime. The five GoF entries address different needs, so start with the source of variation before comparing their structures.

## [factories] Select a product or a family

Factory Method supplies an operation for creating a product within a creator’s workflow. Subclasses can override that operation to choose the concrete product. For example, the same document-opening routine can request a new document through a method that a spreadsheet application specializes. The workflow can still call operations shared by all supported documents.

Abstract Factory groups creation operations for a [[family|product family]]. A dialog needs a button and a checkbox in the same visual style. Give the dialog a factory offering both operations. Selecting a different factory at startup changes the two products together. The first design places the variation in a creator subclass. The second lets a client obtain compatible products from a factory object.

## [build-copy] Assemble in steps or copy a starting point

Builder fits a product whose assembly consists of meaningful steps. A report exporter might add a title, paragraphs and a summary in a stable sequence. A builder determines how to represent and assemble each part, so a different builder can turn the same sequence into another representation. A builder may itself ask a factory to create components used during the steps.

Prototype fits a system that already holds an object configured as the desired starting point. A [[prototype|prototype]] supplies a clone operation. A drawing program can look up a predefined shape in a registry, copy it and give the new instance its own position. Decide which nested state should be independent after copying. Prototype and Abstract Factory can both hide concrete classes; choose between reusing configured examples and selecting coordinated product families.

## [uniqueness] Specify the scope of a single instance

Singleton combines a uniqueness rule with a common access point. For example, one prototype registry might serve all tools in a running editor. Prototype controls how the editor makes individual copies; Singleton can control how many registry instances exist in that application. They answer separate questions and can be combined.

A single access method alone does not enforce uniqueness. Construction must be controlled, and concurrent first access must not create multiple instances. A safely initialized instance can still contain mutable state requiring separate synchronization. Before choosing Singleton, specify the scope in which uniqueness matters and explain why ordinary instances passed to the clients would be insufficient.
