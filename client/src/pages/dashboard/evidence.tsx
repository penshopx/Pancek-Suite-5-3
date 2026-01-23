import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, FolderLock, Search, FileText, Image, Video, Mic, File, Download } from "lucide-react";
import type { Evidence } from "@shared/schema";

const mockEvidence: Evidence[] = [
  {
    id: "1",
    title: "Kebijakan Anti Penyuapan v2.0",
    description: "Dokumen kebijakan anti penyuapan perusahaan terbaru",
    clause: "5.2",
    evidenceType: "dokumen",
    fileName: "kebijakan-anti-penyuapan-v2.pdf",
    fileSize: "2.4 MB",
    uploadedBy: "Compliance Officer",
    tags: ["kebijakan", "ISO 37001", "leadership"],
    createdAt: "2024-01-20",
  },
  {
    id: "2",
    title: "Rekaman Training Anti Korupsi",
    description: "Rekaman sesi training awareness anti korupsi Q1 2024",
    clause: "7.2",
    evidenceType: "rekaman",
    fileName: "training-anti-korupsi-q1-2024.mp3",
    fileSize: "45.2 MB",
    uploadedBy: "HR Manager",
    tags: ["training", "awareness", "competence"],
    createdAt: "2024-01-18",
  },
  {
    id: "3",
    title: "Foto Papan Whistleblowing",
    description: "Dokumentasi pemasangan papan informasi whistleblowing",
    clause: "8.9",
    evidenceType: "foto",
    fileName: "papan-whistleblowing.jpg",
    fileSize: "3.1 MB",
    uploadedBy: "Admin",
    tags: ["whistleblowing", "komunikasi", "internal"],
    createdAt: "2024-01-15",
  },
  {
    id: "4",
    title: "Prosedur Due Diligence",
    description: "SOP screening pihak ketiga",
    clause: "8.2",
    evidenceType: "dokumen",
    fileName: "sop-due-diligence.pdf",
    fileSize: "1.8 MB",
    uploadedBy: "Legal Manager",
    tags: ["SOP", "due diligence", "third party"],
    createdAt: "2024-01-10",
  },
];

const clauses = [
  { value: "4", label: "4 - Konteks Organisasi" },
  { value: "5", label: "5 - Kepemimpinan" },
  { value: "5.2", label: "5.2 - Kebijakan Anti Penyuapan" },
  { value: "6", label: "6 - Perencanaan" },
  { value: "7", label: "7 - Dukungan" },
  { value: "7.2", label: "7.2 - Kompetensi" },
  { value: "8", label: "8 - Operasi" },
  { value: "8.2", label: "8.2 - Due Diligence" },
  { value: "8.9", label: "8.9 - Pelaporan" },
  { value: "9", label: "9 - Evaluasi Kinerja" },
  { value: "10", label: "10 - Perbaikan" },
];

function getTypeIcon(type: string) {
  switch (type) {
    case "dokumen":
      return <FileText className="w-5 h-5 text-blue-500" />;
    case "foto":
      return <Image className="w-5 h-5 text-emerald-500" />;
    case "video":
      return <Video className="w-5 h-5 text-violet-500" />;
    case "rekaman":
      return <Mic className="w-5 h-5 text-amber-500" />;
    default:
      return <File className="w-5 h-5 text-muted-foreground" />;
  }
}

