-- =====================================================
-- COMPREHENSIVE MIGRATION FOR MISSING FEATURES
-- Add all missing tables for complete inventory & CRM system
-- =====================================================

-- =====================================================
-- 1. VENDORS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS public.vendors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  address TEXT,
  contact_person TEXT,
  is_active BOOLEAN DEFAULT true,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.vendors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view vendors"
  ON public.vendors FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can create vendors"
  ON public.vendors FOR INSERT
  WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Users can update vendors"
  ON public.vendors FOR UPDATE
  USING (auth.uid() = created_by);

CREATE TRIGGER update_vendors_updated_at BEFORE UPDATE ON public.vendors
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- =====================================================
-- 2. CUSTOMERS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS public.customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  address TEXT,
  contact_person TEXT,
  is_active BOOLEAN DEFAULT true,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view customers"
  ON public.customers FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can create customers"
  ON public.customers FOR INSERT
  WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Users can update customers"
  ON public.customers FOR UPDATE
  USING (auth.uid() = created_by);

CREATE TRIGGER update_customers_updated_at BEFORE UPDATE ON public.customers
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- =====================================================
-- 3. LOCATIONS TABLE (Warehouse Locations)
-- =====================================================
CREATE TABLE IF NOT EXISTS public.locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  warehouse_id UUID NOT NULL REFERENCES public.warehouses(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  code TEXT NOT NULL,
  location_type TEXT NOT NULL CHECK (location_type IN ('zone', 'aisle', 'rack', 'bin', 'floor')),
  parent_location_id UUID REFERENCES public.locations(id),
  is_active BOOLEAN DEFAULT true,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(warehouse_id, code)
);

ALTER TABLE public.locations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view locations"
  ON public.locations FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can create locations"
  ON public.locations FOR INSERT
  WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Users can update locations"
  ON public.locations FOR UPDATE
  USING (auth.uid() = created_by);

CREATE POLICY "Users can delete locations"
  ON public.locations FOR DELETE
  USING (auth.uid() = created_by);

CREATE TRIGGER update_locations_updated_at BEFORE UPDATE ON public.locations
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- =====================================================
-- 4. INVENTORY ADJUSTMENTS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS public.inventory_adjustments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference TEXT NOT NULL UNIQUE,
  warehouse_id UUID REFERENCES public.warehouses(id),
  location_id UUID REFERENCES public.locations(id),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'in_progress', 'validated', 'cancelled')),
  adjustment_date DATE DEFAULT CURRENT_DATE,
  reason TEXT,
  notes TEXT,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.inventory_adjustments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view adjustments"
  ON public.inventory_adjustments FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can create adjustments"
  ON public.inventory_adjustments FOR INSERT
  WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Users can update adjustments"
  ON public.inventory_adjustments FOR UPDATE
  USING (auth.uid() = created_by);

CREATE TRIGGER update_adjustments_updated_at BEFORE UPDATE ON public.inventory_adjustments
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- =====================================================
-- 5. INVENTORY ADJUSTMENT LINES TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS public.inventory_adjustment_lines (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  adjustment_id UUID REFERENCES public.inventory_adjustments(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id),
  theoretical_qty INTEGER NOT NULL DEFAULT 0,
  actual_qty INTEGER NOT NULL DEFAULT 0,
  difference INTEGER GENERATED ALWAYS AS (actual_qty - theoretical_qty) STORED,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.inventory_adjustment_lines ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view adjustment lines"
  ON public.inventory_adjustment_lines FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can create adjustment lines"
  ON public.inventory_adjustment_lines FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Users can update adjustment lines"
  ON public.inventory_adjustment_lines FOR UPDATE
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can delete adjustment lines"
  ON public.inventory_adjustment_lines FOR DELETE
  USING (auth.uid() IS NOT NULL);

-- =====================================================
-- 6. INTERNAL TRANSFERS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS public.internal_transfers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference TEXT NOT NULL UNIQUE,
  source_location_id UUID REFERENCES public.locations(id),
  destination_location_id UUID REFERENCES public.locations(id),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'confirmed', 'in_transit', 'done', 'cancelled')),
  scheduled_date DATE DEFAULT CURRENT_DATE,
  notes TEXT,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.internal_transfers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view transfers"
  ON public.internal_transfers FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can create transfers"
  ON public.internal_transfers FOR INSERT
  WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Users can update transfers"
  ON public.internal_transfers FOR UPDATE
  USING (auth.uid() = created_by);

