# Ivo Contract UI (Kaustubh Paliwal SWE Take Home)

A React-based contract document renderer. This application parses a structured JSON Abstract Syntax Tree (AST) and renders it as an interactive document with synced mention variables, sequential clause numbering, and a custom brand design system.

## Quick Start

To test the application locally, run the following commands:

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Run the test suite (59 tests across 7 files)
npm run test

```

## Features

- **Recursive AST Rendering:** Handles deeply nested document structures (blocks, paragraphs, headings, lists, clauses) via a clean `switch` dispatcher.
- **Global Mention Syncing:** Click any colored mention badge to edit its value via an inline popover. All instances with the same ID sync instantly across the document.
- **Clause Numbering:** Top-level clauses are globally numbered (1, 2, 3), while nested clauses automatically switch to alphabetical sub-clauses (a, b, c).
- **Date Picker Support:** Date-type mentions seamlessly utilize a native date picker while preserving their original display format (e.g., "November 17, 2021").
- **Accessible:** Includes keyboard-navigable mentions, ARIA labels, focus return management, and semantic HTML structure.

## Architecture & Design Decisions

Given the 3-hour time limit, I prioritized a zero-boilerplate, fast-feedback stack: **React 19, Vite, Tailwind v4, and Zustand**.

### Data Flow

```text
input.json -> structuredClone() -> assignClauseLabels() -> initializeMentions() -> NodeRenderer (recursive)
```

### Key Technical Choices

- **Zustand over Context for State:** I needed global state to keep the Mentions synced. If a contract has 50 mentions, React Context would re-render the entire document on every keystroke. Zustand allows each `MentionBadge` to subscribe _only_ to its specific ID, resulting in surgical, O(1) re-renders.
- **Pre-processing the Data:** Clause numbering requires sibling and depth awareness, which is expensive to compute during render. Instead, `ContractDocument` deep-clones the JSON once on mount and does an O(n) DFS walk to assign `clauseLabel`s and extract mention data upfront.
- **Recursive `NodeRenderer`:** The core of the app is a single recursive component. This Visitor pattern makes the UI incredibly easy to extend (e.g., adding a `'table'` or `'blockquote'` node simply requires one new `case` block).
- **Code Quality Tooling:** I set up ESLint 9 and Prettier to ensure consistent formatting and catch React Hook dependency errors early.

## Tricky Edge Case Challenges Handled

- **HTML Validity & Nested Blocks:** The provided JSON occasionally nests block-level elements (like `clause` or `ul`) inside `p` nodes. Browsers auto-close `<p>` tags when encountering block children, which breaks layout. I added a `hasBlockChildren` check that seamlessly swaps invalid `<p>` tags for `<div>` tags to maintain DOM validity.
- **Date Formatting Round-Tripping:** Mentions store dates in various string formats. Native date inputs require `YYYY-MM-DD`. I wrote a lightweight utility to detect the original format, convert it for the input, and format it back on save—ensuring the user doesn't accidentally change the contract's standard formatting just by updating a date.

## Trade-offs & Future Improvements

To respect the time constraint, I made a few pragmatic compromises that I would address in a production environment:

1. **Popover Positioning:** The `MentionPopover` currently calculates its position using manual DOM viewport math. It works for the happy path, but in production, I would drop in `@floating-ui/react` for robust edge-collision detection and auto-flipping.
2. **Focus Trapping:** While basic accessibility is implemented (focus returns to the trigger button on close, Escape key support), a true modal popover should trap focus so the user cannot Tab out into the background document while editing.
3. **The 26+ Sub-clause Limit:** The numbering utility uses a simple ASCII offset (`String.fromCharCode(97 + index)`) for `a, b, c`. If a contract somehow has 27 sub-clauses, it would break. A proper base-26 generator (`aa, ab, ac`) is needed for scale.

## Testing

The codebase includes a comprehensive Vitest + React Testing Library suite (36 tests). Run `npm run test` to verify:

- Clause numbering algorithms (sequential, nested, edge cases).
- Zustand store initialization and state updates.
- Component rendering for all node types and marks.
- Mention interaction workflows (click, edit, keyboard navigation, global sync).

## Scripts

| Command              | Description                         |
| -------------------- | ----------------------------------- |
| `npm run dev`        | Start development server            |
| `npm run build`      | Type-check and build for production |
| `npm run test`       | Run all tests (CI mode)             |
| `npm run test:watch` | Run tests in interactive watch mode |
| `npm run lint`       | Run ESLint                          |
| `npm run format`     | Format code with Prettier           |
