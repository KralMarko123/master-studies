## [policy] Separate a policy from its context

Several delivery services can move the same parcel, but their cost and timing differ. Model each alternative behind one strategy interface. The [[context|context]] owns the task that needs the algorithm and delegates it to the selected strategy. A client or configuration supplies the choice. The context can continue its surrounding work without a branch for each alternative.

This fits repeated variations of behavior and algorithms with different space or time costs. The client choosing a strategy must understand the relevant differences. Moving the implementations into objects makes the choice explicit, while adding collaborators to configure and maintain.

## [pricing] Choose what data to pass

A statistics object can pass its data to one of several sorting implementations. Likewise a sale can delegate pricing to a percentage discount or another sale pricing policy. Adding a policy then means implementing the shared operation. Choosing a policy belongs at configuration or at the point where the relevant customer and promotion information becomes available.

A strategy may receive the exact values it needs or query a context interface. Passing values makes dependencies visible but can force all strategies to receive unused parameters. Passing a whole context reduces parameter lists at the cost of coupling. Define the smallest contract that supports the intended alternatives.

## [switch] Switch algorithms while preserving the caller

The text formatter selects left, right or center alignment. The caller can provide the same text and line width while a different strategy places the words. In the sorting examples, a list similarly delegates sorting to its current algorithm. A test can supply two strategies with the same input and verify the result required by each policy. Strategy uses composition and can switch collaborators during execution. Template Method places the fixed skeleton in a superclass and specializes steps in subclasses.
