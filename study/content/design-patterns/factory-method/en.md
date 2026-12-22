## [document] Who creates a new document?

A multi-document application framework already knows what the New command should do: obtain a document, add it to the collection and open it. The framework author cannot name the document class that a future drawing editor will introduce. Hard-coding that class in NewDocument would make the supposedly reusable framework depend on the editor.

The framework introduces a [[factory-method|factory method]], CreateDocument, whose return type is Document. When NewDocument runs on a MyApplication instance, the call reaches MyApplication’s override and yields a MyDocument. Control returns to the inherited workflow, which registers the result and calls Open through the Document interface. Creating the document is the one step the application author supplies.

## [roles] Read the two class hierarchies

Start at the call site in the Creator. Its operation asks the factory method for a [[product|product]] and uses the operations that product promises. The ConcreteCreator overrides the method to construct a ConcreteProduct. In the previous example Application and MyApplication occupy the creator hierarchy, while Document and MyDocument occupy the product hierarchy. The base creator can provide a default product, or it can leave the factory method abstract and require every concrete creator to supply one.

A drawing editor illustrates [[parallel-hierarchies|parallel hierarchies]]. When the user starts dragging a figure, a line figure can supply a line manipulator and a text figure can supply a text manipulator. Code handling mouse events can call the same manipulation operations for both. Pairing each figure with its helper in the figure’s creation method keeps that mapping close to the figure. Each additional pair may require another creator subclass.

## [selection] Trace a factory that selects by input

In the e-book example, BookFactory receives a format name and chooses an EPUB, MOBI or PDF book. All three implement Open and Read. A recognized name yields a book, after which the same two calls reach the selected implementation. The illustrated factory returns null for an unknown format, so the caller must check the result before opening it.

This illustrates the [[simple-factory|Simple Factory]] idiom. A selector with a conditional centralizes construction. In the subclass-based Factory Method, overriding the creator’s method changes what gets constructed. A creation method can also accept a parameter such as a format, so the presence of a parameter alone cannot tell you which mechanism a design uses.

The pizza example moves the switch out of the order loop into a static factory. Pricing still belongs to each pizza, including the extra-cheese variant that adds to its base price. The image example chooses a GIF or JPEG reader by inspecting the input stream. Once the reader has been chosen, the client requests the decoded image through a common interface. Compare the selection inputs: one comes from an explicit menu choice and the other from the data itself.

## [checkout] Refactor checkout and trace an invalid choice

Suppose checkout, subscription renewal and a mobile API each decide how to construct PayPalGateway or StripeGateway. A new provider would require edits wherever the choice is repeated. Introduce IPaymentGateway with ProcessPayment, put each provider’s processing behind that contract, and move the selection into one factory. Checkout asks the factory for the chosen provider and submits the amount to the returned gateway.

To add a card provider, implement the contract and add its selection rule to the central factory. Review how errors travel as well. In the C# sketch, execution can continue after the exception handler even though there is no gateway. In the Java sketch, payment is processed within the successful path of the try block. For an unknown name, report the problem and stop that payment attempt.

## [choice] Choose an extension point

When a framework owns a stable workflow and application subclasses already specialize its behavior, an overridable creation method gives each subclass a small extension point. Adding a new document implementation can leave the framework’s open-and-register sequence intact. The cost is extra classes when each product needs its own creator.

When a fixed set of user choices maps to implementations, a single selector can be sufficient. It keeps callers independent of concrete constructors but still needs editing when the mapping grows. To justify a design on an exam, name the decision that changes, identify who makes it, and trace one request from selection to use of the product.
