import { useState, useEffect } from "react";
import { Link, useSearch } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Grid3X3,
  List,
  Scale,
  FileCheck,
  Award,
  Briefcase,
  Settings,
  Shield,
  Building2,
  Zap,
  Heart,
  Store,
  Landmark,
  GraduationCap,
  Plane,
  Leaf,
  Truck,
  Wifi,
  Factory,
  TreePine,
  Users,
  Coins,
  ShoppingCart,
  AlertTriangle,
  CheckSquare,
  FileText,
  ClipboardCheck,
  FileSignature,
  FolderLock,
  Gamepad2,
  UserX,
  Gift,
  LayoutGrid,
  Lightbulb,
  BarChart3,
  CheckCircle,
  RefreshCw,
  ArrowRight,
  Sparkles,
  Hammer,
  MessageSquare,
  BookOpen,
  BarChart2,
  PenTool,
  Bot,
  Wrench,
  Megaphone,
  Calculator,
  Target,
  Globe,
} from "lucide-react";
import { 
  domains, 
  industries, 
  miniAppInstances, 
  productCategories,
  builderClusters,
  builderProducts,
  type DomainId 
} from "@shared/schema";

const iconMap: Record<string, any> = {
  Scale, FileCheck, Award, Briefcase, Settings,
  Shield, Building2, Zap, Heart, Store, Landmark,
  GraduationCap, Plane, Leaf, Truck, Wifi, Factory,
  TreePine, Users, Coins, ShoppingCart, AlertTriangle,
  CheckSquare, FileText, ClipboardCheck, FileSignature,
  FolderLock, Gamepad2, UserX, Gift, LayoutGrid,
  Lightbulb, BarChart3, CheckCircle, RefreshCw,
  Hammer, MessageSquare, BookOpen, BarChart2,
  PenTool, Bot, Wrench, Megaphone, Calculator,
  Target, Globe, Sparkles,
};

function getIcon(iconName: string) {
  const IconComponent = iconMap[iconName];
  return IconComponent ? <IconComponent className="w-5 h-5" /> : <Settings className="w-5 h-5" />;
}

function getDomainIcon(domainId: string) {
  const icons: Record<string, any> = {
    legalitas: Scale,
    perijinan: FileCheck,
    sertifikasi: Award,
    tender: Briefcase,
    operasional: Settings,
  };
  const Icon = icons[domainId] || Settings;
  return <Icon className="w-5 h-5" />;
}

function getIndustryIcon(iconName: string) {
  const Icon = iconMap[iconName] || Shield;
  return <Icon className="w-5 h-5" />;
}

function getCategoryIcon(iconName: string) {
  const Icon = iconMap[iconName] || Sparkles;
  return <Icon className="w-5 h-5" />;
}

