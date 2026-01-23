import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, FileCheck, Search, CheckCircle2, Clock, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { COI, InsertCOI } from "@shared/schema";

function getStatusBadge(status: string) {
  switch (status) {
    case "approved":
      return <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"><CheckCircle2 className="w-3 h-3 mr-1" /> Disetujui</Badge>;
    case "pending":
      return <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 dark:text-amber-400"><Clock className="w-3 h-3 mr-1" /> Pending</Badge>;
    case "rejected":
      return <Badge variant="secondary" className="bg-red-500/10 text-red-600 dark:text-red-400"><XCircle className="w-3 h-3 mr-1" /> Ditolak</Badge>;
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
}

export default function COIDeclaration() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newCOI, setNewCOI] = useState<InsertCOI>({
    declarantName: "",
    declarantPosition: "",
    relatedParty: "",
    relationship: "",
    conflictNature: "",
  });

  const { data: cois, isLoading } = useQuery<COI[]>({
    queryKey: ["/api/cois"],
  });

  const createMutation = useMutation({
    mutationFn: (data: InsertCOI) => apiRequest("POST", "/api/cois", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cois"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
      setIsDialogOpen(false);
      setNewCOI({
        declarantName: "",
        declarantPosition: "",
        relatedParty: "",
        relationship: "",
        conflictNature: "",
      });
      toast({ title: "Deklarasi berhasil dikirim" });
    },
    onError: () => {
      toast({ title: "Gagal mengirim deklarasi", variant: "destructive" });
    },
  });

  const filteredCOIs = cois?.filter(
    (coi) =>
      coi.declarantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coi.relatedParty.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const handleAddCOI = () => {
    if (!newCOI.declarantName || !newCOI.relatedParty || !newCOI.conflictNature) return;
    createMutation.mutate(newCOI);
  };

  const stats = {
    total: cois?.length || 0,
    pending: cois?.filter((c) => c.status === "pending").length || 0,
    approved: cois?.filter((c) => c.status === "approved").length || 0,
    rejected: cois?.filter((c) => c.status === "rejected").length || 0,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2" data-testid="text-page-title">
            <FileCheck className="w-6 h-6 text-primary" />
            COI Declaration
          </h1>
          <p className="text-muted-foreground">Deklarasi benturan kepentingan digital</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-coi">
              <Plus className="w-4 h-4 mr-2" />
              Deklarasi Baru
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Deklarasi Benturan Kepentingan</DialogTitle>
              <DialogDescription>Laporkan potensi konflik kepentingan</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nama Lengkap</Label>
                  <Input
                    id="name"
                    value={newCOI.declarantName}
                    onChange={(e) => setNewCOI({ ...newCOI, declarantName: e.target.value })}
                    placeholder="Nama Anda"
                    data-testid="input-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="position">Jabatan</Label>
                  <Input
                    id="position"
                    value={newCOI.declarantPosition}
                    onChange={(e) => setNewCOI({ ...newCOI, declarantPosition: e.target.value })}
                    placeholder="Jabatan Anda"
                    data-testid="input-position"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="party">Pihak Terkait</Label>
                <Input
                  id="party"
                  value={newCOI.relatedParty}
                  onChange={(e) => setNewCOI({ ...newCOI, relatedParty: e.target.value })}
                  placeholder="Nama perusahaan/individu terkait"
                  data-testid="input-party"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="relationship">Hubungan</Label>
                <Input
                  id="relationship"
                  value={newCOI.relationship}
                  onChange={(e) => setNewCOI({ ...newCOI, relationship: e.target.value })}
                  placeholder="Jelaskan hubungan Anda dengan pihak terkait"
                  data-testid="input-relationship"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="conflict">Sifat Konflik</Label>
                <Textarea
                  id="conflict"
                  value={newCOI.conflictNature}
                  onChange={(e) => setNewCOI({ ...newCOI, conflictNature: e.target.value })}
                  placeholder="Jelaskan potensi konflik kepentingan"
                  data-testid="input-conflict"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Batal
              </Button>
              <Button 
                onClick={handleAddCOI} 
                disabled={!newCOI.declarantName || !newCOI.relatedParty || !newCOI.conflictNature || createMutation.isPending}
                data-testid="button-save-coi"
              >
                {createMutation.isPending ? "Mengirim..." : "Submit Deklarasi"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Deklarasi</p>
            <p className="text-2xl font-bold">{stats.total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Pending</p>
            <p className="text-2xl font-bold text-amber-500">{stats.pending}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Disetujui</p>
            <p className="text-2xl font-bold text-emerald-500">{stats.approved}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Ditolak</p>
            <p className="text-2xl font-bold text-red-500">{stats.rejected}</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Cari deklarasi..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-9"
          data-testid="input-search"
        />
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="space-y-3 p-4">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : filteredCOIs.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <FileCheck className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Belum ada deklarasi COI</p>
              <p className="text-sm">Klik "Deklarasi Baru" untuk memulai</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Deklarator</TableHead>
                  <TableHead>Pihak Terkait</TableHead>
                  <TableHead>Hubungan</TableHead>
                  <TableHead>Sifat Konflik</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCOIs.map((coi) => (
                  <TableRow key={coi.id} data-testid={`row-coi-${coi.id}`}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{coi.declarantName}</p>
                        <p className="text-sm text-muted-foreground">{coi.declarantPosition}</p>
                      </div>
                    </TableCell>
                    <TableCell>{coi.relatedParty}</TableCell>
                    <TableCell className="max-w-[150px] truncate">{coi.relationship}</TableCell>
                    <TableCell className="max-w-[200px] truncate">{coi.conflictNature}</TableCell>
                    <TableCell>{getStatusBadge(coi.status)}</TableCell>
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
