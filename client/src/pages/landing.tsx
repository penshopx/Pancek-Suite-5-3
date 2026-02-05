import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/theme-toggle";
import { Link } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { ChatbotWidget } from "@/components/chatbot-widget";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogIn, LogOut } from "lucide-react";
import {
  Sparkles,
  Search,
  ArrowRight,
  ChevronRight,
  Building2,
  Scale,
  FileCheck,
  Award,
  Briefcase,
  Settings,
  Shield,
  Zap,
  Heart,
  Store,
  Landmark,
  GraduationCap,
  Wrench,
  Factory,
  BarChart3,
  Megaphone,
  Hammer,
  MessageSquare,
  BookOpen,
  Grid3X3,
  Target,
  Check,
  Users,
} from "lucide-react";
import { domains, industries, productCategories, businessPhases, miniAppInstances, builderClusters } from "@shared/schema";

const domainIcons: Record<string, any> = {
  legalitas: Scale,
  perijinan: FileCheck,
  sertifikasi: Award,
  tender: Briefcase,
  operasional: Settings,
};

const industryIcons: Record<string, any> = {
  Shield, Building2, Zap, Heart, Store, Landmark, GraduationCap, Wrench, Factory
};

const categoryIcons: Record<string, any> = {
  Sparkles, Hammer, GraduationCap, MessageSquare, BarChart3: BarChart3, BookOpen
};

const phaseIcons: Record<string, any> = {
  Wrench, Settings, Factory, BarChart3, Megaphone
};

const totalBuilders = builderClusters.reduce((acc, c) => acc + c.count, 0);

