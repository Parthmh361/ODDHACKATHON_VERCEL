import { ReactNode, useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu";
import {
  LayoutDashboard,
  Package,
  TrendingUp,
  History,
  ArrowDownToLine,
  ArrowUpFromLine,
  Repeat,
  ClipboardList,
  Warehouse,
  MapPin,
  Users,
  FileText,
  UserCheck,
  User,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { toast } from "sonner";

interface NavbarLayoutProps {
  children: ReactNode;
}

const NavbarLayout = ({ children }: NavbarLayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState<string>("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserEmail(user.email || "");
      }
    };
    getUser();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Logged out successfully");
    navigate("/auth");
  };

  const getInitials = (email: string) => {
    return email.substring(0, 2).toUpperCase();
  };

  const isActive = (paths: string[]) => {
    return paths.some(path => location.pathname.startsWith(path));
  };

  const inventoryItems = [
    { name: "Products", href: "/inventory/products", icon: Package },
    { name: "Stock Overview", href: "/inventory/stock", icon: TrendingUp },
    { name: "Move History", href: "/inventory/move-history", icon: History },
    { name: "Receipts", href: "/inventory/receipts", icon: ArrowDownToLine },
    { name: "Delivery Orders", href: "/inventory/deliveries", icon: ArrowUpFromLine },
    { name: "Internal Transfers", href: "/inventory/transfers", icon: Repeat },
    { name: "Inventory Adjustments", href: "/inventory/adjustments", icon: ClipboardList },
  ];

  const warehouseItems = [
    { name: "Warehouses", href: "/warehouse/warehouses", icon: Warehouse },
    { name: "Locations", href: "/warehouse/locations", icon: MapPin },
    { name: "Vendors", href: "/warehouse/vendors", icon: Users },
  ];

  const crmItems = [
    { name: "Leads Pipeline", href: "/crm/leads", icon: FileText },
    { name: "Activities", href: "/crm/activities", icon: ClipboardList },
    { name: "Partners / Customers", href: "/crm/partners", icon: UserCheck },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navbar */}
      <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center space-x-2">
            <Package className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg hidden sm:inline-block">StockMaster</span>
          </Link>

          {/* Desktop Navigation (custom dropdowns for precise positioning) */}
          <div className="hidden md:flex items-center space-x-2">
            {/* Dashboard */}
            <Link
              to="/dashboard"
              className={cn(
                "inline-flex h-10 items-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                location.pathname === "/dashboard" && "bg-accent"
              )}
            >
              <LayoutDashboard className="mr-2 h-4 w-4" />
              Dashboard
            </Link>

            {/* Inventory */}
            <DropdownMenu>
              <DropdownMenuTrigger
                className={cn(
                  "inline-flex h-10 items-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                  isActive(["/inventory"]) && "bg-accent"
                )}
              >
                <Package className="mr-2 h-4 w-4" />
                Inventory
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" sideOffset={8} className="w-[480px] p-2">
                <div className="grid grid-cols-2 gap-2">
                  {inventoryItems.map(item => (
                    <Button
                      key={item.href}
                      variant="ghost"
                      className={cn(
                        "justify-start h-auto py-2 px-3 text-left",
                        location.pathname === item.href && "bg-accent"
                      )}
                      onClick={() => navigate(item.href)}
                    >
                      <item.icon className="mr-2 h-4 w-4" />
                      <span className="text-sm font-medium leading-none">{item.name}</span>
                    </Button>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Warehouse */}
            <DropdownMenu>
              <DropdownMenuTrigger
                className={cn(
                  "inline-flex h-10 items-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                  isActive(["/warehouse"]) && "bg-accent"
                )}
              >
                <Warehouse className="mr-2 h-4 w-4" />
                Warehouse
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" sideOffset={8} className="w-[240px] p-2">
                <div className="flex flex-col gap-1">
                  {warehouseItems.map(item => (
                    <Button
                      key={item.href}
                      variant="ghost"
                      className={cn(
                        "justify-start h-auto py-2 px-3 text-left",
                        location.pathname === item.href && "bg-accent"
                      )}
                      onClick={() => navigate(item.href)}
                    >
                      <item.icon className="mr-2 h-4 w-4" />
                      <span className="text-sm font-medium leading-none">{item.name}</span>
                    </Button>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* CRM */}
            <DropdownMenu>
              <DropdownMenuTrigger
                className={cn(
                  "inline-flex h-10 items-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                  isActive(["/crm"]) && "bg-accent"
                )}
              >
                <FileText className="mr-2 h-4 w-4" />
                CRM
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" sideOffset={8} className="w-[260px] p-2">
                <div className="flex flex-col gap-1">
                  {crmItems.map(item => (
                    <Button
                      key={item.href}
                      variant="ghost"
                      className={cn(
                        "justify-start h-auto py-2 px-3 text-left",
                        location.pathname === item.href && "bg-accent"
                      )}
                      onClick={() => navigate(item.href)}
                    >
                      <item.icon className="mr-2 h-4 w-4" />
                      <span className="text-sm font-medium leading-none">{item.name}</span>
                    </Button>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Account Menu */}
          <div className="flex items-center space-x-4">
            {/* Desktop Account Dropdown */}
            <div className="hidden md:block">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {getInitials(userEmail)}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">Account</p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {userEmail}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <DropdownMenuItem onClick={() => navigate("/account/profile")}>
                      <User className="mr-2 h-4 w-4" />
                      <span>My Profile</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate("/account/settings")}>
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Settings</span>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Logout</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t">
            <div className="container px-4 py-4 space-y-3">
              {/* Dashboard */}
              <Link
                to="/dashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "flex items-center px-3 py-2 rounded-md text-sm font-medium",
                  location.pathname === "/dashboard"
                    ? "bg-accent text-accent-foreground"
                    : "hover:bg-accent hover:text-accent-foreground"
                )}
              >
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Dashboard
              </Link>

              {/* Inventory Items */}
              <div className="space-y-1">
                <div className="px-3 py-2 text-sm font-semibold text-muted-foreground">
                  Inventory
                </div>
                {inventoryItems.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center px-3 py-2 rounded-md text-sm",
                      location.pathname === item.href
                        ? "bg-accent text-accent-foreground"
                        : "hover:bg-accent hover:text-accent-foreground"
                    )}
                  >
                    <item.icon className="mr-2 h-4 w-4" />
                    {item.name}
                  </Link>
                ))}
              </div>

              {/* Warehouse Items */}
              <div className="space-y-1">
                <div className="px-3 py-2 text-sm font-semibold text-muted-foreground">
                  Warehouse
                </div>
                {warehouseItems.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center px-3 py-2 rounded-md text-sm",
                      location.pathname === item.href
                        ? "bg-accent text-accent-foreground"
                        : "hover:bg-accent hover:text-accent-foreground"
                    )}
                  >
                    <item.icon className="mr-2 h-4 w-4" />
                    {item.name}
                  </Link>
                ))}
              </div>

              {/* CRM Items */}
              <div className="space-y-1">
                <div className="px-3 py-2 text-sm font-semibold text-muted-foreground">
                  CRM
                </div>
                {crmItems.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center px-3 py-2 rounded-md text-sm",
                      location.pathname === item.href
                        ? "bg-accent text-accent-foreground"
                        : "hover:bg-accent hover:text-accent-foreground"
                    )}
                  >
                    <item.icon className="mr-2 h-4 w-4" />
                    {item.name}
                  </Link>
                ))}
              </div>

              {/* Account Items */}
              <div className="space-y-1 border-t pt-3">
                <div className="px-3 py-2 text-sm font-semibold text-muted-foreground">
                  Account
                </div>
                <Link
                  to="/account/profile"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center px-3 py-2 rounded-md text-sm hover:bg-accent hover:text-accent-foreground"
                >
                  <User className="mr-2 h-4 w-4" />
                  My Profile
                </Link>
                <Link
                  to="/account/settings"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center px-3 py-2 rounded-md text-sm hover:bg-accent hover:text-accent-foreground"
                >
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </Link>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="flex items-center w-full px-3 py-2 rounded-md text-sm hover:bg-accent hover:text-accent-foreground text-destructive"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="container px-4 py-6">
        {children}
      </main>
    </div>
  );
};

export default NavbarLayout;
