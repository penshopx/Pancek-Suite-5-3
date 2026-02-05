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
  Award,
  Plus,
  Calendar,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Building2,
  FileCheck,
  Target,
  Shield,
  ListChecks,
} from "lucide-react";
import type { ExternalAudit, PreAuditCheckItem } from "@shared/schema";
import { insertExternalAuditSchema } from "@shared/schema";

function getAuditStatusBadge(status: string) {
  switch (status) {
    case "certified":
      return <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" data-testid="badge-status-certified"><Award className="w-3 h-3 mr-1" /> Certified</Badge>;
    case "completed":
      return <Badge variant="secondary" className="bg-blue-500/10 text-blue-600 dark:text-blue-400" data-testid="badge-status-completed"><CheckCircle2 className="w-3 h-3 mr-1" /> Completed</Badge>;
    case "in-progress":
      return <Badge variant="secondary" className="bg-violet-500/10 text-violet-600 dark:text-violet-400" data-testid="badge-status-in-progress"><Clock className="w-3 h-3 mr-1" /> In Progress</Badge>;
    case "scheduled":
      return <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 dark:text-amber-400" data-testid="badge-status-scheduled"><Calendar className="w-3 h-3 mr-1" /> Scheduled</Badge>;
    case "preparation":
      return <Badge variant="secondary" className="bg-gray-500/10 text-gray-600 dark:text-gray-400" data-testid="badge-status-preparation"><ListChecks className="w-3 h-3 mr-1" /> Preparation</Badge>;
    default:
      return <Badge variant="secondary" data-testid="badge-status-unknown">{status}</Badge>;
  }
}

function getResultBadge(result: string) {
  switch (result) {
    case "passed":
      return <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" data-testid="badge-result-passed"><CheckCircle2 className="w-3 h-3 mr-1" /> Lulus</Badge>;
    case "passed-with-conditions":
      return <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 dark:text-amber-400" data-testid="badge-result-conditional"><AlertTriangle className="w-3 h-3 mr-1" /> Lulus Bersyarat</Badge>;
    case "failed":
      return <Badge variant="destructive" data-testid="badge-result-failed">Tidak Lulus</Badge>;
    case "pending":
      return <Badge variant="secondary" className="bg-gray-500/10 text-gray-600" data-testid="badge-result-pending"><Clock className="w-3 h-3 mr-1" /> Pending</Badge>;
    default:
      return <Badge variant="secondary" data-testid="badge-result-unknown">{result}</Badge>;
  }
}

const preAuditChecklist: PreAuditCheckItem[] = [
  { id: "1", category: "Dokumentasi", item: "Manual SMAP sudah tersedia dan up-to-date", status: "completed", evidence: "MAN-SMAP-001 Rev 2.0", notes: "" },
  { id: "2", category: "Dokumentasi", item: "Kebijakan anti penyuapan sudah disetujui top management", status: "completed", evidence: "POL-SMAP-001", notes: "" },
  { id: "3", category: "Dokumentasi", item: "Prosedur wajib sudah lengkap dan disetujui", status: "in-progress", evidence: "", notes: "2 prosedur masih dalam review" },
  { id: "4", category: "Rekaman", item: "Bukti pelatihan SMAP untuk semua karyawan", status: "completed", evidence: "Training records Q1-Q4", notes: "" },
  { id: "5", category: "Rekaman", item: "Hasil penilaian risiko penyuapan", status: "completed", evidence: "Risk Register 2024", notes: "" },
  { id: "6", category: "Rekaman", item: "Hasil audit internal SMAP", status: "completed", evidence: "IA-SMAP-2024-001", notes: "" },
  { id: "7", category: "Rekaman", item: "Notulen tinjauan manajemen", status: "not-started", evidence: "", notes: "Dijadwalkan minggu depan" },
  { id: "8", category: "Awareness", item: "Karyawan memahami kebijakan anti penyuapan", status: "completed", evidence: "Survey awareness 90%", notes: "" },
  { id: "9", category: "Implementasi", item: "Prosedur due diligence sudah diimplementasikan", status: "completed", evidence: "DD records", notes: "" },
  { id: "10", category: "Implementasi", item: "Kanal whistleblowing sudah aktif", status: "completed", evidence: "WBS portal", notes: "" },
];

