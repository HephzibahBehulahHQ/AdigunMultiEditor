# MultiEditor independent account backend: local review checkpoint

**Production update, 2026-12-13.** Supabase migration `20261213113346` installed the MultiEditor namespace and the initial worker proof hash. Edge Function version 2 normalizes the gateway's internal URL before enforcing the product route and Origin checks. Hosted preflight returned HTTP 204 and the account status request returned HTTP 200 without starting a guest trial. The browser activation flag is enabled. Live email delivery and an authenticated browser sign-in/sign-out are separate acceptance checks.

The native account flyout uses the opaque-ticket contract. It requires the exact production origin and the explicit `multieditor-online-accounts` meta flag with content `enabled`. An account status request must succeed before the flyout offers credential entry. Challenge tickets stay in memory and the session ticket is scoped to the current tab's session storage. Sign-out clears that tab's session and requests the server's sign-out step. Browser workspace actions keep using local storage and manual saving.

The original source review follows for traceability. Native base: `5ce0735dcc2ffc97247edc85097717ea5c067169`.

This is an independently owned copy of the reviewed existing opaque-ticket adapter and provider-OTP/product-membership/session/proof contract. Namespace, Origin, function slug, secret names and crypto purposes are MultiEditor-specific; the provider is fixed to owner project `fqcbfnktdvqojyezxeis`. No new password algorithm or shared runtime was introduced. The established product credential-proof field and provider email verification remain the existing contract.

Source provenance is the existing Oscilloscope candidate at `bca8e10aab89cc3b007c7aeb0fbb53d0fa0ee332`: core Git blob `331eb57c05ce172702681fbbe657c7b1d9061db6`, transport `39f4baeaa988829c1b03d594d0db948859099d96`, SQL `3b921eb9856173bd431e8a04180d841065322b11`. Reversing the product namespace reproduces the reviewed canonical core/transport/SQL hashes; the provider pin is explicitly corrected to fqcb. These are provenance references, not runtime imports or shared deployment dependencies.

## Exact boundary

- Function: `adigunmultieditor-accounts` at `https://fqcbfnktdvqojyezxeis.supabase.co/functions/v1/adigunmultieditor-accounts`.
- Browser Origin: `https://adigunmultieditor.hephzibahbehulah.com` only.
- Namespace: `adigunmultieditor_private`, its five private tables and seven `public.adigunmultieditor_*` RPCs.
- Secret names only: `ADIGUNMULTIEDITOR_ACCOUNT_SECRET`, `ADIGUNMULTIEDITOR_ACCOUNT_RPC_PROOF`; built-ins `SUPABASE_URL`, `SUPABASE_ANON_KEY`. No values were generated, read, copied or installed.
- `config.toml`'s `project_id` is a local CLI workspace identifier, not a new hosted project. The server provider guard rejects any target except fqcb. No CLI link, migration, secret or deployment command was run.
- Public gateway JWT verification is disabled for this dedicated guest/OTP opaque-ticket endpoint, as in the reviewed adapter. Its own exact Origin, bounded envelope, encrypted ticket and proof/JWT/provider-OTP checks remain mandatory. This does not grant direct private-table access.

The browser exchanges bounded JSON `tickets` / `ticketUpdates`, not cross-site cookies. Internal Cookie/Set-Cookie conversion is confined to this product's Edge process. Tickets are JS-accessible bearer credentials, not HttpOnly browser cookies. Future frontend storage/CSP and actual cross-origin Safari acceptance remain separate review gates.

The guest ledger uses a server-HMAC installation key and database-generated `expires_ms = started_ms + 240000`; first-entry insert-on-conflict-do-nothing cannot extend a lease. Expired tickets cannot remint, and a valid signed-in product session takes priority. A UI session ticket is not universal Admin revocation or authorization for future private document APIs; those still require provider JWT and product verified-session RLS. No cloud documents or local-project upload are added.

## Local verification and deliberate limits

