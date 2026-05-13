# Design Handoff Document
## Magarao Property Assessment System

**Version:** 1.0  
**Date:** December 13, 2024  
**Design System:** Magarao LGU Green Theme  
**Target Platform:** Web Application (Desktop-first, Responsive)  
**Purpose:** Process of finalizing Figma Design for Implementation  

---

## Overview

This document serves as the complete design handoff guide for developers implementing the Magarao Property Assessment System. It follows design basics principles to ensure seamless developer-to-designer collaboration and maintain design consistency throughout implementation.

---

## Table of Contents

### DESIGN BASICS INCLUDES:
1. [Visual Elements](#1-visual-elements)
2. [User Flows](#2-user-flows)
3. [Interactions](#3-interactions)
4. [Consistency](#4-consistency)
5. [Responsive Breakpoints](#5-responsive-breakpoints)
6. [Accessibility](#6-accessibility)
7. [Data Validation](#7-data-validation)
8. [Error States](#8-error-states)
9. [Loading & Empty States](#9-loading--empty-states)
10. [Annotations](#10-annotations)

### ADDITIONAL RESOURCES:
- [Component Library](#component-library)
- [Style Guide](#style-guide)
- [Developer Guidelines](#developer-guidelines)
- [Figma File Organization](#figma-file-organization)

---

## 1. Visual Elements

### Color System

#### Primary Palette (Green LGU Government Theme)

**Brand Colors:**
| Color Name | Hex Code | RGB | Usage | Figma Variable |
|------------|----------|-----|-------|----------------|
| **Green 900** | `#14532d` | rgb(20, 83, 45) | Sidebar, Primary dark | `color/green/900` |
| **Green 800** | `#166534` | rgb(22, 101, 52) | Active states, Hover | `color/green/800` |
| **Green 700** | `#15803d` | rgb(21, 128, 61) | Buttons hover | `color/green/700` |
| **Green 600** | `#16a34a` | rgb(22, 163, 74) | Primary buttons | `color/green/600` |
| **Green 500** | `#22c55e` | rgb(34, 197, 94) | Success, Accents | `color/green/500` |
| **Green 300** | `#86efac` | rgb(134, 239, 172) | Light accents | `color/green/300` |
| **Green 100** | `#dcfce7` | rgb(220, 252, 231) | Badge backgrounds | `color/green/100` |
| **Green 50** | `#f0fdf4` | rgb(240, 253, 244) | Subtle backgrounds | `color/green/50` |

**Neutral Colors:**
| Color Name | Hex Code | RGB | Usage | Figma Variable |
|------------|----------|-----|-------|----------------|
| **White** | `#ffffff` | rgb(255, 255, 255) | Backgrounds, Cards | `color/white` |
| **Gray 50** | `#f9fafb` | rgb(249, 250, 251) | Page background | `color/gray/50` |
| **Gray 100** | `#f3f4f6` | rgb(243, 244, 246) | Table headers | `color/gray/100` |
| **Gray 200** | `#e5e7eb` | rgb(229, 231, 235) | Borders | `color/gray/200` |
| **Gray 300** | `#d1d5db` | rgb(209, 213, 219) | Input borders | `color/gray/300` |
| **Gray 400** | `#9ca3af` | rgb(156, 163, 175) | Placeholder text | `color/gray/400` |
| **Gray 500** | `#6b7280` | rgb(107, 114, 128) | Secondary text | `color/gray/500` |
| **Gray 600** | `#4b5563` | rgb(75, 85, 99) | Body text | `color/gray/600` |
| **Gray 700** | `#374151` | rgb(55, 65, 81) | Labels | `color/gray/700` |
| **Gray 900** | `#111827` | rgb(17, 24, 39) | Headings | `color/gray/900` |

**Semantic Colors:**
| Color Name | Hex Code | Usage | Text Color | Figma Variable |
|------------|----------|-------|------------|----------------|
| **Success** | `#22c55e` | Success states, confirmations | White | `color/semantic/success` |
| **Warning** | `#f59e0b` | Warnings, pending states | White | `color/semantic/warning` |
| **Error** | `#d4183d` | Errors, destructive actions | White | `color/semantic/error` |
| **Info** | `#3b82f6` | Informational messages | White | `color/semantic/info` |

### Typography

**Font Family:**
```
System UI Stack:
-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, 
"Helvetica Neue", Arial, "Noto Sans", sans-serif
```

**Type Scale:**
| Element | Size | Weight | Line Height | Letter Spacing | Figma Style |
|---------|------|--------|-------------|----------------|-------------|
| **H1** | 24px (1.5rem) | 500 Medium | 36px (1.5) | -0.01em | `text/heading/h1` |
| **H2** | 20px (1.25rem) | 500 Medium | 30px (1.5) | -0.01em | `text/heading/h2` |
| **H3** | 18px (1.125rem) | 500 Medium | 27px (1.5) | 0 | `text/heading/h3` |
| **H4** | 16px (1rem) | 500 Medium | 24px (1.5) | 0 | `text/heading/h4` |
| **Body** | 16px (1rem) | 400 Regular | 24px (1.5) | 0 | `text/body/default` |
| **Body Small** | 14px (0.875rem) | 400 Regular | 21px (1.5) | 0 | `text/body/small` |
| **Caption** | 12px (0.75rem) | 400 Regular | 18px (1.5) | 0.01em | `text/caption` |
| **Button** | 16px (1rem) | 500 Medium | 24px (1.5) | 0.01em | `text/button` |
| **Label** | 16px (1rem) | 500 Medium | 24px (1.5) | 0 | `text/label` |

### Spacing System (4px Base Grid)

| Token | Value | Pixels | Figma Variable | Usage |
|-------|-------|--------|----------------|-------|
| `space-0` | 0 | 0px | `spacing/0` | No spacing |
| `space-1` | 0.25rem | 4px | `spacing/1` | Tight spacing |
| `space-2` | 0.5rem | 8px | `spacing/2` | Small spacing |
| `space-3` | 0.75rem | 12px | `spacing/3` | Medium-small |
| `space-4` | 1rem | 16px | `spacing/4` | Default spacing |
| `space-5` | 1.25rem | 20px | `spacing/5` | Medium spacing |
| `space-6` | 1.5rem | 24px | `spacing/6` | Large spacing |
| `space-8` | 2rem | 32px | `spacing/8` | Extra large |
| `space-10` | 2.5rem | 40px | `spacing/10` | Section spacing |
| `space-12` | 3rem | 48px | `spacing/12` | Major sections |

### Border Radius

| Token | Value | Pixels | Figma Variable | Usage |
|-------|-------|--------|----------------|-------|
| `radius-sm` | 0.25rem | 4px | `radius/small` | Badges, small buttons |
| `radius-md` | 0.5rem | 8px | `radius/medium` | Inputs, cards |
| `radius-lg` | 0.625rem | 10px | `radius/large` | Modals, large cards |
| `radius-xl` | 0.875rem | 14px | `radius/xlarge` | Special elements |
| `radius-full` | 9999px | Circle | `radius/full` | Circular avatars, pills |

### Shadows

| Token | Value | Figma Effect | Usage |
|-------|-------|--------------|-------|
| `shadow-sm` | 0 1px 2px rgba(0,0,0,0.05) | `shadow/small` | Cards, buttons |
| `shadow-md` | 0 4px 6px rgba(0,0,0,0.1) | `shadow/medium` | Dropdowns, popovers |
| `shadow-lg` | 0 10px 15px rgba(0,0,0,0.1) | `shadow/large` | Modals, dialogs |
| `shadow-xl` | 0 20px 25px rgba(0,0,0,0.1) | `shadow/xlarge` | Elevated modals |

---

## 2. User Flows

### Primary User Journeys

#### Flow 1: Create New Property Assessment
```
Start → Login → Dashboard → New Assessment →
Tab 1 (Property Info) → Tab 2 (Location) → Tab 3 (Land Appraisal) →
Tab 4 (Plants/Trees) → Tab 5 (Summary) → Review → Submit → Success
```

**Key Decision Points:**
- Assessment Type Selection (New/Revision/Cancellation)
- Property Classification (affects assessment level)
- Review before submission

**User Flow Diagram Notes:**
- Green paths: Success flow
- Red paths: Error handling
- Yellow paths: Optional actions
- Annotate all decision diamonds with conditions

#### Flow 2: Search and View Property
```
Start → Login → Dashboard → Property Registry →
Search/Filter → Select Property → View Details Modal →
[Edit (if Assessor/Admin) OR Print OR Close]
```

#### Flow 3: Generate Reports
```
Start → Login → Dashboard → Reports & Analytics →
Select Report Type → Set Date Range → Apply Filters →
View Charts/Data → [Export PDF OR Export CSV OR Print]
```

#### Flow 4: User Management (Admin Only)
```
Start → Login → Dashboard → User Management →
[View Users OR Add New User OR Edit User OR View Audit Log]
```

### Navigation Map

```
┌─────────────────────────────────────────┐
│           MAIN APPLICATION              │
├─────────────────────────────────────────┤
│                                         │
│  Sidebar Navigation (Role-Based):      │
│  ├─ Dashboard (All)                    │
│  ├─ Property Registry (All)            │
│  ├─ New Assessment (Admin, Assessor)   │
│  ├─ Assessment Roll (All)              │
│  ├─ Reports & Analytics (All)          │
│  └─ User Management (Admin Only)       │
│                                         │
│  User Menu (Top Right):                │
│  ├─ Profile                            │
│  ├─ Settings                           │
│  └─ Logout                             │
│                                         │
└─────────────────────────────────────────┘
```

---

## 3. Interactions

### Button Interactions

**Primary Button:**
```
State: Default
- Background: Green 600 (#16a34a)
- Text: White
- Shadow: None
- Cursor: Pointer

State: Hover
- Background: Green 700 (#15803d)
- Transition: 150ms ease-in-out
- Cursor: Pointer

State: Active (Click)
- Background: Green 800 (#166534)
- Scale: 0.98 (subtle press effect)
- Transition: 100ms

State: Focus (Keyboard)
- Ring: 2px Green 500
- Ring Offset: 2px
- Outline: None

State: Disabled
- Background: Gray 300 (#d1d5db)
- Text: Gray 500 (#6b7280)
- Cursor: not-allowed
- Opacity: 0.6
```

### Form Input Interactions

**Text Input:**
```
State: Default
- Background: Gray 50 (#f9fafb)
- Border: 1px solid Gray 300 (#d1d5db)
- Text: Gray 900
- Placeholder: Gray 400

State: Focus
- Border: 1px solid Green 500 (#22c55e)
- Ring: 2px Green 500 with 20% opacity
- Background: White
- Transition: 150ms

State: Error
- Border: 1px solid Red 500 (#ef4444)
- Ring: 2px Red 500 with 20% opacity
- Error message appears below (Red 600 text, 14px)

State: Success (after validation)
- Border: 1px solid Green 500
- Checkmark icon appears (right side, Green 500)

State: Disabled
- Background: Gray 200
- Border: Gray 300
- Text: Gray 500
- Cursor: not-allowed
```

### Table Row Interactions

```
State: Default
- Background: White
- Border Bottom: 1px Gray 200

State: Hover
- Background: Gray 50 (#f9fafb)
- Transition: 100ms
- Action buttons become visible (opacity 0 → 1)

State: Selected
- Background: Green 50 (#f0fdf4)
- Border Left: 3px solid Green 600
- Checkbox checked

State: Click
- Opens detail modal OR navigates to detail page
```

### Modal/Dialog Interactions

```
Entry Animation:
- Backdrop: Fade in (opacity 0 → 0.5, 200ms ease-out)
- Modal: Scale up (0.95 → 1.0, 200ms ease-out)
- Modal: Fade in (opacity 0 → 1, 200ms ease-out)

Exit Animation:
- Modal: Scale down (1.0 → 0.95, 150ms ease-in)
- Modal: Fade out (opacity 1 → 0, 150ms ease-in)
- Backdrop: Fade out (opacity 0.5 → 0, 150ms ease-in)

Interactions:
- Click backdrop: Close modal (with confirmation if form dirty)
- Press Escape key: Close modal
- Click X button: Close modal
- Tab key: Cycles through focusable elements within modal
```

### Dropdown/Select Interactions

```
State: Closed
- Display: Selected value or placeholder
- Icon: Chevron down (Gray 500)

State: Open
- Dropdown menu appears below (or above if no space)
- Entry animation: Slide down + fade in (150ms ease-out)
- Max height: 300px with scroll
- Border: Green 500
- Ring: 2px Green 500

State: Option Hover
- Background: Gray 100
- Cursor: Pointer

State: Option Selected
- Background: Green 100
- Text: Green 800
- Checkmark icon (right side)

State: Close
- Exit animation: Slide up + fade out (100ms ease-in)
```

### Tab Navigation Interactions

```
State: Inactive Tab
- Text: Gray 600
- Border Bottom: 2px transparent
- Background: Transparent

State: Hover (Inactive Tab)
- Text: Green 600
- Cursor: Pointer
- Transition: 150ms

State: Active Tab
- Text: Green 600
- Border Bottom: 2px solid Green 600
- Font Weight: 500 Medium

State: Click/Change
- Content area: Fade out (100ms) → Swap content → Fade in (200ms)
- Tab indicator: Slide animation (200ms ease-in-out)
- Scroll to top of content area
```

### Sidebar Interactions

```
State: Expanded (Desktop)
- Width: 256px
- Logo + Text visible
- Menu labels visible
- Transition: 300ms ease-in-out

State: Collapsed (Desktop)
- Width: 80px
- Only logo visible (no text)
- Only icons visible (no labels)
- Tooltip appears on hover (delay 500ms)
- Transition: 300ms ease-in-out

State: Mobile Overlay
- Slides in from left (300ms ease-out)
- Backdrop: rgba(0,0,0,0.5)
- Full height, 256px width
- Swipe left to close

Menu Item:
- Hover: Background Green 800/50
- Active: Background Green 800, Text White
- Click: Navigate + close sidebar (mobile)
```

---

## 4. Consistency

### Design Consistency Guidelines

#### Component Usage Rules

**DO:**
- ✅ Use predefined component variants from Figma library
- ✅ Maintain consistent spacing using 4px grid
- ✅ Use color tokens (never hard-coded hex values)
- ✅ Follow established interaction patterns
- ✅ Use proper heading hierarchy (H1 → H2 → H3)
- ✅ Apply consistent border radius per component type
- ✅ Use semantic color names (success, error, warning)

**DON'T:**
- ❌ Create custom colors outside defined palette
- ❌ Use arbitrary spacing values (stick to scale)
- ❌ Mix different button styles on same page
- ❌ Skip heading levels (H1 → H3)
- ❌ Apply inconsistent shadows
- ❌ Use different icon sizes within same context

#### Pattern Library

**Form Patterns:**
```
Standard Form Layout:
- Label (16px, Medium, Gray 700)
- Gap: 8px (space-2)
- Input Field (40px height)
- Helper text (14px, Gray 500) - Optional
- Error message (14px, Red 600) - Conditional
- Gap between fields: 16px (space-4)
```

**Card Patterns:**
```
Standard Card:
- Background: White
- Padding: 24px (p-6)
- Border: 1px Gray 200
- Border Radius: 8px (rounded-lg)
- Shadow: shadow-sm

Stat Card:
- Same as standard card
- Icon container: 48×48px, Green 100 background
- Icon: 24×24px, Green 600
- Value: 24px, Medium, Gray 900
- Label: 14px, Regular, Gray 600
```

**Table Patterns:**
```
Standard Table:
- Header: Gray 100 background, Gray 700 text, Medium weight
- Row padding: 16px vertical, 24px horizontal
- Row height: 56px minimum
- Hover: Gray 50 background
- Border: 1px Gray 200 (between rows)
- Actions column: Always right-aligned
```

#### Naming Conventions

**Figma Layers:**
```
Components: PascalCase
- Button/Primary
- Input/Text/Default
- Card/Stat

Frames: kebab-case with context
- page-dashboard
- modal-property-details
- section-recent-assessments

Groups: Descriptive + numbered
- Button Group 01
- Form Section 02
```

**Figma Variables:**
```
Format: category/subcategory/name

Examples:
- color/green/600
- color/semantic/success
- spacing/4
- radius/medium
- text/heading/h1
```

---

## 5. Responsive Breakpoints

### Breakpoint System

| Breakpoint | Min Width | Max Width | Target Device | Figma Frame Width |
|------------|-----------|-----------|---------------|-------------------|
| **Mobile** | 320px | 639px | Phones | 375px (iPhone), 360px (Android) |
| **Tablet** | 640px | 1023px | Tablets | 768px (iPad Portrait), 1024px (iPad Landscape) |
| **Desktop** | 1024px | 1279px | Laptops | 1280px |
| **Large Desktop** | 1280px | ∞ | Monitors | 1920px |

### Responsive Layout Rules

#### Desktop (1280px+) - Primary Target
```
Layout:
- Sidebar: 256px (expanded) - persistent
- Header: Full width, 64px height
- Content: Max width 1280px, centered
- Grid: 4 columns for stat cards
- Tables: Full width with all columns visible
- Modals: Max width 600px (default) or 800px (large)
```

#### Tablet (640px - 1023px)
```
Layout:
- Sidebar: 80px (collapsed) - toggle-able
- OR Sidebar: Overlay (256px) - slides in
- Header: Full width, 64px height
- Content: Full width with padding
- Grid: 2 columns for stat cards
- Tables: Horizontal scroll OR responsive cards
- Modals: Max width 90vw
```

#### Mobile (320px - 639px)
```
Layout:
- Sidebar: Hidden - Hamburger menu triggers overlay
- Header: Full width, 56px height (slightly shorter)
- Content: Full width, 16px padding (reduced)
- Grid: 1 column (stacked)
- Tables: Transform to card layout OR horizontal scroll
- Modals: Full screen OR 95vw
- Font sizes: Slightly reduced (H1: 20px instead of 24px)
```

### Responsive Component Behavior

**Navigation:**
```
Desktop: Persistent sidebar (256px)
Tablet: Collapsible sidebar OR toggle button
Mobile: Hamburger menu → Overlay sidebar
```

**Tables:**
```
Desktop: Full table with all columns
Tablet: Horizontal scroll OR hide less important columns
Mobile: Card layout transformation
```

**Forms:**
```
Desktop: 2-column grid for inputs
Tablet: 2-column grid maintained
Mobile: Single column (stacked)
```

**Modals:**
```
Desktop: Centered, max-width 600px
Tablet: Centered, max-width 90vw
Mobile: Full screen OR bottom sheet
```

**Stat Cards Grid:**
```
Desktop: 4 columns (gap-6)
Tablet: 2 columns (gap-4)
Mobile: 1 column (gap-4)
```

---

## 6. Accessibility

### WCAG 2.1 AA Compliance

#### Color Contrast Requirements

**Text Contrast:**
```
Normal Text (16px and below):
- Minimum ratio: 4.5:1
- Example: Gray 900 (#111827) on White = 16.1:1 ✅
- Example: Gray 600 (#4b5563) on White = 7.1:1 ✅

Large Text (18px+ or 16px+ bold):
- Minimum ratio: 3:1
- Example: Green 600 (#16a34a) on White = 3.8:1 ✅

UI Components & Graphics:
- Minimum ratio: 3:1
- Example: Border Gray 300 on White = 1.9:1 (use Gray 400+ for important borders)
```

**Verified Color Combinations:**
| Foreground | Background | Ratio | Pass? | Usage |
|------------|------------|-------|-------|-------|
| Gray 900 | White | 16.1:1 | ✅ AAA | Body text |
| Gray 700 | White | 9.7:1 | ✅ AAA | Labels |
| Gray 600 | White | 7.1:1 | ✅ AAA | Secondary text |
| Gray 500 | White | 4.6:1 | ✅ AA | Muted text |
| Green 600 | White | 3.8:1 | ✅ AA Large | Primary buttons |
| White | Green 600 | 3.8:1 | ✅ AA Large | Button text |
| White | Green 900 | 12.5:1 | ✅ AAA | Sidebar text |

#### Keyboard Navigation

**Tab Order:**
```
1. Skip to main content link (hidden until focused)
2. Logo/Home link
3. Main navigation items (in order)
4. Page content (logical reading order)
5. Form fields (top to bottom, left to right)
6. Action buttons
7. Footer links

Rules:
- Tab moves forward
- Shift+Tab moves backward
- All interactive elements must be reachable
- No keyboard traps
- Logical and predictable order
```

**Keyboard Shortcuts:**
```
Global:
- Tab: Next focusable element
- Shift+Tab: Previous focusable element
- Enter: Activate button/link
- Space: Toggle checkbox/radio, activate button
- Escape: Close modal/dropdown/menu
- Arrow keys: Navigate within menus/dropdowns

Forms:
- Tab: Next field
- Shift+Tab: Previous field
- Enter: Submit form (when on button)

Tables:
- Tab: Next cell/action
- Arrow keys: Navigate cells (optional enhancement)

Modals:
- Escape: Close modal
- Tab: Cycle within modal (trap focus)
```

#### Focus Indicators

**Focus Ring Specifications:**
```
Default Focus:
- Ring: 2px solid Green 500 (#22c55e)
- Ring Offset: 2px
- Outline: None (remove browser default)
- Border Radius: Matches element
- Transition: 150ms

Dark Background Focus (Sidebar):
- Ring: 2px solid White
- Ring Offset: 2px

Example CSS:
.element:focus {
  outline: none;
  box-shadow: 0 0 0 2px white, 0 0 0 4px #22c55e;
}
```

**Focus Visibility:**
```
Must be visible on:
- All buttons (including icon buttons)
- All form inputs
- All links
- All interactive cards
- Tab navigation items
- Sidebar menu items
- Dropdown options
- Table action buttons
```

#### ARIA Labels & Semantic HTML

**Landmark Regions:**
```html
<header role="banner">
  <nav role="navigation" aria-label="Main navigation">
  </nav>
</header>

<main role="main" aria-labelledby="page-title">
  <h1 id="page-title">Property Registry</h1>
</main>

<aside role="complementary" aria-label="Sidebar navigation">
</aside>

<footer role="contentinfo">
</footer>
```

**Form Labels:**
```html
<!-- Always associate labels with inputs -->
<label for="owner-name">Owner Name *</label>
<input id="owner-name" type="text" required aria-required="true" />

<!-- For icon buttons, use aria-label -->
<button aria-label="Close dialog">
  <XIcon />
</button>

<!-- For status messages -->
<div role="status" aria-live="polite">
  Assessment saved successfully.
</div>

<!-- For errors -->
<div role="alert" aria-live="assertive">
  Please fix the following errors before submitting.
</div>
```

**Table Accessibility:**
```html
<table aria-label="Property Assessment Roll">
  <thead>
    <tr>
      <th scope="col">TD Number</th>
      <th scope="col">Owner Name</th>
      <th scope="col">Assessed Value</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>2025-0001</td>
      <td>Maria Santos</td>
      <td>₱125,000.00</td>
    </tr>
  </tbody>
</table>
```

#### Screen Reader Support

**Status Announcements:**
```html
<!-- Success messages -->
<div role="status" aria-live="polite" aria-atomic="true">
  New property assessment created successfully.
</div>

<!-- Error messages -->
<div role="alert" aria-live="assertive">
  Form submission failed. Please check the highlighted fields.
</div>

<!-- Loading states -->
<div role="status" aria-live="polite" aria-busy="true">
  Loading assessment data...
</div>
```

**Hidden Text for Context:**
```html
<!-- Icon buttons need text for screen readers -->
<button>
  <PencilIcon aria-hidden="true" />
  <span class="sr-only">Edit property</span>
</button>

<!-- SR-only CSS class -->
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
```

#### Alternative Text

**Images:**
```html
<!-- Logo -->
<img src="/logo.png" alt="Magarao Municipal Assessor's Office" />

<!-- Decorative images -->
<img src="/pattern.svg" alt="" role="presentation" />

<!-- Icons in informational context -->
<span role="img" aria-label="Success">✓</span>
```

---

## 7. Data Validation

### Form Validation Rules

#### Required Fields
```
Visual Indicators:
- Red asterisk (*) next to label
- "Required" badge (optional)
- Label text: "Owner Name *"

Validation Timing:
- On blur (when user leaves field)
- On submit (validate all fields)
- Clear error on valid input

Error Display:
- Red border on input (1px solid Red 500)
- Red ring (2px Red 500 with 20% opacity)
- Error message below field (14px, Red 600)
- Error icon in input (right side, Red 500)
```

#### Field-Specific Validations

**Tax Declaration Number:**
```
Format: 2025-XXXX
Validation Rules:
- Must start with "2025-"
- Followed by 4 digits
- Pattern: /^2025-\d{4}$/
- Example: 2025-0143

Error Messages:
- "TD Number is required"
- "Invalid format. Use: 2025-XXXX"
- "TD Number already exists"
```

**PIN (Property Identification Number):**
```
Format: XXX-XX-XXX-XX-XXX
Validation Rules:
- 5 segments separated by hyphens
- Pattern: /^\d{3}-\d{2}-\d{3}-\d{2}-\d{3}$/
- Example: 034-12-001-05-001

Error Messages:
- "PIN is required"
- "Invalid format. Use: XXX-XX-XXX-XX-XXX"
- "PIN already exists in system"
```

**Email Address:**
```
Validation Rules:
- Standard email format
- Pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
- Example: maria.santos@example.com

Error Messages:
- "Email is required"
- "Please enter a valid email address"
- "Email already registered"
```

**Phone Number (Philippine Format):**
```
Format: +63 9XX-XXX-XXXX or 09XX-XXX-XXXX
Validation Rules:
- 11 digits for mobile (09XX)
- Optional +63 country code
- Pattern: /^(09|\+639)\d{9}$/

Error Messages:
- "Contact number is required"
- "Invalid Philippine mobile number"
```

**Currency (Philippine Peso):**
```
Format: Numbers only (₱ symbol added automatically)
Validation Rules:
- Positive numbers only
- Up to 2 decimal places
- Maximum value: ₱999,999,999.99
- Pattern: /^\d+(\.\d{1,2})?$/

Error Messages:
- "Amount is required"
- "Please enter a valid amount"
- "Amount must be positive"
- "Maximum amount exceeded"

Display Format:
- Input: "2500000.50"
- Display: "₱2,500,000.50"
```

**Land Area (Square Meters):**
```
Validation Rules:
- Positive numbers only
- Up to 2 decimal places
- Minimum: 0.01 sqm
- Maximum: 999,999.99 sqm

Error Messages:
- "Land area is required"
- "Please enter a valid area"
- "Area must be greater than 0"
```

**Percentage Fields:**
```
Validation Rules:
- Numbers between -100 and 100
- Up to 2 decimal places
- Can be negative (for deductions)

Error Messages:
- "Please enter a value between -100 and 100"
- "Invalid percentage format"
```

**Date Fields:**
```
Validation Rules:
- Valid date format (MM/DD/YYYY or YYYY-MM-DD)
- Cannot be future date (for assessment dates)
- Cannot be before 1900

Error Messages:
- "Date is required"
- "Please enter a valid date"
- "Date cannot be in the future"
- "Date must be after January 1, 2000"
```

### Validation Patterns

**Real-Time Validation:**
```
Trigger: On blur (when field loses focus)
Process:
1. User enters data
2. User moves to next field (blur event)
3. Validation runs
4. Show error immediately if invalid
5. Show success indicator if valid

Example:
- User types: "2025-01"
- User tabs to next field
- Error appears: "Invalid format. Use: 2025-XXXX"
```

**Submit Validation:**
```
Trigger: On form submit
Process:
1. User clicks Submit button
2. Validate ALL fields
3. If errors exist:
   - Prevent form submission
   - Highlight all invalid fields
   - Scroll to first error
   - Show summary message at top
   - Focus first invalid field
4. If valid:
   - Show loading state
   - Submit form
   - Show success message
```

**Cross-Field Validation:**
```
Examples:
- "Start Date" must be before "End Date"
- "Assessed Value" must equal "FMV × Assessment Level"
- "Total Value" must equal sum of all items

Error Display:
- Show error on dependent field
- Message: "End date must be after start date"
```

### Error Message Guidelines

**Error Message Structure:**
```
Format: [What went wrong] + [How to fix it]

Good Examples:
✅ "Email is required. Please enter your email address."
✅ "Invalid PIN format. Use: XXX-XX-XXX-XX-XXX"
✅ "TD Number already exists. Please use a different number."

Bad Examples:
❌ "Error" (too vague)
❌ "Invalid input" (not helpful)
❌ "Field validation failed" (technical jargon)
```

**Error Message Tone:**
```
- Be helpful, not blaming
- Be specific, not generic
- Be actionable, not passive
- Use plain language, not technical terms

Good: "Please enter a valid email address"
Bad: "Email validation regex failed"
```

---

## 8. Error States

### Error State Specifications

#### Form Field Errors

**Visual Specifications:**
```
Input Field:
- Border: 1px solid Red 500 (#ef4444)
- Ring: 2px Red 500 with 20% opacity
- Background: White (not pink/red)
- Icon: Alert circle (Red 500, 20×20px, right side)

Error Message:
- Position: Below field, 4px gap
- Font Size: 14px
- Color: Red 600 (#dc2626)
- Icon: Alert circle (16×16px, inline before text)
- Max Width: Match input width
```

**Example:**
```
┌─────────────────────────────────────┐
│ Owner Name *                        │ ← Label (Gray 700)
├─────────────────────────────────────┤
│ [Invalid Input]              [!]    │ ← Red border, error icon
└─────────────────────────────────────┘
  ⚠ Owner name is required              ← Error message (Red 600)
```

#### Page-Level Errors

**Error Summary Banner:**
```
Position: Top of page, below header
Background: Red 50 (#fef2f2)
Border: 1px solid Red 200 (#fecaca)
Border Left: 4px solid Red 500 (#ef4444)
Padding: 16px 24px
Border Radius: 8px

Content:
- Icon: Alert circle (Red 500, 24×24px)
- Title: "Please fix the following errors:" (16px, Medium, Red 800)
- List of errors (14px, Red 700)
- Close button (top right)

Example:
┌─────────────────────────────────────────┐
│ ⚠  Please fix the following errors:  ✕ │
│    • Owner name is required             │
│    • Invalid PIN format                 │
│    • Land area must be greater than 0   │
└─────────────────────────────────────────┘
```

#### Empty States

**No Data Found:**
```
Visual:
- Icon: Folder open or search (Gray 400, 64×64px)
- Heading: "No properties found" (20px, Medium, Gray 700)
- Subtext: "Try adjusting your filters or search query" (14px, Gray 500)
- Action Button: "Clear Filters" OR "Add New Property"

Layout:
- Centered in container
- Vertical spacing: 16px between elements
- Padding: 48px vertical

Example:
        📂
  No properties found
  Try adjusting your filters
  [Clear Filters]
```

**First-Time Empty State:**
```
Visual:
- Illustration or large icon (128×128px, Gray 400)
- Heading: "No assessments yet" (24px, Medium, Gray 700)
- Subtext: "Create your first property assessment to get started" (16px, Gray 500)
- Primary Action: "Create New Assessment" (Green button)
- Secondary Action: "Learn More" (Link)

Example:
        🏠
  No assessments yet
  Create your first property assessment
  [Create New Assessment] Learn More
```

#### Network/System Errors

**Connection Error:**
```
Modal or Inline Message:

Background: White
Border: 1px solid Gray 200
Border Radius: 8px
Padding: 24px
Max Width: 400px

Content:
- Icon: Wifi Off or Cloud Off (Red 500, 48×48px)
- Title: "Connection Lost" (20px, Medium, Gray 900)
- Message: "Please check your internet connection and try again." (14px, Gray 600)
- Actions:
  - "Try Again" (Primary button)
  - "Cancel" (Secondary button)

Example:
┌────────────────────────────┐
│         📡 ⚠             │
│   Connection Lost          │
│                           │
│ Please check your internet │
│ connection and try again.  │
│                           │
│ [Try Again]  [Cancel]     │
└────────────────────────────┘
```

**Server Error (500):**
```
Message:
- Icon: Server error icon (Red 500)
- Title: "Something went wrong"
- Message: "We're experiencing technical difficulties. Please try again later."
- Action: "Go to Dashboard" OR "Refresh Page"
- Error Code: "Error Code: 500" (Small text, Gray 500)
```

**Not Found (404):**
```
Message:
- Icon: Search X or 404 illustration
- Title: "Page Not Found"
- Message: "The page you're looking for doesn't exist or has been moved."
- Action: "Go to Dashboard"
- Link: "Contact Support" (if needed)
```

#### Permission Errors

**Access Denied:**
```
Page Content:
- Icon: Lock or shield (Red 500, 64×64px)
- Title: "Access Denied" (24px, Medium, Gray 900)
- Message: "You don't have permission to view this page. Contact your administrator if you need access." (16px, Gray 600)
- Action: "Go to Dashboard"

Example:
        🔒
   Access Denied
   You don't have permission to
   view this page.
   [Go to Dashboard]
```

**Role Restriction:**
```
Inline Message:
- Background: Amber 50
- Border: 1px solid Amber 200
- Icon: Info circle (Amber 500)
- Text: "This feature is only available to Assessors and Administrators."
- Button state: Disabled with tooltip
```

---

## 9. Loading & Empty States

### Loading States

#### Page Loading

**Full Page Loader:**
```
Visual:
- Backdrop: White or Gray 50
- Spinner: Green 600, 48×48px
- Position: Centered vertically and horizontally
- Animation: Rotate 360deg, 1s linear infinite
- Text: "Loading..." (16px, Gray 600, below spinner, 16px gap)

Example:
        ⟳
    Loading...
```

**Skeleton Loading:**
```
Use for:
- Table rows
- Card content
- List items
- Form fields

Visual:
- Background: Gray 200
- Border Radius: 4px (matching content shape)
- Animation: Pulse or shimmer effect
- Duration: 1.5s ease-in-out infinite

Table Skeleton:
┌──────────┬──────────┬──────────┐
│ ▓▓▓▓▓▓ │ ▓▓▓▓▓  │ ▓▓▓▓   │
│ ▓▓▓▓▓  │ ▓▓▓▓▓▓ │ ▓▓▓    │
│ ▓▓▓▓▓▓ │ ▓▓▓▓   │ ▓▓▓▓▓  │
└──────────┴──────────┴──────────┘

Card Skeleton:
┌─────────────────┐
│ ▓▓▓▓▓▓▓▓       │ ← Title
│ ▓▓▓▓▓▓▓▓▓▓▓    │ ← Content
│ ▓▓▓▓▓           │ ← Content
└─────────────────┘
```

#### Button Loading

**Primary Button Loading:**
```
State: Loading
- Disable button (prevent multiple clicks)
- Show spinner (White, 20×20px, left of text)
- Text: "Processing..." OR keep original text
- Cursor: not-allowed OR wait
- Opacity: 0.7 (optional)

Example:
[⟳ Submitting Assessment...]
```

#### Inline Loading

**Search/Filter Loading:**
```
Visual:
- Small spinner (16×16px, Green 600)
- Position: Inside input field (right side) OR next to results count
- Text: "Searching..." (14px, Gray 600)

Example:
┌─────────────────────────────┐
│ Search properties...    ⟳  │
└─────────────────────────────┘
Searching for "Maria"...
```

**Chart Loading:**
```
Visual:
- Centered spinner in chart area
- Background: White or Gray 50
- Text: "Loading chart data..."
- Minimum height: 300px (prevent layout shift)
```

### Empty States

#### Search Results Empty

**No Results:**
```
Visual:
- Icon: Search X (Gray 400, 48×48px)
- Heading: "No results found" (18px, Medium, Gray 700)
- Subtext: "We couldn't find any properties matching '[search term]'" (14px, Gray 500)
- Suggestion: "Try different keywords or clear filters" (14px, Gray 500)
- Action: "Clear Search" (Secondary button)

Padding: 48px vertical
Alignment: Center

Example:
        🔍✕
   No results found
   We couldn't find any properties
   matching "Gonzalez"
   
   Try different keywords or
   clear filters
   
   [Clear Search]
```

#### Filtered List Empty

**No Matches:**
```
Visual:
- Icon: Filter X (Gray 400, 48×48px)
- Heading: "No properties match your filters" (18px, Medium, Gray 700)
- Active Filters Display:
  - "Classification: Commercial"
  - "Barangay: San Francisco"
- Action: "Clear All Filters" (Primary button)

Example:
        🔽✕
   No properties match your filters
   
   Active filters:
   • Classification: Commercial
   • Barangay: San Francisco
   
   [Clear All Filters]
```

#### First-Time/Onboarding Empty

**No Assessments Created:**
```
Visual:
- Illustration OR Icon: Document plus (Green 500, 80×80px)
- Heading: "Create your first assessment" (20px, Medium, Gray 900)
- Description: "Start by adding a new property assessment. It only takes a few minutes to complete the form." (16px, Gray 600)
- Primary Action: "New Assessment" (Green button, large)
- Secondary Info: "Or import from CSV" (Link, 14px)

Padding: 64px vertical
Background: White card with border

Example:
┌─────────────────────────────┐
│         📄+                │
│                            │
│  Create your first         │
│  assessment                │
│                            │
│  Start by adding a new     │
│  property assessment.      │
│                            │
│  [New Assessment]          │
│                            │
│  Or import from CSV        │
└─────────────────────────────┘
```

**No Users (Admin):**
```
Visual:
- Icon: Users plus (Green 500, 64×64px)
- Heading: "No users yet" (20px, Medium, Gray 900)
- Message: "Add team members to collaborate on property assessments."
- Action: "Add User" (Primary button)
```

#### Notification/Activity Empty

**No Notifications:**
```
Visual:
- Icon: Bell off (Gray 400, 32×32px)
- Text: "No notifications" (14px, Gray 600)
- Subtext: "You're all caught up!" (12px, Gray 500)

Padding: 24px
Alignment: Center

Example:
    🔔
  No notifications
  You're all caught up!
```

**No Recent Activity:**
```
Visual:
- Icon: Activity (Gray 400, 48×48px)
- Text: "No recent activity" (16px, Gray 600)
- Subtext: "Activity will appear here once you start creating assessments"

Example:
       📊
   No recent activity
   Activity will appear here once
   you start creating assessments
```

### Progress Indicators

#### Multi-Step Form Progress

**Tab Progress (Assessment Form):**
```
Visual:
- 5 tabs (Property Info, Location, Land, Plants/Trees, Summary)
- Active tab: Green 600 text, Green 600 underline
- Completed tab: Green 600 checkmark icon, Green text
- Incomplete tab: Gray 600 text
- Current tab: Bold text, underline animation

Example:
[✓ Property Info] → [✓ Location] → [Land Appraisal] → [Plants/Trees] → [Summary]
     (Done)            (Done)         (Current)        (Not started)   (Not started)
```

**Progress Bar:**
```
Visual:
- Height: 8px
- Background: Gray 200
- Fill: Green 600
- Border Radius: 9999px (rounded-full)
- Percentage Text: Above bar (14px, Gray 700)
- Animation: Smooth width transition (300ms)

Example:
60% Complete
[████████████░░░░░░░░]
```

#### Upload Progress

**File Upload:**
```
Visual:
- File name (14px, Gray 900)
- Progress bar (Green 600 fill)
- Percentage (14px, Gray 600, right side)
- Cancel button (X icon, Gray 500)

Example:
assessment-report.pdf
[██████████░░░░░░░░░░] 45%  ✕
```

---

## 10. Annotations

### Design Annotation Guidelines

#### Component Annotations

**Spacing Annotations:**
```
Format: Show measurements between elements
Visual: Red lines with pixel values
Placement: Outside component bounds

Example:
┌─────────────────┐
│     [Button]    │  ← 8px padding top/bottom
│                 │  ← 16px padding left/right
└─────────────────┘
     24px gap
┌─────────────────┐
│   [Button 2]    │
└─────────────────┘
```

**Color Annotations:**
```
Format: Color name + Hex + Variable name
Placement: Next to colored element with arrow

Example:
Background: White (#ffffff)
Text: Gray 900 (#111827) - color/gray/900
Border: Gray 200 (#e5e7eb) - color/gray/200
```

**Typography Annotations:**
```
Format:
Font size / Line height / Weight
Color / Letter spacing

Example:
Heading: 24px / 36px / Medium (500)
Color: Gray 900 (#111827)
Letter spacing: -0.01em
```

**Interaction Annotations:**
```
Format: State name + Behavior description
Placement: Separate frame OR note on component

Example:
HOVER:
- Background changes to Green 700
- Transition: 150ms ease-in-out
- Cursor: pointer

CLICK:
- Opens modal
- Backdrop appears
- Focus moves to modal
```

#### Page Annotations

**Layout Annotations:**
```
Grid: 12 columns
Gutter: 24px
Max width: 1280px
Margin: Auto (centered)

Sidebar: 256px fixed
Content area: Remaining width
Header: 64px height (fixed)
```

**Breakpoint Annotations:**
```
Desktop (1280px+):
- 4 column grid for cards
- Full table display
- Sidebar persistent

Tablet (768px - 1023px):
- 2 column grid for cards
- Table scrolls horizontally
- Sidebar collapsible

Mobile (< 768px):
- 1 column stacked
- Cards transform
- Hamburger menu
```

**Accessibility Annotations:**
```
Keyboard Navigation:
- Tab order: Top to bottom, left to right
- Focus ring: 2px Green 500
- Escape closes modal

Screen Reader:
- aria-label: "Close dialog"
- role: "dialog"
- aria-modal: "true"

Color Contrast:
- Text: 7.1:1 (WCAG AAA)
- Buttons: 4.5:1 (WCAG AA)
```

#### Developer Notes

**Component Props:**
```
Button Component:

Props:
- variant: "primary" | "secondary" | "destructive"
- size: "sm" | "md" | "lg"
- disabled: boolean
- loading: boolean
- onClick: () => void

Example:
<Button variant="primary" size="md" onClick={handleSubmit}>
  Submit
</Button>
```

**Conditional Logic:**
```
Show/Hide Rules:

IF user.role === "Admin":
  - Show User Management menu item
  - Show Edit/Delete buttons

IF user.role === "Treasurer":
  - Hide New Assessment menu item
  - Hide Edit buttons (view only)

IF form.status === "Draft":
  - Show "Continue Editing" button
  - Enable all fields

IF form.status === "Submitted":
  - Show "Approved/Pending" badge
  - Disable all fields
```

**Data Formatting:**
```
Currency Display:
Input: 2500000.50
Format: ₱2,500,000.50
Function: formatCurrency(value)

Date Display:
Input: 2024-12-13
Format: Dec 13, 2024
Function: formatDate(date)

TD Number:
Input: 1
Format: 2025-0001
Function: formatTDNumber(number)
```

### Figma-Specific Annotations

#### Layer Organization

```
Page Structure:
├─ 🎨 Design System
│  ├─ Colors
│  ├─ Typography
│  ├─ Components
│  └─ Icons
├─ 📱 Screens - Desktop
│  ├─ Dashboard
│  ├─ Property Registry
│  ├─ New Assessment
│  ├─ Assessment Roll
│  ├─ Reports
│  └─ User Management
├─ 📱 Screens - Tablet
├─ 📱 Screens - Mobile
├─ 🔄 User Flows
├─ 🎭 States & Variations
└─ 📋 Handoff Notes
```

#### Component Documentation

**Create component descriptions in Figma:**
```
Component: Button/Primary

Description:
Primary action button used for main user actions
like submitting forms, creating new items, etc.

Usage:
- Use for primary actions only (max 1-2 per screen)
- Always use action-oriented text
- Avoid generic labels like "Submit" or "OK"

Variants:
- Default
- Hover
- Active
- Disabled
- Loading

Properties:
- Size: Small, Medium, Large
- Icon: Optional, Left or Right
```

---

## Component Library

### Core Components

#### Buttons

**Primary Button:**
```
Figma Component: Button/Primary
Variants: Default, Hover, Active, Disabled, Loading
Sizes: Small (32px), Medium (40px), Large (48px)

Specifications:
- Background: Green 600 (#16a34a)
- Text: White, 16px, Medium (500)
- Padding: 8px 16px (Medium)
- Border Radius: 8px
- Shadow: None
- Icon size: 20×20px (if present)
- Gap between icon and text: 8px

States:
- Hover: Background Green 700
- Active: Background Green 800, Scale 0.98
- Focus: Ring 2px Green 500, Offset 2px
- Disabled: Background Gray 300, Text Gray 500, Opacity 0.6
- Loading: Show spinner, disable interaction

Code Example:
<button class="bg-green-600 hover:bg-green-700 active:bg-green-800 text-white px-4 py-2 rounded-lg font-medium transition-colors">
  Submit Assessment
</button>
```

**Secondary Button:**
```
Figma Component: Button/Secondary
Variants: Default, Hover, Active, Disabled

Specifications:
- Background: Transparent
- Border: 1px solid Green 600
- Text: Green 600, 16px, Medium
- Padding: 8px 16px
- Border Radius: 8px

States:
- Hover: Background Green 50
- Active: Background Green 100
- Focus: Ring 2px Green 500
- Disabled: Border Gray 300, Text Gray 500

Code Example:
<button class="border border-green-600 text-green-600 hover:bg-green-50 px-4 py-2 rounded-lg font-medium transition-colors">
  Cancel
</button>
```

**Destructive Button:**
```
Figma Component: Button/Destructive

Specifications:
- Background: Red 600 (#dc2626)
- Text: White, 16px, Medium
- Padding: 8px 16px
- Border Radius: 8px

States:
- Hover: Background Red 700
- Active: Background Red 800
- Focus: Ring 2px Red 500
```

**Icon Button:**
```
Figma Component: Button/Icon
Sizes: Small (32×32px), Medium (40×40px), Large (48×48px)

Specifications:
- Background: Transparent
- Icon: 20×20px, Gray 600
- Border Radius: 8px
- Padding: 8px

States:
- Hover: Background Gray 100
- Active: Background Gray 200
- Focus: Ring 2px Green 500

Code Example:
<button class="p-2 rounded-lg hover:bg-gray-100 transition-colors">
  <PencilIcon class="w-5 h-5 text-gray-600" />
</button>
```

#### Form Inputs

**Text Input:**
```
Figma Component: Input/Text
Variants: Default, Focus, Error, Disabled
Size: 40px height

Specifications:
- Background: Gray 50 (#f9fafb)
- Border: 1px solid Gray 300
- Text: Gray 900, 16px, Regular
- Placeholder: Gray 400, 16px
- Padding: 8px 12px
- Border Radius: 6px

States:
- Focus: Border Green 500, Ring 2px Green 500/20
- Error: Border Red 500, Ring 2px Red 500/20
- Disabled: Background Gray 200, Text Gray 500

Code Example:
<input 
  type="text" 
  class="w-full bg-gray-50 border border-gray-300 rounded-md px-3 py-2 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none"
  placeholder="Enter owner name"
/>
```

**Select Dropdown:**
```
Figma Component: Input/Select
Height: 40px

Specifications:
- Same as text input
- Chevron down icon: Right side, 20×20px, Gray 500
- Icon padding: 12px from right

Dropdown Menu:
- Background: White
- Border: 1px solid Gray 200
- Border Radius: 8px
- Shadow: shadow-md
- Max height: 300px (scroll if more)
- Padding: 4px

Dropdown Item:
- Padding: 8px 12px
- Hover: Background Gray 100
- Selected: Background Green 100, Text Green 800, Checkmark icon

Code Example:
<select class="w-full bg-gray-50 border border-gray-300 rounded-md px-3 py-2 appearance-none">
  <option>Select classification</option>
  <option>Residential</option>
  <option>Commercial</option>
</select>
```

**Textarea:**
```
Figma Component: Input/Textarea
Min Height: 80px

Specifications:
- Same as text input
- Resize: Vertical only
- Line height: 1.5

Code Example:
<textarea 
  class="w-full bg-gray-50 border border-gray-300 rounded-md px-3 py-2 resize-y focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none"
  rows="4"
  placeholder="Enter description"
></textarea>
```

**Checkbox:**
```
Figma Component: Input/Checkbox
Size: 20×20px

Specifications:
- Border: 2px solid Gray 300
- Background: White
- Border Radius: 4px
- Checkmark: White, 16×16px (when checked)

States:
- Checked: Background Green 600, Border Green 600
- Hover: Border Green 500
- Focus: Ring 2px Green 500/20
- Disabled: Background Gray 200, Border Gray 300

Code Example:
<input type="checkbox" class="w-5 h-5 border-2 border-gray-300 rounded checked:bg-green-600 checked:border-green-600" />
```

#### Cards

**Standard Card:**
```
Figma Component: Card/Standard

Specifications:
- Background: White (#ffffff)
- Border: 1px solid Gray 200
- Border Radius: 8px
- Padding: 24px
- Shadow: 0 1px 2px rgba(0,0,0,0.05)

Variants:
- Default
- Hover (Shadow md)
- Active (Border Green 500)

Code Example:
<div class="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
  <!-- Card content -->
</div>
```

**Stat Card:**
```
Figma Component: Card/Stat

Layout:
┌─────────────────────────┐
│ [Icon]  Total Props     │ ← Title (14px, Gray 600)
│ 48px    2,453           │ ← Value (24px, Medium, Gray 900)
│ circle  ↑ 12% vs last   │ ← Change (14px, Green 600)
└─────────────────────────┘

Icon Container:
- Size: 48×48px
- Background: Green 100
- Icon: 24×24px, Green 600
- Border Radius: 8px

Specifications:
- Base: Same as standard card
- Icon position: Top left or centered
- Value: 24px, Medium, Gray 900
- Label: 14px, Regular, Gray 600
- Change indicator: 14px, Green/Red with arrow icon

Code Example:
<div class="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
  <div class="flex items-center gap-4">
    <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
      <HomeIcon class="w-6 h-6 text-green-600" />
    </div>
    <div>
      <p class="text-sm text-gray-600">Total Properties</p>
      <p class="text-2xl font-medium text-gray-900">2,453</p>
      <p class="text-sm text-green-600">↑ 12% vs last month</p>
    </div>
  </div>
</div>
```

#### Tables

**Table Structure:**
```
Figma Component: Table/Standard

Header:
- Background: Gray 100
- Text: 14px, Medium, Gray 700
- Padding: 12px 24px
- Border bottom: 1px solid Gray 200

Row:
- Background: White
- Text: 14px, Regular, Gray 900
- Padding: 16px 24px
- Height: 56px
- Border bottom: 1px solid Gray 200

States:
- Hover: Background Gray 50
- Selected: Background Green 50, Border left 3px Green 600

Code Example:
<table class="w-full bg-white border border-gray-200 rounded-lg">
  <thead class="bg-gray-100">
    <tr>
      <th class="px-6 py-3 text-left text-sm font-medium text-gray-700">TD Number</th>
      <th class="px-6 py-3 text-left text-sm font-medium text-gray-700">Owner</th>
      <th class="px-6 py-3 text-right text-sm font-medium text-gray-700">Actions</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-gray-200 hover:bg-gray-50">
      <td class="px-6 py-4 text-sm text-gray-900">2025-0001</td>
      <td class="px-6 py-4 text-sm text-gray-900">Maria Santos</td>
      <td class="px-6 py-4 text-right">
        <!-- Action buttons -->
      </td>
    </tr>
  </tbody>
</table>
```

#### Badges

**Status Badge:**
```
Figma Component: Badge/Status
Variants: Success, Warning, Error, Info, Default

Specifications:
- Padding: 4px 10px
- Border Radius: 9999px (full)
- Font: 14px, Medium

Variants:
- Success: Background Green 100, Text Green 800
- Warning: Background Amber 100, Text Amber 800
- Error: Background Red 100, Text Red 800
- Info: Background Blue 100, Text Blue 800
- Default: Background Gray 100, Text Gray 800

Code Example:
<span class="px-2.5 py-0.5 rounded-full text-sm font-medium bg-green-100 text-green-800">
  Active
</span>
```

#### Modals

**Modal Dialog:**
```
Figma Component: Modal/Standard
Max Width: 600px (default), 800px (large), 90vw (mobile)

Backdrop:
- Background: rgba(0, 0, 0, 0.5)
- Backdrop filter: blur(4px) - optional

Modal Container:
- Background: White
- Border Radius: 12px
- Padding: 24px
- Shadow: 0 20px 25px rgba(0,0,0,0.1)
- Max Height: 90vh
- Overflow: Auto

Modal Header:
- Font: 20px, Medium, Gray 900
- Margin bottom: 16px
- Border bottom: 1px solid Gray 200
- Padding bottom: 16px
- Close button: Top right, 32×32px, Gray 600

Modal Body:
- Padding: 16px 0
- Max height: 60vh
- Overflow: Auto (if content exceeds)

Modal Footer:
- Border top: 1px solid Gray 200
- Padding top: 16px
- Margin top: 16px
- Display: Flex, Gap 12px, Justify right
- Primary action: Right-most
- Secondary action: Left of primary

Code Example:
<div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
  <div class="bg-white rounded-xl max-w-2xl w-full p-6 shadow-xl">
    <div class="flex items-center justify-between border-b border-gray-200 pb-4 mb-4">
      <h2 class="text-xl font-medium text-gray-900">Modal Title</h2>
      <button class="p-1 rounded-lg hover:bg-gray-100">
        <XIcon class="w-5 h-5 text-gray-600" />
      </button>
    </div>
    <div class="py-4">
      <!-- Modal content -->
    </div>
    <div class="flex justify-end gap-3 border-t border-gray-200 pt-4 mt-4">
      <button class="border border-green-600 text-green-600 px-4 py-2 rounded-lg">Cancel</button>
      <button class="bg-green-600 text-white px-4 py-2 rounded-lg">Confirm</button>
    </div>
  </div>
</div>
```

#### Tabs

**Tab Navigation:**
```
Figma Component: Tabs/Standard

Tab Container:
- Border bottom: 2px solid Gray 200
- Margin bottom: 24px

Tab Button:
- Padding: 12px 24px
- Font: 16px, Medium
- Color: Gray 600 (inactive)
- Border bottom: 2px solid transparent
- Position: Relative, Bottom -2px

States:
- Active: Color Green 600, Border bottom Green 600
- Hover: Color Green 600
- Focus: Ring inset Green 500

Tab Content:
- Padding: 24px 0
- Animation: Fade in (200ms)

Code Example:
<div class="border-b-2 border-gray-200">
  <nav class="flex gap-8">
    <button class="px-6 py-3 font-medium text-green-600 border-b-2 border-green-600 -mb-[2px]">
      Property Info
    </button>
    <button class="px-6 py-3 font-medium text-gray-600 hover:text-green-600">
      Location
    </button>
  </nav>
</div>
```

---

## Style Guide

### Naming Styles & Layer Content

#### Component Naming Convention

```
Format: Category/Name/Variant

Examples:
✅ Button/Primary/Default
✅ Button/Primary/Hover
✅ Input/Text/Default
✅ Card/Stat/Success
✅ Badge/Status/Active

❌ btn-primary
❌ GreenButton
❌ input_1
```

#### Frame Naming Convention

```
Format: page-name-section (kebab-case)

Examples:
✅ page-dashboard
✅ page-property-registry
✅ modal-property-details
✅ section-recent-assessments
✅ card-stat-properties

❌ Dashboard Page
❌ PropertyRegistry
❌ modal_1
```

#### Layer Organization

```
Recommended Structure:

Frame: page-dashboard
├─ Header
├─ Stat Cards
│  ├─ Card - Total Properties
│  ├─ Card - Total Assessments
│  ├─ Card - Tax Collected
│  └─ Card - Pending
├─ Charts Section
│  ├─ Chart - Property Distribution
│  └─ Chart - Monthly Trends
└─ Recent Activity
   ├─ Table Header
   └─ Table Body
```

---

## Developer Guidelines

### Improve the "Developer to Design Topic"

#### Collaboration Best Practices

**1. Keep Files Organized:**
```
Figma File Structure:
- One source of truth for all designs
- Consistent naming across all pages
- Use sections to group related screens
- Archive old iterations (don't delete)
- Maintain a changelog page

Benefits:
- Developers can find components easily
- Reduces confusion and back-and-forth
- Easier to track design evolution
```

**2. Use Components:**
```
Create reusable components for:
- All UI elements (buttons, inputs, cards)
- Consistent spacing (using spacer components)
- Icons (create icon library)
- Color swatches (text/background variants)

Benefits:
- Ensures design consistency
- Faster design updates (change once, update everywhere)
- Developers can map Figma components to code components
```

**3. Components, Style & Documentation:**
```
For each component, include:
1. Description of purpose and usage
2. All possible states (hover, focus, disabled, etc.)
3. Variants for different sizes/types
4. Measurements and spacing annotations
5. Code snippet or implementation notes

Example Component Documentation:
-----------------------------------
Component: Primary Button

Purpose:
Main call-to-action button for critical user actions.

Usage:
- Use for primary actions only (max 1-2 per screen)
- Pair with secondary buttons for alternate actions
- Always use clear, action-oriented labels

States:
- Default: Green 600 background
- Hover: Green 700 background
- Active: Green 800 background, scale 0.98
- Disabled: Gray 300 background, not-allowed cursor
- Loading: Show spinner, disable interaction

Sizes:
- Small: 32px height, 12px padding
- Medium: 40px height, 16px padding (default)
- Large: 48px height, 20px padding
```

**4. Collaboration Helps Build Trust:**
```
Best Practices:
- Regular design reviews with developers
- Create prototype links for interaction flows
- Use Figma comments for questions and feedback
- Tag relevant team members in updates
- Document decisions and rationale
- Be open to technical constraints
- Iterate based on implementation feedback

Communication:
- Use clear, non-technical language in annotations
- Provide context for design decisions
- Explain why, not just what
- Be responsive to developer questions
- Celebrate successful implementations
```

---

## Figma File Organization

### File Structure

```
📁 Magarao Property Assessment System

📄 Cover Page
- Project overview
- Version number
- Last updated date
- Team members
- Quick links

📄 Design System
- Colors (with variables)
- Typography (with text styles)
- Spacing (spacer components)
- Icons (icon library)
- Components (all UI elements)

📄 Screens - Desktop (1920px)
- Dashboard
- Property Registry
- New Assessment (all 5 tabs)
- Assessment Roll
- Reports & Analytics
- User Management

📄 Screens - Tablet (768px)
- Key screens adapted for tablet

📄 Screens - Mobile (375px)
- Key screens adapted for mobile

📄 Components
- All reusable components with variants
- Organized by category (Buttons, Inputs, Cards, etc.)

📄 User Flows
- Flowcharts showing user journeys
- Decision points and outcomes

📄 States & Variations
- Loading states
- Error states
- Empty states
- Success states

📄 Handoff Notes
- Developer notes
- Implementation guidelines
- Known issues or limitations

📄 Archive
- Old iterations
- Exploratory designs
- Unused concepts
```

### Version Control

```
Naming Convention for Versions:
v1.0 - Initial handoff
v1.1 - Minor updates (bug fixes, small tweaks)
v2.0 - Major updates (new features, redesigns)

Changelog Format:
Version 1.1 (Dec 13, 2024)
- Updated button hover states
- Fixed spacing in property registry table
- Added loading states for forms
- Corrected color values for accessibility

Version 1.0 (Dec 1, 2024)
- Initial design system
- All main screens created
- Component library established
```

---

## Attachments & Exports

### Export Settings

**Component Exports:**
```
Format: PNG (for review), SVG (for icons)
Resolution: 2x for retina displays
File naming: component-name-variant.png

Examples:
- button-primary-default@2x.png
- icon-home.svg
- card-stat@2x.png
```

**Screen Exports:**
```
Format: PNG or PDF
Resolution: 2x
File naming: screen-name-breakpoint.png

Examples:
- dashboard-desktop@2x.png
- property-registry-tablet@2x.png
- new-assessment-mobile@2x.png
```

**Design Spec Exports:**
```
Use Figma Inspect Panel for:
- CSS code snippets
- Measurements
- Color values
- Typography details

Provide developers with:
- View-only Figma link
- PDF of annotated screens
- Exported assets (icons, images)
- This handoff document
```

---

## Portfolio & Capstone

### Portfolio Presentation

**Include:**
1. **Project Overview:**
   - Problem statement
   - Solution approach
   - Target users (LGU staff)
   - Impact (streamlined tax assessment)

2. **Design Process:**
   - Research and requirements gathering
   - User flows and wireframes
   - Visual design exploration
   - Component system development
   - Usability testing (if applicable)

3. **Key Screens:**
   - Dashboard (overview of metrics)
   - Property Registry (search and filter)
   - New Assessment Form (multi-step process)
   - Reports & Analytics (data visualization)

4. **Design System:**
   - Color palette (green LGU theme)
   - Typography scale
   - Component library
   - Responsive breakpoints

5. **Impact & Results:**
   - How it improves current process
   - Benefits for different user roles
   - Accessibility considerations
   - Future enhancements

### Capstone Documentation

**Required Deliverables:**
✅ Design Handoff Document (this file)
✅ Figma file with organized screens and components
✅ User flow diagrams
✅ Style guide
✅ Component documentation
✅ Responsive design examples
✅ Accessibility compliance notes
✅ Implementation guidelines

---

## Working & Collaboration

### Development Workflow

**Phase 1: Design Review**
- Developers review Figma file
- Ask questions via comments
- Clarify interactions and states
- Confirm feasibility

**Phase 2: Component Development**
- Build design system components first
- Match Figma variants to code variants
- Create Storybook (optional) for component showcase
- Designer reviews component implementation

**Phase 3: Screen Implementation**
- Build screens using components
- Follow spacing and layout from Figma
- Implement responsive breakpoints
- Designer provides feedback

**Phase 4: Interaction & States**
- Implement hover/focus/active states
- Add loading and error states
- Create smooth transitions
- Test keyboard navigation

**Phase 5: Polish & QA**
- Compare implementation to designs
- Fix inconsistencies
- Accessibility testing
- Cross-browser testing
- Final designer approval

### Ongoing Collaboration

**Regular Check-ins:**
- Weekly design review meetings
- Demo implemented features
- Discuss blockers and challenges
- Plan upcoming work

**Communication Channels:**
- Figma comments for specific feedback
- Slack/Teams for quick questions
- Documentation for detailed specs
- Video calls for complex discussions

**Feedback Loop:**
```
Designer creates → Developer reviews → Clarifications → 
Developer builds → Designer reviews → Iterations → 
Final approval → Ship to production
```

---

## Quality Checklist

Before handoff to development, ensure:

**Design Completeness:**
- [ ] All screens designed for primary breakpoint (desktop)
- [ ] Key screens adapted for tablet and mobile
- [ ] All component states designed (hover, focus, active, disabled)
- [ ] Loading states included
- [ ] Error states included
- [ ] Empty states included
- [ ] Success/confirmation states included

**Design System:**
- [ ] Color palette defined with variables
- [ ] Typography scale established with text styles
- [ ] Spacing system documented
- [ ] Components created with variants
- [ ] Icons library created
- [ ] Consistent naming conventions used

**Interactions:**
- [ ] User flows documented
- [ ] Interaction notes added
- [ ] Animation/transition specs included
- [ ] Tab order defined
- [ ] Keyboard shortcuts documented

**Accessibility:**
- [ ] Color contrast checked (WCAG AA)
- [ ] Focus states designed
- [ ] ARIA labels documented where needed
- [ ] Keyboard navigation planned
- [ ] Screen reader considerations noted

**Documentation:**
- [ ] Component descriptions written
- [ ] Implementation notes added
- [ ] Edge cases documented
- [ ] Responsive behavior explained
- [ ] Developer handoff notes complete

**Assets:**
- [ ] Icons exported as SVG
- [ ] Images optimized and exported
- [ ] Logo provided in multiple formats
- [ ] Export settings configured

**Collaboration:**
- [ ] Figma file organized and clean
- [ ] Layers properly named
- [ ] Comments resolved or addressed
- [ ] Version history maintained
- [ ] Developer access granted

---

## Contact & Support

**Design Owner:** [Your Name]  
**Email:** [Your Email]  
**Figma File:** [Link to Figma file]  
**Documentation:** This handoff document  
**Last Updated:** December 13, 2024  

---

**End of Design Handoff Document**

This document follows design basics principles to ensure seamless collaboration between designers and developers, maintaining consistency, accessibility, and quality throughout the implementation process.

**Version:** 1.0  
**Status:** Ready for Implementation  
**Next Steps:** Begin component development → Screen implementation → QA & Polish
