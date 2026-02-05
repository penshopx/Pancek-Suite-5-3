import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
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
  FileText,
  Plus,
  Search,
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileWarning,
  Filter,
  FolderOpen,
} from "lucide-react";
import type { DocumentItem } from "@shared/schema";
import { iso37001Clauses } from "@shared/schema";

function getStatusBadge(status: string) {
  switch (status) {
    case "approved":
      return <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"><CheckCircle2 className="w-3 h-3 mr-1" /> Approved</Badge>;
    case "review":
      return <Badge variant="secondary" className="bg-blue-500/10 text-blue-600 dark:text-blue-400"><Clock className="w-3 h-3 mr-1" /> Review</Badge>;
    case "draft":
      return <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 dark:text-amber-400"><FileText className="w-3 h-3 mr-1" /> Draft</Badge>;
    case "expired":
      return <Badge variant="secondary" className="bg-red-500/10 text-red-600 dark:text-red-400"><AlertTriangle className="w-3 h-3 mr-1" /> Expired</Badge>;
    case "belum-ada":
      return <Badge variant="secondary" className="bg-gray-500/10 text-gray-600 dark:text-gray-400"><FileWarning className="w-3 h-3 mr-1" /> Belum Ada</Badge>;
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
}

function getTypeBadge(type: string) {
  const colors: Record<string, string> = {
    "kebijakan": "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    "prosedur": "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    "instruksi-kerja": "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
    "formulir": "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    "rekaman": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  };
  const labels: Record<string, string> = {
    "kebijakan": "Kebijakan",
    "prosedur": "Prosedur",
    "instruksi-kerja": "Instruksi Kerja",
    "formulir": "Formulir",
    "rekaman": "Rekaman",
  };
  return <Badge variant="secondary" className={colors[type] || ""}>{labels[type] || type}</Badge>;
}

const mockDocuments: DocumentItem[] = [
  {
    id: "1",
    clause: "5.2",
    clauseTitle: "Kebijakan anti penyuapan",
    documentName: "POL-SMAP-001 Kebijakan Anti Penyuapan",
    documentType: "kebijakan",
    status: "approved",
    version: "2.0",
    owner: "Direktur Utama",
    lastUpdated: "2024-01-15",
    expiryDate: "2025-01-15",
    notes: "Sudah disosialisasikan ke seluruh karyawan",
  },
  {
    id: "2",
    clause: "4.5",
    clauseTitle: "Penilaian risiko penyuapan",
    documentName: "PRO-SMAP-001 Prosedur Penilaian Risiko Penyuapan",
    documentType: "prosedur",
    status: "approved",
    version: "1.1",
    owner: "Manager Compliance",
    lastUpdated: "2024-01-10",
    expiryDate: "2025-01-10",
    notes: "",
  },
  {
    id: "3",
    clause: "8.7",
    clauseTitle: "Hadiah, keramahtamahan, donasi dan manfaat serupa",
    documentName: "PRO-SMAP-005 Prosedur Pengelolaan Gratifikasi",
    documentType: "prosedur",
    status: "review",
    version: "1.0",
    owner: "Manager HR",
    lastUpdated: "2024-01-20",
    expiryDate: "2025-01-20",
    notes: "Sedang dalam proses review oleh Direksi",
  },
  {
    id: "4",
    clause: "9.2",
    clauseTitle: "Audit internal",
    documentName: "PRO-SMAP-010 Prosedur Audit Internal SMAP",
    documentType: "prosedur",
    status: "draft",
    version: "0.1",
    owner: "Internal Auditor",
    lastUpdated: "2024-01-22",
    expiryDate: "",
    notes: "Draft awal, perlu penyesuaian dengan ISO 37001",
  },
  {
    id: "5",
    clause: "8.9",
    clauseTitle: "Menyampaikan kekhawatiran",
    documentName: "PRO-SMAP-007 Prosedur Whistleblowing",
    documentType: "prosedur",
    status: "belum-ada",
    version: "",
    owner: "",
    lastUpdated: "",
    expiryDate: "",
    notes: "Perlu dibuat segera",
  },
  {
    id: "6",
    clause: "7.5",
    clauseTitle: "Informasi terdokumentasi",
    documentName: "PRO-SMAP-003 Prosedur Pengendalian Dokumen",
    documentType: "prosedur",
    status: "approved",
    version: "1.2",
    owner: "Document Controller",
    lastUpdated: "2024-01-05",
    expiryDate: "2025-01-05",
    notes: "",
  },
  {
    id: "7",
    clause: "8.2",
    clauseTitle: "Uji tuntas (Due diligence)",
    documentName: "PRO-SMAP-004 Prosedur Due Diligence Pihak Ketiga",
    documentType: "prosedur",
    status: "approved",
    version: "1.0",
    owner: "Manager Procurement",
    lastUpdated: "2024-01-12",
    expiryDate: "2025-01-12",
    notes: "",
  },
  {
    id: "8",
    clause: "5.3",
    clauseTitle: "Peran, tanggung jawab dan wewenang organisasi",
    documentName: "FOR-SMAP-001 Form Penunjukan Fungsi Kepatuhan",
    documentType: "formulir",
    status: "approved",
    version: "1.0",
    owner: "HRD",
    lastUpdated: "2024-01-08",
    expiryDate: "2025-01-08",
    notes: "",
  },
];

export default function SiapDokumen() {
  const [documents] = useState<DocumentItem[]>(mockDocuments);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterType, setFilterType] = useState<string>("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch =
      doc.documentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.clause.includes(searchTerm) ||
      doc.clauseTitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || doc.status === filterStatus;
    const matchesType = filterType === "all" || doc.documentType === filterType;
    return matchesSearch && matchesStatus && matchesType;
  });

  const stats = {
    total: documents.length,
    approved: documents.filter((d) => d.status === "approved").length,
    review: documents.filter((d) => d.status === "review").length,
    draft: documents.filter((d) => d.status === "draft").length,
    belumAda: documents.filter((d) => d.status === "belum-ada").length,
    expired: documents.filter((d) => d.status === "expired").length,
  };

  const readinessPercentage = Math.round((stats.approved / stats.total) * 100);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" data-testid="text-siap-dokumen-title">Siap Dokumen SMAP</h1>
          <p className="text-muted-foreground">Kelola kelengkapan dokumen untuk ISO 37001</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-document">
              <Plus className="w-4 h-4 mr-2" /> Tambah Dokumen
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Tambah Dokumen Baru</DialogTitle>
              <DialogDescription>Daftarkan dokumen baru ke dalam sistem</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Klausul ISO 37001</Label>
                  <Select>
                    <SelectTrigger data-testid="select-clause">
                      <SelectValue placeholder="Pilih klausul" />
                    </SelectTrigger>
                    <SelectContent>
                      {iso37001Clauses.map((c) => (
                        <SelectItem key={c.clause} value={c.clause}>
                          {c.clause} - {c.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Tipe Dokumen</Label>
                  <Select>
                    <SelectTrigger data-testid="select-doc-type">
                      <SelectValue placeholder="Pilih tipe" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kebijakan">Kebijakan</SelectItem>
                      <SelectItem value="prosedur">Prosedur</SelectItem>
                      <SelectItem value="instruksi-kerja">Instruksi Kerja</SelectItem>
                      <SelectItem value="formulir">Formulir</SelectItem>
                      <SelectItem value="rekaman">Rekaman</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Nama Dokumen</Label>
                <Input placeholder="Contoh: POL-SMAP-001 Kebijakan Anti Penyuapan" data-testid="input-doc-name" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Versi</Label>
                  <Input placeholder="1.0" data-testid="input-version" />
                </div>
                <div className="space-y-2">
                  <Label>Owner</Label>
                  <Input placeholder="Nama penanggung jawab" data-testid="input-owner" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Catatan</Label>
                <Textarea placeholder="Catatan tambahan..." data-testid="input-notes" />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Batal</Button>
                <Button onClick={() => setIsDialogOpen(false)} data-testid="button-save-document">Simpan</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="lg:col-span-2" data-testid="card-readiness">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground">Kesiapan Dokumen</p>
                <p className="text-3xl font-bold text-primary">{readinessPercentage}%</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <FolderOpen className="w-6 h-6 text-primary" />
              </div>
            </div>
            <Progress value={readinessPercentage} className="h-2" />
            <p className="text-xs text-muted-foreground mt-2">{stats.approved} dari {stats.total} dokumen sudah approved</p>
          </CardContent>
        </Card>

        <Card data-testid="card-stat-approved">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Approved</p>
                <p className="text-2xl font-bold text-emerald-600">{stats.approved}</p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-emerald-500/30" />
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-stat-review">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Review/Draft</p>
                <p className="text-2xl font-bold text-amber-600">{stats.review + stats.draft}</p>
              </div>
              <Clock className="w-8 h-8 text-amber-500/30" />
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-stat-missing">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Belum Ada</p>
                <p className="text-2xl font-bold text-red-600">{stats.belumAda}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-500/30" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card data-testid="card-document-list">
        <CardHeader>
          <CardTitle>Daftar Dokumen SMAP</CardTitle>
          <CardDescription>Dokumen yang diperlukan untuk kepatuhan ISO 37001</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Cari dokumen atau klausul..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                data-testid="input-search-document"
              />
            </div>
            <div className="flex gap-2">
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-[140px]" data-testid="select-filter-status">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Status</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="review">Review</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="belum-ada">Belum Ada</SelectItem>
                  <SelectItem value="expired">Expired</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-[140px]" data-testid="select-filter-type">
                  <SelectValue placeholder="Tipe" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Tipe</SelectItem>
                  <SelectItem value="kebijakan">Kebijakan</SelectItem>
                  <SelectItem value="prosedur">Prosedur</SelectItem>
                  <SelectItem value="instruksi-kerja">Instruksi Kerja</SelectItem>
                  <SelectItem value="formulir">Formulir</SelectItem>
                  <SelectItem value="rekaman">Rekaman</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="rounded-md border overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px]">Klausul</TableHead>
                  <TableHead>Nama Dokumen</TableHead>
                  <TableHead>Tipe</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Versi</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Update</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDocuments.map((doc) => (
                  <TableRow key={doc.id} data-testid={`row-document-${doc.id}`}>
                    <TableCell className="font-medium">{doc.clause}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{doc.documentName}</p>
                        <p className="text-xs text-muted-foreground">{doc.clauseTitle}</p>
                      </div>
                    </TableCell>
                    <TableCell>{getTypeBadge(doc.documentType)}</TableCell>
                    <TableCell>{getStatusBadge(doc.status)}</TableCell>
                    <TableCell>{doc.version || "-"}</TableCell>
                    <TableCell>{doc.owner || "-"}</TableCell>
                    <TableCell>{doc.lastUpdated || "-"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
