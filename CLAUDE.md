# Underground — Creative Boroughs Platform
## CLAUDE.md: Project-Wide Instructions

This file applies to every file, prompt, and task in this project. Read it fully before doing any work.

---

## Project Overview

**Underground** is a community platform that connects creatives across NYC boroughs. It is not a generic social network — it is scene-specific, borough-rooted, and built around four user types with distinct behaviors.

**Tagline:** "Your borough. Your scene."

**Six core sections:** Feed, Events, Collabs, Map (Resources), Profile, Messages/Notifications

**Four user types and what they do:**
- **Creator** — posts portfolio work, seeks collaborators, promotes events
- **Fan** — discovers events, follows artists, engages with the scene
- **Connector** — community organizers who share spaces and resources
- **Lurker** — passive browsers nudged toward contributing via anonymous reactions and private saves

**Three exchange types:** Information (event listings, portfolios, collab calls), Goods (studio space, materials, zines, merch), Services (skills, commissions, mentorship)

---

## Tech Stack

### Current State (Design Prototypes)
The existing files are **static HTML/CSS/JS prototypes** — they show the visual design but have no backend.

| File | Purpose |
|---|---|
| `underground-landing.html` | Landing page |
| `feed.html` | Discovery Feed |
| `events.html` / `EventBoard.html` | Event Board |
| `collabs.html` | Collab Market |
| `map.html` | Resource Map |
| `profile.html` | User Profile |
| `styles.css` | Global design system (single source of truth for tokens) |
| `shared-ui.js` | Shared interactive behaviors (tabs, modals, hearts) |

### Target Stack (Full Build)
- **Framework:** Next.js 14 with App Router and TypeScript
- **Styling:** Tailwind CSS — tokens must match `styles.css` values exactly (see Design Tokens below)
- **Database:** PostgreSQL with Prisma ORM
- **Auth:** NextAuth.js (credentials + Google OAuth) with PrismaAdapter
- **File Storage:** Cloudinary (images, video, portfolio media)
- **Real-time:** Pusher (DMs and notifications)
- **Validation:** Zod on all API inputs
- **Forms:** react-hook-form + Zod resolver
- **Data Fetching:** SWR or React Query
- **Rich Text:** react-quill (event and post descriptions)
- **Maps:** react-leaflet with OpenStreetMap tiles
- **Hosting:** Vercel (app) + Railway or Supabase (database)

---

## Design System

All visual decisions come from the existing `styles.css`. Do not invent new values. Match these exactly.

### Colors (CSS Variables)
```css
--bg: #ffffff
--text: #0a080f
--muted: #6f697a
--line: rgba(10, 8, 15, 0.08)
--surface: rgba(10, 8, 15, 0.05)
--surface-strong: rgba(10, 8, 15, 0.08)
--accent-grad: linear-gradient(-15.9deg, rgba(243,168,214,0.25) 3.95%, rgba(123,92,250,0.25) 74.66%)
--accent-grad-soft: linear-gradient(-18.8deg, rgba(243,168,214,0.2) 3.95%, rgba(123,92,250,0.2) 74.66%)
```
Primary accent colors (extracted from gradient stops):
- Pink: `#F3A8D6` (rgba 243, 168, 214)
- Purple: `#7B5CFA` (rgba 123, 92, 250)

### Typography
```
Font family: "BIZ UDPGothic", "Noto Sans JP", "Segoe UI", sans-serif
--display-size: 92px / line-height: 1
--header-size:  64px / line-height: 77px
--title-size:   48px / line-height: 77px
--body-large:   18px / line-height: 31px
--body:         12px / line-height: 16px
--body-small:   12px / line-height: 1.2
--nav-size:     12px
```

### Spacing & Layout
```
--header-height:     80px
--page-pad-x:        160px  (horizontal page padding on desktop)
--page-pad-top:      96px
--page-pad-bottom:   80px
--grid-gap:          8px
--split-gap:         16px
--nav-gap:           110px  (gap between nav links)
```

### Card Sizes
```
--square-card-size:    368px × 368px
--wide-card-width:     640px
--wide-card-height:    224px
--side-panel-width:    464px
```

### Interactions
```
--flip-duration:  0.55s
--flip-ease:      cubic-bezier(0.4, 0.2, 0.2, 1)
--shadow-hover:   8px 12px 47px 3px rgba(0,0,0,0.12)
```

