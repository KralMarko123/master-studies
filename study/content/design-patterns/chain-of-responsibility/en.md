## [route] Route a request without naming its receiver

A user requests help for a button. The button can answer with specific help, pass the request to its dialog, or let the dialog pass it to the application. The sender only needs to know where the search starts. The receiver is selected as the request travels along the chain. Each handler examines the request through the common contract and decides whether it can respond.

A chain can follow an existing containment hierarchy, as in context-sensitive help, or connect independent handlers for this purpose. Changing the order can change the result when multiple handlers can answer the same request.

## [contract] Define forwarding and the end of the chain

The base handler can store its [[successor|successor]] and supply a default forwarding operation. A concrete handler either completes the request or delegates to that successor. A request can be a fixed method, carry a type identifier, or be a separate object holding the relevant data. More general request objects support more operations but require an agreed way to interpret them.

Decoupling the sender allows reconfiguration without editing it. The cost is that a chain can end without a match. Specify a fallback, a returned unhandled result or an intentionally ignored request. Test that the end of the chain and overlapping handlers behave as intended.

## [dispatch] Trace a call through dispatchers

In the telephone example the request carries the call category. A local dispatcher can handle local calls and forward other calls to the national or international dispatcher. Trace an international call by writing down each rejection, the forwarding reference followed and the handler that finally accepts. The referral example likewise passes a case to a more specialized participant. The initial sender does not choose the final recipient. If one handler forgets to forward an unsupported request, all later handlers become unreachable for that request.
