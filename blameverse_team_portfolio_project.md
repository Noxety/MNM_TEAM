# BlameVerse — Comedy Team Portfolio Website

> **Tagline:** We Code. You Blame.  
> **Project type:** Internal team portfolio + public-facing comedy showcase  
> **Stack:** Laravel + React + Inertia.js + TypeScript + Tailwind CSS + shadcn/ui

---

## 1. Project vision

Build a polished, highly animated team portfolio website for **BlameVerse**. The visual style should combine a premium technology-company website with playful developer humor.

The site introduces the team as if they are an elite software organization, while the copy, team titles, portraits, stats, and interactions make it clear that the company does not take itself too seriously.

Examples of the tone:

- “We turn coffee into production incidents.”
- “Responsibility is distributed across the team.”
- “Works on my machine.”
- “Our QA department is currently investigating who approved this feature.”

The humor should be friendly and workplace-safe. Admins must be able to edit all public-facing jokes and captions rather than hardcoding them.

### Main goals

1. Present BlameVerse as a memorable technology brand.
2. Show team members with funny uploaded photos and comedy-style profiles.
3. Organize members by job level, such as Manager, Senior Developer, Developer, Junior Developer, Designer, and QA.
4. Provide a protected admin area for complete CRUD management.
5. Deliver a visually impressive, responsive experience with tasteful 3D effects and smooth animations.
6. Keep the site maintainable so new roles, members, images, and content can be added without code changes.

---

## 2. Existing project assumptions

Start from the existing Laravel + React starter kit. Do not create a separate frontend application.

- Use Laravel for database, validation, authorization, and file storage.
- Use Inertia.js to connect Laravel pages to React.
- Use TypeScript for React components and page props.
- Use Tailwind CSS and the existing shadcn/ui components.
- Reuse the starter kit's authentication and layout where appropriate.
- Use the existing route conventions and coding style.
- Do not replace working starter-kit functionality without a clear reason.

Before implementation, inspect the repository and identify its Laravel version, React/Inertia setup, authentication scaffolding, UI component paths, and current upload/storage conventions.

---

## 3. Brand and art direction

### Brand

**BlameVerse**

Suggested supporting phrases:

- We Code. You Blame.
- Responsibility Not Found.
- Bugs Are Just Unexpected Features.
- Building Tomorrow's Problems Today.
- 404: Accountability Not Found.

Use these as editable content. Avoid putting every joke on the page at once.

### Visual direction

Create a premium dark technology aesthetic with playful details:

- Deep charcoal / near-black background.
- Electric violet, acid lime, or cyan as accent colors.
- Soft gradients, subtle grain, glows, and glass-like panels.
- Large expressive typography.
- Strong spacing and clean information hierarchy.
- Funny visual details used sparingly: bug icons, warning labels, fake system statuses, commit references, and “blame reports.”
- Team photos should be the main visual focus.

The design should feel like a real creative software studio, not a cluttered meme page.

### Logo direction

Create a simple wordmark for **BLAMEVERSE**. A small abstract bug, warning mark, or terminal cursor can accompany the wordmark. Keep the logo legible at small sizes and do not depend on a complex illustration.

---

## 4. Public website structure

### 4.1 Home page

Build a high-impact landing page with these sections:

#### A. Navigation

- BlameVerse logo.
- Home.
- The Team.
- Our “Expertise”.
- About.
- Contact / Hire Us (optional).
- Admin link only for authenticated authorized users.

Use a sticky or floating navigation bar with a compact mobile menu.

#### B. Hero section

Suggested content:

**Headline:**  
“Meet the people behind the bugs.”

**Supporting text:**  
“We are a highly coordinated team of developers, designers, and professional problem explainers. We build software. The bugs build character.”

Buttons:

- Meet the Team
- View Our “Work”

Visual treatment:

- Oversized headline with animated word reveal.
- Floating 3D objects such as a cube, terminal window, bug-shaped abstract object, or rotating geometric shapes.
- Subtle parallax response to pointer movement on desktop.
- A clear fallback on mobile and reduced-motion settings.

#### C. Fake company statistics

Display editable, clearly humorous metrics, for example:

- `99.9%` — Confidence in the demo.
- `404` — Responsibilities found.
- `∞` — Cups of coffee consumed.
- `1` — Machine where it works.

These are entertainment content, not real business claims. Store them as editable site content or define them in a simple configuration if a CMS is not required.

