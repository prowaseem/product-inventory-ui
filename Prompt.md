# AI Collaboration Challenge - Bulk Operations Feature

## Feature Request
Need to add bulk operations to the product inventory system. Users should be able to select multiple products and do things like update prices, change categories, or delete them all at once. Need confirmation dialogs and an undo feature so users don't mess things up accidentally.

## 1. AI Tool Selection

**Which AI tool would you choose and why?**

I'd probably go with Claude Code. Here's why:

- **Project Analysis**: Claude is pretty good at looking through existing code and figuring out how everything fits together. This helps when you're trying to add new features without breaking what's already there.

- **Large Context**: Claude can handle big codebases without getting confused, which is useful for complex projects like this one.

- **Sub-agents**: Claude can break down big tasks into smaller pieces and work on them separately. This helps when you're building something with multiple parts.

- **Code Quality**: From what I've tried with different tools (Cursor, Gemini, Cline, etc.), Claude usually gives cleaner code that doesn't need as much fixing afterward.

## 2. Prompt I'd Use

**Here's how I'd probably approach asking the AI for help:**

Hey, I'm working on a Next.js 15 product inventory management system and need to add bulk operations. It's built with TypeScript and uses modern React patterns.

The tech stack is basically:
- Next.js 15 with App Router
- TypeScript
- React Hook Form + Zod validation
- Tailwind CSS
- Jest + React Testing Library
- Mock API for development

Already have ProductCard, ProductFilters, Button, and LoadingSpinner components.

## What I Need to Build
Users should be able to:
- Select multiple products with checkboxes
- Do batch operations (update prices, change categories, delete)
- Get confirmation dialogs before doing anything drastic
- Undo mistakes within a reasonable time frame
- See what's happening during operations (loading states)

## Components to Create
Probably need:
- Some kind of selector component for picking products
- Actions panel that shows up when stuff is selected
- Confirmation dialog that can handle different operation types
- Price update form with percentage/absolute options
- History panel so users can undo recent operations

## Stuff to Modify
- ProductCard needs checkboxes
- Main page needs to integrate all this without breaking existing filters

## Important Notes
- Don't add new state libraries, stick with React hooks
- Follow the existing API patterns (keep the mock delays)
- Need good error handling and loading states
- Must work on mobile
- Should be accessible
- Don't break existing functionality

The big challenges I'm thinking about:
- Handling 100+ products at once without slowing things down
- Making sure selections stay when users filter
- Undo system that's smart about conflicts
- Good UX for confirming bulk changes

Think that covers it. Need help building this without messing up what's already there.

## 3. How I'd Work With Claude

**My approach to building this with AI help:**


Honestly, I'd probably just start small and figure things out as I go. Here's what I'm thinking:

First day or so, I'd ask Claude to:
- Look at the current code and tell me how to add bulk stuff without breaking everything
- Figure out what types I need for the bulk operations  
- Add some basic API endpoints following the existing pattern

Then I'd probably build the components one at a time. Like:
- Start with just getting checkboxes working in ProductCard
- Then add the actions panel
- Then work on confirmation dialogs

The harder stuff like price update forms and undo would come later. I'd probably hit some snags along the way and need to debug things.

When stuff breaks (and it probably will), I'd ask Claude things like:
- "Hey, this bulk update is failing for products with negative prices, what's wrong?"
- "The page gets slow when I select 50+ products, any ideas?" 
- "The confirmation dialog isn't working with screen readers, can you help fix that?"

I'd make sure to test each part before moving on to the next. And I'd need Claude to help write tests since that's not my strong suit.

Basically, take it step by step, fix problems as they come up, and don't try to build everything at once. That usually works better for me than trying to plan everything perfectly upfront.

## That's it
