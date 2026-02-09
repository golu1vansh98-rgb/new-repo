
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { LayoutDashboard, PlusCircle, History, FileText, Menu, Wallet, ChevronDown, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarFooter,
  useSidebar
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";

const NAVIGATION = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Create Intent", href: "/create", icon: PlusCircle },
  { name: "History", href: "/history", icon: History },
];

function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar className="border-r border-border/50 bg-sidebar/95 backdrop-blur supports-[backdrop-filter]:bg-sidebar/60">
      <SidebarHeader className="h-16 flex items-center px-6 border-b border-border/50">
        <Link href="/">
            <div className="flex items-center gap-2 font-bold text-xl cursor-pointer">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-background rounded-sm" />
            </div>
            <span className="tracking-tight">Sol<span className="text-primary">Intent</span></span>
            </div>
        </Link>
      </SidebarHeader>
      
      <SidebarContent className="p-4">
        <SidebarGroup>
            <div className="px-2 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Platform</div>
          <SidebarGroupContent>
            <SidebarMenu>
              {NAVIGATION.map((item) => (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={location === item.href}
                    className="h-10 text-base font-medium data-[active=true]:bg-primary/10 data-[active=true]:text-primary data-[active=true]:font-semibold"
                  >
                    <Link href={item.href}>
                      <item.icon className="w-5 h-5 mr-3" />
                      {item.name}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <div className="mt-8 px-4">
           <div className="p-4 rounded-xl bg-gradient-to-br from-primary/10 to-accent/5 border border-primary/10">
                <div className="text-xs text-muted-foreground mb-1">Status</div>
                <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-sm font-medium">Solvers Online</span>
                </div>
                <div className="text-2xl font-mono font-bold">8</div>
           </div>
        </div>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-border/50">
         <div className="flex items-center gap-3 p-2 rounded-lg bg-sidebar-accent/50 border border-sidebar-border">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500" />
            <div className="flex flex-col overflow-hidden">
                <span className="text-sm font-medium truncate">User...8x92</span>
                <span className="text-xs text-muted-foreground">Connected</span>
            </div>
         </div>
      </SidebarFooter>
    </Sidebar>
  );
}

function Header() {
    const [network, setNetwork] = useState("Devnet");

    return (
        <header className="h-16 border-b border-border/50 flex items-center justify-between px-6 bg-background/50 backdrop-blur sticky top-0 z-10">
            <div className="flex items-center gap-4">
                <SidebarTrigger />
                
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm" className="hidden md:flex font-mono text-xs border-primary/20 bg-primary/5 text-primary hover:bg-primary/10 hover:text-primary">
                            <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse" />
                            {network.toUpperCase()}
                            <ChevronDown className="w-3 h-3 ml-2 opacity-50" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start">
                        <DropdownMenuItem onClick={() => setNetwork("Mainnet")}>
                            <span className="flex-1">Mainnet</span>
                            {network === "Mainnet" && <Check className="w-3 h-3 ml-2" />}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setNetwork("Devnet")}>
                             <span className="flex-1">Devnet</span>
                             {network === "Devnet" && <Check className="w-3 h-3 ml-2" />}
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" className="hidden md:flex text-muted-foreground hover:text-foreground">
                    <FileText className="w-4 h-4 mr-2" />
                    Docs
                </Button>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-[0_0_15px_-3px_var(--primary)] transition-all">
                    <Wallet className="w-4 h-4 mr-2" />
                    Connect Wallet
                </Button>
            </div>
        </header>
    )
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background text-foreground selection:bg-primary/20">
        <AppSidebar />
        <main className="flex-1 flex flex-col min-w-0">
          <Header />
          <div className="flex-1 p-6 md:p-8 overflow-auto">
            <div className="max-w-6xl mx-auto w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
                {children}
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
