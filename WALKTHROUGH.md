# LoyalX Prototype — Walkthrough

**Audience:** Project Lead, dev team, stakeholders
**Prepared by:** Anik Roy · Product Designer, Gotipath
**Date:** April 2026
**Prototype:** React + Vite · runs at `http://localhost:5180`

---

## 1. Why this prototype exists

The live LoyalX admin console works but has friction points that will block tenants during onboarding and daily use. We audited the platform end-to-end (see `loyalx-research/loyalx-tenant-admin-digest.md` and `loyalx-creation-flows-digest.md`), documented **30 prioritised UX improvements** in `loyalx-ux-improvements.md`, and then built this interactive prototype so the team can **see, click and feel** the fixes before dev estimates.

The prototype is not a rewrite. It's a decision aid — it shows how the screens should behave once the changes land.

**Three concrete goals:**

1. Prove that a first-run **Guided Setup Wizard** turns "empty dashboard" into a working program + tiers + rules + rewards in under 5 minutes.
2. Show what each existing screen looks like after applying the 30 UX fixes (copy, hierarchy, banners, undo, previews, misconfig warnings).
3. Give devs a reference implementation of the **design system, role model and state patterns** so the production build has a stable foundation.

---

## 2. What's covered

| Area | Role | Status |
|---|---|---|
| Dashboard + KPIs + activity chart | Tenant | ✅ |
| Guided Setup Wizard (4 steps) | Tenant | ✅ |
| Programs — list, create, edit, detail, duplicate | Tenant | ✅ |
| Earning Rules — 7 rule types, live preview, misconfig warnings | Tenant | ✅ |
| Tiers — list, create, edit, detail, boundary map | Tenant | ✅ |
| Rewards — list, create, edit, detail, bundle & dynamic pricing | Tenant | ✅ |
| Marketplace · Partnerships · Voucher Codes · API Keys | Tenant | ✅ |
| Users · Redemptions · Ledger · Audit Logs · Analytics · Settings | Tenant | ✅ |
| Command Palette (⌘K) + role switcher | Global | ✅ |
| Offers (create, submit, edit, detail, rejected/under-review banners) | Partner | ✅ |
| Invitations (accept/decline) · Settlements · Partner Settings | Partner | ✅ |
| Design system reference page | Global | ✅ |
| Tenants / Partners marketplace / Offers review queue / Admins | Platform | ⏸ Deferred to Phase 6 |

---

## 3. Tech stack

- **Vite 8 + React 19 + TypeScript** (path alias `@/*` → `./src/*`)
- **Tailwind v4** with `@theme` tokens (no tailwind.config) — full design-token driven
- **shadcn/ui** (new-york style, neutral base) — Button, Card, Tabs, Dialog, Dropdown, Command, etc.
- **Zustand** with `persist` middleware — auth, entity store, wizard state, command palette
- **React Router v7** — nested routes + role-aware wrappers
- **Recharts** — dashboard area chart
- **date-fns** — relative + absolute time formatting
- **Sonner** — toast notifications (redesigned, see §5)
- **Inter** + JetBrains Mono — font-display swap

No backend. All data is mocked in `src/fixtures/` and persisted via `localStorage`.

---

## 4. Role model

Role switching is mocked via the bottom-left **Profile menu** → "Switch role". Current role is persisted.

| Role | User | What they see |
|---|---|---|
| **Tenant Admin** | Rakib Uddin (Rakib er Company) | Full program/tier/reward/partnership management |
| **Partner Admin** | bata Bangladesh | Offer creation, invitation inbox, settlements, payout settings |
| **Platform Admin** | _(deferred)_ | Will cover tenant approval, offer review, platform-wide admins |

Same URLs can render different content per role via `SettingsRouter` and `OffersRouter` wrappers in `App.tsx`.

---

## 5. Design system at a glance

### Tokens (layer 1 → 3)

1. **Primitive** — raw color/spacing/radius values
2. **Semantic** — intent-mapped (`--color-primary`, `--color-destructive`, `--color-surface-muted`)
3. **Component** — usage-specific inside components

All defined in `src/index.css` under `@theme`. Swapping brand color = change 3 brand tokens; everything else follows.

### Keep monochrome, add light

