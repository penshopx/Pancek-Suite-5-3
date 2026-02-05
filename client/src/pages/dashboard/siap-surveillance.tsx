import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  Award,
  FileCheck,
  TrendingUp,
  Shield,
  CalendarClock,
} from "lucide-react";
import type { SurveillanceAudit, SurveillanceCheckItem } from "@shared/schema";
import { insertSurveillanceAuditSchema } from "@shared/schema";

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

  const form = useForm({
    resolver: zodResolver(insertSurveillanceAuditSchema),
    defaultValues: {
      surveillanceNumber: 1,
      certificationBody: "",
      certificateNumber: "",
      currentCertExpiryDate: "",
      scheduledDate: "",
      changesInScope: "",
      majorChanges: [] as string[],
      continuousImprovements: [] as string[],
      notes: "",
    },
  });

  const onSubmit = (data: any) => {
    console.log(data);
    setIsDialogOpen(false);
    form.reset();
  };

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
          <p className="text-muted-foreground" data-testid="text-surveillance-subtitle">Persiapan surveillance audit dan perpanjangan sertifikat</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-schedule-surveillance">
              <Plus className="w-4 h-4 mr-2" /> Jadwalkan Surveillance
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle data-testid="text-dialog-title">Jadwalkan Surveillance Audit</DialogTitle>
              <DialogDescription data-testid="text-dialog-description">Daftarkan jadwal surveillance audit</DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="surveillanceNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Surveillance Ke-</FormLabel>
                        <Select onValueChange={(v) => field.onChange(parseInt(v))} value={field.value?.toString()}>
                          <FormControl>
                            <SelectTrigger data-testid="select-surveillance-number">
                              <SelectValue placeholder="Pilih" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="1" data-testid="option-surv-1">Surveillance 1</SelectItem>
                            <SelectItem value="2" data-testid="option-surv-2">Surveillance 2</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="scheduledDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tanggal Rencana</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} data-testid="input-scheduled-date" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="certificationBody"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Lembaga Sertifikasi</FormLabel>
                        <FormControl>
                          <Input placeholder="Nama lembaga" {...field} data-testid="input-cert-body" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="certificateNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nomor Sertifikat</FormLabel>
                        <FormControl>
                          <Input placeholder="SMAP-ISO37001-XXXX" {...field} data-testid="input-cert-number" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="changesInScope"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Perubahan Signifikan (jika ada)</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Jelaskan perubahan signifikan sejak audit terakhir..." {...field} data-testid="input-changes" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="notes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Catatan</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Catatan tambahan..." {...field} data-testid="input-notes" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} data-testid="button-cancel">Batal</Button>
                  <Button type="submit" data-testid="button-save-surveillance">Simpan</Button>
                </div>
              </form>
            </Form>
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
                <p className="text-sm text-muted-foreground" data-testid="text-cert-label">Sertifikat ISO 37001</p>
                <p className="text-xl font-bold" data-testid="text-cert-number">{certificateInfo.number}</p>
                <p className="text-sm text-muted-foreground" data-testid="text-cert-issuer">Dikeluarkan oleh {certificateInfo.issuedBy}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Berlaku Hingga</p>
                <p className="font-semibold" data-testid="text-cert-expiry">{certificateInfo.expiryDate}</p>
                <Badge variant="secondary" className={daysToCertExpiry > 365 ? "bg-emerald-500/10 text-emerald-600" : "bg-amber-500/10 text-amber-600"} data-testid="badge-cert-days">
                  {daysToCertExpiry} hari lagi
                </Badge>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Surveillance Berikutnya</p>
                <p className="font-semibold" data-testid="text-next-surv">{upcomingSurveillance?.scheduledDate}</p>
                <Badge variant="secondary" className="bg-blue-500/10 text-blue-600" data-testid="badge-surv-days">
                  {daysToSurveillance > 0 ? `${daysToSurveillance} hari lagi` : "Segera"}
                </Badge>
              </div>
              <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 h-8" data-testid="badge-cert-status">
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
                <p className="text-sm text-muted-foreground" data-testid="text-stat-readiness-label">Kesiapan Surveillance</p>
                <p className="text-2xl font-bold text-primary" data-testid="text-stat-readiness-value">{readinessPercentage}%</p>
              </div>
              <RefreshCw className="w-8 h-8 text-primary/30" />
            </div>
            <Progress value={readinessPercentage} className="h-2" data-testid="progress-readiness" />
          </CardContent>
        </Card>

        <Card data-testid="card-stat-completed">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground" data-testid="text-stat-completed-label">Item Selesai</p>
                <p className="text-2xl font-bold text-emerald-600" data-testid="text-stat-completed-value">{checklistStats.completed}</p>
                <p className="text-xs text-muted-foreground" data-testid="text-stat-completed-detail">dari {checklistStats.total} item</p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-emerald-500/30" />
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-stat-in-progress">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground" data-testid="text-stat-progress-label">Dalam Proses</p>
                <p className="text-2xl font-bold text-amber-600" data-testid="text-stat-progress-value">{checklistStats.inProgress}</p>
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
                <p className="text-sm text-muted-foreground" data-testid="text-stat-improvements-label">Perbaikan</p>
                <p className="text-2xl font-bold text-blue-600" data-testid="text-stat-improvements-value">{upcomingSurveillance?.continuousImprovements.length || 0}</p>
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
              <CardTitle data-testid="text-checklist-title">Checklist Persiapan Surveillance Audit</CardTitle>
              <CardDescription data-testid="text-checklist-description">Pastikan semua item sudah siap sebelum surveillance audit</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {Object.keys(categoryLabels).map((category) => {
                  const items = checklist.filter((item) => item.category === category);
                  if (items.length === 0) return null;
                  return (
                    <div key={category}>
                      <h3 className="font-semibold mb-3 flex items-center gap-2" data-testid={`text-category-${category}`}>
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
                              data-testid={`checkbox-item-${item.id}`}
                            />
                            <div className="flex-1">
                              <p className={`text-sm ${item.status === "completed" || item.status === "not-applicable" ? "line-through text-muted-foreground" : ""}`} data-testid={`text-item-${item.id}`}>
                                {item.item}
                              </p>
                              {item.responsiblePerson && (
                                <p className="text-xs text-muted-foreground mt-1" data-testid={`text-pic-${item.id}`}>
                                  PIC: {item.responsiblePerson} {item.dueDate && `| Due: ${item.dueDate}`}
                                </p>
                              )}
                              {item.notes && (
                                <p className="text-xs text-amber-600 mt-1" data-testid={`text-notes-${item.id}`}>{item.notes}</p>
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
                              data-testid={`badge-item-status-${item.id}`}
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
              <CardTitle data-testid="text-improvements-title">Perbaikan Berkelanjutan</CardTitle>
              <CardDescription data-testid="text-improvements-description">Inisiatif perbaikan yang telah dilakukan sejak audit terakhir</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingSurveillance?.continuousImprovements.map((improvement, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 rounded-lg border" data-testid={`improvement-item-${index}`}>
                    <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-4 h-4 text-emerald-500" />
                    </div>
                    <div>
                      <p className="font-medium" data-testid={`text-improvement-${index}`}>{improvement}</p>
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
              <CardTitle data-testid="text-timeline-title">Timeline Sertifikasi</CardTitle>
              <CardDescription data-testid="text-timeline-description">Jadwal siklus sertifikasi 3 tahun</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
                <div className="space-y-6">
                  <div className="relative flex items-start gap-4 pl-10" data-testid="timeline-item-cert">
                    <div className="absolute left-2 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                      <CheckCircle2 className="w-3 h-3 text-white" />
                    </div>
                    <div className="flex-1 p-4 rounded-lg border bg-emerald-500/5">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold" data-testid="text-timeline-cert-title">Sertifikasi Awal</span>
                        <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600" data-testid="badge-timeline-cert">Selesai</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground" data-testid="text-timeline-cert-date">Juni 2024</p>
                      <p className="text-sm mt-1" data-testid="text-timeline-cert-desc">Stage 1 & Stage 2 audit berhasil</p>
                    </div>
                  </div>

                  <div className="relative flex items-start gap-4 pl-10" data-testid="timeline-item-surv1">
                    <div className="absolute left-2 w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center">
                      <Clock className="w-3 h-3 text-white" />
                    </div>
                    <div className="flex-1 p-4 rounded-lg border border-amber-500/30 bg-amber-500/5">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold" data-testid="text-timeline-surv1-title">Surveillance 1</span>
                        <Badge variant="secondary" className="bg-amber-500/10 text-amber-600" data-testid="badge-timeline-surv1">Upcoming</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground" data-testid="text-timeline-surv1-date">Juni 2025</p>
                      <p className="text-sm mt-1" data-testid="text-timeline-surv1-desc">Verifikasi pemeliharaan SMAP</p>
                    </div>
                  </div>

                  <div className="relative flex items-start gap-4 pl-10" data-testid="timeline-item-surv2">
                    <div className="absolute left-2 w-5 h-5 rounded-full bg-gray-300 flex items-center justify-center">
                      <Calendar className="w-3 h-3 text-gray-600" />
                    </div>
                    <div className="flex-1 p-4 rounded-lg border">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold" data-testid="text-timeline-surv2-title">Surveillance 2</span>
                        <Badge variant="outline" data-testid="badge-timeline-surv2">Terjadwal</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground" data-testid="text-timeline-surv2-date">Juni 2026</p>
                      <p className="text-sm mt-1" data-testid="text-timeline-surv2-desc">Verifikasi perbaikan berkelanjutan</p>
                    </div>
                  </div>

                  <div className="relative flex items-start gap-4 pl-10" data-testid="timeline-item-recert">
                    <div className="absolute left-2 w-5 h-5 rounded-full bg-gray-300 flex items-center justify-center">
                      <RefreshCw className="w-3 h-3 text-gray-600" />
                    </div>
                    <div className="flex-1 p-4 rounded-lg border">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold" data-testid="text-timeline-recert-title">Re-sertifikasi</span>
                        <Badge variant="outline" data-testid="badge-timeline-recert">Terjadwal</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground" data-testid="text-timeline-recert-date">Juni 2027</p>
                      <p className="text-sm mt-1" data-testid="text-timeline-recert-desc">Perpanjangan sertifikat 3 tahun berikutnya</p>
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
