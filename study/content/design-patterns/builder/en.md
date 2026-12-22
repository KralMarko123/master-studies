## [problem] Find meaningful construction steps

A product with many optional parts can lead to long constructors. A caller choosing a few options must remember the order and supply placeholders for the rest. A subclass for every combination makes the set of classes grow as options multiply. Builder moves assembly into a separate object with named construction steps. The partly assembled product can remain private while those steps run.

The important design question is which steps make sense across representations. A car assembly sequence can request seats, an engine and instruments. One builder might construct the actual car while another records the corresponding instructions in a manual. The sequence names what to do, and each builder determines the meaning of the request for its product.

## [roles] Separate recipe, builder and product

The Builder interface declares the supported steps. A ConcreteBuilder owns the intermediate state and assembles the Product. The optional [[director|director]] knows a useful order of calls and receives a builder from the client. Replacing that builder lets the same recipe generate another result. When only one caller needs a short custom sequence, the client may call the steps itself.

The director should only need the construction interface. Products from two builders need not share a base type, so the client can retrieve the result from the concrete builder after assembly. A construction interface that exposes details specific to one representation makes this separation less useful. Extra classes are justified when the sequence is reused or the representation genuinely varies.

## [pizza] Trace two pizza orders

In the C++ and Java examples, the waiter receives a Hawaiian or spicy pizza builder. For each new order, the waiter starts a fresh product and asks for dough, sauce and topping in sequence. The spicy builder and the Hawaiian builder choose different ingredients for those same requests. The customer obtains the assembled pizza after the sequence. Starting a fresh product prevents toppings from carrying over to the next order.

The C# example uses a [[fluent|fluent interface]]. Each configuration method returns the builder so the caller can chain choices such as size and dough. The final build operation produces the pizza. Chaining describes the call syntax; the feature that makes this a builder is the separate object that gathers configuration and constructs the result.
