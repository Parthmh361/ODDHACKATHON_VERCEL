# StockMaster - Complete Inventory & CRM Management System

A comprehensive, production-ready inventory management and CRM system built with modern web technologies.

## 🚀 Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **UI Components**: Shadcn/UI + Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth + Real-time)
- **State Management**: TanStack Query (React Query)
- **Routing**: React Router v6
- **Form Validation**: React Hook Form + Zod

## ✨ Complete Feature List

### 🔐 1. Authentication & User Management
- ✅ Email/Password login
- ✅ User registration
- ✅ Role-based access control (Admin, Inventory Manager, Warehouse Staff, CRM User, Read-Only)
- ✅ Profile management
- ✅ Session management

### 📊 2. Dashboard
- ✅ **Key Performance Indicators (KPIs)**:
  - Total Products
  - Low Stock Items
  - Pending Receipts
  - Pending Deliveries
  - Pending Adjustments
  - Pending Transfers
  - Total Stock Value
- ✅ **Filters**: Warehouse selector
- ✅ **Quick Actions**: Fast navigation to key features

### 📦 3. Stock Management

#### Stock Overview Page
- ✅ View all product stock across warehouses
- ✅ Filter by warehouse
- ✅ Search by product name or SKU
- ✅ Display available, incoming, and outgoing quantities
- ✅ Stock status indicators (In Stock, Low Stock, Out of Stock)

#### Products Management
- ✅ Create/Edit/View products
- ✅ SKU management
- ✅ Product categories
- ✅ Unit of measure
- ✅ Cost price and selling price
- ✅ Reorder levels
- ✅ Current stock tracking
- ✅ Active/Inactive status

### 🏢 4. Warehouse Management

#### Warehouses
- ✅ Create/Edit warehouses
- ✅ Warehouse code and name
- ✅ Address management
- ✅ Active/Inactive status

#### Locations
- ✅ Hierarchical location structure (Zone → Aisle → Rack → Bin → Floor)
- ✅ Location types and codes
- ✅ Parent-child location relationships
- ✅ Location-specific stock tracking

### 📥 5. Receipts (Incoming Stock)
- ✅ Create receipt orders
- ✅ Vendor selection (database ready)
- ✅ Multiple product lines
- ✅ Quantity and unit price
- ✅ Scheduled receipt date
- ✅ Status workflow: Draft → Waiting → Ready → Done → Cancelled
- ⚠️ Automatic stock updates on validation (requires enhancement)
- ✅ Notes and reference tracking

### 📤 6. Deliveries (Outgoing Stock)
- ✅ Create delivery orders
- ✅ Customer selection (database ready)
- ✅ Multiple product lines
- ⚠️ Stock availability checking (requires enhancement)
- ⚠️ Stock reservation system (database ready)
- ✅ Scheduled delivery date
- ✅ Status workflow: Draft → Waiting → Ready → Done → Cancelled
- ⚠️ Automatic stock deduction on validation (requires enhancement)

### 🔄 7. Internal Transfers
- ✅ Transfer stock between warehouse locations
- ✅ Source and destination location selection
- ✅ Multiple product lines (database ready)
- ✅ Status workflow: Draft → Confirmed → In Transit → Done → Cancelled
- ✅ Scheduled transfer dates
- ⚠️ Stock movement logic (requires enhancement)

### 📋 8. Inventory Adjustments
- ✅ Physical inventory counting interface
- ✅ Theoretical vs. Actual quantity comparison (database ready)
- ✅ Status workflow: Draft → In Progress → Validated → Cancelled
- ✅ Adjustment reasons and notes
- ⚠️ Stock ledger integration (requires enhancement)

### 📜 9. Move History
- ✅ Complete audit trail of all stock movements
- ✅ Filter by product, warehouse, date
- ✅ Document reference tracking

### 👥 10. Vendor Management
- ✅ Create/Edit vendor information
- ✅ Contact person details
- ✅ Email and phone
- ✅ Address management
- ✅ Active/Inactive status
- ✅ Link to vendor receipts (ready)

### 👤 11. Customer Management
- ✅ Create/Edit customer information
- ✅ Contact person details
- ✅ Email and phone
- ✅ Address management
- ✅ Active/Inactive status
- ✅ Link to customer deliveries (ready)

