# AI Prompt Used to Build Magarao Property Assessment System

## Complete System Prompt

```
Build a comprehensive Property Assessment System for Real Property Tax Management 
specifically for Magarao Municipality in the Philippines.

---

SYSTEM OVERVIEW:
Create a web application for Local Government Unit (LGU) property tax management 
with role-based access control, digital assessment forms, and reporting capabilities.

Technology Stack:
- React with TypeScript
- Tailwind CSS for styling
- Lucide React for icons
- Recharts for data visualization
- No backend (client-side only with mock data)

---

USER ROLES & PERMISSIONS:

1. ADMIN ROLE:
   - Full system access
   - User management capabilities
   - View/edit all assessments
   - Access all reports and analytics
   - Audit trail viewing

2. ASSESSOR ROLE:
   - Create new property assessments
   - Edit existing assessments
   - Access property registry (view/edit)
   - View assessment roll
   - Generate reports
   - No user management access

3. TREASURER ROLE:
   - View-only access to assessments
   - View assessment roll
   - View tax computations
   - Access reports and analytics
   - No edit or user management access

---

REQUIRED MODULES:

MODULE 1: DASHBOARD
Create a comprehensive dashboard with:
- Real-time statistics cards showing:
  * Total Properties count
  * Total Assessments count
  * Total Tax Collected (in ₱ Philippine Peso)
  * Pending Assessments count
- Recent assessments table (last 5-10 entries)
- Property distribution chart by classification (Residential, Commercial, Agricultural, Industrial)
- Monthly assessment trends line chart
- Tax collection overview
- Quick action buttons (New Assessment, View Registry)

MODULE 2: PROPERTY REGISTRY
Create a searchable property database with:
- Search functionality (by TD Number, PIN, Owner Name, Location)
- Filter by property classification
- Filter by barangay
- Sortable table columns
- Export functionality (CSV, PDF)
- View details modal for each property
- Edit property modal (for Assessor and Admin roles)
- Display columns:
  * Tax Declaration (TD) Number
  * Property Identification Number (PIN)
  * Owner Name
  * Location (Barangay)
  * Classification
  * Land Area (sqm)
  * Market Value (₱)
  * Assessed Value (₱)
  * Actions (View, Edit buttons)

MODULE 3: NEW ASSESSMENT (Digital Field Appraisal Form)
Create a comprehensive 5-tab assessment form:

TAB 1 - PROPERTY INFORMATION:
- Tax Declaration Number (auto-generated: 2025-XXXX format)
- PIN Number (format: XXX-XX-XXX-XX-XXX)
- Assessment Type (dropdown: New, Revision, Cancellation)
- Previous TD Number (if revision/cancellation)
- Owner Information section:
  * Full Name (Filipino names)
  * Tax Identification Number (TIN)
  * Address
  * Contact Number
  * Email
- Property Type (dropdown: Land, Building, Machinery, Others)
- Actual Use (text input)

TAB 2 - LOCATION & BOUNDARIES:
- Complete Address:
  * Street/Sitio
  * Barangay (dropdown with Magarao barangays)
  * Municipality: "Magarao" (fixed, non-editable)
  * Province: "Camarines Sur"
  * Zip Code
- Boundaries:
  * North Boundary (text input)
  * East Boundary (text input)
  * South Boundary (text input)
  * West Boundary (text input)
- Geographic Coordinates (optional):
  * Latitude
  * Longitude

TAB 3 - LAND APPRAISAL (WITH AUTO-CALCULATIONS):
- Land Area (in square meters)
- Classification (dropdown: Residential, Commercial, Agricultural, Industrial)
- Sub-classification (text input)
- Unit Market Value per sqm (₱)
- BASE MARKET VALUE = Land Area × Unit Market Value (auto-calculated, display in green)
- Adjustment Factors:
  * Location Adjustment (% input, -20% to +50%)
  * Shape/Topography Adjustment (% input, -20% to +20%)
  * Access to Roads Adjustment (% input, -15% to +30%)
- ADJUSTED MARKET VALUE (auto-calculated with all factors applied)
- Display formula used for transparency

TAB 4 - PLANTS & TREES APPRAISAL:
- Dynamic table to add multiple entries:
  * Plant/Tree Type (dropdown: Coconut, Mango, Banana, Bamboo, Fruit-bearing, Others)
  * Quantity (number input)
  * Age/Maturity (dropdown: Young, Mature, Old)
  * Unit Value per tree (₱)
  * Total Value (auto-calculated: Quantity × Unit Value)
- Add Row button
- Remove Row button for each entry
- TOTAL PLANTS/TREES VALUE (auto-calculated sum, display prominently)

TAB 5 - ASSESSMENT SUMMARY:
- Fair Market Value (FMV) Computation:
  * Land Market Value (from Tab 3, auto-filled)
  * Plants/Trees Value (from Tab 4, auto-filled)
  * Building Value (if applicable, manual input)
  * Other Improvements (manual input)
  * TOTAL FAIR MARKET VALUE (auto-calculated sum, large bold display)
- Assessment Details:
  * Property Classification (from Tab 3, auto-filled)
  * Assessment Level (% based on classification):
    - Residential: 20%
    - Commercial: 50%
    - Industrial: 50%
    - Agricultural: 45%
    - Timberland: 20%
  * ASSESSED VALUE = FMV × Assessment Level (auto-calculated, prominent display)
- Effectivity:
  * Tax Year: 2025 (fixed)
  * Effectivity Date (date picker, defaults to January 1, 2025)
  * Date of Assessment (date picker, defaults to today)
- Assessor Information:
  * Assessed By (dropdown: list of assessors)
  * Position: "Municipal Assessor" (auto-filled)
  * Signature Date (date picker)
- Action Buttons:
  * Save as Draft (yellow button)
  * Submit Assessment (green button)
  * Print Assessment Sheet (button with printer icon)
  * Cancel (gray outline button)

MODULE 4: ASSESSMENT ROLL
Create a comprehensive tax roll table with:
- Complete listing of all assessments
- Columns:
  * TD Number
  * PIN
  * Owner Name
  * Location
  * Classification
  * Fair Market Value (₱)
  * Assessment Level (%)
  * Assessed Value (₱)
  * Annual Tax (₱)
  * Quarterly Tax (₱)
  * Status (badge)
  * Actions (View, Print)
- Tax Computation displayed:
  * Formula: Annual Tax = Assessed Value × Tax Rate (1% basic)
  * Quarterly Tax = Annual Tax ÷ 4
- Filters:
  * By Classification
  * By Barangay
  * By Status (Active, Pending, Cancelled)
  * By Tax Year
- Sort by any column
- Export to Excel/PDF with tax computations
- Print entire roll or filtered results
- Summary totals at bottom:
  * Total Properties
  * Total Fair Market Value
  * Total Assessed Value
  * Total Annual Tax

MODULE 5: REPORTS & ANALYTICS
Create an interactive analytics dashboard with:
- Date range selector (filter reports by date)
- Report Type selector (dropdown):
  * Property Distribution Report
  * Assessment Summary Report
  * Tax Collection Report
  * Monthly Trends Report
- Visualizations using Recharts:
  * Bar Chart: Properties by Classification (count)
  * Pie Chart: Market Value Distribution by Classification
  * Line Chart: Monthly Assessment Trends (count over time)
  * Area Chart: Tax Collection Trends (₱ over months)
  * Bar Chart: Top 10 Highest Assessed Properties
  * Bar Chart: Properties by Barangay
- Summary Cards:
  * Total Properties Assessed
  * Total Fair Market Value (₱)
  * Total Assessed Value (₱)
  * Total Annual Tax Due (₱)
  * Average Assessment per Property (₱)
- Export Report button (PDF with charts and data)
- Print Report button

MODULE 6: USER MANAGEMENT (Admin Only)
Create user management interface with:
- User list table showing:
  * Full Name
  * Username
  * Email
  * Role (badge with color coding)
  * Status (Active/Inactive toggle)
  * Last Login
  * Actions (View, Edit, Deactivate)
- Add New User button (modal form):
  * Full Name
  * Username
  * Email
  * Password (with show/hide toggle)
  * Role (dropdown: Admin, Assessor, Treasurer)
  * Status (toggle: Active/Inactive)
- Edit User modal (same fields as Add)
- Deactivate User confirmation dialog
- User activity log section showing:
  * User actions
  * Timestamp
  * Action type
  * IP Address (mock data)
- Role assignment with permission preview

---

LAYOUT & NAVIGATION:

SIDEBAR:
- Fixed left sidebar (256px width when expanded, 80px when collapsed)
- Background: Dark green (#14532d, green-900)
- Logo section at top:
  * Municipal Assessor's Office circular logo (48×48px)
  * "Magarao Office" text (20px)
  * "Tax & Fees" subtitle (14px, green-300)
- Navigation menu items (with icons from Lucide React):
  * Dashboard (LayoutDashboard icon)
  * Property Registry (FolderOpen icon)
  * New Assessment (FileEdit icon)
  * Assessment Roll (Database icon)
  * Reports & Analytics (BarChart3 icon)
  * User Management (Users icon) - Admin only
- Bottom section:
  * Settings button (Settings icon)
  * Logout button (LogOut icon)
- Active page highlight: lighter green background (#166534)
- Hover effect: semi-transparent green
- Toggle button for collapse/expand
- Filter menu items based on user role

HEADER:
- Fixed top header (64px height)
- White background with subtle shadow
- Left side: Hamburger menu icon (mobile), current page title
- Right side:
  * Notification bell icon (with badge count)
  * User avatar with dropdown menu:
    - User name and role display
    - Profile option
    - Settings option
    - Logout option

MAIN CONTENT AREA:
- Background: Light gray (#f9fafb, gray-50)
- Padding: 24px (p-6)
- Responsive layout
- Breadcrumb navigation (optional)
- Page title with action buttons

---

DESIGN SYSTEM:

COLOR PALETTE (Green LGU Government Theme):
Primary Colors:
- Green 900 (#14532d): Sidebar, dark backgrounds
- Green 800 (#166534): Active states, hover
- Green 700 (#15803d): Button hover
- Green 600 (#16a34a): Primary buttons
- Green 500 (#22c55e): Success, accents, focus rings
- Green 300 (#86efac): Light accents, badges
- Green 100 (#dcfce7): Badge backgrounds
- Green 50 (#f0fdf4): Subtle backgrounds

Neutral Colors:
- White (#ffffff): Cards, backgrounds
- Gray 50 (#f9fafb): Page background
- Gray 100 (#f3f4f6): Table headers, hover
- Gray 200 (#e5e7eb): Borders
- Gray 300 (#d1d5db): Input borders
- Gray 600 (#4b5563): Secondary text
- Gray 900 (#111827): Primary text

Semantic Colors:
- Success: Green 500 (#22c55e)
- Warning: Amber 500 (#f59e0b)
- Error: Red 600 (#dc2626)
- Info: Blue 500 (#3b82f6)

TYPOGRAPHY:
- Font Family: System UI fonts (default)
- Headings H1: 24px (1.5rem), font-weight 500
- Headings H2: 20px (1.25rem), font-weight 500
- Headings H3: 18px (1.125rem), font-weight 500
- Body Text: 16px (1rem), font-weight 400
- Small Text: 14px (0.875rem)
- Tiny Text: 12px (0.75rem) for badges

COMPONENTS:
Buttons:
- Primary: bg-green-600, hover:bg-green-700, text-white, rounded-lg, px-4 py-2
- Secondary: border-green-600, text-green-600, hover:bg-green-50
- Destructive: bg-red-600, hover:bg-red-700, text-white

Cards:
- White background, border-gray-200, rounded-lg, p-6, shadow-sm

Inputs:
- bg-gray-50, border-gray-300, focus:border-green-500, rounded-md, px-3 py-2

Tables:
- White background, border-gray-200, rounded-lg
- Header: bg-gray-100, text-gray-700, font-medium
- Row hover: bg-gray-50
- Alternating rows: Optional subtle gray

Badges:
- Rounded-full, px-2.5 py-0.5, text-sm
- Success: bg-green-100, text-green-800
- Warning: bg-amber-100, text-amber-800
- Error: bg-red-100, text-red-800

Modals:
- Backdrop: rgba(0,0,0,0.5)
- Content: white, rounded-xl, max-w-2xl, p-6, shadow-lg
- Header with title and close button
- Footer with action buttons (right-aligned)

---

DATA STANDARDS:

PHILIPPINE DATA FORMATS:
Currency:
- Symbol: ₱ (Philippine Peso)
- Format: ₱X,XXX,XXX.XX (with thousands separator)
- Examples: ₱2,500,000.00, ₱125,000.00

Tax Declaration Number:
- Format: 2025-XXXX (4-digit padded)
- Examples: 2025-0001, 2025-0143, 2025-9999
- Tax Year: 2025 (fixed throughout system)

PIN (Property Identification Number):
- Format: XXX-XX-XXX-XX-XXX
- Example: 034-12-001-05-001
- Structure: Zone-District-Barangay-Block-Lot

Location:
- Municipality: "Magarao" (FIXED - never changes)
- Province: "Camarines Sur"
- Region: "Bicol Region (Region V)"

SAMPLE FILIPINO NAMES (Use for mock data):
Property Owners:
- Maria Santos
- Juan Dela Cruz
- Ana Reyes
- Pedro Gonzales
- Sofia Cruz
- Miguel Torres
- Carmen Lopez
- Jose Mercado
- Rosa Mendoza
- Carlos Rivera
- Luz Garcia
- Antonio Ramos
- Elena Flores
- Francisco Bautista
- Marissa Aquino

Assessors:
- Maria Santos
- Pedro Alcantara
- Rosa Mendoza

SAMPLE BARANGAYS (Magarao, Camarines Sur):
- San Francisco
- San Juan
- Santa Cruz
- Poblacion
- Balantang
- San Miguel
- Santa Rosa
- Carangcang
- Tarusanan

PROPERTY CLASSIFICATIONS:
- Residential (Assessment Level: 20%)
- Commercial (Assessment Level: 50%)
- Industrial (Assessment Level: 50%)
- Agricultural (Assessment Level: 45%)
- Timberland (Assessment Level: 20%)
- Special (Assessment Level: varies)

---

AUTO-CALCULATIONS REQUIRED:

1. Land Market Value = Land Area (sqm) × Unit Market Value per sqm
2. Adjusted Market Value = Base Market Value × (1 + Location% + Shape% + Access%)
3. Plants/Trees Value per entry = Quantity × Unit Value
4. Total Plants/Trees Value = Sum of all entries
5. Fair Market Value (FMV) = Land Value + Plants/Trees Value + Building Value + Others
6. Assessed Value = FMV × Assessment Level (%)
7. Annual Tax = Assessed Value × Tax Rate (default 1%)
8. Quarterly Tax = Annual Tax ÷ 4

Display all calculations in real-time as user enters data.
Show formulas used for transparency.
Highlight calculated values in green or with distinct styling.

---

PRINT FUNCTIONALITY:

Assessment Sheet Print Layout:
- Include Municipal Assessor's Office logo at top center
- Header: "REAL PROPERTY FIELD APPRAISAL AND ASSESSMENT SHEET"
- Sub-header: "Municipality of Magarao, Camarines Sur"
- Tax Year: 2025
- All tab data in organized sections
- Signature blocks:
  * Assessed By: _______________ Date: ___________
  * Reviewed By: _______________ Date: ___________
  * Approved By: _______________ Date: ___________
- Footer: Page numbers, office contact info
- Use @media print CSS to hide navigation and buttons
- Optimize for A4/Letter paper size

Assessment Roll Print:
- Table format with all columns
- Page breaks between pages
- Running header with title and page number
- Summary totals at end

---

FUNCTIONAL REQUIREMENTS:

Form Validation:
- Required field indicators (red asterisk)
- Real-time validation feedback
- Error messages below fields
- Prevent submission if validation fails
- Highlight invalid fields in red

Search & Filter:
- Debounced search input (300ms delay)
- Multiple filter criteria (AND logic)
- Clear filters button
- Show result count

Export Functionality:
- CSV export: Property data in comma-separated format
- PDF export: Formatted report with tables and charts
- Include current filters and date range in export
- Filename with timestamp: PropertyRegistry_2024-12-13.csv

Role-Based Display:
- Hide/show menu items based on user role
- Disable edit buttons for Treasurer role
- Show "Access Denied" message for unauthorized pages
- Display user role badge in header

Responsive Design:
- Desktop optimized (1920×1080 primary)
- Tablet: Collapsible sidebar, responsive tables (horizontal scroll)
- Mobile: Hamburger menu, stacked layouts, touch-friendly buttons
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)

---

SAMPLE DATA REQUIREMENTS:

Create at least 20 sample properties with:
- Mix of classifications (Residential, Commercial, Agricultural)
- Various land areas (100 sqm to 5,000 sqm)
- Market values from ₱50,000 to ₱5,000,000
- Different barangays
- Valid TD numbers (2025-0001 through 2025-0020)
- Valid PIN numbers
- Complete owner information with Filipino names
- Assessment dates in 2024-2025
- Variety of assessors

Sample data should demonstrate:
- Different assessment levels
- Range of tax amounts
- Various property types
- Different boundary descriptions

---

LOGO IMPLEMENTATION:

Municipal Assessor's Office Logo:
- Create or use SVG component in /imports/Logo.tsx
- Circular design, 48×48px container
- Includes official LGU seal elements
- Colors: Green and gold tones (typical LGU colors)
- Scalable vector format
- Used in:
  * Sidebar header
  * Print headers
  * Login page (if created)

Branding:
- System Name: "Magarao Office"
- Subtitle: "Tax & Fees"
- Full Name: "Municipal Assessor's Office - Real Property Tax Assessment System"

---

ADDITIONAL FEATURES:

Audit Trail (visible to Admin):
- Log all create, update, delete actions
- Track user who performed action
- Timestamp of action
- Before/after values for edits
- Display in User Management or separate Audit Log page

Status Management:
- Assessment Status: Draft, Submitted, Approved, Cancelled
- Color-coded badges for each status
- Status change requires confirmation dialog
- Status history tracking

Notifications:
- New assessment created (badge count)
- Assessment approved (badge count)
- User mentions (if comments feature)
- System announcements
- Dropdown panel from header bell icon

Dashboard Widgets:
- Recent Assessments (last 10)
- Pending Approvals (count and list)
- Tax Collection This Month (₱ amount)
- Properties Added This Month (count)
- Quick Actions buttons
- Assessment Deadline reminders

---

ACCESSIBILITY:

- WCAG AA compliance for color contrast
- Keyboard navigation support (Tab, Enter, Escape)
- Focus indicators on all interactive elements
- ARIA labels for icon buttons
- Semantic HTML (header, nav, main, section, article)
- Alt text for images/logo
- Form labels properly associated with inputs
- Skip to main content link
- Screen reader friendly table markup

---

ERROR HANDLING:

- Form validation with clear error messages
- Network error messages (for future API integration)
- Empty state designs:
  * No properties found
  * No assessments yet
  * No data for selected filters
- 404 page for invalid routes (optional)
- Confirmation dialogs for destructive actions
- Success toast notifications after actions
- Loading states with spinners

---

IMPLEMENTATION NOTES:

File Structure:
- /App.tsx: Main component with routing logic
- /components/Dashboard.tsx
- /components/PropertyRegistry.tsx
- /components/NewAssessment.tsx
- /components/AssessmentRoll.tsx
- /components/Reports.tsx
- /components/UserManagement.tsx
- /components/Sidebar.tsx
- /components/Header.tsx
- /components/assessment-tabs/PropertyInformation.tsx
- /components/assessment-tabs/LocationBoundaries.tsx
- /components/assessment-tabs/LandAppraisal.tsx
- /components/assessment-tabs/PlantsTreesAppraisal.tsx
- /components/assessment-tabs/AssessmentSummary.tsx
- /components/ui/: Reusable UI components (button, card, input, etc.)
- /utils/printFunctions.ts: Print utility functions
- /imports/Logo.tsx: Logo component
- /styles/globals.css: Global styles and Tailwind config

State Management:
- Use React useState for component state
- Props drilling for shared state
- No Redux or external state library needed
- Mock data can be defined in each component or separate /data folder

Styling:
- Tailwind CSS utility classes
- No custom CSS except in globals.css
- Consistent spacing using Tailwind scale
- Responsive classes (sm:, md:, lg:, xl:)

Icons:
- Lucide React library
- Consistent size: 20×20px (w-5 h-5)
- Use semantic icon names

Charts:
- Recharts library
- Green color scheme for consistency
- Responsive charts
- Tooltips enabled
- Legends where appropriate

---

PRINT CSS:

Add print-specific styles:
@media print {
  .no-print { display: none; }
  .sidebar { display: none; }
  .header { display: none; }
  body { background: white; }
  .page-break { page-break-after: always; }
  table { page-break-inside: avoid; }
}

---

DELIVERABLES:

Create a fully functional, production-ready web application with:
1. All 6 modules implemented and working
2. Role-based access control functioning
3. All auto-calculations working correctly
4. Print functionality for assessment sheets and rolls
5. Export functionality (CSV/PDF)
6. Responsive design (desktop-primary)
7. Sample data populated (at least 20 properties)
8. Professional LGU government system appearance
9. Green color theme throughout
10. Philippine Peso (₱) currency format
11. Magarao municipality branding
12. Tax Year 2025 configured
13. Filipino names in sample data
14. Municipal Assessor's Office logo integrated

The system should be ready for demonstration and look like a real, 
professional government LGU property tax management system used in 
Philippine municipalities.

```

---

## End of AI Prompt

**Note:** This is the comprehensive, organized prompt that captures all requirements 
used to build the Magarao Property Assessment System. You can use this exact prompt 
with an AI assistant to recreate the system or build a similar application.

**System Built:** December 2024  
**Target LGU:** Magarao, Camarines Sur, Philippines  
**Tax Year:** 2025  
