import { useState } from "react";
import { useLocation } from "wouter";
import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, X } from "lucide-react";
import { ChatbotWidget } from "@/components/chatbot-widget";
import { DokumenterderChatbot } from "@/components/dokumentender-chatbot";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const sidebarStyle = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/dashboard/catalog?search=${encodeURIComponent(searchQuery.trim())}`);
      setShowSearch(false);
    }
  };

  return (
    <SidebarProvider style={sidebarStyle as React.CSSProperties}>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <SidebarInset className="flex flex-col flex-1">
          <header className="sticky top-0 z-40 flex h-14 items-center justify-between gap-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4">
            <div className="flex items-center gap-2">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              {showSearch ? (
                <form onSubmit={handleSearch} className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Cari mini apps, builders..."
                      className="pl-8 w-64"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      autoFocus
                      data-testid="input-global-search"
                    />
                  </div>
                  <Button type="submit" size="sm" data-testid="button-search-submit">Cari</Button>
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="icon"
                    onClick={() => {
                      setShowSearch(false);
                      setSearchQuery("");
                    }}
                    data-testid="button-search-close"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </form>
              ) : (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setShowSearch(true)}
                  className="text-muted-foreground"
                  data-testid="button-search-open"
                >
                  <Search className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">Cari produk...</span>
                </Button>
              )}
            </div>
            <ThemeToggle />
          </header>
          <main className="flex-1 p-6 overflow-auto custom-scrollbar">
            {children}
          </main>
        </SidebarInset>
      </div>
      
      {/* Chatbots */}
      <ChatbotWidget 
        title="Asisten Platform"
        placeholder="Tanya tentang fitur, produk..."
        position="bottom-right"
      />
      <DokumenterderChatbot position="bottom-left" />
    </SidebarProvider>
  );
}