const mockExternalAudits: ExternalAudit[] = [
  {
    id: "1",
    certificationBody: "BSI Indonesia",
    auditType: "stage-1",
    auditPeriod: "2024",
    plannedDate: "2024-02-15",
    actualDate: "2024-02-15",
    leadAuditor: "John Doe, Lead Auditor BSI",
    auditTeam: ["Jane Smith"],
    status: "completed",
    preAuditChecklist: preAuditChecklist,
    findings: [],
    result: "passed",
    certificateNumber: "",
    certificateIssueDate: "",
    certificateExpiryDate: "",
    notes: "Stage 1 audit selesai tanpa temuan signifikan. Direkomendasikan untuk Stage 2.",
    createdAt: "2024-01-20",
  },
  {
    id: "2",
    certificationBody: "BSI Indonesia",
    auditType: "stage-2",
    auditPeriod: "2024",
    plannedDate: "2024-04-15",
    actualDate: "",
    leadAuditor: "John Doe, Lead Auditor BSI",
    auditTeam: ["Jane Smith", "Robert Brown"],
    status: "preparation",
    preAuditChecklist: preAuditChecklist,
    findings: [],
    result: "pending",
    certificateNumber: "",
    certificateIssueDate: "",
    certificateExpiryDate: "",
    notes: "Persiapan Stage 2 sedang berlangsung",
    createdAt: "2024-02-20",
  },
];