export default function EvidenceVault() {
  const [evidence, setEvidence] = useState<Evidence[]>(mockEvidence);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newEvidence, setNewEvidence] = useState({
    title: "",
    description: "",
    clause: "5.2",
    evidenceType: "dokumen" as Evidence["evidenceType"],
    fileName: "",
    fileSize: "",
    uploadedBy: "",
    tags: [] as string[],
  });
  const [tagInput, setTagInput] = useState("");

  const filteredEvidence = evidence.filter(
    (e) =>
      e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.clause.includes(searchTerm) ||
      e.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleAddTag = () => {
    if (tagInput.trim() && !newEvidence.tags.includes(tagInput.trim())) {
      setNewEvidence({ ...newEvidence, tags: [...newEvidence.tags, tagInput.trim()] });
      setTagInput("");
    }
  };

  const handleRemoveTag = (tag: string) => {
    setNewEvidence({ ...newEvidence, tags: newEvidence.tags.filter((t) => t !== tag) });
  };

  const handleAdd = () => {
    const item: Evidence = {
      id: String(Date.now()),
      ...newEvidence,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setEvidence([item, ...evidence]);
    setNewEvidence({
      title: "",
      description: "",
      clause: "5.2",
      evidenceType: "dokumen",
      fileName: "",
      fileSize: "",
      uploadedBy: "",
      tags: [],
    });
    setIsDialogOpen(false);
  };

  const stats = {
    total: evidence.length,
    dokumen: evidence.filter((e) => e.evidenceType === "dokumen").length,
    rekaman: evidence.filter((e) => e.evidenceType === "rekaman").length,
    foto: evidence.filter((e) => e.evidenceType === "foto" || e.evidenceType === "video").length,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2" data-testid="text-page-title">
            <FolderLock className="w-6 h-6 text-primary" />
            SMAP Evidence Vault
          </h1>
          <p className="text-muted-foreground">Penyimpanan bukti SMAP per klausul ISO 37001</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-evidence">
              <Plus className="w-4 h-4 mr-2" />
              Upload Bukti
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Upload Bukti SMAP</DialogTitle>
              <DialogDescription>Tambahkan bukti kepatuhan ISO 37001</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">Judul</Label>
                <Input
                  id="title"
                  value={newEvidence.title}
                  onChange={(e) => setNewEvidence({ ...newEvidence, title: e.target.value })}
                  placeholder="Nama dokumen/bukti"
                  data-testid="input-title"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Deskripsi</Label>
                <Textarea
                  id="description"
                  value={newEvidence.description}
                  onChange={(e) => setNewEvidence({ ...newEvidence, description: e.target.value })}
                  placeholder="Penjelasan singkat tentang bukti"
                  data-testid="input-description"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Klausul ISO 37001</Label>
                  <Select
                    value={newEvidence.clause}
                    onValueChange={(value) => setNewEvidence({ ...newEvidence, clause: value })}
                  >
                    <SelectTrigger data-testid="select-clause">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {clauses.map((c) => (
                        <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Tipe</Label>
                  <Select
                    value={newEvidence.evidenceType}
                    onValueChange={(value) => setNewEvidence({ ...newEvidence, evidenceType: value as Evidence["evidenceType"] })}
                  >
                    <SelectTrigger data-testid="select-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dokumen">Dokumen</SelectItem>
                      <SelectItem value="rekaman">Rekaman</SelectItem>
                      <SelectItem value="foto">Foto</SelectItem>
                      <SelectItem value="video">Video</SelectItem>
                      <SelectItem value="lainnya">Lainnya</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fileName">Nama File</Label>
                  <Input
                    id="fileName"
                    value={newEvidence.fileName}
                    onChange={(e) => setNewEvidence({ ...newEvidence, fileName: e.target.value })}
                    placeholder="dokumen.pdf"
                    data-testid="input-filename"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fileSize">Ukuran File</Label>
                  <Input
                    id="fileSize"
                    value={newEvidence.fileSize}
                    onChange={(e) => setNewEvidence({ ...newEvidence, fileSize: e.target.value })}
                    placeholder="2.5 MB"
                    data-testid="input-filesize"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="uploader">Diupload Oleh</Label>
                <Input
                  id="uploader"
                  value={newEvidence.uploadedBy}
                  onChange={(e) => setNewEvidence({ ...newEvidence, uploadedBy: e.target.value })}
                  placeholder="Nama/jabatan"
                  data-testid="input-uploader"
                />
              </div>
              <div className="space-y-2">
                <Label>Tags</Label>
                <div className="flex gap-2">
                  <Input
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    placeholder="Tambah tag"
                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAddTag())}
                    data-testid="input-tag"
                  />
                  <Button type="button" variant="outline" onClick={handleAddTag}>+</Button>
                </div>
                {newEvidence.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {newEvidence.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="cursor-pointer" onClick={() => handleRemoveTag(tag)}>
                        {tag} x
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Batal</Button>
              <Button onClick={handleAdd} disabled={!newEvidence.title || !newEvidence.fileName} data-testid="button-save">
                Simpan Bukti
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Bukti</p>
            <p className="text-2xl font-bold">{stats.total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Dokumen</p>
            <p className="text-2xl font-bold text-blue-500">{stats.dokumen}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Rekaman</p>
            <p className="text-2xl font-bold text-amber-500">{stats.rekaman}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Foto/Video</p>
            <p className="text-2xl font-bold text-emerald-500">{stats.foto}</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Cari bukti, klausul, atau tag..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-9"
          data-testid="input-search"
        />
      </div>

      {/* Evidence Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredEvidence.map((item) => (
          <Card key={item.id} className="hover-elevate" data-testid={`card-evidence-${item.id}`}>
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                  {getTypeIcon(item.evidenceType)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{item.title}</p>
                  <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{item.description}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="outline" className="text-xs">Klausul {item.clause}</Badge>
                    <Badge variant="secondary" className="text-xs capitalize">{item.evidenceType}</Badge>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {item.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs bg-primary/10 text-primary">{tag}</Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t">
                    <div className="text-xs text-muted-foreground">
                      <p>{item.fileName}</p>
                      <p>{item.fileSize} - {item.uploadedBy}</p>
                    </div>
                    <Button size="icon" variant="ghost">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
