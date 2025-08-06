import { Search, Menu, MoreHorizontal, X, User, Settings, LogOut } from 'lucide-react'
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import image from "../public/images/logo.png";
import avata from "../public/images/professional.png";
import Image from "next/image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDashboardStore } from "@/lib/store";
import { useState } from "react";

export function DashboardHeader() {
  const { searchQuery, setSearchQuery, toggleSidebar } = useDashboardStore();
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setIsMobileSearchOpen(false);
  };

  const handleMenuClick = () => {
    toggleSidebar();
  };

  const handleUserAction = (action: string) => {
    switch (action) {
      case "profile":
        console.log("Navigate to profile");
        break;
      case "settings":
        console.log("Navigate to settings");
        break;
      case "logout":
        console.log("Logout user");
        break;
      default:
        break;
    }
  };

  return (
    <header className="border-b bg-white px-4 sm:px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={handleMenuClick}
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => console.log('Navigate to home')}>
            
            <span className="font-semibold text-lg hidden sm:block"></span>
          </div>
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => console.log("Navigate to home")}
          >
            <span className="pl-12 font-semibold text-lg hidden sm:block">
              <Image
                src={image}
                alt="Logo"
                width={78}
                height={78}
                className="object-cover"
              />
            </span>
          </div>
        </div>

        {/* Desktop Search */}
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className=" absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search transactions..."
              className="pl-10 bg-gray-50 border-0"
              value={searchQuery}
              onChange={handleSearchChange}
            />
            {searchQuery && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6"
                onClick={clearSearch}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Mobile Search Toggle */}
           <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
          >
            {/* <Search className="h-5 w-5" /> */}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
          >
            <Search className="h-5 w-5" />
          </Button>

          {/* Apps Grid */}
          <Button
            variant="ghost"
            size="icon"
            className="hidden sm:flex"
            onClick={() => console.log("Show apps")}
          >
            <div className="h-5 w-5 grid grid-cols-2 gap-0.5">
              <div className="bg-gray-400 rounded-sm"></div>
              <div className="bg-gray-400 rounded-sm"></div>
              <div className="bg-gray-400 rounded-sm"></div>
              <div className="bg-gray-400 rounded-sm"></div>
            </div>
          </Button>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                <Avatar className="h-8 w-8">
                  <Image src={avata} alt="PR"/>
                  
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuItem onClick={() => handleUserAction("profile")}>
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleUserAction("settings")}>
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => handleUserAction("logout")}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Mobile Search */}
      {isMobileSearchOpen && (
        <div className="mt-4 md:hidden">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search transactions..."
              className="pl-10 bg-gray-50 border-0"
              value={searchQuery}
              onChange={handleSearchChange}
              autoFocus
            />
            {searchQuery && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6"
                onClick={clearSearch}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