Originally pure black/white/grey. We added **desaturated tint palettes** (sky, violet, mint, sand, rose — all ≥ 96% lightness) for:

- Off-white background (`#fbfbfa` instead of pure `#ffffff`)
- Subtle sky-tinted sidebar
- Softer status badges: Active → mint, Draft/Paused → sand, Failed → rose
- Toast backgrounds per variant

The theme still reads as monochrome — but it doesn't feel stark.

### Toast redesign (Sonner)

Before: 356px wide, 14px padding, description at muted-foreground (hard to read).
After: **400px wide**, 16px padding, 20px icon, title at foreground `font-semibold`, description at 13px neutral-600, `shadow-lg`, soft-tinted backgrounds per variant. Applied globally.

### Reusable prototype components

Under `src/components/prototype/`:
- `PageContainer` / `PageHeader` — consistent layout
- `StatusBadge` — 17+ status mappings, auto-selects color
- `TruncatedId` — for UUIDs with copy-to-clipboard
- `EmptyState` — for empty tables / lists
- `FilterBar` / `SearchInput` — list-page filters
- `RadioCards` — 2–7 option selector (used everywhere instead of dropdowns for small sets)
- `FormSection` / `FormField` / `FormActions` — form skeleton
- `LivePreview` / `CalloutWarning` / `CalloutInfo` — side-rail previews
- `ColorPicker` — 10 preset colors (tiers)
- `TagInput` — categories, benefits

---

## 6. Feature walkthrough

### 6.1 First-run Guided Setup Wizard  ⭐ biggest UX win

**Problem:** live platform drops a brand-new tenant on an empty dashboard with 14 sidebar items and no guidance. Observed churn point.

**Prototype:** if `programs.length === 0`, Dashboard auto-redirects to `/setup`.

4-step wizard (`src/pages/setup/`):

1. **Program** — name, type, points label, currency symbol. Uses RadioCards for type (not dropdown).
2. **Tiers** — template picker (Bronze/Silver/Gold preset, or custom), live boundary check.
3. **Rules** — checkboxes for rule types. Each selected rule reveals **inline config** (points per ৳, signup bonus amount, etc.) — no separate page per rule.
4. **Rewards** — seed a few starter rewards. "Finish" calls `bulkCreate` which atomically writes program + tiers + rules + rewards and navigates to the real dashboard.

Wizard state is a separate Zustand store (`useWizard`) so partial progress is preserved if the user navigates away.

### 6.2 Programs

- **List** — filterable table, empty state CTA
- **Create** — `NewProgramPage` with `ProgramForm`. Schedule fields are optional; empty = "Ongoing".
- **Detail** — tabs: Details · Earning Rules (N) · Members
  - **Expired warning banner** — if `endDate` is past, inline warning with one-click Pause
  - **Duplicate** action creates a Draft copy
  - **Delete → Undo toast** (see §6.9)
- **Edit** — reuses `ProgramForm`

### 6.3 Earning Rules  🐛 addresses the live blocker

**Live platform bug:** creating a purchase rule silently fails — no visible error, no success. Observed during creation-flow audit.

**Prototype fixes:**

- 7 rule types defined in `ruleTypes.ts` (purchase, signup_bonus, daily_login, referral, birthday, first_purchase, custom_event)
- Rule type selection uses **RadioCards, always visible** (no dropdown that hides the value on refocus)
- Each rule type reveals its own config fields — no crammed generic form
- **Live preview panel** (right rail) — shows the points formula in plain English: _"A member who spends ৳500 earns 500 Points"_
- **Misconfig warning** — multipliers > 10× show an inline warning with a suggested fix ("Did you mean 1.10× or 10.0×?")
- Universal caps (`maxPointsPerTx`, `dailyCap`) visible on every rule
- Explicit default values — no empty state → NaN bug

### 6.4 Tiers

- List with colored chips
- Create / Edit form has 4 sections: Basic · Qualification · Benefits · Metadata
- **Qualification method** as RadioCards (balance / lifetime / both)
- **TierBoundaryMap** (right rail on detail page) — visualises all tiers on an axis, flags **overlaps and gaps** between tier ranges. Catches a real issue on live where tier boundaries silently overlap.
- 10-preset color picker, grace-period days, custom benefits as tags

