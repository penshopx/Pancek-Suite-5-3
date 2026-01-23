import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { FileSignature, Search, CheckCircle2, Clock, FileText, Pen } from "lucide-react";
import type { Policy, PolicyAcknowledgement } from "@shared/schema";

const mockPolicies: Policy[] = [
  {
    id: "1",
    title: "Kebijakan Anti Penyuapan",
    version: "2.0",
    summary: "Kebijakan perusahaan tentang pencegahan dan penanganan penyuapan sesuai ISO 37001",
    effectiveDate: "2024-01-01",
    category: "Anti-Bribery",
  },
  {
    id: "2",
    title: "Kode Etik Karyawan",
    version: "3.1",
    summary: "Standar perilaku dan etika yang harus dipatuhi seluruh karyawan",
    effectiveDate: "2024-01-01",
    category: "Ethics",
  },
  {
    id: "3",
    title: "Kebijakan Gratifikasi",
    version: "1.5",
    summary: "Aturan tentang penerimaan dan pemberian hadiah serta gratifikasi",
    effectiveDate: "2024-01-01",
    category: "Compliance",
  },
  {
    id: "4",
    title: "Kebijakan Whistleblowing",
    version: "2.2",
    summary: "Prosedur pelaporan pelanggaran dan perlindungan pelapor",
    effectiveDate: "2024-01-01",
    category: "Compliance",
  },
];

const mockAcknowledgements: PolicyAcknowledgement[] = [
  {
    id: "1",
    policyId: "1",
    policyTitle: "Kebijakan Anti Penyuapan",
    userName: "Ahmad Wijaya",
    userPosition: "Manager Pengadaan",
    acknowledged: true,
    acknowledgedAt: "2024-01-15",
    digitalSignature: "AW-2024-001",
  },
  {
    id: "2",
    policyId: "2",
    policyTitle: "Kode Etik Karyawan",
    userName: "Siti Rahma",
    userPosition: "Finance Director",
    acknowledged: true,
    acknowledgedAt: "2024-01-16",
    digitalSignature: "SR-2024-002",
  },
];