`node --test tests/product-account-edge.test.mjs tests/product-account-provider.test.mjs tests/product-account-source-boundary.test.mjs` passes17tests. They exercise actual local WebCrypto/core/transport and mock all provider and ledger calls: exact CORS/Origin/route/body bounds, cookie independence, immutable lease/replay/expiry/concurrency, member priority, ticket tamper, cross-product Origin/secret/crypto-purpose rejection, fixed provider/RPC scope and no returned provider credentials. The current native public staging allowlist excludes all backend/config/SQL/test sources while preserving the original index bytes. SQL checks are static invariants, not database execution.

Deno is unavailable locally. Dedicated source-only CI pins setup-deno commit `22d081ff2d3a40755e97629de92e3bcbfa7cf2ed` and Deno `v2.9.9`, reruns the Node contract/packaging tests, typechecks the entrypoint without executing it, then exercises actual Deno HTTP on loopback with only `127.0.0.1` network permission. CI results are recorded separately; this is not hosted provider-gateway acceptance. No live function, database atomicity, email delivery, real provider identity, WebKit/Chromium cross-origin acceptance, write/deploy permission or production account readiness is claimed.

The SQL filename is deliberately `DRAFT_...sql` so it cannot be mistaken for an approved migration version. Root must review actual migration history, the current verified namespace-absence receipt, existing Auth/pgcrypto prerequisites, exact grants/proof installation and an atomic installation plan before selecting a version or applying it. Preserve all existing users/global Auth settings/other product namespaces. No proof-hash seed or installer is included.

## Next approval boundary

Root reviews the concrete local diff first. Only separately authorized operations may install this namespace/proof, set this product's secrets or deploy this dedicated function. Frontend activation must separately preserve native localStorage/dirty work and solve its current CSP/network contract: the live page currently has no CSP, and native URL imports intentionally use credential-free arbitrary HTTP(S) fetches. Blindly restricting whole-page connect-src to fqcb would break those imports. Do not copy ticket credentials into native documents or global fetch headers.

No frontend, Pages publisher/allowlist, CNAME, DNS, route, binding, global Auth setting, user or provider state was changed in this checkpoint.

## Source-only hardening checkpoint

The server core now pins its own product/internal Origin and fqcb provider, rejects privileged provider redirects, requires the exact JSON base media type, and permits only its production RPC prefix. The opaque transport also validates the fqcb URL Origin and exact JSON MIME. These changes independently adapt the reviewed DrawSheet backend at `4a91f8cecfb321762b748fb43b6d2143db58c085`; crypto formats/purposes, account/session contract, private ACL and draft migration bytes remain unchanged. No shared runtime import is introduced.

The hosted gateway's actual `Request.url` normalization is **not accepted by the loopback tests**. The Deno loopback fixture explicitly reconstructs the intended public URL. Actual hosted CORS, entry/version/runtime and URL handling remain owner-reviewed operational gates; do not weaken the Origin requirement based on an assumption.

`supabase/tests/adigunmultieditor_account_isolation.sql` is a review-only rollback acceptance candidate, based on the exact DrawSheet fixture SHA256 `ffb8af54bf8fd8871f6e7705e5d0bd681968deaabc90df3519ce4a07b9297332`. It refuses an already provisioned proof table, uses only a synthetic proof inside a transaction, checks non-null lease results, immutable/expired deadlines, wrong proof/JWT denial, direct private-table exclusion and the actual anon wrapper. It creates no Auth user/session. Never delete or overwrite existing proof/data merely to run it. The draft is still unversioned until fresh shared history/namespace review and separate authorization.

Source CI runs the real draft SQL plus rollback fixture in a disposable PostgreSQL16.9 database with explicit minimal Auth-schema shims. That checks SQL execution/constraints/roles/lease behavior in that fixture; it is **not** Supabase schema compatibility, provider JWT signature/OTP/member success, hosted SQL concurrency or actual installed/provider acceptance. The CI bootstrap refuses any database name other than `multieditor_contract_fixture` and any existing Auth schema; it is not part of any provider installer. No provider credentials are available in that job. Real source CI results must be recorded before merging this checkpoint.

No native source, public staging policy, frontend, customer account/project, Control manifest, provider state, migration history, secret value or deployment is changed here. The private source and both SQL fixtures remain outside the public artifact allowlist. No production proof seed or provider installer is included; synthetic proof insertion occurs only in a rolled-back test fixture.
