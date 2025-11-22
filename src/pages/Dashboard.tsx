import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import NavbarLayout from "@/components/NavbarLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, AlertTriangle, ArrowDownToLine, ArrowUpFromLine, TrendingUp, Warehouse, Repeat, ClipboardList } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    lowStockItems: 0,
    pendingReceipts: 0,
    pendingDeliveries: 0,
    pendingAdjustments: 0,
    pendingTransfers: 0,
    totalStockValue: 0,
  });
  const [loading, setLoading] = useState(true);
  const [selectedWarehouse, setSelectedWarehouse] = useState<string>("all");
  const [warehouses, setWarehouses] = useState<any[]>([]);

  useEffect(() => {
    fetchWarehouses();
  }, []);

  useEffect(() => {
    fetchStats();
  }, [selectedWarehouse]);

  const fetchWarehouses = async () => {
    const { data } = await supabase
      .from("warehouses")
      .select("id, name")
      .eq("is_active", true)
      .order("name");
    setWarehouses(data || []);
  };

  const fetchStats = async () => {
    setLoading(true);
    try {
      // Fetch total products
      const { count: productsCount } = await supabase
        .from("products")
        .select("*", { count: "exact", head: true });

      // Fetch low stock items
      const { data: products } = await supabase
        .from("products")
        .select("current_stock, reorder_level, cost_price");

      const lowStock = products?.filter(
        (p) => p.current_stock <= p.reorder_level
      ).length || 0;

      const totalValue = products?.reduce(
        (sum, p) => sum + (p.current_stock * (p.cost_price || 0)),
        0
      ) || 0;

      // Build warehouse filter
      const warehouseFilter = selectedWarehouse !== "all" 
        ? { warehouse_id: selectedWarehouse }
        : {};

      // Fetch pending receipts
      let receiptsQuery = supabase
        .from("receipts")
        .select("*", { count: "exact", head: true })
        .in("status", ["draft", "waiting"]);
      
      if (selectedWarehouse !== "all") {
        receiptsQuery = receiptsQuery.eq("warehouse_id", selectedWarehouse);
      }
      const { count: receiptsCount } = await receiptsQuery;

      // Fetch pending deliveries
      let deliveriesQuery = supabase
        .from("deliveries")
        .select("*", { count: "exact", head: true })
        .in("status", ["draft", "waiting"]);
      
      if (selectedWarehouse !== "all") {
        deliveriesQuery = deliveriesQuery.eq("warehouse_id", selectedWarehouse);
      }
      const { count: deliveriesCount } = await deliveriesQuery;

      // Fetch pending adjustments (using any to bypass type checking until types are regenerated)
      let adjustmentsQuery = (supabase as any)
        .from("inventory_adjustments")
        .select("*", { count: "exact", head: true })
        .in("status", ["draft", "in_progress"]);
      
      if (selectedWarehouse !== "all") {
        adjustmentsQuery = adjustmentsQuery.eq("warehouse_id", selectedWarehouse);
      }
      const { count: adjustmentsCount } = await adjustmentsQuery;

      // Fetch pending transfers
      const { count: transfersCount } = await (supabase as any)
        .from("internal_transfers")
        .select("*", { count: "exact", head: true })
        .in("status", ["draft", "confirmed"]);

      setStats({
        totalProducts: productsCount || 0,
        lowStockItems: lowStock,
        pendingReceipts: receiptsCount || 0,
        pendingDeliveries: deliveriesCount || 0,
        pendingAdjustments: adjustmentsCount || 0,
        pendingTransfers: transfersCount || 0,
        totalStockValue: totalValue,
      });
    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({
    title,
    value,
    icon: Icon,
    description,
    color = "primary",
  }: {
    title: string;
    value: string | number;
    icon: any;
    description?: string;
    color?: string;
  }) => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className={`p-2 rounded-lg bg-${color}/10`}>
          <Icon className={`h-4 w-4 text-${color}`} />
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <Skeleton className="h-8 w-24" />
        ) : (
          <>
            <div className="text-2xl font-bold">{value}</div>
            {description && (
              <p className="text-xs text-muted-foreground mt-1">{description}</p>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );

  return (
    <NavbarLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground">
              Overview of your inventory operations
            </p>
          </div>
          <div className="w-64">
            <Select value={selectedWarehouse} onValueChange={setSelectedWarehouse}>
              <SelectTrigger>
                <SelectValue placeholder="All Warehouses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Warehouses</SelectItem>
                {warehouses.map((warehouse) => (
                  <SelectItem key={warehouse.id} value={warehouse.id}>
                    {warehouse.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Products"
            value={stats.totalProducts}
            icon={Package}
            description="Active products in inventory"
          />
          <StatCard
            title="Low Stock Items"
            value={stats.lowStockItems}
            icon={AlertTriangle}
            description="Products below reorder level"
            color="warning"
          />
          <StatCard
            title="Pending Receipts"
            value={stats.pendingReceipts}
            icon={ArrowDownToLine}
            description="Incoming stock awaiting receipt"
            color="accent"
          />
          <StatCard
            title="Pending Deliveries"
            value={stats.pendingDeliveries}
            icon={ArrowUpFromLine}
            description="Outgoing stock awaiting delivery"
            color="accent"
          />
          <StatCard
            title="Pending Adjustments"
            value={stats.pendingAdjustments}
            icon={ClipboardList}
            description="Inventory counts in progress"
            color="accent"
          />
          <StatCard
            title="Pending Transfers"
            value={stats.pendingTransfers}
            icon={Repeat}
            description="Internal transfers pending"
            color="accent"
          />
          <StatCard
            title="Total Stock Value"
            value={`$${stats.totalStockValue.toFixed(2)}`}
            icon={TrendingUp}
            description="Total inventory value at cost"
            color="success"
          />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <a
                href="/stock"
                className="flex items-center p-4 border rounded-lg hover:bg-muted transition-colors"
              >
                <TrendingUp className="h-8 w-8 text-primary mr-4" />
                <div>
                  <h3 className="font-semibold">View Stock</h3>
                  <p className="text-sm text-muted-foreground">Check inventory levels</p>
                </div>
              </a>
              <a
                href="/products"
                className="flex items-center p-4 border rounded-lg hover:bg-muted transition-colors"
              >
                <Package className="h-8 w-8 text-primary mr-4" />
                <div>
                  <h3 className="font-semibold">Manage Products</h3>
                  <p className="text-sm text-muted-foreground">Add or edit products</p>
                </div>
              </a>
              <a
                href="/receipts"
                className="flex items-center p-4 border rounded-lg hover:bg-muted transition-colors"
              >
                <ArrowDownToLine className="h-8 w-8 text-primary mr-4" />
                <div>
                  <h3 className="font-semibold">New Receipt</h3>
                  <p className="text-sm text-muted-foreground">Receive incoming stock</p>
                </div>
              </a>
              <a
                href="/deliveries"
                className="flex items-center p-4 border rounded-lg hover:bg-muted transition-colors"
              >
                <ArrowUpFromLine className="h-8 w-8 text-primary mr-4" />
                <div>
                  <h3 className="font-semibold">New Delivery</h3>
                  <p className="text-sm text-muted-foreground">Create delivery order</p>
                </div>
              </a>
              <a
                href="/adjustments"
                className="flex items-center p-4 border rounded-lg hover:bg-muted transition-colors"
              >
                <ClipboardList className="h-8 w-8 text-primary mr-4" />
                <div>
                  <h3 className="font-semibold">Adjustments</h3>
                  <p className="text-sm text-muted-foreground">Count inventory</p>
                </div>
              </a>
              <a
                href="/transfers"
                className="flex items-center p-4 border rounded-lg hover:bg-muted transition-colors"
              >
                <Repeat className="h-8 w-8 text-primary mr-4" />
                <div>
                  <h3 className="font-semibold">Transfers</h3>
                  <p className="text-sm text-muted-foreground">Move between locations</p>
                </div>
              </a>
              <a
                href="/warehouses"
                className="flex items-center p-4 border rounded-lg hover:bg-muted transition-colors"
              >
                <Warehouse className="h-8 w-8 text-primary mr-4" />
                <div>
                  <h3 className="font-semibold">Warehouses</h3>
                  <p className="text-sm text-muted-foreground">Manage locations</p>
                </div>
              </a>
              <a
                href="/crm/leads"
                className="flex items-center p-4 border rounded-lg hover:bg-muted transition-colors"
              >
                <TrendingUp className="h-8 w-8 text-primary mr-4" />
                <div>
                  <h3 className="font-semibold">CRM Pipeline</h3>
                  <p className="text-sm text-muted-foreground">Manage leads</p>
                </div>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </NavbarLayout>
  );
};

export default Dashboard;
