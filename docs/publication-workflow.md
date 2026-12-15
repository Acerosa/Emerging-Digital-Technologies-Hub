# L2E curriculum publication workflow

Authoritative route for publishing additional teaching content to the
Exploring New and Emerging Digital Technologies hub. Established by the
successful catalogue releases **0.3.51** (hub PR #46, backend PR #95) and
**0.3.52** (hub PR #47, backend PR #96).

Do not invent a second publication architecture. Do not use Supabase MCP for
content authoring or catalogue generation.

## Identifiers

| Item | Value |
| --- | --- |
| Hub repository | `Acerosa/Emerging-Digital-Technologies-Hub` |
| Backend repository | `Acerosa/learning-platform-backend` |
| Hub id | `l2e-exploring-emerging-digital-technologies` |
| Course key | `gateway-level-2-digital-it-skills` |
| Delivery group | `L2E-DELIVERY-A` |
| Hosted project | `hubwpkrqndorznwzvaer` (RR NHC Hub) |

## End-to-end sequence

1. **Local content authoring** in this hub (`scripts/author-week-N.js`, content package under `content/l2e-exploring-emerging-digital-technologies/`).
2. **Hub package generation** — author scripts update `package.json` and related JSON; version bump (for example `0.3.52`).
3. **Local validation** — student-facing content rules, catalogue alignment, hub tests, learner-bundle security, production build.
4. **Backend fixture** — copy the reviewed package into `learning-platform-backend/supabase/data/generated/` (force-add; the directory is gitignored by default).
5. **Reviewed publication migration** — new timestamped SQL under `supabase/migrations/` that embeds the package, calls `preserve_entity_visibility_statuses`, `assert_package_marking_coverage`, inserts `platform.curriculum_publications`, projects the catalogue, and idempotently provisions `L2E-DELIVERY-A` assignments.
6. **GitHub pull requests** — separate hub and backend feature branches / PRs.
7. **CI** — hub build; backend repository validation, ops script tests, database tests (`supabase start` applies migrations).
8. **Merge** after required checks pass and established approval requirements are met.
9. **Hosted apply** — authorised Supabase CLI against the linked production project (see below).
10. **Migration repair** — *conditional* only when CLI apply did not record history (see below).
11. **Read-only production verification**.
12. **Hub Pages deployment** verification after the hub PR merges.

## Where content is authored

- Author scripts: `scripts/author-week-N.js` (extend from recent weeks; do not regenerate completed weeks unnecessarily).
- Package source of truth: `content/l2e-exploring-emerging-digital-technologies/package.json` (plus `weeks.json`, `sessions.json`, `activities.json`, `curriculum.json`).
- Student-facing rules: `.cursor/rules/student-facing-content.mdc` and `docs/student-facing-content.md`.
- Week pages / nav: `week-N/index.html`, `src/config.ts`, `src/pages/HomePage.tsx`.

Admin Draft → Publish to Platform exists for other hubs. **L2E teaching weeks use git-reviewed migrations**, not the Admin browser publish path, so visibility preservation and assignment provisioning stay reviewable in PRs.

## Catalogue and marking

- Formative marking specs are embedded in activity blocks (`correctOptionId`, classification categories, short-response / reflection contracts).
- Publication-time coverage is enforced by `platform.assert_package_marking_coverage` inside the migration **before** insert.
- Local alignment: `npm run check:catalogue-alignment` (hub) and `node --test scripts/ops/tests/l2e-catalogue-alignment.test.mjs` (backend fixture).
- Learner packages must not expose answer keys — `check:learner-bundle` on the hub build.

## Backend migration shape (L2E)

Follow the pattern of:

- `20261214190000_publish_l2e_weeks_13_14_0_3_51.sql`
- `20261215120000_publish_l2e_weeks_15_17_0_3_52.sql`

Requirements:

- Dollar-quote the embedded JSON with a unique tag that does not appear in the package (for example `$l2e_pkg_0352$…$l2e_pkg_0352$`). Both opening and closing delimiters must include the trailing `$`.
- Expect the previously published version (refuse otherwise).
- Call `platform.preserve_entity_visibility_statuses(v_package, v_previous)` so administrator week/session posts survive republication.
- Ship new weeks as `planned` unless the lecturer has approved otherwise.
- Leave prior activity versions and learner progress in place.
- Provision assignments with `ON CONFLICT … DO UPDATE` for `L2E-DELIVERY-A` only.

See backend `docs/migrations.md`, `docs/content-publication.md`, and `docs/l2e-publication-workflow.md`.

## Validation commands (hub)

```bash
npm run typecheck          # must pass (npx tsc --noEmit)
npm test
npm run check:catalogue-alignment
npm run build
npm run check:hub-security
npm run check:learner-bundle
```

Prefer `npm run check` once typecheck is green (it chains typecheck and tests).

## Coordinating pull requests

| Change | Repository | Typical branch |
| --- | --- | --- |
| Activities, week pages, hub tests | Emerging-Digital-Technologies-Hub | `feat/l2e-weeks-…` |
| Fixture + publish migration + CHANGELOG | learning-platform-backend | `feat/l2e-…-0.3.xx` |
| Typing / progress UX (no catalogue bump) | Emerging-Digital-Technologies-Hub | `fix/…` |

Merge hub and backend independently when each CI is green. Apply the backend migration only after the backend PR is on `main`.

## Hosted deployment (authorised CLI)

After the backend PR is merged and the migration file is on `main`:

```bash
cd learning-platform-backend
git checkout main && git pull

# Apply the reviewed migration once (write confirm — established path for 0.3.51 / 0.3.52)
npx supabase db query --remote --yes -f supabase/migrations/YYYYMMDDHHMMSS_publish_l2e_….sql

# Conditional: only if history was not recorded by the apply path
npx supabase migration repair --status applied --yes --remote YYYYMMDDHHMMSS

# Read-only verify
npx supabase db query --remote --yes --read-only "select package_version, jsonb_array_length(package->'activities') as activities, jsonb_array_length(package->'weeks') as weeks from platform.curriculum_publications where hub_code = 'l2e-exploring-emerging-digital-technologies' and course_key = 'gateway-level-2-digital-it-skills' and status = 'published';"
```

### Migration repair

Repair is **not** a universal step. Use it only when:

1. The SQL body has been verified as successfully applied, and
2. Hosted migration history does not yet list that version.

Do not repair a migration that failed or was never applied.

### When Supabase access is required

| Operation | Supabase? |
| --- | --- |
| Authoring, package generation, local tests | No |
| Opening hub/backend PRs, CI | No |
| Applying the reviewed publish migration | Yes — CLI write once after merge |
| Production verification | Yes — CLI `--read-only` |
| Mid-authoring production audits | **No** — do not request permissions for this |
| Supabase MCP | **Not required** for this workflow |

Do not request service-role credentials, disable RLS, or run unreviewed production SQL.

## Visibility and student progress

- New weeks stay `planned` until posted via `admin_api.set_week_visibility` / Admin UI.
- Publications must call `preserve_entity_visibility_statuses` so prior posts/unposts are kept.
- Do not delete assignments, reset production, or rewrite historical marking.
- Do not bump catalogue versions for pure technical maintenance unless curriculum content changes.

## References

- Hub PRs: [#46](https://github.com/Acerosa/Emerging-Digital-Technologies-Hub/pull/46), [#47](https://github.com/Acerosa/Emerging-Digital-Technologies-Hub/pull/47)
- Backend PRs: [#95](https://github.com/Acerosa/learning-platform-backend/pull/95), [#96](https://github.com/Acerosa/learning-platform-backend/pull/96)
- Backend companion doc: `learning-platform-backend/docs/l2e-publication-workflow.md`
