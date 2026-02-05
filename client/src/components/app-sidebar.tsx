import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  Shield,
  LayoutDashboard,
  FileCheck,
  Gift,
  Users,
  FolderLock,
  CheckSquare,
  LayoutGrid,
  Brain,
  FileSignature,
  BarChart3,
  Home,
  FileText,
  ClipboardCheck,
  Award,
  RefreshCw,
} from "lucide-react";

const smapItems = [
  { title: "Risk Register", url: "/dashboard/risk-register", icon: Shield },
  { title: "COI Declaration", url: "/dashboard/coi", icon: FileCheck },
  { title: "Gratifikasi Log", url: "/dashboard/gratifikasi", icon: Gift },
  { title: "Third Party DD", url: "/dashboard/third-party", icon: Users },
  { title: "Evidence Vault", url: "/dashboard/evidence", icon: FolderLock },
];

const pancekItems = [
  { title: "Pre-Decision Check", url: "/dashboard/pre-decision", icon: CheckSquare },
  { title: "RACI Tracker", url: "/dashboard/raci", icon: LayoutGrid },
  { title: "Ethical Simulator", url: "/dashboard/ethical", icon: Brain },
  { title: "Policy Ack", url: "/dashboard/policy", icon: FileSignature },
  { title: "PANCEK Scorecard", url: "/dashboard/scorecard", icon: BarChart3 },
];

const siapAuditItems = [
  { title: "Siap Dokumen", url: "/dashboard/siap-dokumen", icon: FileText },
  { title: "Siap Internal Audit", url: "/dashboard/siap-internal-audit", icon: ClipboardCheck },
  { title: "Siap Eksternal/Sertifikasi", url: "/dashboard/siap-eksternal-audit", icon: Award },
  { title: "Siap Surveillance", url: "/dashboard/siap-surveillance", icon: RefreshCw },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity" data-testid="link-home">
          <div className="w-8 h-8 rounded-md bg-sidebar-primary flex items-center justify-center">
            <Shield className="w-5 h-5 text-sidebar-primary-foreground" />
          </div>
          <div>
            <span className="font-semibold text-sm">SMAP & PANCEK</span>
            <p className="text-xs text-sidebar-foreground/60">Suite</p>
          </div>
        </Link>
      </SidebarHeader>
      
      <SidebarContent className="custom-scrollbar">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={location === "/dashboard"}>
                  <Link href="/dashboard" data-testid="link-dashboard">
                    <LayoutDashboard />
                    <span>Dashboard</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/60">
            SMAP (ISO 37001)
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {smapItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location === item.url}>
                    <Link href={item.url} data-testid={`link-${item.url.split('/').pop()}`}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/60">
            PANCEK Framework
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {pancekItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location === item.url}>
                    <Link href={item.url} data-testid={`link-${item.url.split('/').pop()}`}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/60">
            Siap Audit SMAP
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {siapAuditItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location === item.url}>
                    <Link href={item.url} data-testid={`link-${item.url.split('/').pop()}`}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <Link href="/">
          <SidebarMenuButton className="w-full" data-testid="link-back-home">
            <Home />
            <span>Kembali ke Beranda</span>
          </SidebarMenuButton>
        </Link>
      </SidebarFooter>
    </Sidebar>
  );
}
