# 🚀 Quick Start Guide

## Getting Your App Running in 5 Minutes

### Step 1: Install Dependencies (1 min)
```bash
cd fullstack-forge-main
npm install
# or
bun install
```

### Step 2: Set Up Supabase (2 min)

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to initialize
3. Go to SQL Editor in your Supabase dashboard
4. Run these migrations **in order**:

**Migration 1**: Copy content from `supabase/migrations/20251122113550_71209801-2335-401f-b34b-146c156e82a8.sql`  
**Migration 2**: Copy content from `supabase/migrations/20251122113607_18b39526-c67d-4457-ab23-cfb9000f559c.sql`  
**Migration 3**: Copy content from `supabase/migrations/20251122120000_add_missing_features.sql`

### Step 3: Configure Environment (1 min)

1. In Supabase dashboard, go to Settings → API
2. Copy your project URL and anon/public key
3. Create `.env.local` in project root:

```env
VITE_SUPABASE_URL=your_project_url_here
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

### Step 4: Run the App (1 min)
```bash
npm run dev
# or
bun dev
```

Open http://localhost:5173

### Step 5: Create Your Account
1. Click "Sign Up" tab
2. Enter email and password
3. You're in! 🎉

---

## 🎯 What to Try First

### Test the Core Features (5 minutes)

1. **Dashboard** - See the KPIs and warehouse filter
2. **Products** - Click "New Product" and create your first product
3. **Warehouses** - Add a warehouse (e.g., "Main Warehouse", code: "WH01")
4. **Locations** - Add a location in your warehouse (e.g., "Aisle A", type: "aisle")
5. **Vendors** - Add a vendor (e.g., "ABC Supplies")
6. **Customers** - Add a customer (e.g., "XYZ Corp")
7. **Stock** - View your stock overview
8. **CRM Leads** - Add a lead and drag it through the pipeline

### Test the Workflows (5 minutes)

1. **Receipt** - Create a new receipt
2. **Delivery** - Create a new delivery
3. **Adjustment** - View adjustments listing
4. **Transfer** - View transfers listing
5. **Move History** - See all stock movements

---

## 📱 Navigation Overview

```
Dashboard
├── Stock Overview        (View all stock)
├── Products             (Manage products)
├── Receipts            (Incoming stock)
├── Deliveries          (Outgoing stock)
├── Adjustments         (Count inventory)
├── Transfers           (Move between locations)
├── Move History        (Audit trail)
├── Warehouses          (Manage warehouses)
├── Locations           (Storage locations)
├── Vendors             (Suppliers)
├── Customers           (Buyers)
└── CRM Leads           (Sales pipeline)
```

---

## 🔧 Common Issues & Solutions

### Issue: "Invalid API key"
**Solution**: Check your `.env.local` file has correct Supabase credentials

### Issue: "Table does not exist"
**Solution**: Make sure all 3 migrations were run in Supabase SQL editor

### Issue: TypeScript errors about new tables
**Solution**: This is expected. After running migrations, regenerate types:
```bash
npx supabase gen types typescript --project-id YOUR_PROJECT_ID > src/integrations/supabase/types.ts
```

### Issue: Can't create records
**Solution**: Make sure you're logged in. Row Level Security requires authentication.

---

## 📊 Understanding the Status Workflows

### Receipt Status Flow
```
Draft → Waiting → Ready → Done
                        ↘ Cancelled
```

### Delivery Status Flow
```
Draft → Waiting → Ready → Done
                        ↘ Cancelled
```

### Adjustment Status Flow
```
Draft → In Progress → Validated
                   ↘ Cancelled
```

### Transfer Status Flow
```
Draft → Confirmed → In Transit → Done
                              ↘ Cancelled
```

### CRM Lead Stages
```
New → Contacted → Qualified → Proposal → Negotiation → Won
                                                      ↘ Lost
```

---

## 💾 Database Tables Reference

### Master Data
- `products` - Your inventory items
- `warehouses` - Storage facilities
- `locations` - Storage positions
- `vendors` - Suppliers
- `customers` - Buyers
- `product_categories` - Product groupings

### Transactions
- `receipts` + `receipt_lines` - Incoming stock
- `deliveries` + `delivery_lines` - Outgoing stock
- `inventory_adjustments` + `inventory_adjustment_lines` - Counts
- `internal_transfers` + `internal_transfer_lines` - Moves

### Audit & Tracking
- `stock_movements` - Movement history
- `stock_ledger` - Complete audit trail

### CRM
- `crm_leads` - Sales opportunities
- `crm_activities` - Tasks and meetings
- `crm_comments` - Notes and timeline

### Security
- `profiles` - User profiles
- `user_roles` - Role definitions
- `user_role_assignments` - User permissions

---

## 🎨 UI Components Used

All pages use **Shadcn/UI** components:
- Tables - For data lists
- Dialogs - For create/edit forms
- Badges - For status indicators
- Select - For dropdowns
- Input - For text fields
- Buttons - For actions
- Cards - For containers
- Toast - For notifications

---

## 📚 Documentation Files

- **FEATURES.md** - Complete feature list and descriptions
- **IMPLEMENTATION_STATUS.md** - What needs enhancement
- **SUMMARY.md** - Overall project summary
- **README.md** - Original project info

---

## 🚀 Next Steps

After you've tested everything:

1. **Read FEATURES.md** to understand all capabilities
2. **Read IMPLEMENTATION_STATUS.md** for enhancement guide
3. **Customize** the app for your specific needs
4. **Deploy** to production (Vercel, Netlify, etc.)

---

## 🆘 Need Help?

1. Check TypeScript/React console for errors
2. Check Supabase logs for database errors
3. Verify all migrations ran successfully
4. Ensure you're logged in
5. Check the documentation files

---

## 🎉 You're Ready!

You now have a fully functional inventory management system with:
- ✅ 14 working pages
- ✅ Complete database schema
- ✅ Beautiful UI
- ✅ Full CRUD operations
- ✅ Search and filters
- ✅ Status workflows
- ✅ Audit trails

**Happy inventory managing! 📦**