### Tailwind Config Mapping
When configuring `tailwind.config.ts`, map all values above into the `theme.extend` block so every component can use them as utility classes (e.g. `text-muted`, `bg-surface`, `shadow-hover`).

---

## Navigation Structure

The site header is always visible and contains:
1. **Brand link** — "Underground" (links to landing page)
2. **Nav links** — Feed · Events · Collabs · Map · Profile
3. **Actions area** — "Post" button + user avatar

Active nav link gets the `.active` class. On mobile, the header collapses to a bottom tab bar with icon-only links.

**Route map:**
```
/                          Landing page (logged-out homepage)
/login                     Login
/register                  Register (3-step)
/feed                      Discovery Feed (authenticated)
/events                    Event Board listing
/events/[id]               Event detail
/events/new                Create event
/events/[id]/edit          Edit event
/collabs                   Collab Market listing
/collabs/[id]              Collab detail
/collabs/new               Post collab call
/resources                 Resource Map (grid + map view)
/resources/[id]            Resource detail
/resources/new             List a resource
/profile/[username]        Public profile
/profile/edit              Edit own profile
/posts/[id]                Portfolio post detail
/posts/new                 Create post
/messages                  DM inbox + chat
/notifications             Notification list
/search                    Search results
```

---

## Database Models (Prisma)

All models live in `prisma/schema.prisma`. Never add a column or relation without updating the schema file first.

**Core models:** User, Post, Event, CollabCall, Resource, Follow, Save, Reaction, Review, DirectMessage, Notification, Application, RSVP

**Key enums:**
- `UserType`: CREATOR, FAN, CONNECTOR, LURKER
- `Borough`: MANHATTAN, BROOKLYN, BRONX, QUEENS, STATEN_ISLAND, OTHER
- `ResourceType`: SPACE, MATERIALS, ZINES, MERCH, SKILLS, COMMISSIONS, MENTORSHIP
- `PriceType`: FREE, PAID, TRADE
- `NotificationType`: NEW_FOLLOWER, EVENT_RSVP, COLLAB_APP, NEW_DM, REVIEW, REACTION
- `ReactionType`: FIRE, HEART, CLAP, EYES
- `CompensationType`: PAID, UNPAID, NEGOTIABLE
- `EventStatus`: UPCOMING, ONGOING, PAST, CANCELLED
- `CollabStatus`: OPEN, CLOSED
- `ApplicationStatus`: PENDING, ACCEPTED, REJECTED

---

## Authentication Rules

- Auth is handled by NextAuth.js. Session always includes: `userId`, `username`, `userType`, `avatarUrl`, `borough`
- `middleware.ts` at root protects all `/feed`, `/events/new`, `/collabs/new`, `/resources/new`, `/posts/new`, `/messages`, `/notifications`, `/profile/edit` routes
- Unauthenticated users can browse Feed, Events, Collabs, Resources, and Profiles (read-only)
- **Lurkers** can react anonymously (session token stored in httpOnly cookie) but cannot post
- Role checks on API routes: always validate `userType` server-side — never trust client-sent role claims

---

## User Type Behavior Rules

Apply these rules consistently across every section:

| Action | CREATOR | FAN | CONNECTOR | LURKER |
|---|---|---|---|---|
| Post portfolio work | ✅ | ❌ | ❌ | ❌ |
| Create events | ✅ | ❌ | ✅ | ❌ |
| Post collab calls | ✅ | ❌ | ✅ | ❌ |
| List resources | ✅ | ❌ | ✅ | ❌ |
| Apply to collabs | ✅ | ✅ | ✅ | ❌ |
| RSVP to events | ✅ | ✅ | ✅ | ❌ (nudge) |
| Follow users | ✅ | ✅ | ✅ | ❌ (nudge) |
| Save items | ✅ | ✅ | ✅ | ❌ (nudge) |
| React anonymously | N/A | N/A | N/A | ✅ |
| Send DMs | ✅ | ✅ | ✅ | ❌ |

When a Lurker attempts a restricted action, show a nudge (not an error): a non-intrusive prompt encouraging them to create a free account.

---

## API Conventions

- All API routes live under `app/api/`
- Every route must be TypeScript with explicit return types
- All POST/PATCH/DELETE routes require auth (call `getServerSession` and return 401 if missing)
- Validate all request bodies with Zod before touching the database
- Return shape for lists: `{ items: T[], nextPage: number | null, total: number }`
- Return shape for single items: the object directly
- Return shape for mutations: `{ success: true }` or `{ success: true, id: string }`
- Error shape: `{ error: string, field?: string }` with appropriate HTTP status
- Paginate all list endpoints: `?page=1&limit=20` (default limit: 20, max: 50)
- Never expose `passwordHash` in any API response

