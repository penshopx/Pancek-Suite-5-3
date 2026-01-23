import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Plus, Users, Search, CheckCircle2, AlertTriangle, XCircle, Clock } from "lucide-react";
import type { ThirdParty } from "@shared/schema";

const mockThirdParties: ThirdParty[] = [
  {
    id: "1",
    companyName: "PT Mitra Sejahtera",
    companyType: "vendor",
    registrationNumber: "AHU-12345",
    country: "Indonesia",
    riskCategory: "low",
    screeningStatus: "passed",
    ownershipScore: 85,
    reputationScore: 90,
    complianceScore: 88,
    overallScore: 88,
    notes: "Vendor terpercaya sejak 2020",
    createdAt: "2024-01-20",
  },
  {
    id: "2",
    companyName: "ABC International Ltd",
    companyType: "agen",
    registrationNumber: "REG-78901",
    country: "Singapore",
    riskCategory: "medium",
    screeningStatus: "flagged",
    ownershipScore: 60,
    reputationScore: 70,
    complianceScore: 55,
    overallScore: 62,
    notes: "Perlu due diligence tambahan - struktur kepemilikan kompleks",
    createdAt: "2024-01-18",
  },
  {
    id: "3",
    companyName: "PT Kontraktor Prima",
    companyType: "kontraktor",
    registrationNumber: "AHU-56789",
    country: "Indonesia",
    riskCategory: "high",
    screeningStatus: "rejected",
    ownershipScore: 40,
    reputationScore: 35,
    complianceScore: 30,
    overallScore: 35,
    notes: "Ditemukan catatan negatif - tidak direkomendasikan",
    createdAt: "2024-01-15",
  },
];

function getRiskBadge(risk: string) {
  switch (risk) {
    case "low":
      return <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">Low Risk</Badge>;
    case "medium":
      return <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 dark:text-amber-400">Medium Risk</Badge>;
    case "high":
      return <Badge variant="destructive">High Risk</Badge>;
    default:
      return <Badge variant="secondary">{risk}</Badge>;
  }
}