#### D. Featured team

- Show selected members in an attractive card grid.
- Include photo, name, job title, level, short comedy bio, and a funny status.
- Clicking a card opens the member detail page or a profile dialog.
- Provide a “Meet the whole team” link.

#### E. Our “expertise”

Use playful service cards:

- Turning requirements into “creative interpretations”.
- Debugging by asking who committed last.
- Making responsive layouts look good on our screens.
- Deploying with confidence and a backup plan.

Keep the underlying service descriptions editable.

#### F. BlameVerse principles

Examples:

- If it works, it was teamwork.
- If it breaks, check the latest commit.
- Never deploy on Friday (unless someone says it is safe).
- Documentation is a future team member's problem.

#### G. Footer

- Logo and tagline.
- Navigation links.
- Social links, if configured.
- Copyright year.
- Small rotating footer joke, if desired.

### 4.2 Team listing page

Route suggestion: `/team`

Features:

- Responsive team-member grid.
- Filter by department and level.
- Search by member name or role.
- Optional “featured” filter.
- Sort by display order.
- Funny empty state, e.g. “No suspects found.”
- Only show active/public members.

Each card should contain:

- Portrait image.
- Name.
- Job title.
- Level badge.
- Department.
- Short comedy tagline.
- Optional status label such as “Currently blaming the API”.
- View profile action.

### 4.3 Team member detail page

Route suggestion: `/team/{slug}`

Display:

- Large portrait / comedy snapshot.
- Full name and job title.
- Level and department.
- Short introduction.
- Funny biography.
- Skills / technologies.
- Favorite developer excuse.
- Current “blame status”.
- Optional social links.
- Related team members.

Example profile copy:

- **Favorite excuse:** “The API changed while I was looking at it.”
- **Superpower:** “Can identify a CSS issue from 3 browser refreshes away.”
- **Current status:** “Waiting for requirements to become requirements.”

All profile text should be managed through the admin CRUD.

---

## 5. Team levels and departments

Do not hardcode the level names into the React UI. Prefer a manageable `team_levels` table so the admin can reorder or rename levels.

Suggested default levels:

| Display order | Level      | Example title             |
| ------------: | ---------- | ------------------------- |
|             1 | Management | Manager / Project Manager |
|             2 | Lead       | Tech Lead / Team Lead     |
|             3 | Senior     | Senior Developer          |
|             4 | Mid-level  | Software Developer        |
|             5 | Junior     | Junior Developer          |
|             6 | Intern     | Intern Developer          |

Suggested departments:

- Management
- Backend
- Frontend
- Mobile
- UI/UX Design
- QA / Testing
- DevOps
- Product / Operations

Departments may also be stored in a table if admins need to manage them. If the first release needs to stay small, use a validated enum or configuration for departments and move to a table later.

A person's **level** and **job title** are different:

- Level: Senior
- Job title: Senior Full-Stack Developer

---

## 6. Admin dashboard and CRUD

Protect all admin routes with authentication and authorization. Public visitors must never be able to create, update, or delete team data.

### 6.1 Admin dashboard

Route suggestion: `/admin`

Show compact summary cards:

- Total team members.
- Active members.
- Featured members.
- Total departments.
- Recently updated profiles.

Include quick actions:

- Add team member.
- Manage team levels.
- Manage departments.
- Edit website content.

Keep the dashboard useful and uncluttered.

### 6.2 Team member management

Route suggestions:

- `/admin/team-members`
- `/admin/team-members/create`
- `/admin/team-members/{teamMember}/edit`

Use a shadcn/ui data table with:

- Photo thumbnail.
- Name.
- Job title.
- Level.
- Department.
- Status.
- Featured state.
- Display order.
- Updated date.
- Actions: View, Edit, Delete.

Table features:

- Search.
- Filters for level, department, and status.
- Pagination.
- Confirmation dialog before delete.
- Toast notifications after successful actions.
- Loading, empty, and error states.

### 6.3 Create / edit team member form

Recommended fields:

