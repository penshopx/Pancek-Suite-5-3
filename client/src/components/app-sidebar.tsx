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
import { Badge } from "@/components/ui/badge";
import {
  LayoutDashboard,
  Grid3X3,
  Home,
  Shield,
  FileCheck,
  Gift,
  Users,
  FolderLock,
  CheckSquare,
  LayoutGrid,
  Brain,
  FileSignature,
  BarChart3,
  FileText,
  ClipboardCheck,
  Award,
  RefreshCw,
  Sparkles,
  Building2,
  Scale,
  Briefcase,
  Settings,
  ChevronDown,
} from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const mainItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Katalog Produk", url: "/dashboard/catalog", icon: Grid3X3 },
  { title: "Jelajahi Industri", url: "/dashboard/industries", icon: Building2 },
  { title: "Matriks Produk", url: "/dashboard/matrix", icon: LayoutGrid },
];

const domainItems = [
  { title: "Legalitas", icon: Scale, count: 0 },
  { title: "Perijinan", icon: FileCheck, count: 0 },
  { title: "Sertifikasi", icon: Award, count: 10 },
  { title: "Tender", icon: Briefcase, count: 0 },
  { title: "Operasional", icon: Settings, count: 5 },
];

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
            <Sparkles className="w-5 h-5 text-sidebar-primary-foreground" />
          </div>
          <div>
            <span className="font-semibold text-sm">Mini Apps</span>
            <p className="text-xs text-sidebar-foreground/60">Platform</p>
          </div>
        </Link>
      </SidebarHeader>
      
      <SidebarContent className="custom-scrollbar">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainItems.map((item) => (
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
          <SidebarGroupLabel className="text-sidebar-foreground/60 flex items-center gap-2">
            <Building2 className="w-3 h-3" />
            Industri: Manajemen ISO
          </SidebarGroupLabel>
        </SidebarGroup>

        <Collapsible defaultOpen className="group/collapsible">
          <SidebarGroup>
            <CollapsibleTrigger asChild>
              <SidebarGroupLabel className="text-sidebar-foreground/60 cursor-pointer hover:bg-sidebar-accent rounded-md">
                <Award className="w-3 h-3 mr-1" />
                Sertifikasi - SMAP
                <ChevronDown className="ml-auto h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
              </SidebarGroupLabel>
            </CollapsibleTrigger>
            <CollapsibleContent>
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
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>

        <Collapsible defaultOpen className="group/collapsible">
          <SidebarGroup>
            <CollapsibleTrigger asChild>
              <SidebarGroupLabel className="text-sidebar-foreground/60 cursor-pointer hover:bg-sidebar-accent rounded-md">
                <Settings className="w-3 h-3 mr-1" />
                Operasional - PANCEK
                <ChevronDown className="ml-auto h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
              </SidebarGroupLabel>
            </CollapsibleTrigger>
            <CollapsibleContent>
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
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>

        <Collapsible defaultOpen className="group/collapsible">
          <SidebarGroup>
            <CollapsibleTrigger asChild>
              <SidebarGroupLabel className="text-sidebar-foreground/60 cursor-pointer hover:bg-sidebar-accent rounded-md">
                <ClipboardCheck className="w-3 h-3 mr-1" />
                Siap Audit
                <ChevronDown className="ml-auto h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
              </SidebarGroupLabel>
            </CollapsibleTrigger>
            <CollapsibleContent>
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
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>

        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/60">
            Domain Lain
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {domainItems.filter(d => d.count === 0).map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton disabled className="opacity-50">
                    <item.icon />
                    <span>{item.title}</span>
                    <Badge variant="outline" className="ml-auto text-xs">Soon</Badge>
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
