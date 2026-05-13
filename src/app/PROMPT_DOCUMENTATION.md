# Property Assessment System - Prompt Documentation

## Original Requirements & System Specification

### Project Overview
**System Name:** Magarao Property Assessment System  
**Purpose:** Real Property Tax Management for Magarao Municipality  
**Target Users:** Local Government Unit (LGU) Staff - Assessors, Treasurers, and Administrators  
**Technology Stack:** React, TypeScript, Tailwind CSS  
**Tax Year:** 2025  
**Currency:** Philippine Peso (₱)  

---

## Core System Requirements

### 1. **Role-Based Access Control**
The system implements three distinct user roles with specific permissions:

- **Admin**
  - Full system access
  - User management capabilities
  - Access to all modules
  - Audit trail viewing

- **Assessor**
  - Property assessment creation and editing
  - Property registry access
  - Assessment roll viewing
  - Reports generation

- **Treasurer**
  - View-only access to assessments
  - Tax computation viewing
  - Reports and analytics access
  - Payment processing capabilities

### 2. **Audit Trail Functionality**
- Track all user actions and modifications
- Record timestamps and user information
- Maintain history of property assessment changes
- Generate audit reports for compliance

---

## Module Specifications

### Module 1: Dashboard
**Purpose:** Provide at-a-glance overview of system metrics

**Features:**
- Real-time statistics display
- Recent assessments overview
- Tax collection summary
- Property distribution charts
- Monthly assessment trends
- Quick action buttons

**Key Metrics:**
- Total Properties
- Total Assessments
- Tax Collected (₱)
- Pending Assessments

### Module 2: Property Registry
**Purpose:** Comprehensive database of all registered properties

**Features:**
- Advanced search functionality (by TD Number, PIN, Owner Name, Location)
- Filterable property list
- Export functionality (CSV, PDF)
- View/Edit actions with modal dialogs
- Property details display
- Batch operations support

**Data Fields:**
- Tax Declaration (TD) Number (Format: 2025-XXXX)
- Property Identification Number (PIN)
- Owner Name (Filipino names)
- Location (Barangay, Municipality fixed as "Magarao")
- Property Classification
- Land Area
- Market Value
- Assessment Level
- Assessed Value

### Module 3: Digital Field Appraisal & Assessment Sheet
**Purpose:** Complete property assessment form with auto-calculations

**Structure:** 5 Tabbed Sections

#### Tab 1: Property Information
- Tax Declaration Number (Auto-generated: 2025-XXXX)
- PIN Number
- Owner Details (Name, TIN, Address, Contact)
- Property Location
- Previous TD Number (if revision)
- Assessment Type (New, Revision, Cancellation)

#### Tab 2: Location & Boundaries
- Complete Address (Barangay, Municipality: "Magarao", Province, Zip)
- North Boundary
- East Boundary
- South Boundary
- West Boundary
- ~~Property Sketch/Map (Removed per latest update)~~

#### Tab 3: Land Appraisal (Auto-Calculation)
- Land Area (in square meters)
- Unit Market Value per sqm
- **Auto-calculated Market Value** = Land Area × Unit Market Value
- Adjustment Factors:
  - Location adjustment (%)
  - Shape/Topography adjustment (%)
  - Access to roads adjustment (%)
- **Final Adjusted Market Value** (auto-computed)

#### Tab 4: Plants & Trees Appraisal
- Plant/Tree Type
- Quantity
- Unit Value
- Total Value (auto-calculated: Quantity × Unit Value)
- Multiple entries supported
- Subtotal calculation

#### Tab 5: Assessment Summary
- **Fair Market Value (FMV) Computation:**
  - Land Market Value (from Tab 3)
  - Plants/Trees Value (from Tab 4)
  - Building Value (if applicable)
  - **Total FMV** = Sum of all values
- Property Classification Selection
- Assessment Level (%) based on classification
- **Assessed Value** = FMV × Assessment Level
- Effectivity Date
- Assessor's Information (Name, Signature Date)

### Module 4: Assessment Roll
**Purpose:** Complete listing of all property assessments with tax computation

**Features:**
- Sortable and filterable table
- Complete tax computation display
- Property classification grouping
- Assessment level display
- Fair Market Value (FMV) listing
- Assessed Value calculation
- Annual Tax computation
- Quarterly breakdown
- Export to PDF/Excel
- Print functionality

