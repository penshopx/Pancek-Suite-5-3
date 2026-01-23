import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CheckSquare, Plus, CheckCircle2, XCircle, AlertTriangle, Search } from "lucide-react";
import type { PreDecision } from "@shared/schema";

const mockDecisions: PreDecision[] = [
  {
    id: "1",
    decisionTitle: "Penunjukan vendor tanpa tender",
    decisionContext: "Vendor tunggal untuk proyek urgent dengan deadline ketat",
    q1Legal: true,
    q2Ethical: true,
    q3Transparent: false,
    q4Documented: true,
    q5Reversible: true,
    allPassed: false,
    decision: "escalate",
    notes: "Perlu persetujuan direksi karena tidak transparan",
    createdAt: "2024-01-20",
  },
  {
    id: "2",
    decisionTitle: "Pemberian diskon khusus ke klien",
    decisionContext: "Klien lama meminta diskon 30% untuk kontrak baru",
    q1Legal: true,
    q2Ethical: true,
    q3Transparent: true,
    q4Documented: true,
    q5Reversible: true,
    allPassed: true,
    decision: "proceed",
    notes: "Semua kriteria terpenuhi, dapat dilanjutkan",
    createdAt: "2024-01-18",
  },
  {
    id: "3",
    decisionTitle: "Menerima undangan makan malam dari vendor",
    decisionContext: "Vendor mengundang tim procurement untuk dinner",
    q1Legal: true,
    q2Ethical: false,
    q3Transparent: true,
    q4Documented: false,
    q5Reversible: true,
    allPassed: false,
    decision: "stop",
    notes: "Potensi conflict of interest - tidak etis diterima",
    createdAt: "2024-01-15",
  },
];

const questions = [
  { key: "q1Legal", label: "Apakah keputusan ini LEGAL?", description: "Sesuai dengan hukum dan peraturan yang berlaku" },
  { key: "q2Ethical", label: "Apakah keputusan ini ETIS?", description: "Sesuai dengan nilai-nilai moral dan kode etik" },
  { key: "q3Transparent", label: "Apakah keputusan ini TRANSPARAN?", description: "Dapat dipertanggungjawabkan secara terbuka" },
  { key: "q4Documented", label: "Apakah keputusan ini TERDOKUMENTASI?", description: "Ada jejak audit yang jelas" },
  { key: "q5Reversible", label: "Apakah keputusan ini dapat DIREVISI?", description: "Dapat diperbaiki jika terjadi kesalahan" },
];

function getDecisionBadge(decision: string) {
  switch (decision) {
    case "proceed":
      return <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"><CheckCircle2 className="w-3 h-3 mr-1" /> Proceed</Badge>;
    case "stop":
      return <Badge variant="destructive"><XCircle className="w-3 h-3 mr-1" /> Stop</Badge>;
    case "escalate":
      return <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 dark:text-amber-400"><AlertTriangle className="w-3 h-3 mr-1" /> Escalate</Badge>;
    default:
      return <Badge variant="secondary">{decision}</Badge>;
  }
}