| Field              | Type                 |                  Required | Notes                                                 |
| ------------------ | -------------------- | ------------------------: | ----------------------------------------------------- |
| Full name          | Text                 |                       Yes | Public display name                                   |
| Slug               | Text                 |                       Yes | Unique URL slug; generate from name but allow editing |
| Job title          | Text                 |                       Yes | e.g. Senior Backend Developer                         |
| Team level         | Select               |                       Yes | Relation to team level                                |
| Department         | Select               |                        No | Relation or configured value                          |
| Profile photo      | Image upload         | Yes for published profile | Main comedy portrait                                  |
| Gallery photos     | Multiple images      |                        No | Optional extra snapshots                              |
| Short tagline      | Text                 |                        No | One-line joke                                         |
| Biography          | Textarea / rich text |                        No | Friendly comedy bio                                   |
| Skills             | Multi-select / tags  |                        No | Technologies and skills                               |
| Favorite excuse    | Text                 |                        No | Funny profile field                                   |
| Superpower         | Text                 |                        No | Funny profile field                                   |
| Current status     | Text                 |                        No | e.g. “Blaming the cache”                              |
| Social links       | URL fields           |                        No | Validate each URL                                     |
| Featured           | Boolean              |                        No | Show on homepage                                      |
| Active / published | Boolean              |                        No | Controls public visibility                            |
| Display order      | Integer              |                        No | Controls sorting                                      |

Form UX:

- Use shadcn/ui Form, Input, Textarea, Select, Switch, Button, and AlertDialog components already present in the project.
- Show an image preview before saving.
- Support replacing the profile photo.
- Support removing or reordering gallery images.
- Show field-level validation errors from Laravel.
- Disable submit while processing.
- Preserve entered values when validation fails.

### 6.4 Team levels management

Allow admins to:

- Create a level.
- Edit its name and description.
- Set its display order.
- Set an optional badge color or style token.
- Activate/deactivate a level.

Do not delete a level that is still assigned to members unless the admin reassigns those members first.

### 6.5 Website content management

For the first version, consider a small settings/content manager for:

- Hero headline and supporting text.
- Tagline.
- Homepage statistics.
- Expertise cards.
- Footer joke.
- Social links.

If this makes the first release too large, keep these in a clearly separated configuration file and make them database-managed in a later phase.

---

## 7. Suggested database design

Use Laravel migrations, Eloquent models, relationships, Form Requests, and policies.

### `team_levels`

| Column        | Type             | Notes                             |
| ------------- | ---------------- | --------------------------------- |
| id            | bigint           | Primary key                       |
| name          | varchar          | Unique level name                 |
| slug          | varchar          | Unique                            |
| description   | text nullable    | Optional                          |
| badge_style   | varchar nullable | Safe style key, not arbitrary CSS |
| display_order | unsigned integer | Default 0                         |
| is_active     | boolean          | Default true                      |
| timestamps    |                  |                                   |

### `departments` (recommended if admin-managed)

| Column        | Type             | Notes        |
| ------------- | ---------------- | ------------ |
| id            | bigint           | Primary key  |
| name          | varchar          | Unique       |
| slug          | varchar          | Unique       |
| description   | text nullable    | Optional     |
| display_order | unsigned integer | Default 0    |
| is_active     | boolean          | Default true |
| timestamps    |                  |              |

### `team_members`

| Column             | Type               | Notes                                       |
| ------------------ | ------------------ | ------------------------------------------- |
| id                 | bigint             | Primary key                                 |
| team_level_id      | foreignId          | References team_levels                      |
| department_id      | foreignId nullable | References departments                      |
| name               | varchar            | Public name                                 |
| slug               | varchar            | Unique                                      |
| job_title          | varchar            | Public job title                            |
| profile_photo_path | varchar nullable   | Stored path, not full local filesystem path |
| tagline            | varchar nullable   | Short comedy line                           |
| bio                | text nullable      | Profile biography                           |
| favorite_excuse    | varchar nullable   | Comedy field                                |
| superpower         | varchar nullable   | Comedy field                                |
| current_status     | varchar nullable   | Comedy field                                |
| skills             | json nullable      | Array of skill strings                      |
| social_links       | json nullable      | Validated URLs                              |
| is_featured        | boolean            | Default false                               |
| is_active          | boolean            | Default true                                |
| display_order      | unsigned integer   | Default 0                                   |
| timestamps         |                    |                                             |
| softDeletes        |                    | Optional; recommended for recoverability    |

### `team_member_photos` (gallery)

| Column         | Type             | Notes                   |
| -------------- | ---------------- | ----------------------- |
| id             | bigint           | Primary key             |
| team_member_id | foreignId        | References team_members |
| image_path     | varchar          | Stored path             |
| caption        | varchar nullable | Funny caption           |
| display_order  | unsigned integer | Default 0               |
| timestamps     |                  |                         |

