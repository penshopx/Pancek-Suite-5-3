import { useState } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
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
  Grid3X3,
  Hammer,
  MessageSquare,
  BookOpen,
  BarChart2,
  Sparkles,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { 
  domains, 
  industries, 
  miniAppInstances,
  productCategories,
  builderClusters,
  builderProducts,
  businessPhases,
} from "@shared/schema";

const domainIcons: Record<string, any> = {
  legalitas: Scale,
  perijinan: FileCheck,
  sertifikasi: Award,
  tender: Briefcase,
  operasional: Settings,
};

const industryIcons: Record<string, any> = {
  Shield, Building2, Zap, Heart, Store, Landmark, GraduationCap
};

const categoryIcons: Record<string, any> = {
  Sparkles, Hammer, GraduationCap, MessageSquare, BarChart2, BookOpen
};

export default function MatrixPage() {
  const [selectedIndustry, setSelectedIndustry] = useState<string>("all");
  const [selectedDomain, setSelectedDomain] = useState<string>("all");

  const totalBuilders = builderClusters.reduce((acc, c) => acc + c.count, 0);
  const potentialProducts = 5 * 50 * 6;

  const stats = {
    domains: domains.length,
    industries: industries.length,
    productTypes: productCategories.length,
    miniApps: miniAppInstances.length,
    builders: totalBuilders,
    potential: potentialProducts,
  };

  const matrixData = industries.map(industry => {
    const row: Record<string, number | typeof industry> = {};
    domains.forEach(domain => {
      const apps = miniAppInstances.filter(
        a => a.industryId === industry.id && a.domainId === domain.id && a.status === "active"
      );
      row[domain.id] = apps.length;
    });
    return { industry, domainCounts: row };
  });

  const filteredMatrix = matrixData.filter(row => {
    if (selectedIndustry !== "all" && row.industry.id !== selectedIndustry) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" data-testid="text-matrix-title">Matriks Produk</h1>
        <p className="text-muted-foreground" data-testid="text-matrix-subtitle">
          Peta lengkap produk digital: 5 Domain × 50 Industri × 6 Kategori = {potentialProducts.toLocaleString()}+ produk potensial
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <Card className="text-center">
          <CardContent className="p-4">
            <p className="text-3xl font-bold text-primary">{stats.domains}</p>
            <p className="text-sm text-muted-foreground">Domain</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="p-4">
            <p className="text-3xl font-bold text-blue-600">{stats.industries}</p>
            <p className="text-sm text-muted-foreground">Industri</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="p-4">
            <p className="text-3xl font-bold text-violet-600">{stats.productTypes}</p>
            <p className="text-sm text-muted-foreground">Kategori Produk</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="p-4">
            <p className="text-3xl font-bold text-emerald-600">{stats.miniApps}</p>
            <p className="text-sm text-muted-foreground">Mini Apps</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="p-4">
            <p className="text-3xl font-bold text-amber-600">{stats.builders}</p>
            <p className="text-sm text-muted-foreground">Builders</p>
          </CardContent>
        </Card>
        <Card className="text-center bg-primary/5">
          <CardContent className="p-4">
            <p className="text-3xl font-bold text-primary">{stats.potential.toLocaleString()}+</p>
            <p className="text-sm text-muted-foreground">Potensial</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="domain-industry" className="space-y-4">
        <TabsList>
          <TabsTrigger value="domain-industry" data-testid="tab-domain-industry">
            Domain × Industri
          </TabsTrigger>
          <TabsTrigger value="categories" data-testid="tab-categories">
            Kategori Produk
          </TabsTrigger>
          <TabsTrigger value="phases" data-testid="tab-phases">
            Fase Bisnis
          </TabsTrigger>
        </TabsList>

        <TabsContent value="domain-industry">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <CardTitle>Matriks Domain × Industri</CardTitle>
                <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
                  <SelectTrigger className="w-[200px]" data-testid="select-filter-industry">
                    <SelectValue placeholder="Semua Industri" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Industri</SelectItem>
                    {industries.map((ind) => (
                      <SelectItem key={ind.id} value={ind.id}>{ind.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="p-2 text-left font-medium">Industri</th>
                      {domains.map(domain => {
                        const Icon = domainIcons[domain.id];
                        return (
                          <th key={domain.id} className="p-2 text-center font-medium">
                            <div className="flex flex-col items-center gap-1">
                              <Icon className="w-4 h-4 text-primary" />
                              <span className="text-xs">{domain.name}</span>
                            </div>
                          </th>
                        );
                      })}
                      <th className="p-2 text-center font-medium">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMatrix.slice(0, 20).map((row) => {
                      const total = domains.reduce((acc, d) => acc + ((row.domainCounts[d.id] as number) || 0), 0);
                      return (
                        <tr key={row.industry.id} className="border-b hover:bg-muted/50">
                          <td className="p-2">
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{row.industry.name}</span>
                              {total > 0 && (
                                <Badge variant="secondary" className="text-xs">Aktif</Badge>
                              )}
                            </div>
                          </td>
                          {domains.map(domain => {
                            const count = (row.domainCounts[domain.id] as number) || 0;
                            return (
                              <td key={domain.id} className="p-2 text-center">
                                {count > 0 ? (
                                  <Badge className="bg-emerald-500">{count}</Badge>
                                ) : (
                                  <span className="text-muted-foreground">-</span>
                                )}
                              </td>
                            );
                          })}
                          <td className="p-2 text-center">
                            <span className="font-medium">{total}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              {filteredMatrix.length > 20 && (
                <p className="text-sm text-muted-foreground text-center mt-4">
                  Menampilkan 20 dari {filteredMatrix.length} industri
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {productCategories.map(cat => {
              const Icon = categoryIcons[cat.icon] || Sparkles;
              const count = cat.id === "mini-apps" ? stats.miniApps :
                           cat.id === "builders" ? stats.builders : 0;
              const isAvailable = count > 0;
              
              return (
                <Card key={cat.id} className={`hover-elevate ${!isAvailable ? "opacity-60" : ""}`}>
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <div className={`w-12 h-12 rounded-xl ${cat.color}/10 flex items-center justify-center`}>
                        <Icon className={`w-6 h-6 ${cat.color.replace("bg-", "text-")}`} />
                      </div>
                      {isAvailable ? (
                        <Badge className="bg-emerald-500">{count} produk</Badge>
                      ) : (
                        <Badge variant="outline">Coming Soon</Badge>
                      )}
                    </div>
                    <CardTitle className="text-lg mt-2">{cat.name}</CardTitle>
                    <CardDescription>{cat.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm text-muted-foreground mb-3">
                      Tersedia untuk: <span className="font-medium text-foreground">{stats.industries} industri</span>
                    </div>
                    <Link href="/dashboard/catalog">
                      <Button size="sm" variant={isAvailable ? "default" : "outline"} className="w-full">
                        {isAvailable ? "Lihat Produk" : "Segera Hadir"}
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="phases">
          <Card>
            <CardHeader>
              <CardTitle>Orientasi Mini Apps per Fase Bisnis</CardTitle>
              <CardDescription>
                Mini Apps dirancang untuk memecahkan masalah pada setiap fase bisnis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {businessPhases.map(phase => (
                  <Card key={phase.id} className="text-center">
                    <CardContent className="p-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                        <Settings className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="font-semibold mb-1">{phase.name}</h3>
                      <p className="text-xs text-muted-foreground">{phase.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                <h4 className="font-medium mb-2">Tujuan Mini Apps:</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {[
                    "Menyelesaikan problem spesifik",
                    "Akselerasi proses kerja",
                    "Memudahkan pekerjaan kompleks",
                    "Mempercepat hasil",
                    "Meningkatkan efisiensi",
                    "Meningkatkan produktivitas",
                  ].map((goal, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>{goal}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