---

## Component Conventions

- All components are TypeScript with explicit `interface` or `type` for props — no `any`
- File naming: PascalCase for components (`EventCard.tsx`), kebab-case for pages (`event-board/page.tsx`)
- Every interactive element needs an accessible `aria-label` or visible label
- Use `loading.tsx` in every route segment (show skeleton cards, not spinners alone)
- Use `error.tsx` for route-level error boundaries
- Images: always use `next/image` with explicit `width`, `height`, and meaningful `alt` text
- No hardcoded hex colors in component files — use Tailwind tokens from the config

---

## Lurker Nudge System

The nudge system is a first-class feature, not an afterthought. Rules:
1. After 3+ anonymous reactions in one session → show the "Join" nudge modal (once per session)
2. After viewing 10+ content items → show the nudge modal (once per session)
3. Clicking Save without auth → show inline modal: "Create an account to save items"
4. Clicking RSVP without auth → redirect to `/register` with `?next=/events/[id]` so they land back after registration
5. Track view count and modal-shown state in `localStorage` — do not show the same nudge twice
6. Nudge copy must always be warm and inviting, never guilt-tripping. Example: "Like what you see? Join the scene — it's free."

---

## Real-Time (Pusher)

- Each logged-in user subscribes to their own private channel: `user-[userId]`
- Events on this channel: `new-message`, `new-notification`
- The `new-message` payload: `{ message: DirectMessage, sender: UserSnippet }`
- The `new-notification` payload: `{ notification: Notification }`
- Update unread badge counts in the nav immediately on receiving either event

---

## File Upload Rules (Cloudinary)

- All media uploads go through a server-side API route: `POST /api/upload`
- Never expose the Cloudinary secret to the client
- Accepted types: `image/jpeg`, `image/png`, `image/webp`, `video/mp4`
- Max size: 10 MB for images, 100 MB for video
- Return: `{ url: string, publicId: string }`
- Store the returned `url` in the database, not the `publicId`

---

## Error Handling

- Wrap all API logic in try/catch. Log errors server-side, return a clean message to client
- Client-side errors: use `react-hot-toast` for non-blocking toasts
- Never show raw Prisma errors or stack traces to the user
- 401 → "You need to be logged in"
- 403 → "You don't have permission to do this"
- 404 → "We couldn't find that"
- 422 → Return field-level Zod errors so forms can highlight the right input
- 429 → "Too many requests — slow down a little"

---

## Rate Limiting

Apply to all write routes (`POST`, `PATCH`, `DELETE`):
- Unauthenticated: 20 requests/minute per IP
- Authenticated: 60 requests/minute per user
- Use Upstash Redis if available, otherwise in-memory store
- Return 429 with `Retry-After` header on limit hit

---

## Style & Code Quality

- No `console.log` left in production code — use a proper logger or remove
- No `any` in TypeScript
- All async functions must have explicit error handling (try/catch or `.catch()`)
- Prisma queries: always `select` only the fields you need — never return the full model if a subset suffices
- Use `date-fns` for all date formatting — never raw `new Date().toString()`
- Environment variables: access only through a typed `env.ts` file that validates at startup using Zod

---

## Figma Reference

The Figma file contains the authoritative visual designs for every page and component. When building any UI:
1. Match the Figma layout pixel-accurately for desktop (1440px wide baseline)
2. All spacing, border-radius, shadow, and font values must come from the design tokens above
3. Mobile breakpoint: 768px — nav collapses to bottom tab bar, side panels stack vertically
4. Card grid on mobile: single column
5. If a Figma frame is referenced in a prompt, attach the screenshot before asking Claude Code to build it

---

## Do Not

- Do not rename CSS variables from `styles.css` — they are the single source of truth
- Do not use `any` type in TypeScript
- Do not skip Zod validation on API inputs
- Do not expose `passwordHash` or any secret keys in responses or client code
- Do not use inline styles in JSX — use Tailwind classes only
- Do not use `localStorage` for auth state — use NextAuth session only
- Do not hard-code borough names as strings — always use the `Borough` enum
- Do not build a new section before the current one's API routes and UI are tested end-to-end
- Do not push to production without running `npx prisma migrate deploy` first
