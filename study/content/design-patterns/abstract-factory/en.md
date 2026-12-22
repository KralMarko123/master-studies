## [families] Identify the family before choosing a class

A cross-platform window needs both a window frame and a scroll bar. Both components must follow the selected toolkit’s conventions. The individual product types play different roles, but their implementations vary together. A [[family|product family]] is the matching set for one choice, such as a Motif window and a Motif scroll bar.

A [[factory|concrete factory]] knows how to supply each member of one family. The client receives an abstract factory interface with creation operations and uses the abstract product interfaces afterward. The startup code chooses the factory. Replacing that choice changes the products returned throughout the client. One factory object can serve many requests. Making it a singleton is a separate implementation decision.

## [widgets] Remove repeated platform decisions

Trace the display functions before the refactoring. Each window contains its own conditional compilation branch that constructs Windows or Motif buttons and menus. A new platform would require inspecting every display function. Moving only the draw operation behind a Widget interface solves polymorphic rendering, but leaves all those constructor choices in place.

Introduce create_button and create_menu on the factory. At startup choose WindowsFactory once. The first window asks this factory for a button and a menu, while the second requests the same types in reverse order. Both windows call draw through Widget, and every result follows Windows conventions. Supplying MotifFactory changes the whole interface while preserving the display sequence. The factory’s creation operations can themselves be implemented as Factory Methods.

## [matrix] Predict the cost of a change

Draw a [[matrix|family-by-product matrix]] with one row per family and one column per product role. A new family adds one row: implement its products and provide a factory satisfying the existing operations. A new role adds a column: extend the factory contract and supply that role for every family. This distinction explains both the convenience of switching families and the cost of expanding the product range.

In the shapes example, the columns are curved and straight. The simple family supplies Circle and Square, while the robust family supplies Ellipse and Rectangle. Trace the calls curved, straight, curved. A robust factory yields an ellipse, a rectangle and another ellipse. All three respond to draw. If the client directly constructs a square in the middle, the sequence can silently mix families despite every object supporting draw.

## [porting] Refactor the operating-system exercise

The exercise begins with Unix, VMS and NT variants for creating sockets, pipes and threads. Three client functions each contain a platform branch. The behavior that varies is the operating-system implementation, while the intent of each client function remains stable.

Give the factory createSocket, createPipe and createThread operations, then group the corresponding platform implementations into UnixFactory, VmsFactory and NtFactory. Select one factory in main and pass it to the existing functions. With VmsFactory, the one-lane IPC function requests the VMS socket, the two-lane function requests the VMS pipe, and parallel processing requests the VMS thread. A fourth operating system supplies a fourth factory and a startup selection. Adding a fourth operation instead requires a change across all existing factories.

## [cars] Trace two roles through a regional factory

CarFactory exposes createCar and createSpecification. The North American factory pairs a sedan with its regional specification, and the European factory pairs a hatchback with its specification. Assembly uses the Car interface and displaying requirements uses CarSpecification. The pairings are choices in this teaching example.

To review a design, ask where a family is selected and follow all requests for related products from there. Selecting EuropeCarFactory once but constructing a NorthAmericaSpecification directly would undermine the consistency the abstraction provides. A Factory Method can customize one step of a creator’s workflow. Abstract Factory groups several creation operations so a client can choose a compatible set by supplying one factory object.
