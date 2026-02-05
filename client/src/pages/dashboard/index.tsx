import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  Shield,
  AlertTriangle,
  FileCheck,
  Gift,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Clock,
  Users,
  Grid3X3,
  Building2,
  Scale,
  Award,
  Briefcase,
  Settings,
  Sparkles,
  Hammer,
  GraduationCap,
  MessageSquare,
  BarChart2,
  BookOpen,
} from "lucide-react";
import type { DashboardStats, Risk, COI, PANCEKScore } from "@shared/schema";
import { domains, industries, miniAppInstances, productCategories, builderClusters, builderProducts } from "@shared/schema";

const pancekDimensions = [
  { name: "Pencegahan", key: "pencegahan", color: "bg-blue-500" },
  { name: "Akuntabilitas", key: "akuntabilitas", color: "bg-emerald-500" },
  { name: "Nilai Etika", key: "nilaiEtika", color: "bg-amber-500" },
  { name: "Kepatuhan", key: "kepatuhan", color: "bg-violet-500" },
  { name: "Keberlanjutan", key: "keberlanjutan", color: "bg-cyan-500" },
  { name: "Komunikasi", key: "komunikasi", color: "bg-pink-500" },
];

const domainIcons: Record<string, any> = {
  legalitas: Scale,
  perijinan: FileCheck,
  sertifikasi: Award,
  tender: Briefcase,
  operasional: Settings,
};

