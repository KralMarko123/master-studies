## [cloud] Choose boundaries and responsibilities

A region contains availability zones. Distributing replicas across zones limits the impact of one zone failing, provided dependencies are distributed too. A cloud network groups subnets with routes and traffic rules. For a managed Kubernetes cluster the provider may operate the control plane while the team still chooses node capacity, permissions, exposure and workloads. Compare on-demand capacity with longer commitments and interruptible capacity according to demand and tolerance for interruption.

In the lecture's network example, a public load balancer can route traffic to workloads in private subnets. Route tables determine network paths. Security groups control traffic at attached resources, network ACLs apply to subnets, and Kubernetes NetworkPolicy constrains traffic between Pods. IAM roles grant scoped permissions to people and services, preferably with temporary credentials.

## [state] Follow a change from configuration to apply

A resource declares an object for Terraform to manage. A provider communicates with the corresponding platform API. Initialize the working directory, validate the configuration, and inspect the plan before applying. Terraform uses configuration, refreshed observations and [[state|state]] to identify creations, updates and replacements. A plan showing replacement deserves review for data loss or downtime. Store team state in a protected remote backend with locking and restrict access because state may contain sensitive values.

The plan can be reviewed in CI after format and validation checks. State links declarations to real infrastructure objects, so a shared state backend needs controlled access and locking to coordinate a team. A saved plan should correspond to the reviewed configuration and current state before it is applied.

## [reuse] Reuse a module while keeping environments separate

Variables supply environment inputs, locals name shared expressions, and outputs expose selected results. A module packages compatible resources behind these inputs and outputs. A data source reads an existing object. A resource takes responsibility for its lifecycle. Use stable keys for repeated resources and separate production state and permissions from development. A manual change creates drift: compare it with the intended configuration before accepting or reversing it. To adopt an existing resource, describe its intended configuration, import its identity and review the resulting plan. Pin dependencies, review upgrades and check policy before apply.

The count meta-argument creates indexed copies, while for_each keys copies by their identifiers. Stable keys prevent unnecessary changes when a collection is edited. A dependency normally follows from an expression referring to another resource, with depends_on available for a hidden dependency. Production and development can call the same module from separate configurations and state locations.

## [operate] Hand over a ready cluster and account for its cost

Terraform can provision the network and cluster. Kubernetes then manages application workloads through its API. Verify the chosen environment and cluster context before deployment. Tag resources with owners and environments, set budget alerts, and plan removal of short-lived test infrastructure. An idle cluster may continue to incur charges for nodes, storage or load balancers. Verify what a cleanup plan removes and what remains. When a state lock blocks a change, first establish who holds it and whether a legitimate operation is still running.