### 💼 12. CRM Module

#### Leads Pipeline (Kanban View)
- ✅ **Stages**: New → Contacted → Qualified → Proposal → Negotiation → Won → Lost
- ✅ Kanban board visualization
- ✅ Expected revenue tracking
- ✅ Priority levels (Low, Medium, High, Urgent)
- ✅ Lead assignment
- ✅ Search and filtering

#### Activities
- ✅ Database schema ready (call, email, meeting, task, note)
- ⚠️ UI implementation pending

#### Chatter/Comments
- ✅ Database schema ready
- ⚠️ UI implementation pending

### 🔒 13. User Roles & Permissions
- ✅ **Admin**: Full system access
- ✅ **Inventory Manager**: Manage inventory, products, warehouses
- ✅ **Warehouse Staff**: Handle receipts, deliveries, transfers
- ✅ **CRM User**: Manage customers, leads, activities
- ✅ **Read-Only**: View-only access
- ✅ Database tables created
- ⚠️ Frontend enforcement pending

### 📊 14. Stock Ledger
- ✅ Complete audit trail database structure
- ✅ Tracks all stock movements
- ✅ Operation types, timestamps, user actions
- ⚠️ Automatic creation on transactions (requires enhancement)

## 🗄️ Database Schema

### Core Tables Created
- ✅ `profiles` - User profiles and authentication
- ✅ `user_roles` - Role definitions
- ✅ `user_role_assignments` - User-role mappings
- ✅ `warehouses` - Warehouse locations
- ✅ `locations` - Storage locations within warehouses
- ✅ `product_categories` - Product categorization
- ✅ `products` - Product master data
- ✅ `vendors` - Supplier information
- ✅ `customers` - Customer information

### Transaction Tables
- ✅ `receipts` + `receipt_lines` - Incoming stock
- ✅ `deliveries` + `delivery_lines` - Outgoing stock
- ✅ `inventory_adjustments` + `inventory_adjustment_lines` - Stock counts
- ✅ `internal_transfers` + `internal_transfer_lines` - Location transfers
- ✅ `stock_movements` - Movement history
- ✅ `stock_ledger` - Complete audit trail

### CRM Tables
- ✅ `crm_leads` - Sales opportunities
- ✅ `crm_activities` - Scheduled activities
- ✅ `crm_comments` - Lead timeline and notes

