## [runtime] What actually runs?

A container is an isolated process sharing the host kernel. Namespaces limit what it sees and control groups limit resource consumption. A VM runs a guest kernel. The Docker CLI requests work from the daemon, which coordinates the runtime. On a run request the engine resolves the image, pulls missing layers, adds a writable layer, configures networking and starts the process. A registry stores images. A tag may move to a new image while a digest identifies fixed content.

Images are reusable, read-only templates and each container has its own runtime state. A stopped container can be started again while its writable layer exists. Removing it removes that layer. A restart policy governs what happens when the main process exits.

## [build] Design a cache-friendly Dockerfile

Begin from a suitable base, set a working directory and copy dependency manifests before frequently changing application sources. A source edit can then reuse the dependency layer. Keep unneeded files out of the build context. A multi-stage build compiles in a tool-rich stage and copies the required output into the runtime stage. ENTRYPOINT identifies the executable and CMD can provide its default arguments. Check target CPU architecture when building an image for another machine.

The lecture's build example installs dependencies before copying source, builds the application, then copies the result into a smaller runtime image with production dependencies. A health check periodically tests the application and records its health. BuildKit cache mounts can preserve downloaded dependency packages across builds even when a layer needs to be recreated.

## [compose] Connect a shop and preserve its data

Compose declares services, networks and storage together. An API can reach the database using its service name on the project network. Publishing a port makes a service reachable through the host. Attach a named [[volume|volume]] to the database’s data directory so replacing its container preserves records. A bind mount instead uses a specific host path. Distinguish variables interpolated into the Compose configuration from variables passed into a container. Provide secrets separately and check actual readiness before sending work to a dependency.

In the shop example, the browser reaches the frontend through a published host port. Frontend, API and database join the Compose network, where internal communication can use service names. Compose compares the desired services with the existing project when it runs again. Profiles can enable optional development tools, and overrides adapt configuration for local editing.

## [operate] Review and diagnose a release

Version the Dockerfile and Compose definition. Exclude credentials, local settings and generated dependencies. Keep secrets out of image layers, use a minimal runtime image and run the service with limited privileges. Inspect image contents and dependency reports before publishing. If a service exits, inspect its exit status and logs. If it runs but cannot be reached, check its listening port, network and port mapping. Set resource limits and bound log growth to protect the host.
