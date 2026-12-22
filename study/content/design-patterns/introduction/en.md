## [experience] Reuse a design decision

Software design connects a requirement with a plan for meeting it. An algorithm can compute the order of search results. A [[pattern|design pattern]] can help a team decide how to let a client switch among ranking algorithms without changing its callers. The reusable idea is the assignment of responsibilities among the objects. The actual classes, names and algorithms come from the application.

Christopher Alexander documented recurring problems in building design and the circumstances in which particular arrangements work. Gamma, Helm, Johnson and Vlissides applied that approach to 23 recurring object-oriented designs. Their catalog gives teams a common vocabulary for experience that might otherwise disappear into one implementation. A design becomes a candidate for reuse when it works across several cases. Adding abstraction for a change nobody expects can make a small system harder to understand.

## [anatomy] Read a pattern description

Read the name, problem, solution and consequences together. The name lets a reviewer refer to the idea briefly. The problem identifies the context, symptoms and preconditions. The solution assigns roles, explains their relationships and describes how they cooperate. The consequences tell you what gets easier, what becomes harder and what the arrangement costs in time, space or flexibility.

Suppose several screens must update after a shared value changes. Observer names the idea. The need for a changing set of interested views is the problem. Registration and notification through a shared interface describe the solution. Easier addition of views and a less obvious update sequence are consequences. A class diagram alone would omit both the reason for choosing the design and the cost of adopting it. A reusable list or hash table sits at a different level: its ready-made implementation can be used directly.

## [mvc] Trace the collaborations in MVC

In the lecture’s Model–View–Controller example, the model holds the data and business rules, a view presents the state, and a controller handles input. When a user changes an amount, several views might need to display the new value. Through [[observer|Observer]], a view subscribes to changes and the model notifies subscribers using a common protocol. A new view can participate without a special case in the model.

Several patterns can coexist in one architecture. Composite lets a container hold other views and treat nested groups uniformly. Strategy allows a controller’s input behavior to vary independently of presentation. Factory Method can specialize view creation. Decorator can add a border or scrolling around an existing view. For each name, identify the particular decision it isolates.

## [catalog] Classify by purpose and scope

A catalog entry supplements the four core elements with intent, alternate names, structure, participants, collaborations, implementation guidance and known pitfalls. Purpose gives three groups. Creational patterns vary how objects come into existence. Structural patterns arrange classes or objects into larger structures. Behavioral patterns organize interactions and divide responsibilities.

Scope adds a second axis. A class pattern expresses variation through inheritance; an object pattern uses collaborating instances. Factory Method is a creational class pattern because subclasses choose the concrete product. Strategy is a behavioral object pattern because a client delegates an algorithm to a replaceable object. This gives six combinations of purpose and scope. Similar shapes can have different intents: Composite models a part–whole tree, while Decorator adds behavior around a component. Other domains, including distributed or real-time systems, have their own pattern catalogs.

## [objects] Separate an interface from its implementation

An object bundles state and the operations through which clients use it. Choosing object boundaries involves granularity, coupling, performance and likely changes. Useful abstractions can describe a policy or an algorithm as well as a real-world entity. An operation’s signature describes its name, parameters and return type. The available operations make up the interface. A type names such a contract; objects of different classes can meet it.

A class supplies representation and implementation. An abstract class can leave operations for subclasses to complete. [[polymorphism|Polymorphism]] allows a call through a common interface to invoke the implementation of the actual receiver at runtime. For example, two views can both respond to draw, each using its own representation. A client can call draw without inspecting the receiver’s concrete class.

The historical OMT diagrams in the lecture show different evidence. A class diagram describes possible relationships among classes; an object diagram pictures particular instances and links; an interaction diagram traces messages over time. In an interaction diagram, follow a request down the participants’ lifelines to see who actually performs it. A class diagram alone cannot tell you which instances are currently connected.

## [reuse] Decide between inheritance and composition

Implementation inheritance lets a subclass reuse representation or behavior from a superclass. Interface inheritance expresses substitutability. A mixin contributes a limited set of operations to other classes, sometimes through multiple inheritance. Programming to an interface keeps client code dependent on the operations it needs, while a separate creation decision selects a concrete implementation.

Inheritance fixes a class relationship in its definition. Object composition lets a receiver hold collaborators and replace them at runtime. In the lecture’s window example, a Window holds a Rectangle and forwards an area request to it. This [[delegation|delegation]] gives the window the behavior it needs without declaring that every window is a rectangle. The extra objects and calls can make execution harder to trace. Generic classes and functions offer another kind of reuse by accepting a type parameter.

Runtime structure is a network of instances. A part–whole relationship assigns responsibility for a component; an acquaintance relationship merely gives one object a reference to another. In the lecture’s diagrams, look for the diamond at the whole end when reading aggregation. Understand the ownership and lifetime contract before drawing conclusions from a pointer field.

## [change] Locate the part of the design that varies

Name the expected change before choosing a pattern. If creation ties a client to a concrete class, a factory or prototype can move that decision. If the algorithm changes, Strategy can isolate it. If an existing interface is inconvenient, Adapter can present the interface that a caller needs. Each choice adds collaborators, so explain which change becomes local enough to justify the additional structure.

An application can use patterns internally to control coupling. A toolkit supplies reusable components that the application calls. A framework supplies cooperating classes and controls the main flow, calling application-provided extensions at agreed points. This inversion of control explains why adopting a framework shapes an application’s architecture. A pattern describes a smaller, more abstract arrangement that can recur inside many applications or frameworks.