### 6.5 Rewards

- List · filterable · empty state
- Create / Edit form: Basic · Pricing · Availability · Metadata
- **Bundle reward** toggle — pick multiple existing rewards to bundle
- **Dynamic pricing** toggle — per-tier price overrides with live preview table
- **Tier availability** — multi-select visible as chips
- Detail page has **Member preview** right rail — shows how the reward appears in the consumer catalog
- Voucher type gets a "Manage voucher codes" shortcut in the overflow menu

### 6.6 Marketplace & Partnerships

- **Marketplace** (tenant) — browse partner offers, import with one click, filter by category
- **Partnerships** (tenant) — view approved + pending + declined partnerships; role-aware so partner sees their own partnership list too
- **Voucher Codes** — bulk status: Available / Assigned / Redeemed / Revoked

### 6.7 Supporting pages (tenant)

All present with real-looking mock data:
- **Users** — member list with tier, balance, lifetime earned
- **Redemptions** — transactional history
- **Ledger** — two tabs: Entries (line-by-line) · Summary (aggregated by type)
- **Audit Logs** — actor, action, IP, browser, timestamp
- **API Keys** — create / revoke with dialog
- **Analytics** — recharts area chart for 30-day activity
- **Settings** — tenant profile, branding, invoicing address

### 6.8 Partner Admin

All at `src/pages/partner/`:

- **Offers List** — partner's own marketplace offers. Status chips for Draft / Under Review / Rejected / Published / Archived.
- **Offer Create / Edit** — similar form discipline as rewards. Commission %, revenue-per-redemption calculator in the form.
- **Offer Detail**
  - Top banner **"Rejected"** — shows `reviewNote` from the LoyalX team, with a resubmit CTA
  - Top banner **"Under Review"** — pulsing dot + expected response window (1–2 business days)
  - **Marketplace preview** right rail — how tenants will see the offer
- **Invitations** — accept / decline partnership requests. Decline asks for optional reason.
- **Settlements** — KPIs (Due / Paid / Disputed / Next payout) + full settlement history
- **Partner Settings** — brand profile, payout method (bKash · Nagad · Bank · SSLCommerz), payout frequency, notifications

### 6.9 Global patterns

- **Command Palette (⌘K / Ctrl+K)** — role-aware quick actions, nav groups, jump-to entities (programs, rewards by name), role switcher, utility links (design system, wizard, reset)
- **Sidebar badges** — grey count badges for drafts, red "attention" badges for pending partner invitations
- **Undo toast** on every destructive action — snapshots the entity before delete, toast has an Undo button that re-adds the snapshot. Applied on Program, Tier, Reward, Rule, Offer delete.
- **Topbar search** — opens command palette
- **Status banners** (reject note, under review, expired) — all use soft tinted backgrounds, never raw red/yellow

---

## 7. UX improvements applied — mapped to research

Condensed from `loyalx-ux-improvements.md`. Full list has 30 items; here are the material ones the prototype demonstrates.

| # | Problem on live | Prototype fix |
|---|---|---|
| 1 | Empty dashboard on first login, no guidance | Guided Setup Wizard (§6.1) |
| 2 | Earning rule creation silently fails | Explicit defaults, live preview, misconfig warnings (§6.3) |
| 3 | Rule type hidden behind dropdown, value lost on refocus | RadioCards always-visible |
| 4 | Tier boundaries can silently overlap | TierBoundaryMap flags overlaps + gaps |
| 5 | No visual preview of rule/reward behaviour | Live preview right rail on every form |
| 6 | Destructive actions irreversible, no confirm | Confirm dialog + Undo toast |
| 7 | Partner rejection notes buried | Banner at top of Offer detail with resubmit CTA |
| 8 | Long sidebar, hard to jump between entities | Command palette (⌘K) with entity jump |
| 9 | Status colors inconsistent (hard red/yellow) | Soft tinted status system |
| 10 | Microcopy generic ("Update", "Save") | Action-specific ("Submit for Review", "Resubmit", "Publish") |
| 11 | Toast text hard to read | Toast redesign (§5) |
| 12 | Dropdowns used for 2–5 options | RadioCards where appropriate |
| 13 | Expired programs keep running with no warning | Inline expired-warning banner with Pause CTA |
| 14 | Voucher reward fulfilment unclear | Shortcut to voucher codes from reward overflow menu |
| 15 | Dynamic-priced rewards hard to audit | Per-tier price preview table |