**Tax Computation Formula:**
```
Assessed Value = Fair Market Value × Assessment Level (%)
Annual Tax = Assessed Value × Tax Rate
Quarterly Tax = Annual Tax ÷ 4
```

### Module 5: Reports & Analytics
**Purpose:** Data visualization and reporting dashboard

**Features:**
- Interactive charts (Recharts library)
- Property distribution by classification
- Assessment trends over time
- Tax collection analytics
- Monthly comparison graphs
- Export reports to PDF
- Customizable date ranges
- Filter by barangay/classification

**Chart Types:**
- Bar charts for property counts
- Line charts for trends
- Pie charts for distribution
- Area charts for tax collection

### Module 6: User Management
**Purpose:** Admin-only user account management

**Features:**
- User list with role badges
- Add new user functionality
- Edit user details
- Role assignment (Admin/Assessor/Treasurer)
- User status management (Active/Inactive)
- Audit log access
- Password reset functionality

---

## Design System Specifications

### Color Palette (Green LGU Theme)

**Primary Colors:**
- **Primary Green:** `#166534` (green-800) - Main brand color
- **Dark Green:** `#14532d` (green-900) - Sidebar, headers
- **Medium Green:** `#15803d` (green-700) - Buttons, accents
- **Light Green:** `#22c55e` (green-500) - Success states, highlights
- **Pale Green:** `#86efac` (green-300) - Subtle accents, badges

**Neutral Colors:**
- **White:** `#ffffff` - Backgrounds, cards
- **Gray 50:** `#f9fafb` - Page background
- **Gray 100:** `#f3f4f6` - Hover states
- **Gray 200:** `#e5e7eb` - Borders
- **Gray 600:** `#4b5563` - Secondary text
- **Gray 900:** `#111827` - Primary text

**Semantic Colors:**
- **Success:** `#22c55e` (green-500)
- **Warning:** `#f59e0b` (amber-500)
- **Error/Destructive:** `#d4183d` (red-600)
- **Info:** `#3b82f6` (blue-500)

### Typography

**Font Family:** System UI fonts (Default)
```css
font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif
```

**Font Sizes:**
- **Headings H1:** 1.5rem (24px) - Page titles
- **Headings H2:** 1.25rem (20px) - Section titles
- **Headings H3:** 1.125rem (18px) - Card titles
- **Body Text:** 1rem (16px) - Default
- **Small Text:** 0.875rem (14px) - Labels, captions
- **Tiny Text:** 0.75rem (12px) - Badges, tags

**Font Weights:**
- **Medium:** 500 - Headings, labels, buttons
- **Normal:** 400 - Body text, inputs

### Spacing System
Based on Tailwind's default spacing scale (4px base unit):

- **Extra Small:** 0.25rem (4px) - `space-1`
- **Small:** 0.5rem (8px) - `space-2`
- **Medium:** 1rem (16px) - `space-4`
- **Large:** 1.5rem (24px) - `space-6`
- **Extra Large:** 2rem (32px) - `space-8`

**Common Usage:**
- Card padding: `p-6` (24px)
- Button padding: `px-4 py-2` (16px horizontal, 8px vertical)
- Form gaps: `space-y-4` (16px vertical spacing)
- Section margins: `mb-6` (24px bottom margin)

### Border Radius
- **Small:** `0.25rem` (4px) - Badges, small buttons
- **Medium:** `0.5rem` (8px) - Inputs, cards
- **Large:** `0.625rem` (10px) - Modals, large cards
- **Full:** `9999px` - Circular avatars, pills

### Component Specifications

#### Buttons
**Primary Button (Green):**
```
Background: green-600 (#16a34a)
Hover: green-700 (#15803d)
Text: white
Padding: px-4 py-2
Border Radius: rounded-lg (8px)
Font Weight: medium (500)
```

**Secondary Button (Outline):**
```
Background: transparent
Border: 1px solid green-600
Text: green-600
Hover Background: green-50
Padding: px-4 py-2
Border Radius: rounded-lg (8px)
```

**Destructive Button:**
```
Background: red-600 (#dc2626)
Hover: red-700 (#b91c1c)
Text: white
Padding: px-4 py-2
Border Radius: rounded-lg (8px)
```

