## [web] Follow a browser request

Open a course list in a browser. The browser is the client: it requests a resource over HTTP and receives a response. HTTPS protects the exchange with TLS. HTML describes structure, CSS controls appearance, and JavaScript can update the DOM, the browser’s tree of page objects. An API defines how programs exchange information. JSON is one possible format for the data.

A static host returns a file prepared before the request. A publisher can write a lesson in Markdown, generate the page at build time and serve that file to every visitor. A dynamic multi-page application (MPA) can instead look up the latest enrolments and render an HTML document on the server for each request. Opening another course normally requests another document. The first response already contains readable content, but navigation can discard form input or scroll position.

In a [[spa|single-page application]], an initial document loads a JavaScript bundle. Selecting a course can request JSON, update the URL and redraw only the course panel. A mobile client can reuse the same data API. Subsequent transitions can be quick, but the first render depends on downloading and executing code. Distinguish where content is prepared from how navigation works: a static host can serve the files of an interactive SPA.

## [mobile] Native apps and WebView wrappers

A native team builds with platform tools, for example Kotlin and Jetpack Compose on Android or Swift and SwiftUI on iOS. Platform controls, hardware access and smooth interactions come at the cost of separate implementations, specialist skills and store releases.

A hybrid app packages HTML, CSS and JavaScript inside a native wrapper. Its [[webview|WebView]] renders the interface using a browser engine supplied by the platform. A Capacitor camera call crosses a bridge to a platform-specific plugin. The plugin requests permission, talks to the camera and returns a result asynchronously. The caller must also handle denial, cancellation and unavailable hardware.

This arrangement suits a forms-heavy application maintained by a web team. Rendering a long list creates many DOM nodes, and frequent transfers across the bridge add overhead. Each plugin also needs maintenance as the operating system changes. A store listing alone tells you little about how the interface is rendered.

## [cross] Two routes to cross-platform UI

React Native runs shared JavaScript or TypeScript and maps components to native views. A list can therefore use platform scrolling and accessibility behavior. Modern native integration can use JSI to connect JavaScript with native code. The app’s interface does not need a WebView.

Flutter describes the interface as a tree of Dart widgets. For a mobile release, ahead-of-time compilation produces machine code and Flutter’s engine draws the interface. The result can look consistent across platforms, while imitating an individual platform’s conventions takes deliberate design. Both approaches can share a large part of an application, but still need platform builds, device tests and native integrations for specialized hardware.

## [pwa] Choose the web as the delivery platform

A [[pwa|progressive web app]] opens from a URL. Start with an experience that works in a browser, adapt it to different screens, then enhance it with installation, offline access or notifications where supported. The browser and operating system determine which capabilities are available. The lecture contrasts the web’s reach through links with the time people spend in installed apps; these measure different behaviors.

A PWA involves three distinct responsibilities. The [[manifest|web app manifest]] supplies the application’s identity and launch metadata. A service worker can control how requests are answered. The app shell provides the common interface around changing content. A manifest describes a name, short name and icons, while start_url selects the launch page, scope identifies the navigation area, and display chooses a presentation such as standalone. None of these fields populates an offline cache.

## [offline] Trace an offline navigation

A dedicated web worker can run a computation away from the page’s main thread and communicate by message. A [[worker|service worker]] has a different role: it is event-driven and can intercept requests from pages it controls. It cannot edit the page DOM. A secure context is needed, with localhost available for development.

On installation, a worker can prepare a named cache of shell assets. Activation provides an opportunity to clear obsolete caches. Later, a fetch handler can return a matching cached response or try the network. Cached HTML, CSS and JavaScript can restore the frame of the application without a connection. A lesson that was never cached still needs a network response or an explicit fallback. Decide separately how fresh each kind of data must be.

## [install] Inspect installation and offline behavior

Installation adds an operating-system entry that launches the web app. Browser promotion and installation menus vary. On supported Chromium browsers, a page can save the beforeinstallprompt event and offer installation after a user action. Other browsers use their own controls, such as Add to Home Screen. A missing custom prompt is not evidence that the offline logic failed.

Use the Squoosh example from the lecture. Visit once while online, inspect the manifest, service worker and Cache Storage in developer tools, then simulate offline mode and reload. Compare a cache hit with a first visit that has never fetched the necessary files. Checking both paths tells you more than simply seeing an icon on the home screen.

## [choice] Select an architecture for a scenario

For course notes distributed by link, a responsive web app is easy to reach and update. If students revisit lessons on a train, cache the shell and selected lesson content. For an existing web team shipping forms through an app store, a hybrid wrapper can reuse the web UI. If fluid native scrolling matters across two platforms, evaluate a cross-platform implementation on actual devices. For specialized hardware or demanding background execution, verify each required API before committing to a PWA.

The lecture’s retail case studies compare outcomes with an earlier experience. Faster loading, offline behavior and easier return visits changed together, so a conversion increase cannot be attributed to installation alone. Platform policy can also change. Revisit capability tests on the target devices when deciding between a browser app and a store release. The next lecture builds on this decision with caching strategies, local databases and synchronization.