function getStatusBadge(status: string) {
  switch (status) {
    case "passed":
      return <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"><CheckCircle2 className="w-3 h-3 mr-1" /> Passed</Badge>;
    case "pending":
      return <Badge variant="secondary" className="bg-blue-500/10 text-blue-600 dark:text-blue-400"><Clock className="w-3 h-3 mr-1" /> Pending</Badge>;
    case "flagged":
      return <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 dark:text-amber-400"><AlertTriangle className="w-3 h-3 mr-1" /> Flagged</Badge>;
    case "rejected":
      return <Badge variant="secondary" className="bg-red-500/10 text-red-600 dark:text-red-400"><XCircle className="w-3 h-3 mr-1" /> Rejected</Badge>;
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
}

function getScoreColor(score: number) {
  if (score >= 80) return "bg-emerald-500";
  if (score >= 60) return "bg-amber-500";
  return "bg-red-500";
}

export default function ThirdPartyDD() {
  const [parties, setParties] = useState<ThirdParty[]>(mockThirdParties);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newParty, setNewParty] = useState({
    companyName: "",
    companyType: "vendor" as ThirdParty["companyType"],
    registrationNumber: "",
    country: "Indonesia",
    ownershipScore: 50,
    reputationScore: 50,
    complianceScore: 50,
    notes: "",
  });

  const filteredParties = parties.filter(
    (party) =>
      party.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      party.country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    const overallScore = Math.round((newParty.ownershipScore + newParty.reputationScore + newParty.complianceScore) / 3);
    let riskCategory: ThirdParty["riskCategory"] = "low";
    let screeningStatus: ThirdParty["screeningStatus"] = "passed";
    
    if (overallScore < 50) {
      riskCategory = "high";
      screeningStatus = "rejected";
    } else if (overallScore < 70) {
      riskCategory = "medium";
      screeningStatus = "flagged";
    }

    const party: ThirdParty = {
      id: String(Date.now()),
      ...newParty,
      riskCategory,
      screeningStatus,
      overallScore,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setParties([party, ...parties]);
    setNewParty({
      companyName: "",
      companyType: "vendor",
      registrationNumber: "",
      country: "Indonesia",
      ownershipScore: 50,
      reputationScore: 50,
      complianceScore: 50,
      notes: "",
    });
    setIsDialogOpen(false);
  };

  const stats = {
    total: parties.length,
    passed: parties.filter((p) => p.screeningStatus === "passed").length,
    flagged: parties.filter((p) => p.screeningStatus === "flagged").length,
    rejected: parties.filter((p) => p.screeningStatus === "rejected").length,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2" data-testid="text-page-title">
            <Users className="w-6 h-6 text-primary" />
            Third Party Due Diligence
          </h1>
          <p className="text-muted-foreground">Screening vendor dan mitra bisnis</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-party">
              <Plus className="w-4 h-4 mr-2" />
              Screening Baru
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Screening Pihak Ketiga</DialogTitle>
              <DialogDescription>Due diligence untuk vendor/mitra baru</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="company">Nama Perusahaan</Label>
                <Input
                  id="company"
                  value={newParty.companyName}
                  onChange={(e) => setNewParty({ ...newParty, companyName: e.target.value })}
                  placeholder="PT/CV/Ltd..."
                  data-testid="input-company"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Tipe</Label>
                  <Select
                    value={newParty.companyType}
                    onValueChange={(value) => setNewParty({ ...newParty, companyType: value as ThirdParty["companyType"] })}
                  >
                    <SelectTrigger data-testid="select-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vendor">Vendor</SelectItem>
                      <SelectItem value="kontraktor">Kontraktor</SelectItem>
                      <SelectItem value="mitra">Mitra</SelectItem>
                      <SelectItem value="agen">Agen</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="country">Negara</Label>
                  <Input
                    id="country"
                    value={newParty.country}
                    onChange={(e) => setNewParty({ ...newParty, country: e.target.value })}
                    placeholder="Indonesia"
                    data-testid="input-country"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="reg">No. Registrasi</Label>
                <Input
                  id="reg"
                  value={newParty.registrationNumber}
                  onChange={(e) => setNewParty({ ...newParty, registrationNumber: e.target.value })}
                  placeholder="AHU-XXXXX"
                  data-testid="input-registration"
                />
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>Skor Kepemilikan</Label>
                    <span className="text-sm font-medium">{newParty.ownershipScore}%</span>
                  </div>
                  <Input
                    type="range"
                    min="0"
                    max="100"
                    value={newParty.ownershipScore}
                    onChange={(e) => setNewParty({ ...newParty, ownershipScore: Number(e.target.value) })}
                    className="cursor-pointer"
                    data-testid="input-ownership"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>Skor Reputasi</Label>
                    <span className="text-sm font-medium">{newParty.reputationScore}%</span>
                  </div>
                  <Input
                    type="range"
                    min="0"
                    max="100"
                    value={newParty.reputationScore}
                    onChange={(e) => setNewParty({ ...newParty, reputationScore: Number(e.target.value) })}
                    className="cursor-pointer"
                    data-testid="input-reputation"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>Skor Kepatuhan</Label>
                    <span className="text-sm font-medium">{newParty.complianceScore}%</span>
                  </div>
                  <Input
                    type="range"
                    min="0"
                    max="100"
                    value={newParty.complianceScore}
                    onChange={(e) => setNewParty({ ...newParty, complianceScore: Number(e.target.value) })}
                    className="cursor-pointer"
                    data-testid="input-compliance"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Catatan</Label>
                <Textarea
                  id="notes"
                  value={newParty.notes}
                  onChange={(e) => setNewParty({ ...newParty, notes: e.target.value })}
                  placeholder="Hasil due diligence..."
                  data-testid="input-notes"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Batal</Button>
              <Button onClick={handleAdd} disabled={!newParty.companyName} data-testid="button-save">
                Simpan Screening
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Pihak Ketiga</p>
            <p className="text-2xl font-bold">{stats.total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Passed</p>
            <p className="text-2xl font-bold text-emerald-500">{stats.passed}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Flagged</p>
            <p className="text-2xl font-bold text-amber-500">{stats.flagged}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Rejected</p>
            <p className="text-2xl font-bold text-red-500">{stats.rejected}</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Cari perusahaan..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-9"
          data-testid="input-search"
        />
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Perusahaan</TableHead>
                <TableHead>Tipe</TableHead>
                <TableHead>Negara</TableHead>
                <TableHead>Skor</TableHead>
                <TableHead>Risk</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredParties.map((party) => (
                <TableRow key={party.id} data-testid={`row-party-${party.id}`}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{party.companyName}</p>
                      <p className="text-sm text-muted-foreground">{party.registrationNumber}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="capitalize">{party.companyType}</Badge>
                  </TableCell>
                  <TableCell>{party.country}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress value={party.overallScore} className={`h-2 w-16 ${getScoreColor(party.overallScore)}`} />
                      <span className="font-mono text-sm">{party.overallScore}%</span>
                    </div>
                  </TableCell>
                  <TableCell>{getRiskBadge(party.riskCategory)}</TableCell>
                  <TableCell>{getStatusBadge(party.screeningStatus)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