### Relationship overview

- `TeamLevel hasMany TeamMember`
- `TeamMember belongsTo TeamLevel`
- `Department hasMany TeamMember`
- `TeamMember belongsTo Department`
- `TeamMember hasMany TeamMemberPhoto`
- `TeamMemberPhoto belongsTo TeamMember`

Use foreign keys and appropriate delete behavior. Avoid cascading deletion of a level or department that still has assigned members.

---

## 8. Laravel backend requirements

### Architecture

Suggested files (adapt to the starter kit's existing structure):

- `app/Models/TeamMember.php`
- `app/Models/TeamLevel.php`
- `app/Models/Department.php`
- `app/Models/TeamMemberPhoto.php`
- `app/Http/Controllers/Admin/TeamMemberController.php`
- `app/Http/Controllers/Admin/TeamLevelController.php`
- `app/Http/Controllers/Admin/DepartmentController.php`
- `app/Http/Controllers/Public/TeamController.php`
- `app/Http/Requests/StoreTeamMemberRequest.php`
- `app/Http/Requests/UpdateTeamMemberRequest.php`
- `app/Policies/TeamMemberPolicy.php`

Use the project's existing namespace and folder conventions if they differ.

### Validation

Validate all input server-side.

Suggested rules:

- Name: required, string, max 150.
- Slug: required, alpha-dash, unique; ignore current record during update.
- Job title: required, string, max 150.
- Team level: required, exists and active.
- Department: nullable, exists and active.
- Profile photo: image, allowed JPEG/PNG/WebP, reasonable max size (e.g. 5 MB).
- Gallery photos: images only, reasonable count and size limits.
- Social links: valid URLs, allow only `http` and `https`.
- Skills: array of strings with length limits.
- Display order: integer, min 0.
- Boolean fields: validate as booleans.

Never trust the file extension alone. Validate MIME/content and use generated filenames.

### Image storage

- Use Laravel's configured public disk unless the project already uses a dedicated media storage solution.
- Store relative paths in the database.
- Use `Storage::disk('public')->url($path)` or the project's established URL accessor.
- Delete replaced or removed files safely after the database update succeeds.
- Clean up newly uploaded files if the database transaction fails.
- Do not accept arbitrary filesystem paths from the client.
- Create thumbnails or responsive image sizes if an image-processing package is already available; otherwise keep the first release simple.
- Run `php artisan storage:link` where required by the deployment setup.

### Public visibility

Public pages must query only active/published members and active levels/departments. Never expose unpublished profiles through public detail routes.

### Authorization

- Use the existing auth system.
- Restrict admin CRUD to an authorized role/permission.
- Use policies or gates rather than relying only on hiding buttons in React.
- Validate authorization on every write action and protected admin page.

### Performance

- Eager-load level, department, and gallery relationships.
- Paginate the admin list.
- Paginate the public team page if the team becomes large.
- Use selected columns where appropriate.
- Cache public settings/content only if useful, and clear cache on updates.

---

## 9. Suggested routes

Adapt names and middleware to the existing application.

### Public routes

```php
Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/team', [TeamController::class, 'index'])->name('team.index');
Route::get('/team/{teamMember:slug}', [TeamController::class, 'show'])
    ->name('team.show');
```

### Protected admin routes

```php
Route::middleware(['auth', 'verified', 'can:manage-team'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::resource('team-members', TeamMemberController::class);
        Route::resource('team-levels', TeamLevelController::class)
            ->except(['show']);
        Route::resource('departments', DepartmentController::class)
            ->except(['show']);
    });
```

If the starter kit does not use a `manage-team` gate, implement the equivalent permission using its existing authorization approach. Do not assume that this exact middleware alias already exists.

---

## 10. React / Inertia frontend structure

Adapt to the current `resources/js` layout.

Suggested structure:

```text
resources/js/
├── components/
│   ├── brand/
│   │   ├── BlameVerseLogo.tsx
│   │   └── SiteNavigation.tsx
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── FloatingScene.tsx
│   │   ├── ComedyStats.tsx
│   │   ├── FeaturedTeam.tsx
│   │   └── ExpertiseSection.tsx
│   ├── team/
│   │   ├── TeamMemberCard.tsx
│   │   ├── TeamMemberGrid.tsx
│   │   ├── TeamFilters.tsx
│   │   ├── TeamPhotoGallery.tsx
│   │   └── LevelBadge.tsx
│   └── admin/
│       ├── TeamMemberForm.tsx
│       └── TeamMemberTable.tsx
├── pages/
│   ├── Home.tsx
│   ├── Team/
│   │   ├── Index.tsx
│   │   └── Show.tsx
│   └── Admin/
│       ├── Dashboard.tsx
│       ├── TeamMembers/
│       │   ├── Index.tsx
│       │   ├── Create.tsx
│       │   └── Edit.tsx
│       ├── TeamLevels/
│       └── Departments/
└── types/
    └── team.ts
```

Use the existing starter kit's actual casing and page-resolution conventions.

### TypeScript types

Define shared types for:

- `TeamLevel`
- `Department`
- `TeamMember`
- `TeamMemberPhoto`
- `Paginated<TeamMember>`
- Create/update form payloads

Use typed Inertia page props. Avoid `any` unless there is a clear reason.

### UI conventions

- Use shadcn/ui for admin controls.
- Use reusable components for badges, cards, forms, dialogs, and tables.
- Use consistent loading, empty, error, and success states.
- Use toast notifications for create/update/delete results.
- Use Inertia form helpers or the starter kit's established form pattern.
- Use Ziggy `route()` if Ziggy is already configured.
- Keep public pages visually distinct from the admin dashboard.

---

## 11. Animation and 3D experience

The goal is a premium animated website, not animation on every element.

### Recommended libraries

Inspect existing dependencies first. Avoid adding duplicates.

- **Framer Motion / Motion:** page transitions, reveal animations, hover effects, staggered cards, and layout animation.
- **Three.js + React Three Fiber + Drei:** optional 3D hero scene and a few floating objects.
- **CSS transforms:** lightweight 3D card tilt, gradients, glows, and decorative movement.

If the project does not already include these libraries, add only what is needed. A CSS-first implementation is acceptable for the first release; the 3D scene can be added as a separate enhancement.

### 3D hero concept

Create a floating “BlameVerse control room” scene:

- A central glass-like 3D cube or abstract bug-shaped object.
- Floating terminal panels with short, humorous status messages.
- Small orbiting geometric objects.
- Soft lighting and restrained glow.
- Slow idle movement.
- Subtle pointer parallax on desktop.

Do not use a large, heavy scene as the entire page background. Keep text and buttons readable and interactive.

### Motion details

- Hero headline: staggered word reveal.
- Hero visual: slow float / rotate.
- Navigation: smooth active state and mobile menu transition.
- Team cards: gentle lift, image zoom, and badge movement on hover.
- Team grid: staggered entrance.
- Profile page: image and content reveal.
- Filter changes: animate layout without jarring movement.
- Buttons: small press/hover feedback.
- Page changes: short fade/slide transition.

### Performance and accessibility

- Respect `prefers-reduced-motion`.
- Avoid continuous motion on every card.
- Pause or reduce decorative animation when the page is not visible if practical.
- Lazy-load 3D code and non-critical images.
- Use compressed images and appropriate responsive sizes.
- Provide a static fallback if WebGL is unavailable.
- Do not make important information available only through animation.
- Keep mobile performance as a first-class requirement.

---

## 12. Comedy content examples

Use these as initial seed content. Make them editable.

### Example team member

**Name:** Alex Developer  
**Job title:** Senior Full-Stack Developer  
**Level:** Senior  
**Tagline:** “It passed locally.”  
**Favorite excuse:** “The staging environment is different.”  
**Superpower:** “Can turn one small change into 14 pull requests.”  
**Current status:** “Investigating a problem introduced by someone else.”

### Example funny status labels

- Blaming the cache
- Works on my machine
- Waiting for requirements
- In a meeting about meetings
- Pushing directly to production (do not actually do this)
- Debugging with confidence
- Asking the API nicely
- Reviewing the review
- Coffee compiling
- Deployment pending emotional support

### Important content rule

Use funny, consensual photos and captions supplied or approved by the people featured. Do not publish embarrassing or sensitive images, private information, or jokes targeting someone's protected traits. Provide a way for an admin to unpublish or replace a photo quickly.

---

## 13. SEO and sharing

- Set a meaningful page title and description for the home and team pages.
- Use each member's name and job title in their profile page metadata.
- Generate Open Graph title, description, and image for sharing.
- Use the member's approved profile image as the social preview where appropriate.
- Add a favicon and branded social preview image.
- Use clean, stable slugs.
- Add a sitemap if the public site is intended to be indexed.
- Do not expose unpublished profiles in sitemap or metadata.

---

## 14. Security and privacy checklist

- Protect admin routes with server-side authorization.
- Validate uploads server-side.
- Restrict file types, file sizes, and gallery counts.
- Generate safe file names.
- Escape user-provided text in public output; do not render arbitrary HTML from biographies.
- Validate social URLs and restrict protocols.
- Apply CSRF protection through the standard Laravel/Inertia setup.
- Rate-limit sensitive write or upload endpoints if appropriate.
- Do not expose admin-only fields in public Inertia props.
- Use soft deletes or a safe recovery strategy for accidental member deletion.
- Obtain approval before publishing a person's photo and public profile.

---

## 15. Implementation phases

Build this in small, testable phases. Do not attempt the full 3D experience before the core CRUD works.

### Phase 1 — Inspect and prepare

- Inspect the Laravel/React starter kit.
- Confirm auth and authorization conventions.
- Confirm storage disk and image upload conventions.
- Confirm shadcn component availability.
- Confirm animation dependencies.
- Record any existing project constraints.

**Done when:** implementation decisions match the existing repository.

### Phase 2 — Database and backend

- Create migrations and models.
- Add relationships and factories/seeders.
- Add Form Requests and policies/gates.
- Build admin CRUD controllers.
- Build public team listing and detail controllers.
- Implement secure image and gallery storage.

**Done when:** CRUD and public queries work and are protected correctly.

### Phase 3 — Admin UI

- Build team member table.
- Build create/edit form with image preview.
- Build level and department management.
- Add filters, pagination, confirmation dialogs, and toast feedback.

**Done when:** an authorized admin can manage all team profiles without editing code.

### Phase 4 — Public portfolio

- Build navigation and footer.
- Build home page sections.
- Build team listing, filters, and profile detail page.
- Connect all public content to Inertia props.
- Add responsive behavior and SEO metadata.

**Done when:** visitors can browse published members on desktop and mobile.

### Phase 5 — Visual polish and motion

- Add motion transitions and micro-interactions.
- Add the 3D hero as a lazy-loaded component.
- Add reduced-motion and WebGL fallback.
- Optimize images and test mobile performance.

**Done when:** the site feels polished without sacrificing usability or speed.

### Phase 6 — QA and deployment

- Test CRUD validation and authorization.
- Test image replacement and deletion.
- Test unpublished member visibility.
- Test mobile layouts and browser compatibility.
- Check console errors and failed network requests.
- Run production build.
- Verify storage permissions and public image URLs in deployment.

**Done when:** the deployed site is secure, responsive, and usable.

---

## 16. Acceptance criteria

The project is complete when:

- [ ] The public website presents the BlameVerse brand and comedy tone.
- [ ] Visitors can browse active team members.
- [ ] Visitors can filter and search the team.
- [ ] Each member has a profile page.
- [ ] Team levels are manageable from the admin area.
- [ ] Departments are manageable if the database-backed option is used.
- [ ] Authorized admins can create, view, update, publish/unpublish, and delete team members.
- [ ] Admins can upload, preview, replace, and remove profile/gallery photos.
- [ ] Image validation and authorization are enforced by Laravel.
- [ ] Public pages never expose unpublished profiles.
- [ ] The design works on mobile, tablet, and desktop.
- [ ] Animations respect reduced-motion preferences.
- [ ] The 3D scene has a fallback and does not block page content.
- [ ] Loading, empty, validation, and error states are implemented.
- [ ] Production build completes successfully.

---

## 17. Instructions for the coding agent

Implement the project in the existing repository, not as a standalone demo.

1. Inspect the repository before changing files.
2. Summarize the existing architecture and identify reusable components.
3. Propose the exact migrations, routes, controllers, and React pages.
4. Implement the database and backend first.
5. Implement the admin CRUD and verify it.
6. Implement the public pages.
7. Add motion and 3D enhancements after the functional pages work.
8. Run relevant tests, type checks, and production build.
9. Fix errors introduced by the implementation.
10. At the end, report changed files, migrations/commands to run, environment requirements, and anything that still needs manual setup.

Do not invent existing file paths or overwrite the starter kit's conventions. Prefer small reusable components, typed props, clear validation, and production-safe code.

**Final product feeling:** A genuinely polished technology-company portfolio that looks premium at first glance, then reveals that the entire team is professionally unserious.