#### Cards
```
Background: white
Border: 1px solid gray-200
Border Radius: rounded-lg (8px)
Padding: p-6 (24px)
Shadow: shadow-sm (subtle elevation)
```

#### Form Inputs
```
Background: gray-50
Border: 1px solid gray-300
Focus Border: green-500
Border Radius: rounded-md (6px)
Padding: px-3 py-2
Font Size: base (16px)
Text Color: gray-900
```

#### Tables
```
Header Background: gray-100
Header Text: gray-700, font-medium
Row Hover: gray-50
Border: gray-200
Cell Padding: px-6 py-4
```

#### Badges
```
Background: green-100
Text: green-800
Padding: px-2.5 py-0.5
Border Radius: rounded-full
Font Size: sm (14px)
```

#### Sidebar
```
Background: green-900 (#14532d)
Width: 256px (expanded), 80px (collapsed)
Text: white
Active Item Background: green-800
Hover: green-800/50 (50% opacity)
Logo Container: 48px circular
```

#### Header
```
Background: white
Height: 64px
Border Bottom: 1px solid gray-200
Padding: px-6
Shadow: shadow-sm
```

---

## Data Format Standards

### Filipino Names (Sample Data)
- **Owners:** Maria Santos, Juan Dela Cruz, Ana Reyes, Pedro Gonzales, Sofia Cruz, Miguel Torres, Carmen Lopez, Jose Mercado
- **Assessors:** Maria Santos, Pedro Alcantara, Rosa Mendoza

### Tax Declaration Format
```
Format: 2025-XXXX
Examples: 2025-0001, 2025-0002, 2025-0143
Range: 2025-0001 to 2025-9999
```

### PIN Format
```
Format: XXX-XX-XXX-XX-XXX
Example: 034-12-001-05-001
Structure: Zone-District-Barangay-Block-Lot
```

### Currency Display
```
Symbol: ₱ (Philippine Peso)
Format: ₱X,XXX,XXX.XX
Examples: ₱2,500,000.00, ₱125,000.00
Decimal Places: Always 2
Thousands Separator: Comma (,)
```

### Location Format
```
Municipality: "Magarao" (FIXED - never changes)
Province: "Camarines Sur"
Region: "Bicol Region (Region V)"
Sample Barangays: San Francisco, San Juan, Santa Cruz, Poblacion, Balantang
```

---

## Functional Requirements

### Auto-Calculations
1. **Land Market Value:** `Land Area × Unit Market Value per sqm`
2. **Adjusted Market Value:** Apply location, shape, and access adjustments
3. **Plants/Trees Total:** `Quantity × Unit Value` (per item)
4. **Fair Market Value (FMV):** `Land Value + Plants/Trees Value + Building Value`
5. **Assessed Value:** `FMV × Assessment Level (%)`
6. **Annual Tax:** `Assessed Value × Tax Rate`
7. **Quarterly Tax:** `Annual Tax ÷ 4`

### Print Functionality
- Print individual assessment sheets
- Print assessment roll
- Print property registry reports
- Include Municipal Assessor's Office logo
- Professional government document formatting
- Page breaks and headers/footers

### Export Functionality
- **CSV Export:** Property lists, assessment data
- **PDF Export:** Full reports, assessment sheets
- **Excel Export:** Assessment rolls with calculations
- Include filters and date ranges in exports

---

## UI/UX Requirements

### Responsive Design
- **Desktop:** Optimized for 1920×1080 and above
- **Tablet:** Collapsible sidebar, responsive tables
- **Mobile:** Not primary target but should be functional

### Navigation
- Sidebar navigation with icons
- Role-based menu filtering
- Active page highlighting
- Breadcrumb navigation (optional)

### Data Entry
- Form validation (required fields, format validation)
- Real-time calculation feedback
- Clear error messages
- Auto-save functionality (optional)
- Confirmation dialogs for critical actions

### Accessibility
- Keyboard navigation support
- Focus indicators
- Semantic HTML
- ARIA labels where appropriate
- Color contrast compliance (WCAG AA)

---

## Technical Implementation Notes

### State Management
- React useState for local component state
- Props drilling for shared state
- No external state management library (Redux, Zustand) used

