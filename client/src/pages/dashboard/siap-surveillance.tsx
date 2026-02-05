import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  RefreshCw,
  Plus,
  Calendar,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Award,
  FileCheck,
  TrendingUp,
  Shield,
  ArrowRight,
  CalendarClock,
} from "lucide-react";
import type { SurveillanceAudit, SurveillanceCheckItem } from "@shared/schema";

function getStatusBadge(status: string) {
  switch (status) {
    case "extended":
      return <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"><Award className="w-3 h-3 mr-1" /> Diperpanjang</Badge>;
    case "completed":
      return <Badge variant="secondary" className="bg-blue-500/10 text-blue-600 dark:text-blue-400"><CheckCircle2 className="w-3 h-3 mr-1" /> Completed</Badge>;
    case "scheduled":
      return <Badge variant="secondary" className="bg-violet-500/10 text-violet-600 dark:text-violet-400"><Calendar className="w-3 h-3 mr-1" /> Scheduled</Badge>;
    case "preparation":
      return <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 dark:text-amber-400"><Clock className="w-3 h-3 mr-1" /> Preparation</Badge>;
    case "upcoming":
      return <Badge variant="secondary" className="bg-gray-500/10 text-gray-600 dark:text-gray-400"><CalendarClock className="w-3 h-3 mr-1" /> Upcoming</Badge>;
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
}

function getResultBadge(result: string) {
  switch (result) {
    case "maintained":
      return <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"><CheckCircle2 className="w-3 h-3 mr-1" /> Maintained</Badge>;
    case "suspended":
      return <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 dark:text-amber-400"><AlertTriangle className="w-3 h-3 mr-1" /> Suspended</Badge>;
    case "withdrawn":
      return <Badge variant="destructive">Withdrawn</Badge>;
    case "pending":
      return <Badge variant="secondary" className="bg-gray-500/10 text-gray-600"><Clock className="w-3 h-3 mr-1" /> Pending</Badge>;
    default:
      return <Badge variant="secondary">{result}</Badge>;
  }
}

const surveillanceChecklist: SurveillanceCheckItem[] = [
  { id: "1", category: "documents", item: "Review dan update dokumen SMAP (bila ada perubahan)", status: "completed", dueDate: "2024-06-01", responsiblePerson: "Document Controller", notes: "" },
  { id: "2", category: "documents", item: "Persiapan bukti efektivitas SMAP", status: "completed", dueDate: "2024-06-01", responsiblePerson: "Manager Compliance", notes: "" },
  { id: "3", category: "records", item: "Rekaman hasil audit internal terbaru", status: "completed", dueDate: "2024-06-15", responsiblePerson: "Internal Auditor", notes: "" },
  { id: "4", category: "records", item: "Rekaman tinjauan manajemen", status: "in-progress", dueDate: "2024-06-20", responsiblePerson: "Secretary", notes: "Dijadwalkan minggu depan" },
  { id: "5", category: "records", item: "Rekaman pelatihan dan awareness", status: "completed", dueDate: "2024-06-15", responsiblePerson: "HR", notes: "" },
  { id: "6", category: "improvement", item: "Bukti tindakan perbaikan berkelanjutan", status: "completed", dueDate: "2024-06-20", responsiblePerson: "Manager Compliance", notes: "" },
  { id: "7", category: "improvement", item: "KPI dan pencapaian sasaran SMAP", status: "in-progress", dueDate: "2024-06-25", responsiblePerson: "Manager Compliance", notes: "" },
  { id: "8", category: "nc-closure", item: "Verifikasi penutupan temuan audit sebelumnya", status: "completed", dueDate: "2024-06-10", responsiblePerson: "Internal Auditor", notes: "" },
  { id: "9", category: "nc-closure", item: "Bukti efektivitas tindakan korektif", status: "completed", dueDate: "2024-06-15", responsiblePerson: "PIC Terkait", notes: "" },
  { id: "10", category: "scope-changes", item: "Dokumentasi perubahan lingkup (jika ada)", status: "not-applicable", dueDate: "", responsiblePerson: "", notes: "Tidak ada perubahan lingkup" },
];

const mockSurveillances: SurveillanceAudit[] = [
  {
    id: "1",
    surveillanceNumber: 1,
    certificationBody: "BSI Indonesia",
    certificateNumber: "SMAP-ISO37001-2024-001",
    currentCertExpiryDate: "2027-06-15",
    scheduledDate: "2025-06-15",
    actualDate: "",
    status: "upcoming",
    preparationChecklist: surveillanceChecklist,
    changesInScope: "",
    majorChanges: [],
    continuousImprovements: [
      "Peningkatan awareness karyawan dari 85% ke 92%",
      "Implementasi e-learning SMAP",
      "Integrasi sistem due diligence dengan ERP",
    ],
    findings: [],
    result: "pending",
    nextSurveillanceDate: "2026-06-15",
    notes: "",
    createdAt: "2024-12-01",
  },
];

const certificateInfo = {
  number: "SMAP-ISO37001-2024-001",
  issuedBy: "BSI Indonesia",
  issueDate: "2024-06-15",
  expiryDate: "2027-06-15",
  scope: "Sistem Manajemen Anti Penyuapan untuk operasional bisnis",
  status: "active",
};

export default function SiapSurveillance() {
  const [surveillances] = useState<SurveillanceAudit[]>(mockSurveillances);
  const [checklist] = useState<SurveillanceCheckItem[]>(surveillanceChecklist);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const upcomingSurveillance = surveillances[0];

  const checklistStats = {
    total: checklist.filter((c) => c.status !== "not-applicable").length,
    completed: checklist.filter((c) => c.status === "completed").length,
    inProgress: checklist.filter((c) => c.status === "in-progress").length,
    notStarted: checklist.filter((c) => c.status === "not-started").length,
  };

  const readinessPercentage = Math.round((checklistStats.completed / checklistStats.total) * 100);

  const daysToSurveillance = upcomingSurveillance
    ? Math.ceil((new Date(upcomingSurveillance.scheduledDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    : 0;

  const daysToCertExpiry = Math.ceil(
    (new Date(certificateInfo.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  const categoryLabels: Record<string, string> = {
    documents: "Dokumen",
    records: "Rekaman",
    improvement: "Perbaikan Berkelanjutan",
    "nc-closure": "Penutupan Temuan",
    "scope-changes": "Perubahan Lingkup",
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" data-testid="text-surveillance-title">Siap Surveillance / Perpanjang Sertifikat SMAP</h1>
          <p className="text-muted-foreground">Persiapan surveillance audit dan perpanjangan sertifikat</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-schedule-surveillance">
              <Plus className="w-4 h-4 mr-2" /> Jadwalkan Surveillance
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Jadwalkan Surveillance Audit</DialogTitle>
              <DialogDescription>Daftarkan jadwal surveillance audit</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Surveillance Ke-</Label>
                  <Select>
                    <SelectTrigger data-testid="select-surveillance-number">
                      <SelectValue placeholder="Pilih" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Surveillance 1</SelectItem>
                      <SelectItem value="2">Surveillance 2</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Tanggal Rencana</Label>
                  <Input type="date" data-testid="input-scheduled-date" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Lembaga Sertifikasi</Label>
                  <Input placeholder="Nama lembaga" data-testid="input-cert-body" />
                </div>
                <div className="space-y-2">
                  <Label>Nomor Sertifikat</Label>
                  <Input placeholder="SMAP-ISO37001-XXXX" data-testid="input-cert-number" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Perubahan Signifikan (jika ada)</Label>
                <Textarea placeholder="Jelaskan perubahan signifikan sejak audit terakhir..." data-testid="input-changes" />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Batal</Button>
                <Button onClick={() => setIsDialogOpen(false)} data-testid="button-save-surveillance">Simpan</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-primary" data-testid="card-certificate-status">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <Award className="w-8 h-8 text-emerald-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Sertifikat ISO 37001</p>
                <p className="text-xl font-bold">{certificateInfo.number}</p>
                <p className="text-sm text-muted-foreground">Dikeluarkan oleh {certificateInfo.issuedBy}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Berlaku Hingga</p>
                <p className="font-semibold">{certificateInfo.expiryDate}</p>
                <Badge variant="secondary" className={daysToCertExpiry > 365 ? "bg-emerald-500/10 text-emerald-600" : "bg-amber-500/10 text-amber-600"}>
                  {daysToCertExpiry} hari lagi
                </Badge>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Surveillance Berikutnya</p>
                <p className="font-semibold">{upcomingSurveillance?.scheduledDate}</p>
                <Badge variant="secondary" className="bg-blue-500/10 text-blue-600">
                  {daysToSurveillance > 0 ? `${daysToSurveillance} hari lagi` : "Segera"}
                </Badge>
              </div>
              <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 h-8">
                <Shield className="w-4 h-4 mr-1" /> Active
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card data-testid="card-stat-readiness">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-sm text-muted-foreground">Kesiapan Surveillance</p>
                <p className="text-2xl font-bold text-primary">{readinessPercentage}%</p>
              </div>
              <RefreshCw className="w-8 h-8 text-primary/30" />
            </div>
            <Progress value={readinessPercentage} className="h-2" />
          </CardContent>
        </Card>

        <Card data-testid="card-stat-completed">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Item Selesai</p>
                <p className="text-2xl font-bold text-emerald-600">{checklistStats.completed}</p>
                <p className="text-xs text-muted-foreground">dari {checklistStats.total} item</p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-emerald-500/30" />
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-stat-in-progress">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Dalam Proses</p>
                <p className="text-2xl font-bold text-amber-600">{checklistStats.inProgress}</p>
                <p className="text-xs text-muted-foreground">item</p>
              </div>
              <Clock className="w-8 h-8 text-amber-500/30" />
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-stat-improvements">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Perbaikan</p>
                <p className="text-2xl font-bold text-blue-600">{upcomingSurveillance?.continuousImprovements.length || 0}</p>
                <p className="text-xs text-muted-foreground">inisiatif</p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-500/30" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="checklist" className="space-y-4">
        <TabsList>
          <TabsTrigger value="checklist" data-testid="tab-checklist">Checklist Persiapan</TabsTrigger>
          <TabsTrigger value="improvements" data-testid="tab-improvements">Perbaikan Berkelanjutan</TabsTrigger>
          <TabsTrigger value="timeline" data-testid="tab-timeline">Timeline Sertifikasi</TabsTrigger>
        </TabsList>

        <TabsContent value="checklist">
          <Card data-testid="card-surveillance-checklist">
            <CardHeader>
              <CardTitle>Checklist Persiapan Surveillance Audit</CardTitle>
              <CardDescription>Pastikan semua item sudah siap sebelum surveillance audit</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {Object.keys(categoryLabels).map((category) => {
                  const items = checklist.filter((item) => item.category === category);
                  if (items.length === 0) return null;
                  return (
                    <div key={category}>
                      <h3 className="font-semibold mb-3 flex items-center gap-2">
                        <FileCheck className="w-4 h-4 text-primary" />
                        {categoryLabels[category]}
                      </h3>
                      <div className="space-y-3">
                        {items.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-start gap-3 p-3 rounded-lg border"
                            data-testid={`checklist-item-${item.id}`}
                          >
                            <Checkbox
                              checked={item.status === "completed"}
                              disabled={item.status === "not-applicable"}
                              className="mt-0.5"
                            />
                            <div className="flex-1">
                              <p className={`text-sm ${item.status === "completed" || item.status === "not-applicable" ? "line-through text-muted-foreground" : ""}`}>
                                {item.item}
                              </p>
                              {item.responsiblePerson && (
                                <p className="text-xs text-muted-foreground mt-1">
                                  PIC: {item.responsiblePerson} {item.dueDate && `| Due: ${item.dueDate}`}
                                </p>
                              )}
                              {item.notes && (
                                <p className="text-xs text-amber-600 mt-1">{item.notes}</p>
                              )}
                            </div>
                            <Badge
                              variant="secondary"
                              className={
                                item.status === "completed"
                                  ? "bg-emerald-500/10 text-emerald-600"
                                  : item.status === "in-progress"
                                  ? "bg-amber-500/10 text-amber-600"
                                  : item.status === "not-applicable"
                                  ? "bg-gray-500/10 text-gray-600"
                                  : "bg-red-500/10 text-red-600"
                              }
                            >
                              {item.status === "completed"
                                ? "Selesai"
                                : item.status === "in-progress"
                                ? "Proses"
                                : item.status === "not-applicable"
                                ? "N/A"
                                : "Belum"}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="improvements">
          <Card data-testid="card-improvements">
            <CardHeader>
              <CardTitle>Perbaikan Berkelanjutan</CardTitle>
              <CardDescription>Inisiatif perbaikan yang telah dilakukan sejak audit terakhir</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingSurveillance?.continuousImprovements.map((improvement, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 rounded-lg border">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-4 h-4 text-emerald-500" />
                    </div>
                    <div>
                      <p className="font-medium">{improvement}</p>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full" data-testid="button-add-improvement">
                  <Plus className="w-4 h-4 mr-2" /> Tambah Perbaikan
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline">
          <Card data-testid="card-timeline">
            <CardHeader>
              <CardTitle>Timeline Sertifikasi</CardTitle>
              <CardDescription>Jadwal siklus sertifikasi 3 tahun</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
                <div className="space-y-6">
                  <div className="relative flex items-start gap-4 pl-10">
                    <div className="absolute left-2 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                      <CheckCircle2 className="w-3 h-3 text-white" />
                    </div>
                    <div className="flex-1 p-4 rounded-lg border bg-emerald-500/5">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold">Sertifikasi Awal</span>
                        <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600">Selesai</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Juni 2024</p>
                      <p className="text-sm mt-1">Stage 1 & Stage 2 audit berhasil</p>
                    </div>
                  </div>

                  <div className="relative flex items-start gap-4 pl-10">
                    <div className="absolute left-2 w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center">
                      <Clock className="w-3 h-3 text-white" />
                    </div>
                    <div className="flex-1 p-4 rounded-lg border border-amber-500/30 bg-amber-500/5">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold">Surveillance 1</span>
                        <Badge variant="secondary" className="bg-amber-500/10 text-amber-600">Upcoming</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Juni 2025</p>
                      <p className="text-sm mt-1">Verifikasi pemeliharaan SMAP</p>
                    </div>
                  </div>

                  <div className="relative flex items-start gap-4 pl-10">
                    <div className="absolute left-2 w-5 h-5 rounded-full bg-gray-300 flex items-center justify-center">
                      <Calendar className="w-3 h-3 text-gray-600" />
                    </div>
                    <div className="flex-1 p-4 rounded-lg border">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold">Surveillance 2</span>
                        <Badge variant="outline">Terjadwal</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Juni 2026</p>
                      <p className="text-sm mt-1">Verifikasi perbaikan berkelanjutan</p>
                    </div>
                  </div>

                  <div className="relative flex items-start gap-4 pl-10">
                    <div className="absolute left-2 w-5 h-5 rounded-full bg-gray-300 flex items-center justify-center">
                      <RefreshCw className="w-3 h-3 text-gray-600" />
                    </div>
                    <div className="flex-1 p-4 rounded-lg border">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold">Re-sertifikasi</span>
                        <Badge variant="outline">Terjadwal</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Juni 2027</p>
                      <p className="text-sm mt-1">Perpanjangan sertifikat 3 tahun berikutnya</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
