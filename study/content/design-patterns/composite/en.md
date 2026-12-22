## [tree] Give leaves and groups a common operation

A window contains buttons, text areas and panels. If its update method loops over a separate collection for every widget type, a new widget requires another loop. Combining simple widgets under a shared interface improves this, but a separate loop for containers still forces clients to understand nesting. Composite puts both widgets and panels behind the same Component contract. A window now calls update on each child. A button updates itself; a panel forwards the operation to its own children.

The structure is recursive because a container is itself a component. A [[leaf|leaf]] has no children and supplies the base case. A client holding a Component can initiate an operation on either a single item or an entire subtree.

## [aggregate] Trace a directory-size request

A directory and a file implement the same size operation. A file returns its stored byte count. A directory asks each child for its size and adds the results. For a directory containing a 30-byte file and a subdirectory with two 10-byte files, the inner call returns 20 and the outer call returns 50. An empty directory contributes zero in this model. Client code never asks which children are directories.

In the graphics example, Graphic is Component, a Line or Text is a leaf, and Picture is a [[composite|composite]]. Calling draw on Picture forwards draw to each child. The file example combines numeric results, whereas drawing performs an action. Both use the same structure and dispatch rule.

## [constraints] Protect the tree’s invariants

A shared interface simplifies new component types but raises a design choice. Declaring add and remove on every Component allows uniform editing, yet adding a child to a leaf has no sensible meaning. Placing those operations only on containers makes invalid calls harder to express. Clients that edit structure then need a container-specific reference, while clients that only draw or compute size remain fully uniform.

Parent links can enable upward navigation and cache invalidation. Moving a child must update the old parent, the new parent and the child link consistently. Prohibit inserting an ancestor into its descendant, since recursive operations assume an acyclic hierarchy. Set ownership rules before sharing children, especially when a parent is responsible for destruction. A cached subtree total speeds repeated reads but must be invalidated on each relevant change.

## [examples] Recognize the pattern across representations

In the Lexi document example, a Character draws one glyph. Rows and columns contain glyphs and coordinate their drawing. A recursive menu in React can perform the same structural operation through data and function calls. An organizational chart can even use one Employee class for both managers and employees with no reports. Count the responsibilities and follow the recursive operation before assuming the design requires a class for each role.

Composite represents a part–whole hierarchy. Decorator typically wraps one component to extend its behavior. Iterator can supply traversal order independently of the hierarchy; Visitor can add operations over its node types. A small flat list does not necessarily benefit from a recursive component interface.
