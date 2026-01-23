import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/theme-toggle";
import { Link } from "wouter";
import {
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
  Check,
  ArrowRight,
  Zap,
  Award,
  FileText,
  ChevronRight,
} from "lucide-react";

const smapApps = [
  {
    icon: Shield,
    title: "Risk Register SMAP",
    description: "Identifikasi dan kelola risiko penyuapan dengan scoring otomatis berdasarkan likelihood dan impact",
  },
  {
    icon: FileCheck,
    title: "COI Declaration",
    description: "Deklarasi benturan kepentingan digital dengan tracking approval untuk transparansi maksimal",
  },
  {
    icon: Gift,
    title: "Gratifikasi Log",
    description: "Pencatatan penerimaan/pemberian hadiah dengan threshold otomatis dan alur persetujuan",
  },
  {
    icon: Users,
    title: "Third Party Due Diligence",
    description: "Screening vendor dan mitra dengan skor risiko multi-dimensi dan flag otomatis",
  },
  {
    icon: FolderLock,
    title: "SMAP Evidence Vault",
    description: "Penyimpanan bukti SMAP terstruktur dengan tagging per klausul ISO 37001",
  },
];

const pancekApps = [
  {
    letter: "P",
    title: "Pencegahan",
    subtitle: "Pre-Decision Checklist",
    description: "Stop & Check 60 detik sebelum keputusan berisiko dengan 5 pertanyaan kunci",
    icon: CheckSquare,
  },
  {
    letter: "A",
    title: "Akuntabilitas",
    subtitle: "RACI Tracker",
    description: "Pemetaan tanggung jawab per tugas dengan matriks RACI yang jelas",
    icon: LayoutGrid,
  },
  {
    letter: "N",
    title: "Nilai Etika",
    subtitle: "Ethical Simulator",
    description: "Simulasi skenario dilema etika dengan feedback langsung untuk pembelajaran",
    icon: Brain,
  },
  {
    letter: "C",
    title: "Kepatuhan",
    subtitle: "Policy Acknowledgement",
    description: "Bukti pembacaan dan pemahaman kebijakan dengan tanda tangan digital",
    icon: FileSignature,
  },
  {
    letter: "K",
    title: "Keberlanjutan",
    subtitle: "PANCEK Scorecard",
    description: "Assessment maturity level 6 dimensi PANCEK dengan perhitungan otomatis",
    icon: BarChart3,
  },
];

const benefits = [
  {
    icon: Award,
    title: "Siap Sertifikasi SBU",
    description: "Persiapkan perusahaan Anda untuk memenuhi persyaratan Sertifikasi Badan Usaha",
  },
  {
    icon: FileText,
    title: "Kesiapan Tender",
    description: "Tingkatkan peluang menang tender dengan dokumentasi SMAP yang lengkap",
  },
  {
    icon: Zap,
    title: "Uji Kompetensi",
    description: "Dokumentasi terstruktur untuk memenuhi standar uji kompetensi profesional",
  },
];