export default function PolicyAcknowledgement() {
  const [policies] = useState<Policy[]>(mockPolicies);
  const [acknowledgements, setAcknowledgements] = useState<PolicyAcknowledgement[]>(mockAcknowledgements);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedPolicy, setSelectedPolicy] = useState<Policy | null>(null);
  const [formData, setFormData] = useState({
    userName: "",
    userPosition: "",
    understood: false,
    agree: false,
  });

  const filteredPolicies = policies.filter(
    (p) =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isAcknowledged = (policyId: string) => {
    return acknowledgements.some((a) => a.policyId === policyId);
  };

  const handleAcknowledge = () => {
    if (!selectedPolicy || !formData.userName || !formData.understood || !formData.agree) return;

    const ack: PolicyAcknowledgement = {
      id: String(Date.now()),
      policyId: selectedPolicy.id,
      policyTitle: selectedPolicy.title,
      userName: formData.userName,
      userPosition: formData.userPosition,
      acknowledged: true,
      acknowledgedAt: new Date().toISOString().split("T")[0],
      digitalSignature: `${formData.userName.split(" ").map((n) => n[0]).join("")}-${new Date().getFullYear()}-${String(acknowledgements.length + 1).padStart(3, "0")}`,
    };

    setAcknowledgements([ack, ...acknowledgements]);
    setFormData({ userName: "", userPosition: "", understood: false, agree: false });
    setSelectedPolicy(null);
    setIsDialogOpen(false);
  };

  const openAcknowledgeDialog = (policy: Policy) => {
    setSelectedPolicy(policy);
    setIsDialogOpen(true);
  };

  const stats = {
    total: policies.length,
    acknowledged: acknowledgements.length,
    pending: policies.length - new Set(acknowledgements.map((a) => a.policyId)).size,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2" data-testid="text-page-title">
          <FileSignature className="w-6 h-6 text-primary" />
          Policy Acknowledgement
        </h1>
        <p className="text-muted-foreground">Bukti pembacaan dan pemahaman kebijakan dengan tanda tangan digital</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Kebijakan</p>
            <p className="text-2xl font-bold">{stats.total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Sudah Diakui</p>
            <p className="text-2xl font-bold text-emerald-500">{new Set(acknowledgements.map((a) => a.policyId)).size}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Belum Diakui</p>
            <p className="text-2xl font-bold text-amber-500">{stats.pending}</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Cari kebijakan..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-9"
          data-testid="input-search"
        />
      </div>

      {/* Policies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredPolicies.map((policy) => {
          const acknowledged = isAcknowledged(policy.id);
          return (
            <Card key={policy.id} className={acknowledged ? "border-emerald-500/30" : ""} data-testid={`card-policy-${policy.id}`}>
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{policy.title}</CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">v{policy.version}</Badge>
                        <Badge variant="secondary" className="text-xs">{policy.category}</Badge>
                      </div>
                    </div>
                  </div>
                  {acknowledged ? (
                    <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Acknowledged
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 dark:text-amber-400">
                      <Clock className="w-3 h-3 mr-1" />
                      Pending
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">{policy.summary}</CardDescription>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">
                    Berlaku: {policy.effectiveDate}
                  </p>
                  {!acknowledged && (
                    <Button size="sm" onClick={() => openAcknowledgeDialog(policy)} data-testid={`button-acknowledge-${policy.id}`}>
                      <Pen className="w-3 h-3 mr-1" />
                      Tandatangani
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Acknowledgements */}
      {acknowledgements.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Riwayat Acknowledgement</CardTitle>
            <CardDescription>Daftar tanda tangan digital terbaru</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {acknowledgements.slice(0, 5).map((ack) => (
                <div key={ack.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div>
                    <p className="font-medium text-sm">{ack.policyTitle}</p>
                    <p className="text-xs text-muted-foreground">{ack.userName} - {ack.userPosition}</p>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="font-mono text-xs">{ack.digitalSignature}</Badge>
                    <p className="text-xs text-muted-foreground mt-1">{ack.acknowledgedAt}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Acknowledge Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Tanda Tangan Digital</DialogTitle>
            <DialogDescription>
              Dengan menandatangani, Anda menyatakan telah membaca dan memahami kebijakan ini.
            </DialogDescription>
          </DialogHeader>
          {selectedPolicy && (
            <div className="space-y-4 py-4">
              <div className="p-4 rounded-lg bg-muted/50">
                <p className="font-medium">{selectedPolicy.title}</p>
                <p className="text-sm text-muted-foreground mt-1">{selectedPolicy.summary}</p>
                <p className="text-xs text-muted-foreground mt-2">Versi {selectedPolicy.version} - Berlaku sejak {selectedPolicy.effectiveDate}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nama Lengkap</Label>
                  <Input
                    id="name"
                    value={formData.userName}
                    onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
                    placeholder="Nama Anda"
                    data-testid="input-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="position">Jabatan</Label>
                  <Input
                    id="position"
                    value={formData.userPosition}
                    onChange={(e) => setFormData({ ...formData, userPosition: e.target.value })}
                    placeholder="Jabatan Anda"
                    data-testid="input-position"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="understood"
                    checked={formData.understood}
                    onCheckedChange={(checked) => setFormData({ ...formData, understood: checked === true })}
                    data-testid="checkbox-understood"
                  />
                  <Label htmlFor="understood" className="text-sm cursor-pointer">
                    Saya menyatakan telah membaca dan memahami seluruh isi kebijakan ini.
                  </Label>
                </div>
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="agree"
                    checked={formData.agree}
                    onCheckedChange={(checked) => setFormData({ ...formData, agree: checked === true })}
                    data-testid="checkbox-agree"
                  />
                  <Label htmlFor="agree" className="text-sm cursor-pointer">
                    Saya setuju untuk mematuhi kebijakan ini dalam menjalankan tugas dan tanggung jawab saya.
                  </Label>
                </div>
              </div>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Batal</Button>
            <Button
              onClick={handleAcknowledge}
              disabled={!formData.userName || !formData.understood || !formData.agree}
              data-testid="button-sign"
            >
              <Pen className="w-4 h-4 mr-2" />
              Tandatangani
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