CREATE TRIGGER update_transfers_updated_at BEFORE UPDATE ON public.internal_transfers
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- =====================================================
-- 7. INTERNAL TRANSFER LINES TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS public.internal_transfer_lines (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  transfer_id UUID REFERENCES public.internal_transfers(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.internal_transfer_lines ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view transfer lines"
  ON public.internal_transfer_lines FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can create transfer lines"
  ON public.internal_transfer_lines FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Users can update transfer lines"
  ON public.internal_transfer_lines FOR UPDATE
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can delete transfer lines"
  ON public.internal_transfer_lines FOR DELETE
  USING (auth.uid() IS NOT NULL);

-- =====================================================
-- 8. USER ROLES TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  description TEXT,
  permissions JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view roles"
  ON public.user_roles FOR SELECT
  USING (auth.uid() IS NOT NULL);

-- Insert default roles
INSERT INTO public.user_roles (name, description, permissions) VALUES
  ('admin', 'Full system access', '{"all": true}'),
  ('inventory_manager', 'Manage inventory and stock', '{"inventory": true, "products": true, "warehouses": true}'),
  ('warehouse_staff', 'Handle receipts and deliveries', '{"receipts": true, "deliveries": true, "transfers": true}'),
  ('crm_user', 'Manage customers and leads', '{"crm": true, "customers": true}'),
  ('read_only', 'View only access', '{"view": true}')
ON CONFLICT (name) DO NOTHING;

-- =====================================================
-- 9. USER ROLE ASSIGNMENTS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS public.user_role_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  role_id UUID NOT NULL REFERENCES public.user_roles(id) ON DELETE CASCADE,
  assigned_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, role_id)
);

ALTER TABLE public.user_role_assignments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own role assignments"
  ON public.user_role_assignments FOR SELECT
  USING (auth.uid() = user_id);

-- =====================================================
-- 10. STOCK LEDGER TABLE (Audit Trail)
-- =====================================================
CREATE TABLE IF NOT EXISTS public.stock_ledger (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES public.products(id),
  warehouse_id UUID REFERENCES public.warehouses(id),
  location_id UUID REFERENCES public.locations(id),
  quantity INTEGER NOT NULL,
  operation_type TEXT NOT NULL CHECK (operation_type IN ('receipt', 'delivery', 'adjustment', 'transfer_in', 'transfer_out')),
  reference_id UUID,
  reference_type TEXT,
  from_location_id UUID REFERENCES public.locations(id),
  to_location_id UUID REFERENCES public.locations(id),
  notes TEXT,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.stock_ledger ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view stock ledger"
  ON public.stock_ledger FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "System can create stock ledger"
  ON public.stock_ledger FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

-- Create index for better performance
CREATE INDEX idx_stock_ledger_product ON public.stock_ledger(product_id);
CREATE INDEX idx_stock_ledger_warehouse ON public.stock_ledger(warehouse_id);
CREATE INDEX idx_stock_ledger_created_at ON public.stock_ledger(created_at);

-- =====================================================
-- 11. CRM LEADS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS public.crm_leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  customer_id UUID REFERENCES public.customers(id),
  contact_name TEXT,
  email TEXT,
  phone TEXT,
  stage TEXT NOT NULL DEFAULT 'new' CHECK (stage IN ('new', 'contacted', 'qualified', 'proposal', 'negotiation', 'won', 'lost')),
  expected_revenue DECIMAL(10,2),
  probability INTEGER DEFAULT 0 CHECK (probability >= 0 AND probability <= 100),
  priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  assigned_to UUID REFERENCES public.profiles(id),
  source TEXT,
  notes TEXT,
  lost_reason TEXT,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.crm_leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view leads"
  ON public.crm_leads FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can create leads"
  ON public.crm_leads FOR INSERT
  WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Users can update leads"
  ON public.crm_leads FOR UPDATE
  USING (auth.uid() = created_by OR auth.uid() = assigned_to);

CREATE TRIGGER update_leads_updated_at BEFORE UPDATE ON public.crm_leads
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- =====================================================
-- 12. CRM ACTIVITIES TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS public.crm_activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID REFERENCES public.crm_leads(id) ON DELETE CASCADE,
  activity_type TEXT NOT NULL CHECK (activity_type IN ('call', 'email', 'meeting', 'task', 'note')),
  subject TEXT NOT NULL,
  description TEXT,
  scheduled_date TIMESTAMPTZ,
  completed_date TIMESTAMPTZ,
  status TEXT DEFAULT 'planned' CHECK (status IN ('planned', 'in_progress', 'completed', 'cancelled')),
  assigned_to UUID REFERENCES public.profiles(id),
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.crm_activities ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view activities"
  ON public.crm_activities FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can create activities"
  ON public.crm_activities FOR INSERT
  WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Users can update activities"
  ON public.crm_activities FOR UPDATE
  USING (auth.uid() = created_by OR auth.uid() = assigned_to);

CREATE TRIGGER update_activities_updated_at BEFORE UPDATE ON public.crm_activities
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- =====================================================
-- 13. CRM COMMENTS/CHATTER TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS public.crm_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID REFERENCES public.crm_leads(id) ON DELETE CASCADE,
  comment TEXT NOT NULL,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.crm_comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view comments"
  ON public.crm_comments FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can create comments"
  ON public.crm_comments FOR INSERT
  WITH CHECK (auth.uid() = created_by);

-- =====================================================
-- 14. UPDATE EXISTING RECEIPTS TO USE VENDOR
-- =====================================================
-- Add vendor_id column to receipts if it doesn't exist
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name='receipts' AND column_name='vendor_id'
  ) THEN
    ALTER TABLE public.receipts ADD COLUMN vendor_id UUID REFERENCES public.vendors(id);
  END IF;
