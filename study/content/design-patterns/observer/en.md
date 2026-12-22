## [subscribe] Register interest in a changing model

A sale changes after a line item is added. The total displayed in an open window must follow the model. If the Sale class stores a particular window class and invokes its controls, domain logic becomes coupled to that presentation. Instead the window registers through an observer interface. Once the sale is updated, it notifies registered observers through that interface. New views can register independently and a closed view can detach.

The subject maintains the subscription relationship. Each concrete observer decides what the notification means for its own state. This supports one subject with zero, one or many dependents at runtime.

## [protocol] Choose when and what to notify

In the alarm example a listener receives an event from the alarm system and decides whether to sound or perform another action. A [[push|push notification]] can carry the relevant changed values. With pull, the subject announces a change and observers query what they need. Push can reduce extra queries but requires agreement on the payload. Pull narrows the notification contract but each observer may need further calls.

Notify after the subject reaches a consistent state. Otherwise a view can read an updated quantity with an old total. Broad notifications may trigger unnecessary work or cascades. An observer attached to several subjects needs a way to identify the source. Explicit detachment prevents stale subscriptions, and a change manager can coordinate update order when dependencies become complex.

## [clocks] Trace two displays of one state

The lecture’s TimeKeeper updates time and notifies its observers. A clock display can use the time to format its own zone, while an alarm display also checks whether its threshold was reached. The timekeeper needs neither display’s class. In the Java example multiple observers present one number in different bases. Their representation changes independently while the subject retains a single value.

For an exam trace, mark registration, the state change, the notification and each observer’s reaction in order. Distinguish the subject’s update from each view’s update. The .NET IObservable and IObserver interfaces give those roles explicit contracts, together with a subscription handle used to unsubscribe.
