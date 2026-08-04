# Star Wars Character App — Implementation Prompt

You are **not starting from scratch**.

Your first task is to **understand my codebase** before writing a single line of code.

---

# Phase 0 — Learn the Codebase First (Mandatory)

Before making any changes:

* Recursively inspect the entire project.
* Understand the architecture.
* Learn how I organize folders.
* Learn my naming conventions.
* Learn how I write components.
* Learn my custom hooks.
* Learn reusable utilities.
* Learn shared UI primitives.
* Learn state management.
* Learn styling conventions.
* Learn design system.
* Learn how routing works.
* Learn data-fetching patterns.
* Learn animation patterns.
* Learn testing patterns.
* Learn error handling.
* Learn loading states.
* Learn types organization.

Specifically identify:

* reusable components
* shared layouts
* design tokens
* typography scale
* spacing scale
* color system
* button variants
* modal implementation
* cards
* inputs
* pagination
* icons
* loading skeletons
* empty states
* error components
* hooks
* providers
* utilities

Generate an internal mental model first.

**Do NOT create duplicate abstractions if something already exists.**

---

# Follow Existing Patterns

Write code exactly like the existing project.

Match:

* folder structure
* import ordering
* file naming
* component naming
* hook naming
* helper naming
* types
* comments
* formatting
* composition style
* error handling
* loading patterns

If there is already a reusable component,

**reuse it.**

Do NOT rewrite it.

If there is already a hook,

**reuse it.**

If there is already a modal,

**reuse it.**

If there is already a button,

**reuse it.**

If there is already pagination,

**reuse it.**

---

# Absolutely Avoid AI Generated Code

Do NOT generate generic AI-looking code.

Avoid:

* giant components
* duplicated JSX
* repeated logic
* inline styles
* unnecessary wrappers
* magic numbers
* long files
* deeply nested JSX
* unnecessary useEffects
* unnecessary state
* unnecessary memoization

Instead:

* small reusable components
* composition
* reusable hooks
* reusable helpers
* strong typing
* clean separation
* production-ready architecture

Every file should feel hand-written by a senior engineer.

---

# UI Goal

Build a premium looking application.

Style:

* premium
* minimal
* modern
* polished
* clean
* elegant
* spacious
* delightful
* high-end

Theme:

Use this palette:

https://colorhunt.co/palette/ff9a86ffb399ffd6a6fff0be

Primary colors:

* #FF9A86
* #FFB399
* #FFD6A6
* #FFF0BE

Create semantic tokens instead of hardcoding colors.

Example:

* primary
* secondary
* accent
* muted
* surface
* background
* border

Do NOT overuse colors.

Keep the UI mostly neutral with warm accent colors.

---

# Visual Design

The UI should feel similar to premium SaaS dashboards.

Requirements:

* generous whitespace
* beautiful typography
* subtle shadows
* soft borders
* rounded corners
* clean cards
* premium spacing
* smooth transitions

No visual clutter.

No gradients everywhere.

No glassmorphism.

No neon.

No overdesigned effects.

---

# Motion

Add tasteful micro-interactions only.

Examples:

* card hover lift
* image fade
* modal animation
* button press
* search focus
* pagination transition
* loading shimmer

Motion should be subtle.

Nothing flashy.

Use spring animations where appropriate.

Respect prefers-reduced-motion.

---

# Illustrations

Use lightweight SVG illustrations where helpful.

Examples:

* empty state
* API error
* no search results
* loading state

Illustrations should:

* be minimal
* monochrome or theme-colored
* lightweight
* match the design language

---

# Performance

Optimize everything.

Avoid unnecessary rerenders.

Use:

* React Query / TanStack Query (or existing data layer if already present)
* memoization only where beneficial
* lazy modal loading if appropriate
* code splitting where useful

Cache API requests.

Keep scrolling smooth.

---

# Accessibility

Everything must be accessible.

Include:

* keyboard navigation
* focus states
* aria labels
* modal focus trap
* escape to close
* tab navigation
* semantic HTML

