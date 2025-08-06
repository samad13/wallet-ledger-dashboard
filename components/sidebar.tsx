import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { CreditCard, FileText, Settings, Home } from "lucide-react";
import { useDashboardStore } from "@/lib/store";

interface SidebarProps {
  className?: string;
}

const sidebarItems = [
  { name: "Dashboard", icon: Home, active: true, path: "/dashboard" },
  {
    name: "Transactions",
    icon: CreditCard,
    active: false,
    path: "/transactions",
  },
  { name: "Reports", icon: FileText, active: false, path: "/reports" },
  { name: "Settings", icon: Settings, active: false, path: "/settings" },
];

export function Sidebar({ className }: SidebarProps) {
  const { isSidebarOpen } = useDashboardStore();

  const handleNavigation = (item: (typeof sidebarItems)[0]) => {
    console.log(`Navigate to ${item.path}`);
  };

  return (
    <div
      className={cn(
        "w-64 bg-gray-50 h-full transition-transform duration-200 ease-in-out",
        "md:translate-x-0",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
        className
      )}
    >
      <div className="p-6">
        <nav className="space-y-2">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <Button
                key={item.name}
                variant={item.active ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start",
                  item.active && "bg-[#EAEFF0]  text-[#3A6C7B]"
                )}
                onClick={() => handleNavigation(item)}
              >
                <Icon className="mr-2 h-4 w-4" />
                {item.name}
              </Button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
