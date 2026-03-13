# TRUTH_CLASSIFICATION_v1.0

## Levels of Truth

| Level | Definition | State | Action |
| :--- | :--- | :--- | :--- |
| **0** | **Invalid Schema** | Malformed / Malicious | Reject + Log Violation |
| **1** | **Cryptographically Valid** | Signature Verified | Ready for Contract Check |
| **2** | **Schema + Contract Valid** | Version & Structure Matched | Forward to Internal Logic |
| **3** | **Cross-service Consistent** | Dependency Contract Validated | Prepare for Persistence |
| **4** | **Fully Committed** | Persisted to Audit Logs | Final Acknowledge to Client |