export default function Catalog() {
  const searchParams = useSearch();
  const urlParams = new URLSearchParams(searchParams);
  const initialSearch = urlParams.get("search") || "";
  const initialIndustry = urlParams.get("industry") || "all";
  
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedDomain, setSelectedDomain] = useState<string>("all");
  const [selectedIndustry, setSelectedIndustry] = useState<string>(initialIndustry);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [activeCategory, setActiveCategory] = useState<string>("mini-apps");

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    const search = params.get("search");
    const industry = params.get("industry");
    if (search) setSearchTerm(search);
    if (industry) setSelectedIndustry(industry);
  }, [searchParams]);

  const filteredApps = miniAppInstances.filter((app) => {
    const matchesSearch =
      app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesDomain = selectedDomain === "all" || app.domainId === selectedDomain;
    const matchesIndustry = selectedIndustry === "all" || app.industryId === selectedIndustry;
    return matchesSearch && matchesDomain && matchesIndustry;
  });

  const filteredBuilders = builderProducts.filter((builder) => {
    const matchesSearch =
      builder.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      builder.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDomain = selectedDomain === "all" || builder.domainIds.includes(selectedDomain as DomainId);
    const matchesIndustry = selectedIndustry === "all" || 
      builder.industryIds === "all" || 
      (Array.isArray(builder.industryIds) && builder.industryIds.includes(selectedIndustry));
    return matchesSearch && matchesDomain && matchesIndustry;
  });

  const activeApps = filteredApps.filter((app) => app.status === "active");
  const comingSoonApps = filteredApps.filter((app) => app.status === "coming-soon");

  const totalBuilderCount = builderClusters.reduce((acc, c) => acc + c.count, 0);

  const stats = {
    totalApps: miniAppInstances.length,
    activeApps: miniAppInstances.filter((a) => a.status === "active").length,
    totalBuilders: totalBuilderCount,
    sampleBuilders: builderProducts.length,
    industries: industries.length,
    domains: domains.length,
    clusters: builderClusters.length,
    potentialProducts: 5 * 50 * 6, // domains × industries × product types
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" data-testid="text-catalog-title">Katalog Produk Digital</h1>
        <p className="text-muted-foreground" data-testid="text-catalog-subtitle">
          5 Domain × 50 Industri × 6 Kategori Produk = <span className="font-semibold text-primary">1,500+ Produk Potensial</span>
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {productCategories.map((cat) => {
          const isActive = activeCategory === cat.id;
          const count = cat.id === "mini-apps" ? stats.totalApps : 
                       cat.id === "builders" ? stats.totalBuilders : 0;
          return (
            <Card 
              key={cat.id} 
              className={`cursor-pointer transition-all ${isActive ? "ring-2 ring-primary" : "hover-elevate"}`}
              onClick={() => setActiveCategory(cat.id)}
              data-testid={`card-category-${cat.id}`}
            >
              <CardContent className="p-4 text-center">
                <div className={`w-10 h-10 rounded-lg ${cat.color}/10 flex items-center justify-center mx-auto mb-2`}>
                  {getCategoryIcon(cat.icon)}
                </div>
                <p className="font-medium text-sm">{cat.name}</p>
                <p className="text-xs text-muted-foreground">{count > 0 ? `${count} produk` : "Coming Soon"}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card data-testid="card-filter">
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Cari produk..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                data-testid="input-search"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
                <SelectTrigger className="w-[180px]" data-testid="select-industry">
                  <SelectValue placeholder="Semua Industri" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all" data-testid="option-industry-all">Semua Industri</SelectItem>
                  {industries.map((industry) => (
                    <SelectItem key={industry.id} value={industry.id} data-testid={`option-industry-${industry.id}`}>
                      {industry.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedDomain} onValueChange={setSelectedDomain}>
                <SelectTrigger className="w-[160px]" data-testid="select-domain">
                  <SelectValue placeholder="Semua Domain" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all" data-testid="option-domain-all">Semua Domain</SelectItem>
                  {domains.map((domain) => (
                    <SelectItem key={domain.id} value={domain.id} data-testid={`option-domain-${domain.id}`}>
                      {domain.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="flex border rounded-md">
                <Button
                  variant={viewMode === "grid" ? "secondary" : "ghost"}
                  size="icon"
                  onClick={() => setViewMode("grid")}
                  data-testid="button-view-grid"
                >
                  <Grid3X3 className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "secondary" : "ghost"}
                  size="icon"
                  onClick={() => setViewMode("list")}
                  data-testid="button-view-list"
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {activeCategory === "mini-apps" && (
        <Tabs defaultValue="active" className="space-y-4">
          <TabsList>
            <TabsTrigger value="active" data-testid="tab-active">
              Aktif ({activeApps.length})
            </TabsTrigger>
            <TabsTrigger value="coming-soon" data-testid="tab-coming-soon">
              Coming Soon ({comingSoonApps.length})
            </TabsTrigger>
            <TabsTrigger value="by-domain" data-testid="tab-by-domain">
              Per Domain
            </TabsTrigger>
            <TabsTrigger value="by-industry" data-testid="tab-by-industry">
              Per Industri
            </TabsTrigger>
          </TabsList>

          <TabsContent value="active">
            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {activeApps.map((app) => {
                  const industry = industries.find((i) => i.id === app.industryId);
                  const domain = domains.find((d) => d.id === app.domainId);
                  return (
                    <Card key={app.id} className="hover-elevate" data-testid={`card-app-${app.id}`}>
                      <CardHeader className="pb-2">
                        <div className="flex items-start justify-between">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            {getIcon(app.icon)}
                          </div>
                          <Badge variant="secondary" className="text-xs" data-testid={`badge-domain-${app.id}`}>
                            {domain?.name}
                          </Badge>
                        </div>
                        <CardTitle className="text-base mt-2" data-testid={`text-app-name-${app.id}`}>{app.name}</CardTitle>
                        <CardDescription className="text-xs line-clamp-2" data-testid={`text-app-desc-${app.id}`}>
                          {app.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            {getIndustryIcon(industry?.icon || "Shield")}
                            <span data-testid={`text-app-industry-${app.id}`}>{industry?.name}</span>
                          </div>
                          <Link href={app.route}>
                            <Button size="sm" variant="ghost" data-testid={`button-open-${app.id}`}>
                              Buka <ArrowRight className="w-3 h-3 ml-1" />
                            </Button>
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-2">
                {activeApps.map((app) => {
                  const industry = industries.find((i) => i.id === app.industryId);
                  const domain = domains.find((d) => d.id === app.domainId);
                  return (
                    <Card key={app.id} className="hover-elevate" data-testid={`card-app-list-${app.id}`}>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                            {getIcon(app.icon)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium" data-testid={`text-app-name-list-${app.id}`}>{app.name}</p>
                            <p className="text-sm text-muted-foreground truncate">{app.description}</p>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <Badge variant="outline" className="text-xs">{industry?.name}</Badge>
                            <Badge variant="secondary" className="text-xs">{domain?.name}</Badge>
                            <Link href={app.route}>
                              <Button size="sm" data-testid={`button-open-list-${app.id}`}>
                                Buka
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>

          <TabsContent value="coming-soon">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {comingSoonApps.map((app) => {
                const industry = industries.find((i) => i.id === app.industryId);
                const domain = domains.find((d) => d.id === app.domainId);
                return (
                  <Card key={app.id} className="opacity-75" data-testid={`card-app-coming-${app.id}`}>
                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between">
                        <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                          {getIcon(app.icon)}
                        </div>
                        <Badge variant="outline" className="text-xs">
                          <Sparkles className="w-3 h-3 mr-1" /> Coming Soon
                        </Badge>
                      </div>
                      <CardTitle className="text-base mt-2">{app.name}</CardTitle>
                      <CardDescription className="text-xs line-clamp-2">
                        {app.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Badge variant="outline" className="text-xs">{industry?.name}</Badge>
                        <Badge variant="secondary" className="text-xs">{domain?.name}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="by-domain">
            <div className="space-y-6">
              {domains.map((domain) => {
                const domainApps = filteredApps.filter((app) => app.domainId === domain.id);
                if (domainApps.length === 0) return null;
                return (
                  <div key={domain.id}>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        {getDomainIcon(domain.id)}
                      </div>
                      <div>
                        <h3 className="font-semibold" data-testid={`text-domain-title-${domain.id}`}>{domain.name}</h3>
                        <p className="text-xs text-muted-foreground">{domain.description}</p>
                      </div>
                      <Badge variant="secondary" className="ml-auto">{domainApps.length} apps</Badge>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {domainApps.map((app) => {
                        const industry = industries.find((i) => i.id === app.industryId);
                        return (
                          <Link key={app.id} href={app.status === "active" ? app.route : "#"}>
                            <Card className={`hover-elevate cursor-pointer ${app.status !== "active" ? "opacity-60" : ""}`}>
                              <CardContent className="p-3 flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                  {getIcon(app.icon)}
                                </div>
                                <div className="min-w-0">
                                  <p className="font-medium text-sm truncate">{app.name}</p>
                                  <p className="text-xs text-muted-foreground">{industry?.name}</p>
                                </div>
                              </CardContent>
                            </Card>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="by-industry">
            <div className="space-y-6">
              {industries.map((industry) => {
                const industryApps = filteredApps.filter((app) => app.industryId === industry.id);
                if (industryApps.length === 0) return null;
                return (
                  <div key={industry.id}>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        {getIndustryIcon(industry.icon)}
                      </div>
                      <div>
                        <h3 className="font-semibold" data-testid={`text-industry-title-${industry.id}`}>{industry.name}</h3>
                        <p className="text-xs text-muted-foreground">{industry.ministry}</p>
                      </div>
                      <Badge variant="secondary" className="ml-auto">{industryApps.length} apps</Badge>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                      {domains.map((domain) => {
                        const apps = industryApps.filter((app) => app.domainId === domain.id);
                        return (
                          <Card key={domain.id} className={apps.length === 0 ? "opacity-40" : ""}>
                            <CardHeader className="p-3 pb-1">
                              <div className="flex items-center gap-2">
                                {getDomainIcon(domain.id)}
                                <CardTitle className="text-sm">{domain.name}</CardTitle>
                              </div>
                            </CardHeader>
                            <CardContent className="p-3 pt-0">
                              {apps.length > 0 ? (
                                <div className="space-y-1">
                                  {apps.map((app) => (
                                    <Link key={app.id} href={app.status === "active" ? app.route : "#"}>
                                      <div className={`text-xs p-1.5 rounded hover:bg-accent cursor-pointer flex items-center gap-1 ${app.status !== "active" ? "opacity-60" : ""}`}>
                                        {getIcon(app.icon)}
                                        <span className="truncate">{app.name}</span>
                                      </div>
                                    </Link>
                                  ))}
                                </div>
                              ) : (
                                <p className="text-xs text-muted-foreground italic">Belum tersedia</p>
                              )}
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>
      )}

      {activeCategory === "builders" && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-3xl font-bold text-primary">{stats.totalBuilders}</p>
                <p className="text-sm text-muted-foreground">Total Builders</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-3xl font-bold text-violet-600">{stats.clusters}</p>
                <p className="text-sm text-muted-foreground">Klaster</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-3xl font-bold text-emerald-600">{stats.sampleBuilders}</p>
                <p className="text-sm text-muted-foreground">Sample Aktif</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-3xl font-bold text-amber-600">{stats.industries}</p>
                <p className="text-sm text-muted-foreground">Industri Target</p>
              </CardContent>
            </Card>
          </div>

          <h3 className="text-lg font-semibold">12 Klaster Builder (Mega Blueprint)</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {builderClusters.map((cluster) => (
              <Card key={cluster.id} className="hover-elevate" data-testid={`card-cluster-${cluster.id}`}>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <Badge variant="secondary" className="text-xs font-bold">
                      Klaster {cluster.letter}
                    </Badge>
                    <Badge variant="outline" className="text-xs">{cluster.count} builders</Badge>
                  </div>
                  <CardTitle className="text-base mt-2">{cluster.name}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-1">
                    {cluster.domainMapping.map((domain) => {
                      const d = domains.find((dd) => dd.id === domain);
                      return (
                        <Badge key={domain} variant="outline" className="text-xs">
                          {d?.name}
                        </Badge>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <h3 className="text-lg font-semibold mt-8">Sample Builder Products</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredBuilders.map((builder) => {
              const cluster = builderClusters.find((c) => c.id === builder.clusterId);
              return (
                <Card key={builder.id} className="opacity-75" data-testid={`card-builder-${builder.id}`}>
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <div className="w-10 h-10 rounded-lg bg-violet-500/10 flex items-center justify-center">
                        <Hammer className="w-5 h-5 text-violet-600" />
                      </div>
                      <Badge variant="outline" className="text-xs">
                        <Sparkles className="w-3 h-3 mr-1" /> Coming Soon
                      </Badge>
                    </div>
                    <CardTitle className="text-base mt-2">{builder.name}</CardTitle>
                    <CardDescription className="text-xs line-clamp-2">
                      {builder.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Badge variant="secondary" className="text-xs">Klaster {cluster?.letter}</Badge>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {activeCategory !== "mini-apps" && activeCategory !== "builders" && (
        <Card className="py-12">
          <CardContent className="text-center">
            <Sparkles className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Coming Soon</h3>
            <p className="text-muted-foreground">
              Kategori {productCategories.find((c) => c.id === activeCategory)?.name} sedang dalam pengembangan.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
