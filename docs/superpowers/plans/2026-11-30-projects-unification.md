# Projects Unification Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show all seven projects under one Projects section on Home, `/projects`, the legacy `/individual-project` listing, and the sidebar, with both game projects last.

**Architecture:** Extract the existing category/order sorting rule into one shared helper, keeping Web projects before System projects and Game projects last. Keep existing detail URLs: work projects use `/projects/[slug]`, individual projects use `/individual-project/[slug]`.

**Tech Stack:** Astro 4, TypeScript, Astro content collections, pnpm.

**Spec:** `docs/superpowers/specs/2026-11-30-projects-unification-design.md`

## Global Constraints

- Keep existing detail URLs working.
- Show a single Projects section/menu instead of separate Work Project and Individual Project labels.
- Sort Visual Novel Geometri and Riverbend last, in that order.
- Do not add dependencies or redirects.

## Review Focus

- An individual project may be linked to the wrong detail route; verify every card and sidebar URL against its `kind`.
- Category sorting may not leave both games last; assert the final two project slugs are `game-geometri`, then `riverbend`.
- Legacy `/individual-project` may still show only individual projects; verify it renders the unified list too.
- Sidebar active state may fail on detail routes; verify all project pages use the unified `projects` menu item.
- Translated card titles/descriptions may regress when replacing hardcoded Home cards; verify Home cards still render EN and ID text.

## Files

- Create `src/lib/project-order.ts`: shared category-then-order sort for project entries.
- Modify `src/pages/index.astro`: replace the split hardcoded/dynamic sections with one dynamic Projects list.
- Modify `src/pages/projects.astro`: list all project entries.
- Modify `src/pages/individual-project.astro`: preserve the legacy route but show the same unified listing.
- Modify `src/components/SideBarMenu.astro`: one Projects dropdown containing all projects.
- Modify `src/pages/projects/[slug].astro` and `src/pages/individual-project/[slug].astro`: use the unified sidebar active item and Projects breadcrumb/back link.

## Tasks

### Task 1: Shared order and unified lists

**Files:**
- Create `src/lib/project-order.ts`
- Modify `src/pages/index.astro`
- Modify `src/pages/projects.astro`
- Modify `src/pages/individual-project.astro`

- [ ] Export `sortProjects(projects: CollectionEntry<"projects">[]): CollectionEntry<"projects">[]` from `src/lib/project-order.ts`. Sort by category order Web Dev, System Dev, Game Dev, then by `data.order`.
- [ ] Use the helper for all projects on Home, with one Projects heading and each card linking according to `kind`.
- [ ] Use the helper on `/projects` and the legacy `/individual-project` listing, showing all seven cards on both.
- [ ] Run `pnpm build` and assert Home, `/projects`, and `/individual-project` each include all seven projects, with `game-geometri` and `riverbend` last in that order.

### Task 2: Unified sidebar and detail navigation

**Files:**
- Modify `src/components/SideBarMenu.astro`
- Modify `src/pages/projects/[slug].astro`
- Modify `src/pages/individual-project/[slug].astro`

- [ ] Replace the Work Project and Individual Project sidebar sections with one Projects dropdown using `sortProjects` and links selected by project `kind`.
- [ ] Set both detail route templates to active item `projects`, and make both back links point to `/projects` with label Projects.
- [ ] Build and verify the sidebar contains one Projects menu, every detail page is generated, and existing individual detail URLs remain available.

### Task 3: Final verification

- [ ] Run `pnpm build` and check the final two entries on Home and both listing pages are Visual Novel Geometri and Riverbend.
- [ ] Check generated HTML has one Projects heading per listing and no Work Project / Individual Project section headings.
- [ ] Run `git diff --check`; commit the implementation and push to `origin main` using the repository's configured Ega identity.