const pricingPlans = [
  {
    name: "Starter",
    description: "Untuk tim kecil yang baru memulai SMAP & PANCEK",
    price: "Gratis",
    period: "selamanya",
    features: [
      "4 Mini Apps dasar",
      "Risk Register (max 10 risiko)",
      "Pre-Decision Checklist",
      "1 pengguna",
      "Export PDF",
      "Dashboard dasar",
    ],
    cta: "Mulai Gratis",
    popular: false,
  },
  {
    name: "Professional",
    description: "Untuk perusahaan yang serius menerapkan SMAP & PANCEK",
    price: "Rp 499.000",
    period: "/bulan",
    features: [
      "Semua 10 Mini Apps",
      "5 SMAP Apps unlimited",
      "5 PANCEK Apps unlimited",
      "PANCEK Scorecard & Maturity",
      "Ethical Simulator",
      "10 pengguna",
      "Export PDF & Excel",
      "Gap Analysis Report",
      "Priority Support",
    ],
    cta: "Coba 14 Hari Gratis",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "Untuk organisasi besar dengan kebutuhan khusus",
    price: "Custom",
    period: "hubungi kami",
    features: [
      "Semua fitur Professional",
      "Pengguna unlimited",
      "Custom integration",
      "API access",
      "Audit trail lengkap",
      "Multi-cabang support",
      "Dedicated support",
      "Training & onboarding",
      "SLA guarantee",
    ],
    cta: "Hubungi Sales",
    popular: false,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg">SMAP & PANCEK</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-features">
              Fitur
            </a>
            <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-pricing">
              Harga
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/dashboard">
              <Button data-testid="button-dashboard">
                Masuk Dashboard
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-cyan-500/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl opacity-30" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6" data-testid="badge-hero">
              <Shield className="w-3 h-3 mr-1" />
              ISO 37001 + PANCEK Framework
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              <span className="gradient-text">SMAP & PANCEK</span>{" "}
              <span className="text-foreground">untuk Perusahaan Indonesia</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              10 Mini Apps untuk menerapkan Sistem Manajemen Anti Penyuapan (ISO 37001) dan framework PANCEK. 
              Lebih patuh, berkualitas, dan berkelanjutan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Link href="/dashboard">
                <Button size="lg" className="w-full sm:w-auto" data-testid="button-hero-start">
                  Mulai Gratis
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <a href="#features">
                <Button size="lg" variant="outline" className="w-full sm:w-auto" data-testid="button-hero-features">
                  Lihat 10 Mini Apps
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </a>
            </div>
            <p className="text-sm text-muted-foreground">
              Gratis selamanya untuk tim kecil. Tanpa kartu kredit.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 border-y bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              10 Mini Apps dalam Satu Ekosistem
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Kelola semua aspek SMAP dan PANCEK dari satu platform terintegrasi
            </p>
          </div>

          {/* SMAP Apps */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <Badge className="bg-primary text-primary-foreground">SMAP</Badge>
              <h3 className="text-xl font-semibold">Sistem Manajemen Anti Penyuapan (ISO 37001)</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {smapApps.map((app, index) => (
                <Card key={index} className="hover-elevate transition-all duration-200" data-testid={`card-smap-${index}`}>
                  <CardHeader className="pb-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                      <app.icon className="w-5 h-5 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{app.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm">{app.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* PANCEK Apps */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20">PANCEK</Badge>
              <h3 className="text-xl font-semibold">Framework Kepatuhan Berkelanjutan</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pancekApps.map((app, index) => (
                <Card key={index} className="hover-elevate transition-all duration-200" data-testid={`card-pancek-${index}`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center font-bold text-emerald-600 dark:text-emerald-400">
                        {app.letter}
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">{app.title}</p>
                        <CardTitle className="text-lg">{app.subtitle}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm">{app.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Harga yang Terjangkau
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Pilih paket yang sesuai dengan kebutuhan perusahaan Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <Card 
                key={index} 
                className={`relative ${plan.popular ? 'border-primary shadow-lg scale-105' : ''}`}
                data-testid={`card-pricing-${index}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground">Paling Populer</Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-2">
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <CardDescription className="text-sm">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="my-6">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground ml-1">{plan.period}</span>
                  </div>
                  <ul className="space-y-3 text-left mb-8">
                    {plan.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/dashboard">
                    <Button 
                      className="w-full" 
                      variant={plan.popular ? "default" : "outline"}
                      data-testid={`button-pricing-${index}`}
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Siap Memulai Perjalanan SMAP & PANCEK?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Bergabung dengan ratusan perusahaan Indonesia yang telah menggunakan platform kami 
              untuk kepatuhan anti penyuapan yang berkelanjutan.
            </p>
            <Link href="/dashboard">
              <Button size="lg" data-testid="button-cta-start">
                Daftar Gratis Sekarang
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
                <Shield className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="text-sm font-medium">SMAP & PANCEK Suite</span>
            </div>
            <p className="text-sm text-muted-foreground">
              2024 SMAP & PANCEK Suite. Platform kepatuhan untuk Indonesia.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