function getStatusBadge(status: string) {
  switch (status) {
    case "approved":
      return <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"><CheckCircle2 className="w-3 h-3 mr-1" /> Disetujui</Badge>;
    case "pending":
      return <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 dark:text-amber-400"><Clock className="w-3 h-3 mr-1" /> Pending</Badge>;
    case "flagged":
      return <Badge variant="secondary" className="bg-red-500/10 text-red-600 dark:text-red-400"><AlertTriangle className="w-3 h-3 mr-1" /> Flagged</Badge>;
    case "new":
    case "open":
      return <Badge variant="secondary" className="bg-blue-500/10 text-blue-600 dark:text-blue-400"><TrendingUp className="w-3 h-3 mr-1" /> Baru</Badge>;
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
}

function StatsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {[1, 2, 3, 4].map((i) => (
        <Card key={i}>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-8 w-12" />
                <Skeleton className="h-3 w-24" />
              </div>
              <Skeleton className="w-10 h-10 rounded-lg" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function DashboardHome() {
  const { data: stats, isLoading: statsLoading } = useQuery<DashboardStats>({
    queryKey: ["/api/dashboard/stats"],
  });

  const { data: risks } = useQuery<Risk[]>({
    queryKey: ["/api/risks"],
  });

  const { data: cois } = useQuery<COI[]>({
    queryKey: ["/api/cois"],
  });

  const { data: pancekScores } = useQuery<PANCEKScore[]>({
    queryKey: ["/api/pancek-scores"],
  });

  const latestScore = pancekScores?.[0];

  const totalBuilderCount = builderClusters.reduce((acc, c) => acc + c.count, 0);
  
  const platformStats = {
    totalApps: miniAppInstances.length,
    activeApps: miniAppInstances.filter((a) => a.status === "active").length,
    totalBuilders: totalBuilderCount,
    industries: industries.length,
    domains: domains.length,
    productCategories: productCategories.length,
    potentialProducts: 5 * 50 * 6, // domains × industries × product types
  };

  const currentIndustry = industries.find((i) => i.id === "manajemen-iso");
  const industryApps = miniAppInstances.filter((a) => a.industryId === "manajemen-iso" && a.status === "active");

  const statsData = [
    {
      title: "Total Produk",
      value: platformStats.totalApps + platformStats.totalBuilders,
      change: `${platformStats.potentialProducts}+ potensial`,
      icon: Sparkles,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Mini Apps",
      value: platformStats.totalApps,
      change: `${platformStats.activeApps} aktif`,
      icon: Grid3X3,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Builders",
      value: platformStats.totalBuilders,
      change: "12 klaster",
      icon: Hammer,
      color: "text-violet-500",
      bgColor: "bg-violet-500/10",
    },
    {
      title: "Industri Target",
      value: platformStats.industries,
      change: "Dari 50 target",
      icon: Building2,
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
    },
  ];

  const recentActivities = [
    ...(risks?.slice(0, 2).map(r => ({
      type: "risk",
      title: "Risiko: " + r.name,
      description: r.description,
      time: r.createdAt,
      status: r.status,
    })) || []),
    ...(cois?.slice(0, 2).map(c => ({
      type: "coi",
      title: "COI: " + c.declarantName,
      description: c.conflictNature,
      time: c.createdAt,
      status: c.status,
    })) || []),
  ].slice(0, 4);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" data-testid="text-dashboard-title">Dashboard</h1>
          <p className="text-muted-foreground">Platform Mini Apps untuk 5 Domain x 50 Industri</p>
        </div>
        <Link href="/dashboard/catalog">
          <Button data-testid="button-explore-catalog">
            <Grid3X3 className="w-4 h-4 mr-2" /> Jelajahi Katalog
          </Button>
        </Link>
      </div>

      {statsLoading ? (
        <StatsSkeleton />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statsData.map((stat, index) => (
            <Card key={index} data-testid={`card-stat-${index}`}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-3xl font-bold mt-1">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
                  </div>
                  <div className={`w-10 h-10 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Card data-testid="card-product-categories">
        <CardHeader className="pb-2">
          <CardTitle>Ekosistem Produk Digital</CardTitle>
          <CardDescription>6 kategori produk × 5 domain × 50 industri</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {productCategories.map((cat) => {
              const iconMap: Record<string, any> = {
                Sparkles, Hammer, GraduationCap, MessageSquare, BarChart2, BookOpen
              };
              const CatIcon = iconMap[cat.icon] || Sparkles;
              const count = cat.id === "mini-apps" ? platformStats.totalApps : 
                           cat.id === "builders" ? platformStats.totalBuilders : 0;
              return (
                <Link key={cat.id} href="/dashboard/catalog">
                  <Card className={`hover-elevate cursor-pointer ${count > 0 ? "" : "opacity-60"}`} data-testid={`card-category-${cat.id}`}>
                    <CardContent className="p-4 text-center">
                      <div className={`w-10 h-10 rounded-lg ${cat.color}/10 flex items-center justify-center mx-auto mb-2`}>
                        <CatIcon className={`w-5 h-5 ${cat.color.replace("bg-", "text-")}`} />
                      </div>
                      <p className="font-medium text-sm">{cat.name}</p>
                      <p className="text-xs text-muted-foreground mt-1">{count > 0 ? `${count} produk` : "Soon"}</p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card data-testid="card-domain-matrix">
        <CardHeader className="pb-2">
          <CardTitle>Matriks Domain</CardTitle>
          <CardDescription>5 Domain utama untuk setiap industri</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {domains.map((domain) => {
              const DomainIcon = domainIcons[domain.id] || Settings;
              const domainApps = miniAppInstances.filter((a) => a.domainId === domain.id);
              const activeCount = domainApps.filter((a) => a.status === "active").length;
              return (
                <Card key={domain.id} className={`hover-elevate cursor-pointer ${activeCount > 0 ? "" : "opacity-60"}`} data-testid={`card-domain-${domain.id}`}>
                  <CardContent className="p-4 text-center">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-2">
                      <DomainIcon className="w-5 h-5 text-primary" />
                    </div>
                    <p className="font-medium text-sm">{domain.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">{activeCount} apps</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2" data-testid="card-pancek-score">
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
            <div>
              <CardTitle>PANCEK Scorecard</CardTitle>
              <CardDescription>Maturity level (Sample: Manajemen ISO)</CardDescription>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-primary">{latestScore?.overallScore || stats?.pancekScore || 0}</p>
              <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 capitalize">
                {latestScore?.maturityLevel || stats?.maturityLevel || "initial"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {latestScore ? (
              pancekDimensions.map((dimension, index) => {
                const value = latestScore[dimension.key as keyof PANCEKScore] as number;
                return (
                  <div key={index} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span>{dimension.name}</span>
                      <span className="font-medium">{value}%</span>
                    </div>
                    <Progress value={value} className="h-2" />
                  </div>
                );
              })
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <p>Belum ada assessment PANCEK.</p>
                <Link href="/dashboard/scorecard">
                  <span className="text-primary hover:underline cursor-pointer">Buat assessment pertama</span>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        <Card data-testid="card-recent-activity">
          <CardHeader className="pb-2">
            <CardTitle>Aktivitas Terbaru</CardTitle>
            <CardDescription>Update terkini dari sistem</CardDescription>
          </CardHeader>
          <CardContent>
            {recentActivities.length > 0 ? (
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3 pb-3 border-b last:border-0 last:pb-0">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{activity.title}</p>
                      <p className="text-xs text-muted-foreground truncate">{activity.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                    </div>
                    {getStatusBadge(activity.status)}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center py-4 text-muted-foreground text-sm">Belum ada aktivitas</p>
            )}
          </CardContent>
        </Card>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Mini Apps Tersedia - {currentIndustry?.name}</h2>
          <Link href="/dashboard/catalog">
            <Button variant="ghost" size="sm" data-testid="link-view-all">
              Lihat Semua <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {industryApps.slice(0, 8).map((app) => {
            const domain = domains.find((d) => d.id === app.domainId);
            return (
              <Link key={app.id} href={app.route}>
                <Card className="hover-elevate cursor-pointer h-full" data-testid={`card-app-${app.id}`}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Shield className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{app.name}</p>
                        <Badge variant="outline" className="text-xs mt-1">{domain?.name}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