export default function SiapEksternalAudit() {
  const [audits] = useState<ExternalAudit[]>(mockExternalAudits);
  const [checklist] = useState<PreAuditCheckItem[]>(preAuditChecklist);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const form = useForm({
    resolver: zodResolver(insertExternalAuditSchema),
    defaultValues: {
      certificationBody: "",
      auditType: "stage-1" as const,
      auditPeriod: "",
      plannedDate: "",
      leadAuditor: "",
      notes: "",
    },
  });

  const onSubmit = (data: any) => {
    console.log(data);
    setIsDialogOpen(false);
    form.reset();
  };

  const upcomingAudit = audits.find((a) => a.status === "preparation" || a.status === "scheduled");
  
  const checklistStats = {
    total: checklist.length,
    completed: checklist.filter((c) => c.status === "completed").length,
    inProgress: checklist.filter((c) => c.status === "in-progress").length,
    notStarted: checklist.filter((c) => c.status === "not-started").length,
  };

  const readinessPercentage = Math.round((checklistStats.completed / checklistStats.total) * 100);

  const daysToAudit = upcomingAudit
    ? Math.ceil((new Date(upcomingAudit.plannedDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" data-testid="text-external-audit-title">Siap Eksternal Audit / Sertifikasi SMAP</h1>
          <p className="text-muted-foreground" data-testid="text-external-audit-subtitle">Persiapan audit sertifikasi ISO 37001</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-external-audit">
              <Plus className="w-4 h-4 mr-2" /> Jadwalkan Audit
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle data-testid="text-dialog-title">Jadwalkan Audit Eksternal</DialogTitle>
              <DialogDescription data-testid="text-dialog-description">Daftarkan jadwal audit sertifikasi</DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="certificationBody"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Lembaga Sertifikasi</FormLabel>
                        <FormControl>
                          <Input placeholder="Nama lembaga sertifikasi" {...field} data-testid="input-cert-body" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="auditType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tipe Audit</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-audit-type">
                              <SelectValue placeholder="Pilih tipe" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="stage-1" data-testid="option-stage-1">Stage 1</SelectItem>
                            <SelectItem value="stage-2" data-testid="option-stage-2">Stage 2</SelectItem>
                            <SelectItem value="surveillance" data-testid="option-surveillance">Surveillance</SelectItem>
                            <SelectItem value="recertification" data-testid="option-recert">Recertification</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="auditPeriod"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Periode</FormLabel>
                        <FormControl>
                          <Input placeholder="2024" {...field} data-testid="input-period" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="plannedDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tanggal Rencana</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} data-testid="input-planned-date" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="leadAuditor"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Lead Auditor</FormLabel>
                      <FormControl>
                        <Input placeholder="Nama lead auditor dari lembaga sertifikasi" {...field} data-testid="input-lead-auditor" />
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
                  <Button type="submit" data-testid="button-save-external-audit">Simpan</Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      {upcomingAudit && (
        <Card className="border-primary" data-testid="card-upcoming-audit">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Building2 className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground" data-testid="text-upcoming-label">Audit Berikutnya</p>
                  <p className="text-xl font-bold" data-testid="text-upcoming-title">{upcomingAudit.certificationBody} - {upcomingAudit.auditType.toUpperCase()}</p>
                  <p className="text-sm text-muted-foreground" data-testid="text-upcoming-date">{upcomingAudit.plannedDate}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary" data-testid="text-days-to-audit">{daysToAudit > 0 ? daysToAudit : 0}</p>
                  <p className="text-sm text-muted-foreground">Hari Lagi</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-emerald-600" data-testid="text-readiness-percentage">{readinessPercentage}%</p>
                  <p className="text-sm text-muted-foreground">Kesiapan</p>
                </div>
                {getAuditStatusBadge(upcomingAudit.status)}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card data-testid="card-stat-readiness">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-sm text-muted-foreground" data-testid="text-stat-readiness-label">Kesiapan</p>
                <p className="text-2xl font-bold text-primary" data-testid="text-stat-readiness-value">{readinessPercentage}%</p>
              </div>
              <Target className="w-8 h-8 text-primary/30" />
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

        <Card data-testid="card-stat-not-started">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground" data-testid="text-stat-notstarted-label">Belum Mulai</p>
                <p className="text-2xl font-bold text-red-600" data-testid="text-stat-notstarted-value">{checklistStats.notStarted}</p>
                <p className="text-xs text-muted-foreground">item</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-500/30" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="checklist" className="space-y-4">
        <TabsList>
          <TabsTrigger value="checklist" data-testid="tab-checklist">Checklist Persiapan</TabsTrigger>
          <TabsTrigger value="history" data-testid="tab-history">Riwayat Audit</TabsTrigger>
          <TabsTrigger value="certificate" data-testid="tab-certificate">Sertifikat</TabsTrigger>
        </TabsList>

        <TabsContent value="checklist">
          <Card data-testid="card-checklist">
            <CardHeader>
              <CardTitle data-testid="text-checklist-title">Checklist Persiapan Audit Sertifikasi</CardTitle>
              <CardDescription data-testid="text-checklist-description">Pastikan semua item sudah siap sebelum audit</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {["Dokumentasi", "Rekaman", "Awareness", "Implementasi"].map((category) => (
                  <div key={category}>
                    <h3 className="font-semibold mb-3 flex items-center gap-2" data-testid={`text-category-${category}`}>
                      <FileCheck className="w-4 h-4 text-primary" />
                      {category}
                    </h3>
                    <div className="space-y-3">
                      {checklist
                        .filter((item) => item.category === category)
                        .map((item) => (
                          <div
                            key={item.id}
                            className="flex items-start gap-3 p-3 rounded-lg border"
                            data-testid={`checklist-item-${item.id}`}
                          >
                            <Checkbox
                              checked={item.status === "completed"}
                              className="mt-0.5"
                              data-testid={`checkbox-item-${item.id}`}
                            />
                            <div className="flex-1">
                              <p className={`text-sm ${item.status === "completed" ? "line-through text-muted-foreground" : ""}`} data-testid={`text-item-${item.id}`}>
                                {item.item}
                              </p>
                              {item.evidence && (
                                <p className="text-xs text-muted-foreground mt-1" data-testid={`text-evidence-${item.id}`}>
                                  Bukti: {item.evidence}
                                </p>
                              )}
                              {item.notes && (
                                <p className="text-xs text-amber-600 mt-1" data-testid={`text-notes-${item.id}`}>
                                  {item.notes}
                                </p>
                              )}
                            </div>
                            <Badge
                              variant="secondary"
                              className={
                                item.status === "completed"
                                  ? "bg-emerald-500/10 text-emerald-600"
                                  : item.status === "in-progress"
                                  ? "bg-amber-500/10 text-amber-600"
                                  : "bg-gray-500/10 text-gray-600"
                              }
                              data-testid={`badge-item-status-${item.id}`}
                            >
                              {item.status === "completed"
                                ? "Selesai"
                                : item.status === "in-progress"
                                ? "Proses"
                                : "Belum"}
                            </Badge>
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card data-testid="card-audit-history">
            <CardHeader>
              <CardTitle data-testid="text-history-title">Riwayat Audit Eksternal</CardTitle>
              <CardDescription data-testid="text-history-description">Daftar audit sertifikasi yang telah dilaksanakan</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Lembaga</TableHead>
                      <TableHead>Tipe</TableHead>
                      <TableHead>Periode</TableHead>
                      <TableHead>Tanggal</TableHead>
                      <TableHead>Lead Auditor</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Hasil</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {audits.map((audit) => (
                      <TableRow key={audit.id} data-testid={`row-audit-${audit.id}`}>
                        <TableCell className="font-medium" data-testid={`cell-body-${audit.id}`}>{audit.certificationBody}</TableCell>
                        <TableCell data-testid={`cell-type-${audit.id}`}>
                          <Badge variant="outline" className="uppercase">{audit.auditType}</Badge>
                        </TableCell>
                        <TableCell data-testid={`cell-period-${audit.id}`}>{audit.auditPeriod}</TableCell>
                        <TableCell data-testid={`cell-date-${audit.id}`}>{audit.actualDate || audit.plannedDate}</TableCell>
                        <TableCell data-testid={`cell-lead-${audit.id}`}>{audit.leadAuditor}</TableCell>
                        <TableCell data-testid={`cell-status-${audit.id}`}>{getAuditStatusBadge(audit.status)}</TableCell>
                        <TableCell data-testid={`cell-result-${audit.id}`}>{getResultBadge(audit.result)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="certificate">
          <Card data-testid="card-certificate">
            <CardHeader>
              <CardTitle data-testid="text-cert-title">Sertifikat ISO 37001</CardTitle>
              <CardDescription data-testid="text-cert-description">Status sertifikasi organisasi</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <div className="w-20 h-20 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-4">
                  <Award className="w-10 h-10 text-amber-500" />
                </div>
                <h3 className="text-xl font-semibold mb-2" data-testid="text-cert-status-title">Dalam Proses Sertifikasi</h3>
                <p className="text-muted-foreground max-w-md mx-auto" data-testid="text-cert-status-description">
                  Organisasi Anda sedang dalam proses sertifikasi ISO 37001. 
                  Selesaikan Stage 2 audit untuk mendapatkan sertifikat.
                </p>
                <div className="flex items-center justify-center gap-4 mt-6">
                  <div className="text-center">
                    <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 mb-1" data-testid="badge-stage1">
                      <CheckCircle2 className="w-3 h-3 mr-1" /> Selesai
                    </Badge>
                    <p className="text-sm text-muted-foreground">Stage 1</p>
                  </div>
                  <div className="w-8 h-0.5 bg-border" />
                  <div className="text-center">
                    <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 mb-1" data-testid="badge-stage2">
                      <Clock className="w-3 h-3 mr-1" /> Persiapan
                    </Badge>
                    <p className="text-sm text-muted-foreground">Stage 2</p>
                  </div>
                  <div className="w-8 h-0.5 bg-border" />
                  <div className="text-center">
                    <Badge variant="outline" className="mb-1" data-testid="badge-certificate">
                      <Shield className="w-3 h-3 mr-1" /> Menunggu
                    </Badge>
                    <p className="text-sm text-muted-foreground">Sertifikat</p>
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
