## [identity] Separate a claim from its proof

Entering an account name identifies the account. Proving control of an authenticator authenticates the claimant. Authorization then determines which actions the account may perform. Factors include knowledge, possession and inherence. A password and a second memorized answer both use the same factor.

Store passwords using a dedicated, slow password-hashing function with a unique salt. The salt gives equal passwords distinct stored hashes, and the work factor raises the cost of checking guesses. Framework encoders can record the algorithm used, verify a legacy hash on a successful login, and replace it with the current hash while the password is available. Allow long passwords, screen commonly compromised choices and limit repeated attempts.

## [sessions] Carry identity across requests

An opaque session ID refers to state held by the server. It is a [[bearer|bearer credential]]: possession can suffice to use the live session. Let the framework generate an unpredictable identifier. Rotate it at login and privilege changes, invalidate the old value, and keep it out of URLs and logs. Apply idle and absolute timeouts. On logout invalidate the server session and clear the cookie.

A signed JWT instead carries claims. The receiver verifies the signature with its configured keys and allowed algorithm, checks the issuer, intended audience and expiry, and then applies authorization. A signature alone does not hide the claims. Immediate revocation is straightforward for server-held sessions. Short token lifetimes or additional server-side revocation state help when signed access tokens are used.

## [passkeys] Compare sign-in and recovery assurance

Registration of a [[passkey|passkey]] associates a public key with the account and the relying party. During authentication the server issues a fresh challenge. The authenticator uses its private key and the server verifies the signed response, challenge and site information. The site binding helps the user prove possession to the intended service. In contrast, a manually entered one-time code supplies a second factor without the same origin binding.

Device-bound keys and synced passkeys differ in how a person retains access after a lost device. Consider a second registered key or securely stored, one-time recovery codes. Notify the account owner about recovery changes. A recovery process based solely on a familiar voice or a weak fallback would undermine the assurance of an otherwise strong login.

## [framework] Trace the framework’s decisions

Spring Security chooses the first matching filter chain, so a narrow API rule must precede a general rule. In form login, the authentication filter passes a credential to an authentication manager. A suitable provider loads the account and uses a password encoder to verify it. The resulting security context carries the authenticated identity and authorities to later authorization checks. Require fresh authentication for sensitive account changes when an older remember-me credential provides insufficient assurance.

Use risk signals to prompt additional verification and review their effect on legitimate users. Treat AI-generated login code as a draft: verify the password encoder, cookie attributes, session rotation and recovery checks against the framework configuration. Where a person needs support, use an established verified channel. Record the decision without storing passwords or session IDs.
