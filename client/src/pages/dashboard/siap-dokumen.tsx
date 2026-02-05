import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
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
import { iso37001Clauses, insertDocumentItemSchema } from "@shared/schema";

function getStatusBadge(status: string) {
  switch (status) {
    case "approved":
      return <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" data-testid="badge-status-approved"><CheckCircle2 className="w-3 h-3 mr-1" /> Approved</Badge>;
    case "review":
      return <Badge variant="secondary" className="bg-blue-500/10 text-blue-600 dark:text-blue-400" data-testid="badge-status-review"><Clock className="w-3 h-3 mr-1" /> Review</Badge>;
    case "draft":
      return <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 dark:text-amber-400" data-testid="badge-status-draft"><FileText className="w-3 h-3 mr-1" /> Draft</Badge>;
    case "expired":
      return <Badge variant="secondary" className="bg-red-500/10 text-red-600 dark:text-red-400" data-testid="badge-status-expired"><AlertTriangle className="w-3 h-3 mr-1" /> Expired</Badge>;
    case "belum-ada":
      return <Badge variant="secondary" className="bg-gray-500/10 text-gray-600 dark:text-gray-400" data-testid="badge-status-missing"><FileWarning className="w-3 h-3 mr-1" /> Belum Ada</Badge>;
    default:
      return <Badge variant="secondary" data-testid="badge-status-unknown">{status}</Badge>;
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
  return <Badge variant="secondary" className={colors[type] || ""} data-testid={`badge-type-${type}`}>{labels[type] || type}</Badge>;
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

  const form = useForm({
    resolver: zodResolver(insertDocumentItemSchema),
    defaultValues: {
      clause: "",
      clauseTitle: "",
      documentName: "",
      documentType: "prosedur" as const,
      version: "",
      owner: "",
      expiryDate: "",
      notes: "",
    },
  });

  const onSubmit = (data: any) => {
    console.log(data);
    setIsDialogOpen(false);
    form.reset();
  };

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
          <p className="text-muted-foreground" data-testid="text-siap-dokumen-subtitle">Kelola kelengkapan dokumen untuk ISO 37001</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-document">
              <Plus className="w-4 h-4 mr-2" /> Tambah Dokumen
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle data-testid="text-dialog-title">Tambah Dokumen Baru</DialogTitle>
              <DialogDescription data-testid="text-dialog-description">Daftarkan dokumen baru ke dalam sistem</DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="clause"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Klausul ISO 37001</FormLabel>
                        <Select onValueChange={(value) => {
                          const clause = iso37001Clauses.find(c => c.clause === value);
                          field.onChange(value);
                          if (clause) {
                            form.setValue("clauseTitle", clause.title);
                          }
                        }} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-clause">
                              <SelectValue placeholder="Pilih klausul" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {iso37001Clauses.map((c) => (
                              <SelectItem key={c.clause} value={c.clause} data-testid={`option-clause-${c.clause}`}>
                                {c.clause} - {c.title}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="documentType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tipe Dokumen</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-doc-type">
                              <SelectValue placeholder="Pilih tipe" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="kebijakan" data-testid="option-type-kebijakan">Kebijakan</SelectItem>
                            <SelectItem value="prosedur" data-testid="option-type-prosedur">Prosedur</SelectItem>
                            <SelectItem value="instruksi-kerja" data-testid="option-type-ik">Instruksi Kerja</SelectItem>
                            <SelectItem value="formulir" data-testid="option-type-formulir">Formulir</SelectItem>
                            <SelectItem value="rekaman" data-testid="option-type-rekaman">Rekaman</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="documentName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nama Dokumen</FormLabel>
                      <FormControl>
                        <Input placeholder="Contoh: POL-SMAP-001 Kebijakan Anti Penyuapan" {...field} data-testid="input-doc-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="version"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Versi</FormLabel>
                        <FormControl>
                          <Input placeholder="1.0" {...field} data-testid="input-version" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="owner"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Owner</FormLabel>
                        <FormControl>
                          <Input placeholder="Nama penanggung jawab" {...field} data-testid="input-owner" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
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
                  <Button type="submit" data-testid="button-save-document">Simpan</Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="lg:col-span-2" data-testid="card-readiness">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground" data-testid="text-readiness-label">Kesiapan Dokumen</p>
                <p className="text-3xl font-bold text-primary" data-testid="text-readiness-value">{readinessPercentage}%</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <FolderOpen className="w-6 h-6 text-primary" />
              </div>
            </div>
            <Progress value={readinessPercentage} className="h-2" data-testid="progress-readiness" />
            <p className="text-xs text-muted-foreground mt-2" data-testid="text-readiness-detail">{stats.approved} dari {stats.total} dokumen sudah approved</p>
          </CardContent>
        </Card>

        <Card data-testid="card-stat-approved">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground" data-testid="text-approved-label">Approved</p>
                <p className="text-2xl font-bold text-emerald-600" data-testid="text-approved-value">{stats.approved}</p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-emerald-500/30" />
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-stat-review">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground" data-testid="text-review-label">Review/Draft</p>
                <p className="text-2xl font-bold text-amber-600" data-testid="text-review-value">{stats.review + stats.draft}</p>
              </div>
              <Clock className="w-8 h-8 text-amber-500/30" />
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-stat-missing">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground" data-testid="text-missing-label">Belum Ada</p>
                <p className="text-2xl font-bold text-red-600" data-testid="text-missing-value">{stats.belumAda}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-500/30" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card data-testid="card-document-list">
        <CardHeader>
          <CardTitle data-testid="text-list-title">Daftar Dokumen SMAP</CardTitle>
          <CardDescription data-testid="text-list-description">Dokumen yang diperlukan untuk kepatuhan ISO 37001</CardDescription>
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
                  <SelectItem value="all" data-testid="option-filter-all">Semua Status</SelectItem>
                  <SelectItem value="approved" data-testid="option-filter-approved">Approved</SelectItem>
                  <SelectItem value="review" data-testid="option-filter-review">Review</SelectItem>
                  <SelectItem value="draft" data-testid="option-filter-draft">Draft</SelectItem>
                  <SelectItem value="belum-ada" data-testid="option-filter-missing">Belum Ada</SelectItem>
                  <SelectItem value="expired" data-testid="option-filter-expired">Expired</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-[140px]" data-testid="select-filter-type">
                  <SelectValue placeholder="Tipe" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all" data-testid="option-type-all">Semua Tipe</SelectItem>
                  <SelectItem value="kebijakan" data-testid="option-type-kebijakan-filter">Kebijakan</SelectItem>
                  <SelectItem value="prosedur" data-testid="option-type-prosedur-filter">Prosedur</SelectItem>
                  <SelectItem value="instruksi-kerja" data-testid="option-type-ik-filter">Instruksi Kerja</SelectItem>
                  <SelectItem value="formulir" data-testid="option-type-formulir-filter">Formulir</SelectItem>
                  <SelectItem value="rekaman" data-testid="option-type-rekaman-filter">Rekaman</SelectItem>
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
                    <TableCell className="font-medium" data-testid={`cell-clause-${doc.id}`}>{doc.clause}</TableCell>
                    <TableCell data-testid={`cell-name-${doc.id}`}>
                      <div>
                        <p className="font-medium">{doc.documentName}</p>
                        <p className="text-xs text-muted-foreground">{doc.clauseTitle}</p>
                      </div>
                    </TableCell>
                    <TableCell data-testid={`cell-type-${doc.id}`}>{getTypeBadge(doc.documentType)}</TableCell>
                    <TableCell data-testid={`cell-status-${doc.id}`}>{getStatusBadge(doc.status)}</TableCell>
                    <TableCell data-testid={`cell-version-${doc.id}`}>{doc.version || "-"}</TableCell>
                    <TableCell data-testid={`cell-owner-${doc.id}`}>{doc.owner || "-"}</TableCell>
                    <TableCell data-testid={`cell-updated-${doc.id}`}>{doc.lastUpdated || "-"}</TableCell>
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
