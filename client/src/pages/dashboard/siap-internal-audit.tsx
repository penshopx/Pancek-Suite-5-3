import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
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
  ClipboardCheck,
  Plus,
  Calendar,
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  FileSearch,
  Users,
  Target,
  TrendingUp,
} from "lucide-react";
import type { InternalAudit, AuditFinding } from "@shared/schema";

function getAuditStatusBadge(status: string) {
  switch (status) {
    case "completed":
    case "closed":
      return <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"><CheckCircle2 className="w-3 h-3 mr-1" /> {status === "closed" ? "Closed" : "Completed"}</Badge>;
    case "in-progress":
      return <Badge variant="secondary" className="bg-blue-500/10 text-blue-600 dark:text-blue-400"><Clock className="w-3 h-3 mr-1" /> In Progress</Badge>;
    case "planned":
      return <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 dark:text-amber-400"><Calendar className="w-3 h-3 mr-1" /> Planned</Badge>;
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
}

function getFindingTypeBadge(type: string) {
  switch (type) {
    case "conformity":
      return <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"><CheckCircle2 className="w-3 h-3 mr-1" /> Sesuai</Badge>;
    case "observation":
      return <Badge variant="secondary" className="bg-blue-500/10 text-blue-600 dark:text-blue-400"><FileSearch className="w-3 h-3 mr-1" /> Observasi</Badge>;
    case "minor-nc":
      return <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 dark:text-amber-400"><AlertTriangle className="w-3 h-3 mr-1" /> Minor NC</Badge>;
    case "major-nc":
      return <Badge variant="destructive"><XCircle className="w-3 h-3 mr-1" /> Major NC</Badge>;
    default:
      return <Badge variant="secondary">{type}</Badge>;
  }
}

function getFindingStatusBadge(status: string) {
  switch (status) {
    case "closed":
    case "verified":
      return <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"><CheckCircle2 className="w-3 h-3 mr-1" /> {status === "verified" ? "Verified" : "Closed"}</Badge>;
    case "in-progress":
      return <Badge variant="secondary" className="bg-blue-500/10 text-blue-600 dark:text-blue-400"><Clock className="w-3 h-3 mr-1" /> In Progress</Badge>;
    case "open":
      return <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 dark:text-amber-400"><AlertTriangle className="w-3 h-3 mr-1" /> Open</Badge>;
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
}

const mockAudits: InternalAudit[] = [
  {
    id: "1",
    auditPeriod: "2024",
    auditNumber: "IA-SMAP-2024-001",
    auditType: "full",
    scope: "Seluruh klausul ISO 37001 (Klausul 4-10)",
    leadAuditor: "Budi Santoso",
    auditTeam: ["Ani Wijaya", "Candra Pratama"],
    status: "completed",
    plannedDate: "2024-01-15",
    actualDate: "2024-01-15",
    findings: [
      {
        id: "f1",
        clause: "8.7",
        findingType: "minor-nc",
        description: "Prosedur gratifikasi belum mencakup threshold nilai pemberian",
        evidence: "PRO-SMAP-005 Rev. 1.0",
        rootCause: "Kurangnya detail dalam penyusunan prosedur awal",
        correctiveAction: "Revisi prosedur dengan menambahkan threshold nilai",
        responsiblePerson: "Manager HR",
        dueDate: "2024-02-15",
        status: "closed",
        closedDate: "2024-02-10",
      },
      {
        id: "f2",
        clause: "7.3",
        findingType: "observation",
        description: "Materi pelatihan SMAP perlu diperbaharui dengan contoh kasus terbaru",
        evidence: "Training material 2023",
        rootCause: "",
        correctiveAction: "Update materi pelatihan dengan case study terbaru",
        responsiblePerson: "Training Coordinator",
        dueDate: "2024-03-01",
        status: "in-progress",
        closedDate: "",
      },
    ],
    overallResult: "ketidaksesuaian-minor",
    notes: "Audit berjalan lancar, ditemukan 1 minor NC dan 1 observasi",
    createdAt: "2024-01-10",
  },
  {
    id: "2",
    auditPeriod: "2024",
    auditNumber: "IA-SMAP-2024-002",
    auditType: "follow-up",
    scope: "Klausul 8.7 (Follow-up temuan audit sebelumnya)",
    leadAuditor: "Deni Kurniawan",
    auditTeam: [],
    status: "planned",
    plannedDate: "2024-03-15",
    actualDate: "",
    findings: [],
    overallResult: "sesuai",
    notes: "Follow-up audit untuk verifikasi tindakan korektif",
    createdAt: "2024-02-20",
  },
];

const mockAllFindings: AuditFinding[] = [
  {
    id: "f1",
    clause: "8.7",
    findingType: "minor-nc",
    description: "Prosedur gratifikasi belum mencakup threshold nilai pemberian",
    evidence: "PRO-SMAP-005 Rev. 1.0",
    rootCause: "Kurangnya detail dalam penyusunan prosedur awal",
    correctiveAction: "Revisi prosedur dengan menambahkan threshold nilai",
    responsiblePerson: "Manager HR",
    dueDate: "2024-02-15",
    status: "closed",
    closedDate: "2024-02-10",
  },
  {
    id: "f2",
    clause: "7.3",
    findingType: "observation",
    description: "Materi pelatihan SMAP perlu diperbaharui dengan contoh kasus terbaru",
    evidence: "Training material 2023",
    rootCause: "",
    correctiveAction: "Update materi pelatihan dengan case study terbaru",
    responsiblePerson: "Training Coordinator",
    dueDate: "2024-03-01",
    status: "in-progress",
    closedDate: "",
  },
  {
    id: "f3",
    clause: "8.9",
    findingType: "observation",
    description: "Kanal whistleblowing perlu dipromosikan lebih aktif ke karyawan",
    evidence: "Survei awareness karyawan Q4 2023",
    rootCause: "",
    correctiveAction: "Kampanye awareness whistleblowing",
    responsiblePerson: "Corporate Communication",
    dueDate: "2024-02-28",
    status: "open",
    closedDate: "",
  },
];

export default function SiapInternalAudit() {
  const [audits] = useState<InternalAudit[]>(mockAudits);
  const [findings] = useState<AuditFinding[]>(mockAllFindings);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const stats = {
    totalAudits: audits.length,
    completedAudits: audits.filter((a) => a.status === "completed" || a.status === "closed").length,
    plannedAudits: audits.filter((a) => a.status === "planned").length,
    openFindings: findings.filter((f) => f.status === "open" || f.status === "in-progress").length,
    closedFindings: findings.filter((f) => f.status === "closed" || f.status === "verified").length,
    minorNC: findings.filter((f) => f.findingType === "minor-nc").length,
    majorNC: findings.filter((f) => f.findingType === "major-nc").length,
  };

  const findingClosureRate = stats.closedFindings + stats.openFindings > 0
    ? Math.round((stats.closedFindings / (stats.closedFindings + stats.openFindings)) * 100)
    : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" data-testid="text-internal-audit-title">Siap Internal Audit SMAP</h1>
          <p className="text-muted-foreground">Kelola audit internal dan tindak lanjut temuan</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-audit">
              <Plus className="w-4 h-4 mr-2" /> Jadwalkan Audit
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Jadwalkan Audit Internal Baru</DialogTitle>
              <DialogDescription>Buat jadwal audit internal SMAP</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Nomor Audit</Label>
                  <Input placeholder="IA-SMAP-2024-001" data-testid="input-audit-number" />
                </div>
                <div className="space-y-2">
                  <Label>Periode</Label>
                  <Input placeholder="2024" data-testid="input-period" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Tipe Audit</Label>
                  <Select>
                    <SelectTrigger data-testid="select-audit-type">
                      <SelectValue placeholder="Pilih tipe" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="full">Full Audit</SelectItem>
                      <SelectItem value="partial">Partial Audit</SelectItem>
                      <SelectItem value="follow-up">Follow-up Audit</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Tanggal Rencana</Label>
                  <Input type="date" data-testid="input-planned-date" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Lingkup Audit</Label>
                <Textarea placeholder="Jelaskan lingkup audit..." data-testid="input-scope" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Lead Auditor</Label>
                  <Input placeholder="Nama lead auditor" data-testid="input-lead-auditor" />
                </div>
                <div className="space-y-2">
                  <Label>Tim Audit</Label>
                  <Input placeholder="Pisahkan dengan koma" data-testid="input-team" />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Batal</Button>
                <Button onClick={() => setIsDialogOpen(false)} data-testid="button-save-audit">Simpan</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card data-testid="card-stat-total-audits">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Audit</p>
                <p className="text-2xl font-bold">{stats.totalAudits}</p>
                <p className="text-xs text-muted-foreground">{stats.completedAudits} selesai</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <ClipboardCheck className="w-5 h-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-stat-planned">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Audit Terjadwal</p>
                <p className="text-2xl font-bold text-amber-600">{stats.plannedAudits}</p>
                <p className="text-xs text-muted-foreground">Menunggu pelaksanaan</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-amber-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-stat-open-findings">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Temuan Terbuka</p>
                <p className="text-2xl font-bold text-red-600">{stats.openFindings}</p>
                <p className="text-xs text-muted-foreground">Perlu tindak lanjut</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-stat-closure-rate">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Closure Rate</p>
                <p className="text-2xl font-bold text-emerald-600">{findingClosureRate}%</p>
                <p className="text-xs text-muted-foreground">Temuan tertutup</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-emerald-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="audits" className="space-y-4">
        <TabsList>
          <TabsTrigger value="audits" data-testid="tab-audits">Daftar Audit</TabsTrigger>
          <TabsTrigger value="findings" data-testid="tab-findings">Temuan & Tindak Lanjut</TabsTrigger>
          <TabsTrigger value="schedule" data-testid="tab-schedule">Program Audit</TabsTrigger>
        </TabsList>

        <TabsContent value="audits">
          <Card data-testid="card-audit-list">
            <CardHeader>
              <CardTitle>Riwayat Audit Internal</CardTitle>
              <CardDescription>Daftar audit internal yang telah dan akan dilaksanakan</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>No. Audit</TableHead>
                      <TableHead>Tipe</TableHead>
                      <TableHead>Lingkup</TableHead>
                      <TableHead>Lead Auditor</TableHead>
                      <TableHead>Tanggal</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Hasil</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {audits.map((audit) => (
                      <TableRow key={audit.id} data-testid={`row-audit-${audit.id}`}>
                        <TableCell className="font-medium">{audit.auditNumber}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="capitalize">{audit.auditType}</Badge>
                        </TableCell>
                        <TableCell className="max-w-[200px] truncate">{audit.scope}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-muted-foreground" />
                            {audit.leadAuditor}
                          </div>
                        </TableCell>
                        <TableCell>{audit.actualDate || audit.plannedDate}</TableCell>
                        <TableCell>{getAuditStatusBadge(audit.status)}</TableCell>
                        <TableCell>
                          {audit.status === "completed" || audit.status === "closed" ? (
                            <Badge variant="outline" className="capitalize">
                              {audit.overallResult.replace("-", " ")}
                            </Badge>
                          ) : (
                            "-"
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="findings">
          <Card data-testid="card-findings-list">
            <CardHeader>
              <CardTitle>Temuan Audit & Tindakan Korektif</CardTitle>
              <CardDescription>Tracking penyelesaian temuan audit internal</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Klausul</TableHead>
                      <TableHead>Tipe</TableHead>
                      <TableHead>Deskripsi</TableHead>
                      <TableHead>Tindakan Korektif</TableHead>
                      <TableHead>PIC</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {findings.map((finding) => (
                      <TableRow key={finding.id} data-testid={`row-finding-${finding.id}`}>
                        <TableCell className="font-medium">{finding.clause}</TableCell>
                        <TableCell>{getFindingTypeBadge(finding.findingType)}</TableCell>
                        <TableCell className="max-w-[200px] truncate">{finding.description}</TableCell>
                        <TableCell className="max-w-[200px] truncate">{finding.correctiveAction || "-"}</TableCell>
                        <TableCell>{finding.responsiblePerson}</TableCell>
                        <TableCell>{finding.dueDate}</TableCell>
                        <TableCell>{getFindingStatusBadge(finding.status)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="schedule">
          <Card data-testid="card-audit-program">
            <CardHeader>
              <CardTitle>Program Audit Tahunan</CardTitle>
              <CardDescription>Jadwal audit internal SMAP tahun berjalan</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {["Q1", "Q2", "Q3", "Q4"].map((quarter, index) => (
                    <Card key={quarter} className={index === 0 ? "border-primary" : ""}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold">{quarter} 2024</span>
                          {index === 0 && <Badge variant="default">Current</Badge>}
                        </div>
                        {index === 0 ? (
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm">
                              <Target className="w-4 h-4 text-primary" />
                              <span>Full Audit SMAP</span>
                            </div>
                            <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600">Selesai</Badge>
                          </div>
                        ) : index === 1 ? (
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm">
                              <Target className="w-4 h-4 text-primary" />
                              <span>Follow-up Audit</span>
                            </div>
                            <Badge variant="secondary" className="bg-amber-500/10 text-amber-600">Terjadwal</Badge>
                          </div>
                        ) : (
                          <p className="text-sm text-muted-foreground">Belum dijadwalkan</p>
                        )}
                      </CardContent>
                    </Card>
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