END $$;

-- =====================================================
-- 15. UPDATE EXISTING DELIVERIES TO USE CUSTOMER
-- =====================================================
-- Add customer_id column to deliveries if it doesn't exist
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name='deliveries' AND column_name='customer_id'
  ) THEN
    ALTER TABLE public.deliveries ADD COLUMN customer_id UUID REFERENCES public.customers(id);
  END IF;
END $$;

-- Add reserved_qty field for reservation system
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name='delivery_lines' AND column_name='reserved_qty'
  ) THEN
    ALTER TABLE public.delivery_lines ADD COLUMN reserved_qty INTEGER DEFAULT 0;
  END IF;
END $$;

-- =====================================================
-- 16. STOCK BY WAREHOUSE VIEW
-- =====================================================
CREATE OR REPLACE VIEW public.stock_by_warehouse AS
SELECT 
  p.id as product_id,
  p.name as product_name,
  p.sku,
  w.id as warehouse_id,
  w.name as warehouse_name,
  COALESCE(SUM(CASE WHEN sl.operation_type IN ('receipt', 'adjustment', 'transfer_in') THEN sl.quantity 
       WHEN sl.operation_type IN ('delivery', 'transfer_out') THEN -sl.quantity 
       ELSE 0 END), 0) as available_qty,
  COALESCE(SUM(CASE WHEN sl.operation_type = 'receipt' AND r.status IN ('draft', 'waiting') THEN sl.quantity ELSE 0 END), 0) as incoming_qty,
  COALESCE(SUM(CASE WHEN sl.operation_type = 'delivery' AND d.status IN ('draft', 'waiting') THEN sl.quantity ELSE 0 END), 0) as outgoing_qty
FROM public.products p
CROSS JOIN public.warehouses w
LEFT JOIN public.stock_ledger sl ON sl.product_id = p.id AND sl.warehouse_id = w.id
LEFT JOIN public.receipts r ON r.id = sl.reference_id AND sl.reference_type = 'receipt'
LEFT JOIN public.deliveries d ON d.id = sl.reference_id AND sl.reference_type = 'delivery'
WHERE p.is_active = true AND w.is_active = true
GROUP BY p.id, p.name, p.sku, w.id, w.name;

-- =====================================================
-- COMPLETE!
-- =====================================================
