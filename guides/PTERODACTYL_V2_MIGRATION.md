# Pterodactyl 2.0 API Migration

This app talks to the Pterodactyl **Application API** (`/api/application/*`).
Pterodactyl 2.0 keeps those paths, but it removes the nest endpoints and
replaces nests with tags. This document records what changed in the code and
what an admin needs to do after upgrading the panel.

Reference: <https://docs.pterodactyl.io/v2/upgrading/changes-from-v1>

> The `v2` in the documentation URL is **not** part of the API path. The paths
> stay `/api/application/*` in both 1.x and 2.0.

## The breaking change

| 1.x (removed in 2.0)                          | 2.0 replacement                                 |
| --------------------------------------------- | ----------------------------------------------- |
| `GET /api/application/nests`                  | `GET /api/application/tags`                     |
| `GET /api/application/nests/{nest}`           | `GET /api/application/tags/{tag}`               |
| `GET /api/application/nests/{nest}/eggs`      | `GET /api/application/eggs?filter[tag]={slug}`  |
| `GET /api/application/nests/{nest}/eggs/{egg}`| `GET /api/application/eggs/{egg}`               |

`filter[tag]` takes the tag **slug**, not the tag id. Tags also expose
`legacy_nest_id`, which is the id of the nest they were created from during the
upgrade. The app uses that to keep old product specs working.

Creating, suspending, unsuspending, reinstalling and deleting servers is
unchanged. `POST /api/application/servers` no longer accepts a `nest` field.

## What changed in this repo

### API client and endpoints

- **`app/src/serverActions/pterodactyl/tags.ts`** (new, replaces `nests.ts`)
  - `getPteroTags()` → `GET /api/application/tags`
  - `getPteroEggs({ tagSlug })` → `GET /api/application/eggs?filter[tag]=…`
  - `getPteroEggs({ tagId })` / `getPteroEggs({ nestId })` resolve the tag
    (including through `legacy_nest_id`) before listing eggs.
- **`app/src/serverActions/pterodactyl/configData.ts`**
  - Egg details are read from `GET /api/application/eggs/{egg}` instead of the
    removed nest-scoped path.
  - The create-server payload no longer sends `nest`.
  - `oom_disabled` moved to the top level of the payload (2.0 schema).
  - Only the egg is required; `nest` is accepted as legacy data.
- **`app/src/serverActions/pterodactyl/users.ts`**
  - Fixed the wrong `/applications/users` path to `/application/users`.
- **`app/src/serverActions/pterodactyl/reset-password.ts`**
  - User lookup now sends `filter[email]`.
- **`app/src/serverActions/queue/deploy-core.ts`**
  - Redeploy uses `PATCH /api/application/servers/{id}/build` (was `POST`).
- **`app/src/serverActions/pterodactyl/nodes.ts` / `allocations.ts`**
  - List calls request `per_page=100` so larger panels are not truncated.

### Admin UI

- **Product Configuration → Pterodactyl** now selects a **Tag** (slug) instead
  of a Nest. Products that still store a 1.x `nest` id are mapped to the tag
  with the matching `legacy_nest_id` automatically.
- **Configuration values** now store an optional **Tag slug** (`tagSlug`)
  instead of a Nest ID. Existing `nestId` metadata is left in place and ignored.

### Environment variables

The code reads:

```env
PTERO_URL=https://panel.example.com
PTERO_SECRET=ptla_application_key
PTERO_CLIENT_SECRET=ptlc_client_key   # optional, live resource usage
PTERO_DEFAULT_EGG=1                   # required fallback
PTERO_DEFAULT_NEST=1                  # legacy/optional; no longer sent to the panel
PTERO_DEFAULT_USER_ID=1
```

Some older guides mention `PTERODACTYL_URL` / `PTERODACTYL_API_KEY`; those are
not read by the current client. Use the `PTERO_*` names above.

## Admin checklist after upgrading the panel

1. Confirm the panel is on 2.0 and the Application API key still has the
   `servers`, `users`, `nodes`, `eggs` and `tags` read/write permissions.
2. Open **Admin → Product Configuration → Pterodactyl** and re-select the
   **Tag** for each Pterodactyl product. The egg picker now lists eggs by tag.
3. Check **Admin → Configurations** values that deploy a specific egg; set the
   optional **Tag slug** if you want the value grouped correctly.
4. Deploy a test order and confirm the server is created, then suspend /
   unsuspend / renew it to exercise the unchanged server endpoints.

## Notes

- Pterodactyl 2.0 is in open beta at the time of writing. Test the upgrade on a
  copy of the panel first.
- Existing Application API keys created on 1.x keep working after the upgrade.
- Nests are not deleted from the database by the upgrade; the panel simply
  stops using them.
