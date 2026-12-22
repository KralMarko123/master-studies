## [threat-model] Start with the device and its users

A native app relies on operating-system APIs and communication between components. A hybrid app also has a WebView boundary where web content meets native capabilities. Cross-platform runtimes and third-party plugins add dependencies to review. List the sensitive data, each place it travels and which component can read it before choosing controls.

The lecture distinguishes a lost or stolen device, a malicious neighboring app, an untrusted network and the device owner acting outside the service’s rules. Lock-bound encryption helps protect a locked, lost phone. A [[sandbox|sandbox]] separates applications. TLS protects data in transit. The backend remains responsible for permissions and business decisions even when an app or device reports that it is genuine. The OWASP Mobile Top 10 groups risks, while MASVS states security objectives that a team can verify.

## [platform] Isolation, permissions and trust on Android and iOS

Android gives applications separate Linux identities and private storage. SELinux policy further constrains access. Request only permissions needed for an actual feature, at the point when the user can understand why. Review exported activities, services, receivers and providers because an exported entry point can receive input from another app. Verified boot and application signing check the integrity of system software and the identity associated with application updates.

iOS combines signed code, an application sandbox and signed entitlements for specific capabilities. Its Data Protection classes determine when file keys are available. Class A supports sensitive files needed only while unlocked. Class B supports files already open when the device locks. Class C allows access after the first unlock since boot, useful for some background tasks. Class D is still hardware-bound but lacks a passcode-dependent lock condition. The Secure Enclave supports protected key operations. On either platform, server-verified [[attestation|attestation]] supplies a risk signal alongside user authentication and authorization.

## [storage] Choose storage by sensitivity and availability

First decide whether anything needs to remain on the phone. Fetch sensitive records on demand when offline access is unnecessary. Keep ordinary preferences, such as theme choice, in a settings store. For sign-in persistence, use revocable credentials and protect them with platform facilities. Android Keystore stores key material and can protect the key used to encrypt a token in private storage. iOS Keychain can store a small secret and constrain when it is accessible. A device-only setting is appropriate where moving the secret to another device would violate its purpose.

An encrypted file protects only one copy. Consider backups, application logs, crash reports, screenshots in the app switcher, clipboard entries and notifications. Decide which data the user needs on the lock screen, exclude sensitive material from backups when appropriate and remove tokens when sessions end. Match the protection class to actual background access needs.

## [keys] Protect key operations and review app capabilities

Use reviewed platform cryptography and authenticated encryption so that altered ciphertext is detected. Follow the algorithm’s requirements for fresh nonces. With a hardware-backed key, the app asks the platform to perform an operation using a key handle. A biometric prompt can authorize that particular key operation. A success flag in the interface carries much less evidence than a completed cryptographic operation that a service can verify.

A shared service secret embedded in the distributed app is copied to every installation. Keep service credentials on the backend and issue narrowly scoped, revocable access to the app. Include app actions exposed to assistants in the permission review. Limit the data they receive, require confirmation for consequential actions and keep sensitive information out of prompts and diagnostic records.
