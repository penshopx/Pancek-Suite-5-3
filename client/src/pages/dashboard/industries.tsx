import { useState } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Search,
  ArrowRight,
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
  Scale,
  FileCheck,
  Award,
  Briefcase,
  Settings,
  Sparkles,
  Grid3X3,
  Hammer,
} from "lucide-react";
import { 
  industries, 
  domains, 
  miniAppInstances, 
  builderProducts,
  builderClusters,
} from "@shared/schema";

const iconMap: Record<string, any> = {
  Shield, Building2, Zap, Heart, Store, Landmark,
  GraduationCap, Plane, Leaf, Truck, Wifi, Factory,
  TreePine, Users, Coins, ShoppingCart,
};

const domainIcons: Record<string, any> = {
  legalitas: Scale,
  perijinan: FileCheck,
  sertifikasi: Award,
  tender: Briefcase,
  operasional: Settings,
};

function getIcon(iconName: string) {
  return iconMap[iconName] || Shield;
}

export default function IndustriesPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredIndustries = industries.filter((industry) =>
    industry.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    industry.ministry.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalBuilders = builderClusters.reduce((acc, c) => acc + c.count, 0);

  const stats = {
    totalIndustries: industries.length,
    withApps: industries.filter(i => 
      miniAppInstances.some(a => a.industryId === i.id && a.status === "active")
    ).length,
    totalApps: miniAppInstances.length,
    totalBuilders: totalBuilders,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" data-testid="text-industries-title">Jelajahi Industri</h1>
        <p className="text-muted-foreground" data-testid="text-industries-subtitle">
          Temukan mini apps untuk industri dan profesi Anda
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-primary">{stats.totalIndustries}</p>
            <p className="text-sm text-muted-foreground">Total Industri</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-emerald-600">{stats.withApps}</p>
            <p className="text-sm text-muted-foreground">Sudah Tersedia</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-blue-600">{stats.totalApps}</p>
            <p className="text-sm text-muted-foreground">Mini Apps</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-violet-600">{stats.totalBuilders}</p>
            <p className="text-sm text-muted-foreground">Builders</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Cari industri atau kementerian..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              data-testid="input-search-industry"
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredIndustries.map((industry) => {
          const Icon = getIcon(industry.icon);
          const industryApps = miniAppInstances.filter(a => a.industryId === industry.id);
          const activeApps = industryApps.filter(a => a.status === "active");
          const hasApps = activeApps.length > 0;

          const industryBuilders = builderProducts.filter(b => 
            b.industryIds === "all" || 
            (Array.isArray(b.industryIds) && b.industryIds.includes(industry.id))
          );

          return (
            <Card 
              key={industry.id} 
              className={`hover-elevate ${!hasApps ? "opacity-70" : ""}`}
              data-testid={`card-industry-${industry.id}`}
            >
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  {hasApps ? (
                    <Badge variant="default" className="bg-emerald-500">Tersedia</Badge>
                  ) : (
                    <Badge variant="outline">Coming Soon</Badge>
                  )}
                </div>
                <CardTitle className="text-lg mt-3">{industry.name}</CardTitle>
                <CardDescription className="text-xs">{industry.ministry}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Grid3X3 className="w-4 h-4" />
                      <span>Mini Apps</span>
                    </div>
                    <span className="font-medium">{activeApps.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Hammer className="w-4 h-4" />
                      <span>Builders</span>
                    </div>
                    <span className="font-medium">{industryBuilders.length}+</span>
                  </div>

                  {hasApps && (
                    <div className="pt-2 border-t">
                      <p className="text-xs text-muted-foreground mb-2">Domain tersedia:</p>
                      <div className="flex flex-wrap gap-1">
                        {domains.map((domain) => {
                          const domainApps = activeApps.filter(a => a.domainId === domain.id);
                          if (domainApps.length === 0) return null;
                          const DomainIcon = domainIcons[domain.id];
                          return (
                            <Badge key={domain.id} variant="secondary" className="text-xs">
                              <DomainIcon className="w-3 h-3 mr-1" />
                              {domain.name} ({domainApps.length})
                            </Badge>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <Link href={`/dashboard/catalog?industry=${industry.id}`}>
                    <Button 
                      className="w-full mt-2" 
                      variant={hasApps ? "default" : "outline"}
                      size="sm"
                      data-testid={`button-explore-${industry.id}`}
                    >
                      {hasApps ? "Lihat Apps" : "Coming Soon"}
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredIndustries.length === 0 && (
        <Card className="py-12">
          <CardContent className="text-center">
            <Sparkles className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Tidak Ditemukan</h3>
            <p className="text-muted-foreground">
              Tidak ada industri yang cocok dengan pencarian "{searchTerm}"
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
