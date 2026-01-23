import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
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
  XCircle,
  Users,
} from "lucide-react";
import type { DashboardStats, Risk, COI, PANCEKScore } from "@shared/schema";

const pancekDimensions = [
  { name: "Pencegahan", key: "pencegahan", color: "bg-blue-500" },
  { name: "Akuntabilitas", key: "akuntabilitas", color: "bg-emerald-500" },
  { name: "Nilai Etika", key: "nilaiEtika", color: "bg-amber-500" },
  { name: "Kepatuhan", key: "kepatuhan", color: "bg-violet-500" },
  { name: "Keberlanjutan", key: "keberlanjutan", color: "bg-cyan-500" },
  { name: "Komunikasi", key: "komunikasi", color: "bg-pink-500" },
];

const quickLinks = [
  {
    title: "Tambah Risiko Baru",
    description: "Identifikasi dan catat risiko penyuapan",
    href: "/dashboard/risk-register",
    icon: Shield,
  },
  {
    title: "Deklarasi COI",
    description: "Laporkan benturan kepentingan",
    href: "/dashboard/coi",
    icon: FileCheck,
  },
  {
    title: "Pre-Decision Check",
    description: "Lakukan pengecekan sebelum keputusan",
    href: "/dashboard/pre-decision",
    icon: CheckCircle2,
  },
  {
    title: "Screening Vendor",
    description: "Due diligence pihak ketiga",
    href: "/dashboard/third-party",
    icon: Users,
  },
];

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

  const statsData = [
    {
      title: "Total Risiko",
      value: stats?.totalRisks || 0,
      change: `${stats?.highRisks || 0} risiko tinggi`,
      icon: Shield,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Risiko Tinggi",
      value: stats?.highRisks || 0,
      change: "Perlu mitigasi",
      icon: AlertTriangle,
      color: "text-amber-500",
      bgColor: "bg-amber-500/10",
    },
    {
      title: "COI Pending",
      value: stats?.pendingCOI || 0,
      change: "Menunggu approval",
      icon: FileCheck,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Third Party Flagged",
      value: stats?.thirdPartyFlagged || 0,
      change: "Perlu review",
      icon: Users,
      color: "text-red-500",
      bgColor: "bg-red-500/10",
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
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold" data-testid="text-dashboard-title">Dashboard</h1>
        <p className="text-muted-foreground">Ringkasan kepatuhan SMAP & PANCEK perusahaan Anda</p>
      </div>

      {/* Stats Grid */}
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* PANCEK Scorecard */}
        <Card className="lg:col-span-2" data-testid="card-pancek-score">
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
            <div>
              <CardTitle>PANCEK Scorecard</CardTitle>
              <CardDescription>Maturity level perusahaan Anda</CardDescription>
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

        {/* Recent Activity */}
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

      {/* Quick Links */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Aksi Cepat</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickLinks.map((link, index) => (
            <Link key={index} href={link.href}>
              <Card className="hover-elevate cursor-pointer h-full transition-all duration-200" data-testid={`card-quick-link-${index}`}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <link.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{link.title}</p>
                      <p className="text-xs text-muted-foreground truncate">{link.description}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
