# Signing key

`aibotstudio.p12` is the Android release signing key for AI Bot Studio.

| Field | Value |
|---|---|
| Keystore | `signing/aibotstudio.p12` (PKCS12) |
| Store password | `aibotstudio` |
| Key alias | `aibotstudio` |
| Key password | `aibotstudio` |

The GitHub Actions workflow uses it so every APK carries the same signature and
installs over the previous one as an update. `scripts/patch-android.js` adds the
signing config to the Capacitor-generated Gradle project.

Because the key is in a public repository, anyone can read it. That is fine for
a free, self-contained app with no server-side accounts, and it is what makes
the automated build work without extra setup. To move it out of the repo:

1. `base64 -w0 signing/aibotstudio.p12 > key.b64`
2. Add it as a repository secret `AIBOTSTUDIO_KEYSTORE_B64`, plus
   `AIBOTSTUDIO_STORE_PASSWORD`, `AIBOTSTUDIO_KEY_ALIAS`, `AIBOTSTUDIO_KEY_PASSWORD`.
3. In the workflow, decode the secret to a file and export
   `AIBOTSTUDIO_KEYSTORE` pointing at it — the patch script already reads that
   variable.

**Never** use this key for an app that talks to a server with accounts you care
about; generate a fresh key and keep it in secrets.
