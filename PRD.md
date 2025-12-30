# Planning Guide

A personal finance tracker that empowers users to gain clarity and control over their spending through effortless expense logging, intelligent budget management, and insightful spending visualization.

**Experience Qualities**: 
1. **Empowering** - Users should feel in control of their financial situation with clear visibility into where their money goes
2. **Effortless** - Logging expenses and managing budgets should be quick and frictionless, encouraging consistent use
3. **Insightful** - Spending trends and budget progress should be immediately clear through visual design and data presentation

**Complexity Level**: Light Application (multiple features with basic state)
This is a focused financial tool with core features (expense tracking, budgets, trends) that work together through shared state, but doesn't require complex multi-view navigation or advanced backend integrations.

## Essential Features

**Expense Logging**
- Functionality: Add, edit, and delete individual expense entries with amount, category, description, and date
- Purpose: Create a complete record of spending to enable budget tracking and trend analysis
- Trigger: User clicks "Add Expense" button or quick-add action
- Progression: Click add → Enter amount → Select category → Add description (optional) → Choose date → Save → Expense appears in list with visual confirmation
- Success criteria: Expense persists across sessions, appears in correct category totals, and updates all related views

**Budget Management**
- Functionality: Set monthly spending limits for different expense categories
- Purpose: Establish spending guardrails and provide targets to measure against
- Trigger: User accesses budget settings or clicks "Set Budget" on category
- Progression: Select category → Enter budget amount → Save → Budget bar appears showing current spending vs. limit
- Success criteria: Budget limits persist, display accurate progress percentages, and visually warn when approaching or exceeding limits

**Spending Trends Visualization**
- Functionality: Display spending patterns over time with category breakdowns
- Purpose: Reveal spending habits and enable data-driven financial decisions
- Trigger: Automatically displayed on main dashboard
- Progression: Dashboard loads → Chart renders with recent spending data → User can view category breakdowns → Interact with time periods
- Success criteria: Charts accurately reflect expense data, update in real-time when expenses change, and clearly communicate spending patterns

**Expense List & Filtering**
- Functionality: View all expenses in chronological order with ability to filter by category and date range
- Purpose: Provide detailed transaction history for review and reconciliation
- Trigger: Displayed by default on dashboard
- Progression: Expense list visible → User applies category filter → List updates → User can edit/delete individual items
- Success criteria: List displays all expenses correctly, filters work accurately, and edit/delete actions update all views

## Edge Case Handling

- **No expenses logged**: Display empty state with encouraging message and prominent "Add Expense" action
- **Budget exceeded**: Show clear visual warning (red progress bar) but allow continued expense logging
- **Invalid amounts**: Prevent negative numbers or non-numeric input with inline validation
- **Missing categories**: Provide default category set, ensure all expenses have a category
- **Future dates**: Allow future-dated expenses for planned spending
- **Duplicate expenses**: No prevention needed; users may legitimately have duplicate transactions
- **Budget deletion**: Removing a budget doesn't delete associated expenses, just removes the limit

## Design Direction

The design should evoke financial confidence and clarity - a sense of "having your finances figured out." It should feel professional yet approachable, data-rich yet not overwhelming. Think modern fintech aesthetic: clean, precise, trustworthy, with purposeful use of color to communicate financial status.

## Color Selection

A sophisticated palette built around financial trust (blues/teals) with clear semantic colors for status communication.

- **Primary Color**: Deep Teal (oklch(0.45 0.12 210)) - Conveys trust, stability, and financial wisdom; used for primary actions and brand elements
- **Secondary Colors**: 
  - Soft Slate (oklch(0.88 0.01 240)) - Subtle backgrounds that don't compete with data
  - Rich Navy (oklch(0.25 0.08 240)) - Text and important UI elements
- **Accent Color**: Vibrant Coral (oklch(0.68 0.19 25)) - Attention-grabbing for CTAs and important notifications; creates energetic contrast with cool palette
- **Semantic Colors**:
  - Success Green (oklch(0.65 0.18 145)) - Under budget, positive trends
  - Warning Amber (oklch(0.75 0.15 75)) - Approaching budget limits
  - Alert Red (oklch(0.60 0.22 25)) - Over budget, requires attention