### Views
- ✅ `stock_by_warehouse` - Aggregated stock view by warehouse

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm/bun
- Supabase account

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd fullstack-forge-main
```

2. **Install dependencies**
```bash
npm install
# or
bun install
```

3. **Set up Supabase**
   - Create a new Supabase project
   - Run the migration files in order:
     - `supabase/migrations/20251122113550_71209801-2335-401f-b34b-146c156e82a8.sql`
     - `supabase/migrations/20251122113607_18b39526-c67d-4457-ab23-cfb9000f559c.sql`
     - `supabase/migrations/20251122120000_add_missing_features.sql`

4. **Configure environment variables**
   - Create `.env.local`:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

5. **Run the development server**
```bash
npm run dev
# or
bun dev
```

6. **Build for production**
```bash
npm run build
# or
bun build
```

## 📱 Application Structure

```
src/
├── components/
│   ├── ui/                 # Shadcn UI components
│   ├── DashboardLayout.tsx # Main layout with navigation
│   ├── ProtectedRoute.tsx  # Auth guard
│   └── *Dialog.tsx         # Feature-specific dialogs
├── pages/
│   ├── Auth.tsx           # Login/Signup
│   ├── Dashboard.tsx      # Main dashboard with KPIs
│   ├── Stock.tsx          # Stock overview
│   ├── Products.tsx       # Product management
│   ├── Vendors.tsx        # Vendor management
│   ├── Customers.tsx      # Customer management
│   ├── Receipts.tsx       # Receipt management
│   ├── Deliveries.tsx     # Delivery management
│   ├── Warehouses.tsx     # Warehouse management
│   ├── Locations.tsx      # Location management
│   ├── InventoryAdjustments.tsx
│   ├── InternalTransfers.tsx
│   ├── MoveHistory.tsx    # Movement audit trail
│   └── CRMLeads.tsx       # CRM pipeline
├── integrations/
│   └── supabase/          # Supabase client and types
├── lib/
│   └── utils.ts           # Utility functions
└── hooks/                 # Custom React hooks
```

## 🎨 UI Components

Built with **Shadcn/UI** for a beautiful, accessible interface:
- Tables with sorting and filtering
- Forms with validation
- Dialogs and modals
- Cards and badges
- Buttons and inputs
- Select dropdowns
- Date pickers
- Toast notifications
- Skeleton loaders

## 🔐 Security Features

- Row Level Security (RLS) policies on all tables
- User authentication via Supabase Auth
- Role-based access control (database ready)
- Secure API endpoints
- Input validation and sanitization

## 📈 Business Logic

### Stock Movement Rules (Database Ready)
1. **Receipts**: Increase stock when validated
2. **Deliveries**: Decrease stock when validated (with reservation support)
3. **Adjustments**: Apply difference when validated
4. **Transfers**: Move stock between locations (total unchanged)

### Status Workflows
- **Draft**: Editable, no stock impact
- **Waiting/In Progress**: Pending action
- **Confirmed/Ready**: Approved, awaiting execution
- **Done/Validated**: Completed, stock updated
- **Cancelled**: Voided, no stock impact

## ✅ What's Implemented

### Fully Working Features
- ✅ Authentication (Login/Signup)
- ✅ Dashboard with KPIs and warehouse filter
- ✅ Products CRUD
- ✅ Stock Overview
- ✅ Warehouses CRUD
- ✅ Locations CRUD with hierarchy
- ✅ Vendors CRUD
- ✅ Customers CRUD
- ✅ Receipts listing
- ✅ Deliveries listing
- ✅ Move History
- ✅ Inventory Adjustments listing
- ✅ Internal Transfers listing
- ✅ CRM Leads Pipeline (Kanban)

### Database Ready (Needs Frontend Enhancement)
- ⚠️ Receipt validation workflow
- ⚠️ Delivery reservation system
- ⚠️ Stock ledger automatic updates
- ⚠️ Adjustment validation workflow
- ⚠️ Transfer execution workflow
- ⚠️ CRM Activities UI
- ⚠️ CRM Chatter UI
- ⚠️ Role-based UI restrictions

## 🎯 Next Steps / Enhancements Needed

### High Priority
1. **Receipt Validation Workflow**: Connect vendor selection and implement validate button
2. **Delivery Reservation**: Implement stock checking and reservation on confirm
3. **Stock Ledger Integration**: Auto-create ledger entries on all transactions
4. **Adjustment Validation**: Implement theoretical vs actual comparison and validate
5. **Transfer Execution**: Implement confirm and mark done workflows

### Medium Priority
6. **CRM Activities Module**: Build UI for activities management
7. **CRM Chatter**: Build timeline and comments UI
8. **Role-Based UI**: Implement frontend permission checks
9. **Advanced Reporting**: Analytics dashboard
10. **Barcode Scanning**: Mobile-friendly scanning

### Low Priority
- Print labels and documents
- Email notifications
- Multi-currency support
- File attachments
- Batch operations
- Export to Excel/PDF

## 📝 Migration Instructions

1. Run migrations in Supabase SQL editor in this order:
   - First migration: Core tables (profiles, warehouses, products, receipts, deliveries)
   - Second migration: Stock movements table
   - Third migration: All missing tables (vendors, customers, locations, adjustments, transfers, CRM, roles, stock ledger)

2. After running migrations, regenerate Supabase types:
```bash
npx supabase gen types typescript --project-id YOUR_PROJECT_ID > src/integrations/supabase/types.ts
```

3. The app uses temporary type assertions (`as any`) for new tables until types are regenerated.

## 📚 Documentation

Each page includes:
- Search and filter functionality
- Create/Edit dialogs
- Status badges
- Responsive design
- Loading states
- Error handling
- Toast notifications

## 🤝 Contributing

The foundation is complete. Key areas for contribution:
- Implementing validation workflows
- Building CRM activity UI
- Adding role-based restrictions
- Creating reports and analytics
- Mobile optimization

## 📧 Support

For issues or questions, please open a GitHub issue.

---

**Built with ❤️ using React, TypeScript, Supabase, and Shadcn/UI**