---

## 8. Out of scope / deferred

- **Phase 6 — Platform Admin**: tenant onboarding review, offer marketplace moderation, platform admins, roles & permissions. Deferred by decision; earlier phases had higher impact.
- **Real backend / auth**: everything is mock. `persist` middleware makes it feel stateful within a browser session.
- **Mobile tenant app**: prototype is desktop-only. Mobile considerations noted in `loyalx-ux-improvements.md` but not built.
- **i18n / Bangla localisation**: copy is in English. BDT, bKash, Nagad, local names used throughout.
- **Permissions / multi-admin per tenant**: single-admin assumption.
- **Loading skeletons / artificial delays**: intentionally skipped so the prototype feels fast.

---

## 9. Demo script (5 minutes)

Recommended click path for the team walkthrough. Start logged in as Tenant Admin, data reset to empty.

1. **Land on empty dashboard** → auto-redirect to Setup Wizard.
2. **Step through wizard** — name program, pick Bronze/Silver/Gold template, tick Purchase + Signup Bonus rules, add one reward. Finish.
3. **Dashboard now populated** — show KPIs, activity chart.
4. **Programs → Rekib er Program** — open detail, show expired banner, click Pause.
5. **Earning Rules tab → open rule** — show live preview, toggle multiplier to 20, show misconfig warning.
6. **Tiers → open a tier** — show BoundaryMap, point out any overlap/gap.
7. **Rewards → New reward** — toggle Dynamic pricing, show per-tier preview.
8. **⌘K** — jump to "Settlements" (switch to Partner role first via ⌘K or profile menu).
9. **Partner role → Offers → create one → Submit for Review** — show banner.
10. **Delete any entity** → Undo from toast → restored.

---

## 10. Handoff notes for devs

### Where things live
- `src/index.css` — all tokens
- `src/stores/` — Zustand stores with persistence
- `src/fixtures/` — mock data
- `src/lib/roles.ts` — nav config per role
- `src/lib/format.ts` — date / BDT / points formatters
- `src/components/prototype/` — reusable prototype components
- `src/pages/{area}/` — one folder per feature area

### Patterns worth keeping

1. **Selectors must return stable references.** Zustand + React 19 is strict about this. `useEntities((s) => s.rules.filter(...))` returns a new array every render → infinite loop. Use `useMemo` over the raw slice instead. Pattern used throughout after fixing `ProgramDetailPage`.
2. **Snapshot-then-delete for Undo.** Capture the entity before calling `delete*`, then include it in the toast's action callback to re-add.
3. **Role-aware routing via wrappers.** See `SettingsRouter` / `OffersRouter` in `App.tsx` — don't split URLs per role.
4. **Wizard state isolated.** A separate Zustand store per multi-step flow keeps step data out of the main entity store until "Finish".
5. **Tokens first.** No raw hex in components. If a new semantic is needed, add a token, then use it.
6. **RadioCards over dropdown** for ≤ 7 options.

### Known limitations of the prototype
- Persist store can drift from code if seed/schema changes — users can hit "Reset" from command palette.
- No pagination on list tables — fine for mock data, would need implementation.
- `localStorage` is the only persistence layer — clearing browser data resets everything.

---

## 11. Next steps

1. **Walkthrough with devs** — use §9 as the click path. Aim: agree on which improvements go in the next sprint.
2. **Phase 6** — Platform Admin surfaces, once Tenant + Partner are signed off.
3. **Production handoff** — port the design tokens and shadcn config as the first dev ticket. Everything else stacks on top.
4. **Re-audit the live platform after Sprint 1** — verify which fixes landed, update the digest.

---

**Related documents**
- `loyalx-research/loyalx-tenant-admin-digest.md` — page-by-page audit of live platform
- `loyalx-research/loyalx-creation-flows-digest.md` — creation flow bugs + gaps
- `loyalx-research/loyalx-ux-improvements.md` — full 30-item improvement list with priorities
- `loyalx-research/loyalx-information-architecture.md` — nav structure
