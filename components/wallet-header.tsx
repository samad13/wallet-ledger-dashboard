import {
  ChevronDown,
  MoreHorizontal,
  Share,
  Download,
  Settings,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import nimage from "../public/images/profile.png";
import profile1 from "../public/images/profile (1).png";
import profile2 from "../public/images/profile (2).png";
import profile3 from "../public/images/profile(3).png";
import Image from "next/image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDashboardStore } from "@/lib/store";

export function WalletHeader() {
  const { activeTab, setActiveTab, setShareModal, exportData } =
    useDashboardStore();

  const handleShareClick = () => {
    setShareModal(true);
  };

  const handleMoreAction = (action: string) => {
    switch (action) {
      case "export-csv":
        exportData("csv");
        break;
      case "export-pdf":
        exportData("pdf");
        break;
      case "settings":
        console.log("Open wallet settings");
        break;
      case "manage-users":
        console.log("Open user management");
        break;
      case "duplicate":
        console.log("Duplicate wallet");
        break;
      case "archive":
        console.log("Archive wallet");
        break;
      default:
        break;
    }
  };

  const handleWalletDropdown = () => {
    console.log("Show wallet selection dropdown");
  };

  const handleUserClick = (userName: string) => {
    console.log(`View ${userName}'s profile`);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            className="text-xl sm:text-2xl font-bold p-0 h-auto hover:bg-transparent"
            onClick={handleWalletDropdown}
          >
            Wallet Ledger
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            onClick={handleWalletDropdown}
          >
            <ChevronDown className="h-5 w-5 text-gray-400" />
          </Button>
             <Badge variant="secondary" className="bg-gray-100 text-gray-900 flex items-center gap-1">
          <div className="h-2 w-2 rounded-full bg-green-500" />
            Active
          </Badge>
        </div>
        <div className="flex items-center gap-2 ">
          <Button
            variant="outline"
            size="sm"
            className=" bg-[#4B8B9F] rounded-4xl"
            onClick={handleShareClick}
          >
            <span className="text-sm">Share</span>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => handleMoreAction("export-csv")}>
                <Download className="mr-2 h-4 w-4" />
                Export as CSV
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleMoreAction("export-pdf")}>
                <Download className="mr-2 h-4 w-4" />
                Export as PDF
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => handleMoreAction("settings")}>
                <Settings className="mr-2 h-4 w-4" />
                Wallet Settings
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleMoreAction("manage-users")}
              >
                <Users className="mr-2 h-4 w-4" />
                Manage Users
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => handleMoreAction("duplicate")}>
                Duplicate Wallet
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleMoreAction("archive")}
                className="text-red-600 focus:text-red-600"
              >
                Archive Wallet
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            <Button
              variant="ghost"
              className="h-8 w-8 p-0 rounded-full hover:scale-110 transition-transform"
              onClick={() => handleUserClick("Ava")}
            >
              <Avatar className="h-8 w-8 border-2 border-white">
                                <Image src={nimage} alt="PR" />
                <AvatarFallback className="bg-blue-500 text-white text-xs">
                  A
                </AvatarFallback>
              </Avatar>
            </Button>
            <Button
              variant="ghost"
              className="h-8 w-8 p-0 rounded-full hover:scale-110 transition-transform"
              onClick={() => handleUserClick("Liam")}
            >
              <Avatar className="h-8 w-8 border-2 border-white">
                                <Image src={profile3} alt="PR" />
                <AvatarFallback className="bg-green-500 text-white text-xs">
                  L
                </AvatarFallback>
              </Avatar>
            </Button>
            <Button
              variant="ghost"
              className="h-8 w-8 p-0 rounded-full hover:scale-110 transition-transform"
              onClick={() => handleUserClick("Noah")}
            >
              <Avatar className="h-8 w-8 border-2 border-white">
                <Image src={profile1} alt="PR" />
                <AvatarFallback className="bg-purple-500 text-white text-xs">
                  N
                </AvatarFallback>
              </Avatar>
            </Button>
            <Button
              variant="ghost"
              className="h-8 w-8 p-0 rounded-full hover:scale-110 transition-transform"
              onClick={() => console.log("Show all team members")}
            >
              <Avatar className="h-8 w-8 border-2 border-white">
                                <Image src={profile2} alt="PR" />
                <AvatarFallback className="bg-orange-500 text-white text-xs">
                  +12
                </AvatarFallback>
              </Avatar>
            </Button>
          </div>
          <Button
            variant="ghost"
            className="text-sm text-gray-600 hover:text-gray-900 p-0 h-auto font-normal"
            onClick={() => console.log("Show team member list")}
          >
            <span className="hidden sm:block">Ava, Liam, Noah +12 others</span>
            <span className="sm:hidden">+15 members</span>
          </Button>
        </div>
      </div>

      <div className="border-b">
        <nav className="flex space-x-8 overflow-x-auto ">
          {(["Overview", "Transactions"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                activeTab === tab
                  ? "border-[#437D8E] text-[#437D8E]"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
