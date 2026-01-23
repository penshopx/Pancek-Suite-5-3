import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, Shield, Search, Filter, AlertTriangle, CheckCircle2, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Risk, InsertRisk } from "@shared/schema";

function getRiskLevelBadge(level: string) {
  switch (level) {
    case "sangat-tinggi":
      return <Badge variant="destructive">Sangat Tinggi</Badge>;
    case "tinggi":
      return <Badge className="bg-amber-500 text-white">Tinggi</Badge>;
    case "sedang":
      return <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-600 dark:text-yellow-400">Sedang</Badge>;
    case "rendah":
      return <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">Rendah</Badge>;
    default:
      return <Badge variant="secondary">{level}</Badge>;
  }
}

function getStatusBadge(status: string) {
  switch (status) {
    case "open":
      return <Badge variant="outline" className="border-amber-500 text-amber-600"><Clock className="w-3 h-3 mr-1" /> Open</Badge>;
    case "mitigated":
      return <Badge variant="outline" className="border-blue-500 text-blue-600"><Shield className="w-3 h-3 mr-1" /> Mitigated</Badge>;
    case "closed":
      return <Badge variant="outline" className="border-emerald-500 text-emerald-600"><CheckCircle2 className="w-3 h-3 mr-1" /> Closed</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}

function TableSkeleton() {
  return (
    <div className="space-y-3">
      {[1, 2, 3].map((i) => (
        <div key={i} className="flex gap-4 p-4">
          <Skeleton className="h-12 flex-1" />
          <Skeleton className="h-12 w-24" />
          <Skeleton className="h-12 w-16" />
          <Skeleton className="h-12 w-24" />
        </div>
      ))}
    </div>
  );
}

export default function RiskRegister() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newRisk, setNewRisk] = useState<InsertRisk>({
    name: "",
    description: "",
    category: "operasional",
    likelihood: 3,
    impact: 3,
    mitigation: "",
    owner: "",
  });

  const { data: risks, isLoading } = useQuery<Risk[]>({
    queryKey: ["/api/risks"],
  });

  const createMutation = useMutation({
    mutationFn: (data: InsertRisk) => apiRequest("POST", "/api/risks", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/risks"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
      setIsDialogOpen(false);
      setNewRisk({
        name: "",
        description: "",
        category: "operasional",
        likelihood: 3,
        impact: 3,
        mitigation: "",
        owner: "",
      });
      toast({ title: "Risiko berhasil ditambahkan" });
    },
    onError: () => {
      toast({ title: "Gagal menambah risiko", variant: "destructive" });
    },
  });

  const filteredRisks = risks?.filter(
    (risk) =>
      risk.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      risk.description.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const handleAddRisk = () => {
    if (!newRisk.name || !newRisk.owner) return;
    createMutation.mutate(newRisk);
  };

  const stats = {
    total: risks?.length || 0,
    high: risks?.filter((r) => r.riskLevel === "tinggi" || r.riskLevel === "sangat-tinggi").length || 0,
    open: risks?.filter((r) => r.status === "open").length || 0,
    mitigated: risks?.filter((r) => r.status === "mitigated").length || 0,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2" data-testid="text-page-title">
            <Shield className="w-6 h-6 text-primary" />
            Risk Register SMAP
          </h1>
          <p className="text-muted-foreground">Identifikasi dan kelola risiko penyuapan</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-risk">
              <Plus className="w-4 h-4 mr-2" />
              Tambah Risiko
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Tambah Risiko Baru</DialogTitle>
              <DialogDescription>Identifikasi risiko penyuapan baru</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nama Risiko</Label>
                <Input
                  id="name"
                  value={newRisk.name}
                  onChange={(e) => setNewRisk({ ...newRisk, name: e.target.value })}
                  placeholder="Contoh: Risiko Korupsi Pengadaan"
                  data-testid="input-risk-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Deskripsi</Label>
                <Textarea
                  id="description"
                  value={newRisk.description}
                  onChange={(e) => setNewRisk({ ...newRisk, description: e.target.value })}
                  placeholder="Jelaskan risiko secara detail"
                  data-testid="input-risk-description"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Kategori</Label>
                  <Select
                    value={newRisk.category}
                    onValueChange={(value) => setNewRisk({ ...newRisk, category: value as Risk["category"] })}
                  >
                    <SelectTrigger data-testid="select-category">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="operasional">Operasional</SelectItem>
                      <SelectItem value="keuangan">Keuangan</SelectItem>
                      <SelectItem value="reputasi">Reputasi</SelectItem>
                      <SelectItem value="hukum">Hukum</SelectItem>
                      <SelectItem value="strategis">Strategis</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="owner">Penanggung Jawab</Label>
                  <Input
                    id="owner"
                    value={newRisk.owner}
                    onChange={(e) => setNewRisk({ ...newRisk, owner: e.target.value })}
                    placeholder="Nama/jabatan"
                    data-testid="input-owner"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Likelihood (1-5)</Label>
                  <Select
                    value={String(newRisk.likelihood)}
                    onValueChange={(value) => setNewRisk({ ...newRisk, likelihood: Number(value) as 1 | 2 | 3 | 4 | 5 })}
                  >
                    <SelectTrigger data-testid="select-likelihood">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <SelectItem key={n} value={String(n)}>{n} - {n === 1 ? "Sangat Rendah" : n === 2 ? "Rendah" : n === 3 ? "Sedang" : n === 4 ? "Tinggi" : "Sangat Tinggi"}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Impact (1-5)</Label>
                  <Select
                    value={String(newRisk.impact)}
                    onValueChange={(value) => setNewRisk({ ...newRisk, impact: Number(value) as 1 | 2 | 3 | 4 | 5 })}
                  >
                    <SelectTrigger data-testid="select-impact">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <SelectItem key={n} value={String(n)}>{n} - {n === 1 ? "Sangat Rendah" : n === 2 ? "Rendah" : n === 3 ? "Sedang" : n === 4 ? "Tinggi" : "Sangat Tinggi"}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="mitigation">Mitigasi</Label>
                <Textarea
                  id="mitigation"
                  value={newRisk.mitigation}
                  onChange={(e) => setNewRisk({ ...newRisk, mitigation: e.target.value })}
                  placeholder="Langkah mitigasi yang direncanakan"
                  data-testid="input-mitigation"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Batal
              </Button>
              <Button onClick={handleAddRisk} disabled={!newRisk.name || !newRisk.owner || createMutation.isPending} data-testid="button-save-risk">
                {createMutation.isPending ? "Menyimpan..." : "Simpan Risiko"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Risiko</p>
            <p className="text-2xl font-bold">{stats.total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Risiko Tinggi</p>
            <p className="text-2xl font-bold text-amber-500">{stats.high}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Status Open</p>
            <p className="text-2xl font-bold text-blue-500">{stats.open}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Termitigasi</p>
            <p className="text-2xl font-bold text-emerald-500">{stats.mitigated}</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Cari risiko..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
            data-testid="input-search"
          />
        </div>
        <Button variant="outline" size="icon">
          <Filter className="w-4 h-4" />
        </Button>
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <TableSkeleton />
          ) : filteredRisks.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Shield className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Belum ada risiko tercatat</p>
              <p className="text-sm">Klik "Tambah Risiko" untuk memulai</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama Risiko</TableHead>
                  <TableHead>Kategori</TableHead>
                  <TableHead className="text-center">Skor</TableHead>
                  <TableHead>Level</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRisks.map((risk) => (
                  <TableRow key={risk.id} data-testid={`row-risk-${risk.id}`}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{risk.name}</p>
                        <p className="text-sm text-muted-foreground line-clamp-1">{risk.description}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize">{risk.category}</Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="font-mono font-bold">{risk.riskScore}</span>
                    </TableCell>
                    <TableCell>{getRiskLevelBadge(risk.riskLevel)}</TableCell>
                    <TableCell>{risk.owner}</TableCell>
                    <TableCell>{getStatusBadge(risk.status)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