export default function LandingPage() {
  const { user, isLoading, isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 glass border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg">Mini Apps Platform</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#domains" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-domains">
              Domain
            </a>
            <a href="#industries" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-industries">
              Industri
            </a>
            <a href="#products" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-products">
              Produk
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            {isLoading ? (
              <div className="h-9 w-20 bg-muted animate-pulse rounded-md" />
            ) : isAuthenticated && user ? (
              <div className="flex items-center gap-2">
                <Link href="/dashboard">
                  <Button variant="ghost" size="sm" data-testid="button-dashboard">
                    Dashboard
                  </Button>
                </Link>
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user.profileImageUrl || undefined} alt={user.firstName || "User"} />
                  <AvatarFallback>{user.firstName?.[0] || user.email?.[0] || "U"}</AvatarFallback>
                </Avatar>
                <Button variant="ghost" size="icon" onClick={() => logout()} data-testid="button-logout">
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <a href="/api/login">
                  <Button variant="ghost" size="sm" data-testid="button-login">
                    <LogIn className="h-4 w-4 mr-2" />
                    Masuk
                  </Button>
                </a>
                <Link href="/dashboard">
                  <Button data-testid="button-dashboard">
                    Jelajahi Platform
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-violet-500/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl opacity-30" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6" data-testid="badge-hero">
              <Target className="w-3 h-3 mr-1" />
              5 Domain × 50 Industri × 6 Kategori Produk
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              <span className="gradient-text">Mini Apps</span>{" "}
              <span className="text-foreground">untuk Setiap Profesi & Industri</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Platform digital dengan <span className="font-semibold text-foreground">1,500+ produk potensial</span> untuk 
              memecahkan masalah spesifik pada fase teknis, operasional, dan produksi di berbagai industri Indonesia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Link href="/dashboard/catalog">
                <Button size="lg" className="w-full sm:w-auto" data-testid="button-hero-explore">
                  <Search className="w-4 h-4 mr-2" />
                  Cari Mini Apps
                </Button>
              </Link>
              <Link href="/dashboard/industries">
                <Button size="lg" variant="outline" className="w-full sm:w-auto" data-testid="button-hero-industries">
                  Jelajahi Industri
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Grid3X3 className="w-4 h-4 text-primary" />
                <span><strong className="text-foreground">{miniAppInstances.length}</strong> Mini Apps</span>
              </div>
              <div className="flex items-center gap-2">
                <Hammer className="w-4 h-4 text-violet-500" />
                <span><strong className="text-foreground">{totalBuilders}</strong> Builders</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-blue-500" />
                <span><strong className="text-foreground">{industries.length}</strong> Industri</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 border-y bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-xl font-semibold mb-2">Orientasi Pemecahan Masalah</h2>
            <p className="text-muted-foreground">Mini Apps untuk setiap fase bisnis Anda</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
            {businessPhases.map((phase) => {
              const Icon = phaseIcons[phase.icon] || Wrench;
              return (
                <Card key={phase.id} className="text-center hover-elevate" data-testid={`card-phase-${phase.id}`}>
                  <CardContent className="p-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-2">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <p className="font-medium text-sm">{phase.name}</p>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{phase.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section id="domains" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              5 Domain Utama
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Setiap industri memiliki kebutuhan di 5 domain ini
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {domains.map((domain) => {
              const Icon = domainIcons[domain.id] || Settings;
              const appsCount = miniAppInstances.filter(a => a.domainId === domain.id).length;
              return (
                <Card key={domain.id} className="hover-elevate" data-testid={`card-domain-${domain.id}`}>
                  <CardHeader className="pb-2 text-center">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{domain.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <CardDescription className="text-sm mb-3">{domain.description}</CardDescription>
                    <Badge variant="secondary">{appsCount} apps</Badge>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section id="industries" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              50 Industri Target
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Mini Apps mandiri untuk pemecahan masalah spesifik di setiap industri
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4 mb-8">
            {industries.slice(0, 20).map((industry) => {
              const Icon = industryIcons[industry.icon] || Shield;
              const hasApps = miniAppInstances.some(a => a.industryId === industry.id && a.status === "active");
              return (
                <Link key={industry.id} href={`/dashboard/catalog?industry=${industry.id}`}>
                  <Card className={`hover-elevate cursor-pointer ${!hasApps ? "opacity-60" : ""}`} data-testid={`card-industry-${industry.id}`}>
                    <CardContent className="p-4 text-center">
                      <Icon className="w-6 h-6 mx-auto mb-2 text-primary" />
                      <p className="font-medium text-sm">{industry.name}</p>
                      <p className="text-xs text-muted-foreground mt-1">{industry.ministry}</p>
                      {hasApps && <Badge variant="secondary" className="mt-2 text-xs">Tersedia</Badge>}
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
          <div className="text-center">
            <Link href="/dashboard/industries">
              <Button variant="outline" data-testid="button-all-industries">
                Lihat Semua {industries.length} Industri
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section id="products" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              6 Kategori Produk Digital
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Berbagai jenis produk untuk berbagai kebutuhan
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {productCategories.map((cat) => {
              const Icon = categoryIcons[cat.icon] || Sparkles;
              const count = cat.id === "mini-apps" ? miniAppInstances.length : 
                           cat.id === "builders" ? totalBuilders : 0;
              return (
                <Link key={cat.id} href="/dashboard/catalog">
                  <Card className={`hover-elevate cursor-pointer text-center ${count === 0 ? "opacity-60" : ""}`} data-testid={`card-product-${cat.id}`}>
                    <CardContent className="p-4">
                      <div className={`w-12 h-12 rounded-xl ${cat.color}/10 flex items-center justify-center mx-auto mb-3`}>
                        <Icon className={`w-6 h-6 ${cat.color.replace("bg-", "text-")}`} />
                      </div>
                      <p className="font-medium">{cat.name}</p>
                      <p className="text-sm text-muted-foreground mt-1">{count > 0 ? `${count} produk` : "Coming Soon"}</p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">Sample Implementasi</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Industri Manajemen ISO
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Contoh mini apps untuk industri Manajemen ISO (SMAP & PANCEK)
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="hover-elevate">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <Badge>SMAP</Badge>
                    <CardTitle className="text-lg mt-1">Sertifikasi ISO 37001</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {["Risk Register", "COI Declaration", "Gratifikasi Log", "Third Party DD", "Evidence Vault"].map((app) => (
                    <li key={app} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-emerald-500" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card className="hover-elevate">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                    <Settings className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <Badge variant="secondary">PANCEK</Badge>
                    <CardTitle className="text-lg mt-1">Operasional Kepatuhan</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {["Pre-Decision Checklist", "RACI Tracker", "Ethical Simulator", "Policy Acknowledgement", "PANCEK Scorecard"].map((app) => (
                    <li key={app} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-emerald-500" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
          <div className="text-center mt-8">
            <Link href="/dashboard">
              <Button data-testid="button-try-sample">
                Coba Sample Apps
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Temukan Mini Apps untuk Industri Anda
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Platform rujukan untuk profesi, usaha, dan industri Indonesia dalam menemukan 
              solusi digital yang tepat untuk memecahkan masalah spesifik.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/dashboard/catalog">
                <Button size="lg" data-testid="button-cta-catalog">
                  <Search className="w-4 h-4 mr-2" />
                  Jelajahi Katalog
                </Button>
              </Link>
              <Link href="/dashboard/industries">
                <Button size="lg" variant="outline" data-testid="button-cta-industries">
                  <Building2 className="w-4 h-4 mr-2" />
                  Pilih Industri Anda
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 border-t">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="text-sm font-medium">Mini Apps Platform</span>
            </div>
            <p className="text-sm text-muted-foreground">
              2024 Mini Apps Platform. Solusi digital untuk Indonesia.
            </p>
          </div>
        </div>
      </footer>

      {/* Chatbot Widget */}
      <ChatbotWidget 
        title="Asisten Platform"
        placeholder="Tanya tentang fitur, produk..."
        position="bottom-right"
      />
    </div>
  );
}