Meet WCAG AA where practical.

---

# Project Requirements

Build a Star Wars Characters application.

API:

https://swapi.info

Endpoint:

/people

---

# Characters Page

Display all Star Wars characters.

Each card must include:

* random image (Picsum)
* character name

Implement API pagination.

Pagination should:

* feel smooth
* preserve search/filter state
* avoid layout jumps

---

# Loading State

Implement:

* skeleton cards
* loading spinner only where necessary
* refetch indicator
* image loading placeholder

Never show blank screens.

---

# Error State

If API fails:

Display a polished error state with:

* illustration
* retry button
* meaningful message

---

# Character Card

Each card must:

* display random image

  * character name
* species indicator
* hover animation

Hover interaction:

* slight elevation
* subtle scale
* soft shadow
* image zoom
* accent border

Nothing excessive.

---

# Species Color

Each card background/accent should change depending on species.

Examples:

Human

Droid

Wookiee

Rodian

Twi'lek

Unknown

Create a reusable mapping system.

Do NOT scatter color logic across components.

---

# Character Modal

Clicking a card opens a modal.

Reuse the existing modal component if available.

Display:

* Name
* Height (meters)
* Mass (kg)
* Created date (dd-MM-yyyy)
* Birth year
* Number of films

Also fetch the character's homeworld and display:

* planet name
* terrain
* climate
* resident count

Use parallel requests where appropriate.

Show loading states inside the modal.

Handle modal-specific API failures gracefully.

---

# Searching

Implement instant search.

Support:

* partial matches
* full matches
* debounced search if API calls are required

Searching should work with pagination.

---

# Filtering

Allow filtering by:

* species
* homeworld
* film

Filters must combine correctly with search.

Multiple filters should work together.

Provide:

* clear filters
* reset filters
* active filter indicators

---

# Images

Use random Picsum images.

Ensure image stability during a session so the same character doesn't receive a new image on every rerender.

A deterministic seed based on character ID or URL is preferred.

Lazy-load images and show placeholders.

---

# Data Formatting

Height:

meters

Mass:

kg

Created date:

dd-MM-yyyy

Film count:

integer

Birth year:

as provided

Unknown values should render gracefully.

---

# Architecture

Prefer feature-based organization if it matches the project.

Example:

features/

characters/

components/

hooks/

services/

types/

utils/

queries/

Keep concerns separated.

---

# Code Quality

Use:

* reusable hooks
* reusable query functions
* reusable API client
* reusable modal
* reusable filter components
* reusable pagination

No duplicated business logic.

---

# Testing

Write an integration test.

Scenario:

* Render the application.
* Open a character card.
* Verify the modal appears.
* Verify the correct person's information is displayed.
* Verify modal closes correctly.

Mock API responses.

Avoid brittle tests.

Prefer React Testing Library with user-event and MSW (or the project's existing API mocking approach).

---

# Edge Cases

Handle:

* empty API response
* API downtime
* network timeout
* missing images
* missing species
* unknown homeworld
* null residents
* pagination boundaries
* duplicate names
* rapid search typing
* simultaneous filter changes
* modal opened during refetch
* stale cache
* aborted requests
* slow network
* mobile responsiveness

---

# Final Verification Checklist

Before considering the implementation complete:

* Audit the entire feature against existing project patterns.
* Remove duplicated code.
* Extract reusable abstractions where appropriate.
* Ensure consistent naming and file organization.
* Verify responsive layouts across mobile, tablet, and desktop.
* Check accessibility with keyboard-only navigation.
* Validate loading, empty, and error states.
* Confirm search and filters work together.
* Confirm pagination preserves UI state.
* Ensure deterministic random images.
* Confirm all API requests are cached and cancelled appropriately.
* Run linting, formatting, type checking, and tests.
* Review every new file to ensure it feels like it belongs in the existing codebase rather than looking AI-generated.

The final result should feel like a polished, production-ready feature built by an experienced frontend engineer, seamlessly integrated into the existing project with clean architecture, excellent UX, and no unnecessary code.
