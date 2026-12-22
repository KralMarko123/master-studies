## [interpreters] Trace data to its interpreter

A product search receives a category label. If application code combines the label with query instructions before parsing, the database receives one ambiguous string. A [[binding|bound parameter]] gives the database the statement structure and the value through distinct channels. A name containing punctuation can then be searched literally.

Follow values throughout their lifetime. A name stored safely on Monday may be read into an unsafe report builder on Friday. Storage preserves the value’s contents, not a guarantee about its future contexts. Document databases, directory filters, command processors, templates and logs each interpret particular characters or structures differently. Choose a structured API for each destination and keep log fields separate from the record format.

## [queries] Keep the query shape under application control

For a search by name and category, choose a prepared JDBC statement, a Spring Data derived method or a JPA query with bound values. An ORM helps when its parameter facilities are used. If application code assembles the query text itself, that decision reintroduces ambiguity. Binding a search value still leaves business questions, such as whether a wildcard is an intended search feature.

A sort column changes the structure of a query. Offer a small [[allowlist|allow-list]] such as name or price and map each option to a field chosen by the application. Check lengths, types and accepted values at the boundary. When the results are later displayed, encode for their output context. Binding a database value and rendering it safely address different stages.

## [layers] Limit damage and collect evidence

A stored procedure needs review wherever it creates an internal query. Keep database credentials outside source code and grant the runtime account only the operations required for its job. An unexpected database error should give the customer a useful generic response and the support team a correlation ID. Record diagnostics in protected logs without credentials or sensitive parameters.

During review, follow a product name from the request through the repository to the report. Static analysis can point out flows to inspect. Test the real data-access layer with ordinary names containing apostrophes, unsupported sort choices and boundary lengths. Verify the expected rows and order. A passing test covers the chosen behavior; it complements inspecting the query structure.

## [model-output] Review an AI-assisted reporting feature

A model can suggest repository code for a developer to review. Compare its proposal with the same binding, authorization and privilege requirements as handwritten code. Generated text also needs an explicit contract at runtime. For an assistant that helps users choose reports, have it propose a report identifier and typed filters. Let trusted application code validate the selection, enforce access and execute a predefined query with bound values.
