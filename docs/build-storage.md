# Build storage stages and external setup

## Current state
No authentication/backend integration, provider configuration, or environment files were present on inspection. The live frontend remains guest/local. It does not show a fake sign-in button or claim cloud sync. No backend was provisioned or published.

Local stages are separate modules, without commits:
1. `weaponProgression.ts`: explicit level:phase checkpoint keys, independent rank.
2. `buildHistory.ts` / `buildProvider.ts`: typed revisions, Undo/restore, migration decisions and storage contracts.
3. `directImport.ts` / existing App/scanner: safe direct import and optional corrections.
4. Reference SQL and this setup document: account storage preparation only.

## Guest data and recovery
The old `solarisnexus.character-builds.v1` key is read as a backward-compatible migration source and is left intact. New writes use `solarisnexus.build-history.v1`. The envelope contains the current library, UUID revision, version number, canonical character/form IDs, stable `character:<canonical-id>` build IDs, timestamps, source, up to 20 revisions per character, and one pre-import Undo snapshot. History stores build data, never image files or OCR/player/QR content.

Web Locks serialize same-origin saves; expected-revision comparison rejects stale tabs. Browsers without storage locks do not silently use an unsafe overwrite fallback: editing and recovery export remain available, with a saving error. External tab changes pause automatic saving. Export recovery before using Reload saved revision. Failed saves retain the current document in memory and, if possible, a separate per-tab recovery key. The active UI accurately distinguishes saving, confirmed local save, and failure. Local storage can be cleared by the browser; export important builds.

Undo restores the imported character's exact pre-import build, skills, chain and weapon, replacing any later edits to that character. Other character builds survive. Restoring a history row appends a new revision rather than rewriting the old row. If an import created a new character build, Undo removes that newly created build and returns to the prior selection. Its imported revision remains available in history.

## Provider decision / external setup still required
Supabase is provided as a concrete, optional reference adapter and SQL migration, not assumed to be your chosen or configured service. To enable real accounts, approve/select a project/provider, provide its HTTPS project URL and **publishable** key, choose supported hosted-auth sign-in methods and allowed redirect URLs, and apply/review the migration in that project. This repository does not currently wire a hosted-auth session into the frontend. Implement that wiring and test it before enabling account UI. No service-role/secret/admin credentials belong in Vite variables.

The adapter takes `(projectUrl, publishableKey, session, currentSession, fetch)`. It accepts only `sb_publishable_` keys. Obtain access tokens through the provider's hosted auth/client session lifecycle, never password handling written here. A public project URL/key alone is not authentication. Auth session generations must increment on every sign-in/sign-out/account change. A stale provider instance rejects requests before sending and after receiving, even if the same user signs back in.

`BuildProvider.load()` reads account-owned data; `save(document, expectedRevision)` must return only after the backend confirms the exact revision. HTTP 409 becomes an actionable revision conflict; never automatically retry with a newer revision and overwrite. Recover local edits and reload/merge explicitly instead.

### Required frontend auth wiring (blocked on provider setup)
Show real sign-in/sign-out plus loading/errors from hosted auth. Keep guest and account repository instances separate. On sign-out or auth change, synchronously invalidate pending jobs/saves, increment session generation, discard private active account state, and render guest state; never put account data into the guest key. Abort network requests where supported, and ignore all late responses. No account data should flash during initialization. The prepared adapter handles stale-session result rejection, but this lifecycle UI is not claimed complete.

After sign-in, explicitly offer migration. `guestMigrationConflicts` lists canonical character/form collisions. `migrateGuestBuilds` requires a keep-account/keep-guest choice for every conflict; guest wins create a recoverable account snapshot first. Save the resulting document using the account revision just loaded. A concurrent account update must cause 409 and require a new comparison. Do not silently migrate or delete guest data. Guest/account migration UI awaits the real auth/session wiring.

## Schema and authorization
`supabase/migrations/202612020001_build_libraries.sql` stores one atomic library envelope per auth user, including bounded character revisions. Atomic whole-library revisions prevent cross-device lost updates across Echoes, skills, chain and weapon. Each build's stable ID is scoped by owner. Canonical forms are seeded from the current repository; update that seed when adding IDs.

RLS allows authenticated users to select only `auth.uid() = owner_id`; anonymous access is revoked. Browser table writes are revoked. The restricted write RPC accepts no owner ID, checks `auth.uid()` itself, serializes each owner's transaction, compares the expected UUID, enforces increasing versions/bounded history/canonical IDs, then writes that owner's row only. Its security-definer ownership checks are essential: do not relax them. The function's PUBLIC/anon execute access is revoked. Apply migrations using trusted project administration, never client credentials.

Provider references used for this design:
- https://supabase.com/docs/guides/database/postgres/row-level-security
- https://supabase.com/docs/guides/getting-started/api-keys

## Deployment acceptance checks still required
Run migration against an authorized test project and test two isolated real users: own read/write works; user A cannot select/update user B; anon cannot read/write; RPC cannot choose another owner; stale revision yields 409; initial-write races yield one winner; history bounds reject invalid data. Test sign-out during load/save, account switching, explicit migration choices and conflicts, offline errors, recovery export, and no private account UI after sign-out. These checks cannot pass without a configured backend. The SQL and adapter have not been represented as deployed or security-tested.

## Progression and scanner policy
Both supplied reference weapons have exactly 14 checkpoints. `20:0` and `20:1` are different and show ATK122 vs153. No intermediate stat interpolation occurs. Scanned level with unknown phase remains reference information; phase is not inferred from level or decorative diamonds. New scanned rank is null/unknown; the same weapon keeps its existing rank. Manual weapon selection retains its established Rank1 default, labelled as a manual setting. Rank-specific passive values stay independent of checkpoints and preserve supplied conditions/categories/durations. Chain state stays keyed to exact character/form IDs; inspection does not activate nodes. Chain effects and weapon stats are not damage/score calculations.
