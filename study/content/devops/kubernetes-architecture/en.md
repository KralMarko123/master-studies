## [control] From desired state to a running Pod

Submit a Deployment to the API server. After validation the desired state is persisted in etcd. Controllers notice differences from observed state and request changes through the API. The scheduler assigns an unscheduled Pod to a suitable node. The node’s kubelet asks its runtime to start the containers and reports their condition. This repeated [[reconcile|reconciliation]] keeps working after the original command finishes. Check the current cluster context and namespace before applying a manifest.

## [workloads] Choose a workload and update it

Containers inside a Pod share its network and can share declared volumes. A sidecar suits a helper with the same lifecycle. Labels and selectors group Pods. A Deployment manages ReplicaSets, and a ReplicaSet maintains a replica count. Changing the Pod template creates a rollout. maxSurge bounds extra Pods and maxUnavailable bounds unavailable replicas. Readiness gates traffic and graceful termination lets in-flight requests finish. Choose a Job for work that completes, a CronJob for a schedule, and a DaemonSet for a helper on each eligible node.

With four replicas, maxSurge of 1 and maxUnavailable of 0, the rollout creates a fifth Pod running the new version. It waits until the new Pod is ready before terminating an old one, then repeats. This protects available capacity if the cluster can schedule the extra Pod. A StatefulSet provides stable identities and persistent storage for workloads that require them.

## [route] Route traffic only to ready instances

Pods can be replaced with new IP addresses. A Service provides a stable name and address and uses selectors to find matching backends. ClusterIP serves internal callers. NodePort and LoadBalancer provide additional ways to reach the service. Keep non-sensitive configuration in ConfigMaps and restrict access to Secrets. Environment variables are set at startup, while updated mounted configuration still requires the application to reread it. A startup probe allows slow initialization, readiness controls admission to traffic, and liveness can trigger a restart. Tying liveness to a temporarily unhealthy database risks restarting every otherwise healthy API replica.

CoreDNS resolves the Service name and an EndpointSlice tracks backend addresses and readiness. If none are ready, increasing replicas alone will not help until the readiness issue is understood. Session affinity can keep a client associated with a backend; shared application state is still necessary when a session must survive replacement of that backend.

## [diagnosis] Follow evidence to the failing object

Start with the intended namespace and inspect the workload, Pods and recent events. Pending can reflect scheduling constraints. Repeated restarts call for container status, previous logs and probe results. For a running application that receives no traffic, compare Service selectors with Pod labels and examine ready endpoints. A Pod phase summarizes the Pod, while a container can be waiting, running or terminated. Use both levels to explain what should change.
