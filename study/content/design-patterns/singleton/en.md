## [identity] Specify what must be unique

Suppose all print jobs in a running application must go through one queue. A [[singleton|singleton]] controls how its instance is obtained and provides a known access point. A restricted constructor prevents ordinary client construction. The accessor holds or creates the sole instance and returns it on every call. Two variables can therefore refer to the same queue, and an update through one is visible through the other.

State the scope precisely. One instance in a running application says nothing about another process on a different machine. A group of static utility functions may supply convenient operations without needing an instance. A singleton is justified when the identity and lifecycle of one object matter.

## [lifetime] Keep access and ownership consistent

A private default constructor alone does not close every path to a second C++ object. Copying the returned object by value can create another instance unless copying is restricted. Deleting the shared object can leave all its other users holding dangling references. Returning a reference communicates shared access, but the implementation still needs a clear ownership and shutdown policy.

The lecture compares a class-static pointer with a function-local static object. A dynamically allocated instance needs an owner that arranges orderly release. A function-local static object can use language-managed destruction. Other long-lived services might still depend on it during shutdown, so their destruction order matters. Explicitly destroying and later recreating an object does not repair references that already point to its former lifetime.

## [concurrency] Reason about simultaneous first access

With [[lazy|lazy initialization]], the first caller triggers construction. Two threads can both observe an empty reference before either stores a result. Both could then construct an instance. The requirement is that construction occurs once and every caller observes a fully initialized object. A scoped lock protects the critical section and releases the lock even if the work fails. Test synchronization of initialization separately from synchronization of later writes to shared data.

The slides compare synchronized access, double-checked locking, eager static initialization and the Java holder idiom. In double-checked locking the second check inside the lock handles the case where a different thread finished constructing while this one waited. Correct publication also requires the memory-ordering guarantees of the language. The unsynchronized pointer checks in the historical C++ examples are unsuitable as a portable implementation. A runtime-supported initialization facility avoids the need to implement those guarantees manually.

## [design] Decide whether global access is justified

Subclassing raises a scope question: should there be one instance for the whole hierarchy, or one for each concrete type? The lecture’s parameterized C++ approach distinguishes a print queue from an error log. Each type has its own access point; repeated access to one type still returns its instance. This choice must follow the resource being coordinated.

Global lookup can hide a dependency. A report generator that calls a global log may silently depend on state left by an earlier test. Supplying a logger to the constructor makes that dependency visible, and the application can still pass the same shared logger to every generator. Evaluate the need for shared identity separately from the need for global access.