export default function PreDecisionCheck() {
  const [decisions, setDecisions] = useState<PreDecision[]>(mockDecisions);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newDecision, setNewDecision] = useState({
    decisionTitle: "",
    decisionContext: "",
    q1Legal: false,
    q2Ethical: false,
    q3Transparent: false,
    q4Documented: false,
    q5Reversible: false,
    notes: "",
  });

  const filteredDecisions = decisions.filter(
    (d) =>
      d.decisionTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.decisionContext.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    const allPassed = newDecision.q1Legal && newDecision.q2Ethical && newDecision.q3Transparent && newDecision.q4Documented && newDecision.q5Reversible;
    const passedCount = [newDecision.q1Legal, newDecision.q2Ethical, newDecision.q3Transparent, newDecision.q4Documented, newDecision.q5Reversible].filter(Boolean).length;
    
    let decision: PreDecision["decision"] = "proceed";
    if (!allPassed) {
      decision = passedCount >= 3 ? "escalate" : "stop";
    }

    const item: PreDecision = {
      id: String(Date.now()),
      ...newDecision,
      allPassed,
      decision,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setDecisions([item, ...decisions]);
    setNewDecision({
      decisionTitle: "",
      decisionContext: "",
      q1Legal: false,
      q2Ethical: false,
      q3Transparent: false,
      q4Documented: false,
      q5Reversible: false,
      notes: "",
    });
    setIsDialogOpen(false);
  };

  const passedCount = [newDecision.q1Legal, newDecision.q2Ethical, newDecision.q3Transparent, newDecision.q4Documented, newDecision.q5Reversible].filter(Boolean).length;

  const stats = {
    total: decisions.length,
    proceed: decisions.filter((d) => d.decision === "proceed").length,
    escalate: decisions.filter((d) => d.decision === "escalate").length,
    stop: decisions.filter((d) => d.decision === "stop").length,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2" data-testid="text-page-title">
            <CheckSquare className="w-6 h-6 text-primary" />
            Pre-Decision Checklist
          </h1>
          <p className="text-muted-foreground">Stop & Check 60 detik sebelum keputusan berisiko</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-decision">
              <Plus className="w-4 h-4 mr-2" />
              Checklist Baru
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Pre-Decision Checklist</DialogTitle>
              <DialogDescription>5 pertanyaan kunci sebelum mengambil keputusan</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">Judul Keputusan</Label>
                <Input
                  id="title"
                  value={newDecision.decisionTitle}
                  onChange={(e) => setNewDecision({ ...newDecision, decisionTitle: e.target.value })}
                  placeholder="Apa keputusan yang akan diambil?"
                  data-testid="input-title"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="context">Konteks</Label>
                <Textarea
                  id="context"
                  value={newDecision.decisionContext}
                  onChange={(e) => setNewDecision({ ...newDecision, decisionContext: e.target.value })}
                  placeholder="Jelaskan situasi dan konteks keputusan"
                  data-testid="input-context"
                />
              </div>

              <div className="space-y-3 p-4 rounded-lg bg-muted/50">
                <p className="font-medium text-sm">5 Pertanyaan Kunci:</p>
                {questions.map((q, index) => (
                  <div key={q.key} className="flex items-start gap-3">
                    <Checkbox
                      id={q.key}
                      checked={newDecision[q.key as keyof typeof newDecision] as boolean}
                      onCheckedChange={(checked) => 
                        setNewDecision({ ...newDecision, [q.key]: checked === true })
                      }
                      data-testid={`checkbox-${q.key}`}
                    />
                    <div className="flex-1">
                      <Label htmlFor={q.key} className="text-sm font-medium cursor-pointer">
                        {index + 1}. {q.label}
                      </Label>
                      <p className="text-xs text-muted-foreground">{q.description}</p>
                    </div>
                  </div>
                ))}
                <div className="pt-2 border-t">
                  <p className="text-sm font-medium">
                    Hasil: <span className={passedCount === 5 ? "text-emerald-500" : passedCount >= 3 ? "text-amber-500" : "text-red-500"}>{passedCount}/5 terpenuhi</span>
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Catatan</Label>
                <Textarea
                  id="notes"
                  value={newDecision.notes}
                  onChange={(e) => setNewDecision({ ...newDecision, notes: e.target.value })}
                  placeholder="Catatan tambahan..."
                  data-testid="input-notes"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Batal</Button>
              <Button onClick={handleAdd} disabled={!newDecision.decisionTitle} data-testid="button-save">
                Simpan Checklist
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Checklist</p>
            <p className="text-2xl font-bold">{stats.total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Proceed</p>
            <p className="text-2xl font-bold text-emerald-500">{stats.proceed}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Escalate</p>
            <p className="text-2xl font-bold text-amber-500">{stats.escalate}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Stop</p>
            <p className="text-2xl font-bold text-red-500">{stats.stop}</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Cari checklist..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-9"
          data-testid="input-search"
        />
      </div>

      {/* Decision Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredDecisions.map((decision) => (
          <Card key={decision.id} data-testid={`card-decision-${decision.id}`}>
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <CardTitle className="text-lg">{decision.decisionTitle}</CardTitle>
                  <CardDescription className="line-clamp-2">{decision.decisionContext}</CardDescription>
                </div>
                {getDecisionBadge(decision.decision)}
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-1 mb-3">
                {[decision.q1Legal, decision.q2Ethical, decision.q3Transparent, decision.q4Documented, decision.q5Reversible].map((passed, i) => (
                  <div
                    key={i}
                    className={`w-6 h-6 rounded flex items-center justify-center text-xs font-medium ${
                      passed ? "bg-emerald-500/10 text-emerald-600" : "bg-red-500/10 text-red-600"
                    }`}
                  >
                    {passed ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                  </div>
                ))}
              </div>
              {decision.notes && (
                <p className="text-sm text-muted-foreground">{decision.notes}</p>
              )}
              <p className="text-xs text-muted-foreground mt-2">{decision.createdAt}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
