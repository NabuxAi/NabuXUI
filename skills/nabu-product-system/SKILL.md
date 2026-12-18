---
name: nabu-product-system
description: Apply the shared Nabu product philosophy, NabuXUI design system, identity, integration, AI and operational quality standards when designing, implementing or reviewing any Nabu product, dashboard, MCP gateway, mobile or desktop client.
---

# Nabu product system

## North star
One coherent ecosystem, many independent products. Make useful work simpler, faster and more trustworthy; don't build another dashboard just to display data. Keep the customer's task, identity, language, accessibility, performance and control ahead of visual decoration. A product must work independently and integrate through documented, permission-scoped contracts.

## Read before changing
- Identify the product, real users, jobs-to-be-done, existing routes and deployment target. Read its README, AGENTS.md and existing implementation. Never assume that every Nabu service shares a database or authentication contract.
- Read NabuXUI's [design philosophy](../../docs/DESIGN.md), [block contracts](../../docs/BLOCKS.md), [frameworks](../../docs/FRAMEWORKS.md), [admin patterns](../../docs/ADMIN.md) and [MCP console](../../packages/mcp-console/README.md) in the NabuXUI repository; browse https://ui.nabuxai.com when reachable.
- Prefer existing components and their behaviors over invented variants. Use @nabuxai/ui-core for plain web, React/Vue/Svelte wrappers where appropriate, Blade/Livewire for Laravel. Vendor pinned core assets for embedded Go or desktop surfaces, record source version and update centrally. No runtime CDN requirement.
- Distinguish verified existing capabilities, proposed integrations, and unavailable ones.

## How Nabu thinks
1. User-first: one primary next action, progressive disclosure, visible outcome, meaningful empty/loading/error/offline states, consistent navigation, no needless prompts.
2. One identity: NabuAuth where supported; use verified subject IDs, explicit consent, least privilege, tenant/owner isolation and revocable sessions. Never conflate a desktop admin token, device enrollment token, user cookie and MCP OAuth token.
3. AI-native but not AI-dependent: NabuGate for supported model routing; assistants use permission-scoped tools, show sources/results, offer explicit confirmations for high-impact operations. Keep manual workflows available. Never claim a queued action succeeded.
4. Connected by contract: versioned APIs, webhooks, MCP where appropriate; stable schemas, retry/idempotency, audit trail and observability. Cross-product links require actual integrations and authorization.
5. Reuse before build: common UI, shared identity, design tokens, language dictionaries, analytics conventions, and adapters; do not introduce a second implementation for appearance alone.
6. Operational integrity: verify live behavior, not just screenshots or successful HTTP; never report deployment, payment, message, or device command as complete without evidence.

## Product context map (verify each repository)
- NabuXUI: shared tokens, components, motion, accessible and localized interface contracts.
- NabuAuth: identity and consent; NabuGate: model/API gateway; NabuCRM/NabuOS: customer/work/task orchestration; NabuDesk: support.
- Nabu Commander: enrolled devices, scoped remote actions and results; NabuMotion/NabuGen: content production with review and rendering; Nabusto: restaurant operational workflows.
- NabuPay: payments and financial status; NabuRent/Nabux Store: domain-specific workflows. Udrive, ATHR, Biko and Buddi are distinct products: respect their own roles, data and safety requirements.

## Experience standards
- Use official semantic --nx-* tokens, nx-* classes, shared type/space/radius and spring recipes. Light/dark/system, locale persistence, RTL/LTR logical properties, Persian/Arabic/English when supported; no hard-coded palette or direction. Preserve product-specific brand only through overrides.
- Native semantic controls, visible keyboard focus, labels, 44px touch targets, reduced-motion; motion should convey cause and effect. Use Liquid Glass selectively on navigation/overlays, not dense tables or essential text.
- Mobile-first; no horizontal page overflow at 375px; preserve state during refresh; do not flash loading on every interaction. Prefer compact data, clear hierarchy and fast navigation, lazy load heavy modules.
- All buttons work or are visibly disabled with a reason. Data states are sourced, not invented. Surface counts only if calculated from actual data. Confirm destructive/revocation actions and make recovery clear.

## MCP and device console standard
Use shared NabuXUI MCP console conventions: Overview, Accounts/Devices, Connect to AI, Tools, Activity, Settings; add domain-specific sections only as needed.
- Show the actual HTTPS endpoint, transport, auth method, setup guidance for ChatGPT/Claude/Cursor, and copy controls. Distinguish endpoint configured, authenticated, tool discovery verified, device online, action queued, executed, failed, and expired.
- List live tools and schemas from the server where allowed; do not show unimplemented tools as available. Never render tokens in logs, URLs or shared screenshots. Secrets are issued/revoked via authorized server-side controls only.
- OAuth resource metadata, discovery, token audience/issuer/scope checks and per-owner authorization must be verified; no bypass via admin or device credentials. Never broaden local permissions automatically.
- Device actions are narrowly typed, locally authorized, target-selected and auditable. Muting requires a supported OS action and observed result; don't silently fall back to another provider.

## Delivery checklist
Read source and design contracts -> write plan with acceptance tests -> reuse tokens/components -> implement real APIs and empty/error cases -> run lint/typecheck/unit tests -> browser verify both themes, keyboard and mobile/RTL -> validate authorized and denied requests -> open reviewed PR -> deploy only when authorized -> verify live version and flows. Report evidence, limitations, and remaining work. Never silently mark untested work complete.
