# Security Specification — Terapi Tapak Kilat Malang Viewer Counter

## 1. Data Invariants

- Only one public counter document is allowed: `/stats/views`.
- All other paths in Firestore are strictly denied by the global default-deny catch-all rule.
- `count` must be an integer within `[1, 1000000000]`.
- On initial `create`, `count` must equal `1` and `updatedAt` must equal `request.time`.
- On `update`, `count` must strictly increment by `+1` (`incoming().count == existing().count + 1`), `updatedAt` must equal `request.time`, and only `['count', 'updatedAt']` may be modified.
- `list` and `delete` operations on `/stats/{statId}` are completely forbidden.
- No PII is ever stored in Firestore (booking form submits directly to WhatsApp).

## 2. "Dirty Dozen" Adversarial Payloads

1. **Create arbitrary document ID (`/stats/evil`)**: `PERMISSION_DENIED` (`statId == 'views'` fails).
2. **Create with inflated count (`{ count: 999999, updatedAt: serverTimestamp() }`)**: `PERMISSION_DENIED` (`count == 1` fails).
3. **Create with negative or zero count (`{ count: 0, updatedAt: serverTimestamp() }`)**: `PERMISSION_DENIED`.
4. **Create with shadow/ghost field (`{ count: 1, updatedAt: serverTimestamp(), isAdmin: true }`)**: `PERMISSION_DENIED` (`hasOnly` fails).
5. **Create with spoofed client timestamp (`{ count: 1, updatedAt: '2026-01-01' }`)**: `PERMISSION_DENIED` (`updatedAt == request.time` fails).
6. **Create with string count (`{ count: '1', updatedAt: serverTimestamp() }`)**: `PERMISSION_DENIED` (`count is int` fails).
7. **Update jumping by +100 (`existing.count + 100`)**: `PERMISSION_DENIED` (`incoming().count == existing().count + 1` fails).
8. **Update resetting or decrementing (`count: 1` or `existing.count - 1`)**: `PERMISSION_DENIED`.
9. **Update injecting ghost field (`{ count: existing.count + 1, updatedAt: serverTimestamp(), hacked: true }`)**: `PERMISSION_DENIED` (`hasOnly` fails).
10. **Update omitting `updatedAt` or passing fake timestamp**: `PERMISSION_DENIED` (`updatedAt == request.time` fails).
11. **List query on `/stats`**: `PERMISSION_DENIED` (`allow list: if false`).
12. **Delete `/stats/views`**: `PERMISSION_DENIED` (`allow delete: if false`).