### Component Libraries
- **Lucide React:** Icon library
- **Recharts:** Chart and graph visualization
- **Tailwind CSS:** Utility-first styling
- **Custom UI Components:** Button, Card, Table, Modal, Tabs, Badge, Input

### Data Storage
- In-memory state (no persistent database)
- Sample/mock data for demonstration
- Data structure designed for future backend integration

### Print Implementation
- CSS print media queries
- Window.print() API
- Page layout optimization for A4/Letter paper
- Hide/show elements for print view

---

## Logo Implementation

### Municipal Assessor's Office Logo
- **Location:** `/imports/Logo.tsx`
- **Format:** React component (SVG)
- **Size:** Circular, 48×48px container
- **Usage:** Sidebar header, print headers
- **Colors:** Official LGU seal colors
- **Display:** Responsive, maintains aspect ratio

---

## Recent Updates & Modifications

### Version History

**Latest Update:**
- ✅ Removed "Property Sketch / Map (Optional)" section from Location & Boundaries tab
- ✅ Updated logo component to fit properly within circular container
- ✅ Optimized logo sizing for responsive display

**Previous Updates:**
- ✅ Implemented View/Edit actions with modal dialogs
- ✅ Added fully functional print functionality
- ✅ Integrated Municipal Assessor's Office circular logo
- ✅ Updated branding to "Magarao Office - Tax & Fees"
- ✅ Fixed all auto-calculations in assessment forms
- ✅ Added complete tax computation in Assessment Roll

---

## Testing Requirements

### Test Scenarios
1. **Role-Based Access:** Verify menu items show/hide based on user role
2. **Auto-Calculations:** Test all formula computations with various inputs
3. **Form Validation:** Test required fields and format validation
4. **Print Functionality:** Test all print views on different paper sizes
5. **Export Functions:** Verify CSV/PDF exports with sample data
6. **Search & Filter:** Test property search with various criteria
7. **Responsive Layout:** Test on different screen sizes

### Test Data
- Minimum 20 sample properties
- Mix of property classifications (Residential, Commercial, Agricultural)
- Various lot sizes and market values
- Complete owner information with Filipino names
- Valid TD numbers and PINs

---

## Future Enhancement Considerations

### Potential Features (Not Currently Implemented)
- Database integration (PostgreSQL/MySQL)
- User authentication and session management
- Advanced audit trail with diff viewing
- Document upload for supporting files
- Email notifications for assessments
- Online payment integration
- Mobile app version
- Multi-language support (English/Filipino)
- Geographic Information System (GIS) integration
- Automated tax computation based on ordinances

---

## Compliance & Standards

### Philippine Real Property Tax Standards
- Compliant with Local Government Code of 1991
- Follows DOF (Department of Finance) guidelines
- Assessment levels based on property classification
- Standard tax declaration formats

### Government LGU Design Standards
- Professional appearance suitable for government use
- Green color scheme (standard for LGU systems)
- Clear, readable typography
- Official logo integration
- Print-friendly document layouts

---

## Documentation Metadata

**Document Created:** December 13, 2024  
**System Version:** 1.0  
**Target Municipality:** Magarao, Camarines Sur  
**Tax Year:** 2025  
**Last Updated:** December 13, 2024  

---

## Prompt Summary

**Original Prompt Context:**
"Building a Property Assessment system for Real Property Tax Management specifically for Magarao Municipality, featuring role-based user management (Admin, Assessor, Treasurer) with audit trail functionality. The system includes a comprehensive digital Real Property Field Appraisal & Assessment Sheet with 5 tabbed sections covering property information, location & boundaries, land appraisal with auto-calculation, plants & trees appraisal, and assessment summary with FMV computation. The application needs modules for Property Registry with search and export, Assessment Roll with complete tax computation, Reports & Analytics with charts, and User Management, all using a green color theme suitable for LGU government systems and Philippine Peso (₱) currency throughout. All sample data uses authentic Filipino names with proper Tax Declaration numbers (TD format) and PIN format, with the municipality fixed as "Magarao" and configured for Tax Year 2025 across all modules and assessments. The system branding has been updated to "Magarao Office - Tax & Fees" with the official Municipal Assessor's Office circular logo."

---

**End of Prompt Documentation**