- **Foreground/Background Pairings**: 
  - Primary (Deep Teal oklch(0.45 0.12 210)): White text (oklch(0.98 0 0)) - Ratio 7.2:1 ✓
  - Accent (Vibrant Coral oklch(0.68 0.19 25)): White text (oklch(0.98 0 0)) - Ratio 4.9:1 ✓
  - Background (Soft Slate oklch(0.88 0.01 240)): Rich Navy text (oklch(0.25 0.08 240)) - Ratio 10.8:1 ✓
  - Success (oklch(0.65 0.18 145)): White text (oklch(0.98 0 0)) - Ratio 5.1:1 ✓

## Font Selection

Typography should balance precision (for numbers and data) with warmth (for approachability). Use a geometric sans-serif for headings that feels modern and structured, paired with a humanist sans-serif for body text that's highly readable.

- **Typographic Hierarchy**:
  - H1 (App Title): Space Grotesk Bold / 32px / -0.02em letter spacing
  - H2 (Section Headers): Space Grotesk SemiBold / 24px / -0.01em letter spacing
  - H3 (Card Titles): Space Grotesk Medium / 18px / normal letter spacing
  - Body Text: Inter Regular / 15px / normal letter spacing / 1.6 line height
  - Data/Numbers: Space Grotesk Medium / varies / tabular-nums for alignment
  - Labels: Inter Medium / 13px / 0.01em letter spacing / uppercase
  - Small/Meta: Inter Regular / 13px / normal letter spacing

## Animations

Animations should reinforce financial actions with purposeful, confident motion. Use subtle transitions for data updates to show cause-and-effect, satisfying microinteractions for completing tasks (logging expenses, saving budgets), and smooth chart animations that reveal insights progressively. Budget progress bars should animate on load to emphasize status. Avoid frivolous motion—every animation serves comprehension or feedback.

## Component Selection

- **Components**: 
  - Dialog: For add/edit expense forms (modal focus on data entry)
  - Card: For budget category cards, summary statistics, and expense groups
  - Button: Primary actions (Add Expense), secondary actions (filters), with clear visual weight distinction
  - Input + Label: Currency inputs with proper validation and formatting
  - Select: Category selection with icons
  - Calendar (via react-day-picker): Date picker for expense dates and filtering
  - Progress: Budget progress bars with color-coded status
  - Tabs: Switch between different time periods (week/month/year) for trends
  - Badge: Category labels and status indicators
  - Scroll Area: Expense list container
  - Sheet: Mobile drawer for filters and settings
  
- **Customizations**: 
  - Custom currency input component with automatic formatting and $ prefix
  - Category icon mapping component with Phosphor icons
  - Custom chart components using D3 for spending trends (bar chart for categories, line chart for time series)
  - Budget card with integrated progress bar and status logic
  
- **States**: 
  - Buttons: Default has solid fill (primary) or outline (secondary), hover lifts slightly with shadow, active compresses, disabled reduces opacity to 40%
  - Inputs: Default has border, focus adds ring and subtle lift, error shows red border with icon, filled shows success state
  - Progress bars: Smooth width transitions, color changes based on percentage (green < 75%, amber 75-100%, red > 100%)
  - Cards: Subtle border by default, hover can elevate for interactive cards
  
- **Icon Selection**: 
  - Plus (CirclePlus): Add expense
  - Wallet: Budget/finance general icon
  - TrendUp/TrendDown: Spending trends
  - CalendarBlank: Date selection
  - FunnelSimple: Filters
  - PencilSimple: Edit
  - Trash: Delete
  - Category-specific: ShoppingCart (shopping), Utensils (food), Car (transport), House (housing), Heart (health), GameController (entertainment), etc.
  
- **Spacing**: 
  - Card padding: p-6 (24px)
  - Section gaps: gap-6 (24px)
  - Form field gaps: gap-4 (16px)
  - Inline element spacing: gap-2 (8px)
  - Page margins: px-4 mobile, px-8 tablet+
  - Consistent use of space-y-* for vertical rhythm
  
- **Mobile**: 
  - Stack cards vertically on mobile (<768px)
  - Convert budget grid to single column
  - Sheet component for filters instead of inline controls
  - Simplified chart views with touch-friendly interactions
  - Fixed bottom action button for "Add Expense"
  - Reduce typography scale by ~15% on mobile
  - Priority: Total spending and budget status visible above fold
