import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { BarChart3, Plus, TrendingUp, Target, Award } from "lucide-react";
import type { PANCEKScore } from "@shared/schema";

const mockScores: PANCEKScore[] = [
  {
    id: "1",
    assessmentPeriod: "Q4 2023",
    pencegahan: 75,
    akuntabilitas: 82,
    nilaiEtika: 68,
    kepatuhan: 90,
    keberlanjutan: 72,
    komunikasi: 85,
    overallScore: 79,
    maturityLevel: "managed",
    recommendations: [
      "Tingkatkan program pelatihan etika",
      "Perkuat sistem whistleblowing",
    ],
    assessedBy: "Compliance Director",
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    assessmentPeriod: "Q3 2023",
    pencegahan: 70,
    akuntabilitas: 78,
    nilaiEtika: 65,
    kepatuhan: 85,
    keberlanjutan: 68,
    komunikasi: 80,
    overallScore: 74,
    maturityLevel: "defined",
    recommendations: [
      "Implementasi sistem monitoring otomatis",
      "Revisi kebijakan anti penyuapan",
    ],
    assessedBy: "Compliance Director",
    createdAt: "2023-10-15",
  },
];

const dimensions = [
  { key: "pencegahan", label: "Pencegahan", description: "Langkah preventif anti penyuapan", color: "bg-blue-500" },
  { key: "akuntabilitas", label: "Akuntabilitas", description: "Kejelasan tanggung jawab", color: "bg-emerald-500" },
  { key: "nilaiEtika", label: "Nilai Etika", description: "Budaya etika organisasi", color: "bg-amber-500" },
  { key: "kepatuhan", label: "Kepatuhan", description: "Tingkat kepatuhan regulasi", color: "bg-violet-500" },
  { key: "keberlanjutan", label: "Keberlanjutan", description: "Keberlanjutan program", color: "bg-cyan-500" },
  { key: "komunikasi", label: "Komunikasi", description: "Efektivitas komunikasi", color: "bg-pink-500" },
];

const maturityLevels = [
  { value: "initial", label: "Initial", score: "0-20", color: "bg-red-500" },
  { value: "developing", label: "Developing", score: "21-40", color: "bg-orange-500" },
  { value: "defined", label: "Defined", score: "41-60", color: "bg-amber-500" },
  { value: "managed", label: "Managed", score: "61-80", color: "bg-blue-500" },
  { value: "optimized", label: "Optimized", score: "81-100", color: "bg-emerald-500" },
];

function getMaturityBadge(level: string) {
  const maturity = maturityLevels.find((m) => m.value === level);
  if (!maturity) return <Badge variant="secondary">{level}</Badge>;
  return (
    <Badge className={`${maturity.color} text-white`}>
      {maturity.label}
    </Badge>
  );
}

export default function PANCEKScorecard() {
  const [scores, setScores] = useState<PANCEKScore[]>(mockScores);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newScore, setNewScore] = useState({
    assessmentPeriod: "",
    pencegahan: 50,
    akuntabilitas: 50,
    nilaiEtika: 50,
    kepatuhan: 50,
    keberlanjutan: 50,
    komunikasi: 50,
    assessedBy: "",
  });

  const latestScore = scores[0];
  const previousScore = scores[1];

  const handleAdd = () => {
    const overall = Math.round(
      (newScore.pencegahan + newScore.akuntabilitas + newScore.nilaiEtika + newScore.kepatuhan + newScore.keberlanjutan + newScore.komunikasi) / 6
    );
    
    let maturity: PANCEKScore["maturityLevel"] = "initial";
    if (overall >= 81) maturity = "optimized";
    else if (overall >= 61) maturity = "managed";
    else if (overall >= 41) maturity = "defined";
    else if (overall >= 21) maturity = "developing";

    const score: PANCEKScore = {
      id: String(Date.now()),
      ...newScore,
      overallScore: overall,
      maturityLevel: maturity,
      recommendations: [],
      createdAt: new Date().toISOString().split("T")[0],
    };

    setScores([score, ...scores]);
    setNewScore({
      assessmentPeriod: "",
      pencegahan: 50,
      akuntabilitas: 50,
      nilaiEtika: 50,
      kepatuhan: 50,
      keberlanjutan: 50,
      komunikasi: 50,
      assessedBy: "",
    });
    setIsDialogOpen(false);
  };

  const getChange = (current: number, previous: number) => {
    const diff = current - previous;
    if (diff > 0) return <span className="text-emerald-500 text-xs">+{diff}%</span>;
    if (diff < 0) return <span className="text-red-500 text-xs">{diff}%</span>;
    return <span className="text-muted-foreground text-xs">0%</span>;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2" data-testid="text-page-title">
            <BarChart3 className="w-6 h-6 text-primary" />
            PANCEK Scorecard
          </h1>
          <p className="text-muted-foreground">Assessment maturity level 6 dimensi PANCEK</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-assessment">
              <Plus className="w-4 h-4 mr-2" />
              Assessment Baru
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Assessment PANCEK</DialogTitle>
              <DialogDescription>Nilai masing-masing dimensi (0-100)</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="period">Periode Assessment</Label>
                  <Input
                    id="period"
                    value={newScore.assessmentPeriod}
                    onChange={(e) => setNewScore({ ...newScore, assessmentPeriod: e.target.value })}
                    placeholder="Q1 2024"
                    data-testid="input-period"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="assessor">Penilai</Label>
                  <Input
                    id="assessor"
                    value={newScore.assessedBy}
                    onChange={(e) => setNewScore({ ...newScore, assessedBy: e.target.value })}
                    placeholder="Nama/jabatan"
                    data-testid="input-assessor"
                  />
                </div>
              </div>
              
              {dimensions.map((dim) => (
                <div key={dim.key} className="space-y-2">
                  <div className="flex justify-between">
                    <Label>{dim.label}</Label>
                    <span className="text-sm font-medium">
                      {newScore[dim.key as keyof typeof newScore]}%
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{dim.description}</p>
                  <Input
                    type="range"
                    min="0"
                    max="100"
                    value={newScore[dim.key as keyof typeof newScore]}
                    onChange={(e) => setNewScore({ ...newScore, [dim.key]: Number(e.target.value) })}
                    className="cursor-pointer"
                    data-testid={`input-${dim.key}`}
                  />
                </div>
              ))}

              <div className="p-4 rounded-lg bg-muted/50">
                <p className="text-sm font-medium">Skor Keseluruhan (Preview)</p>
                <p className="text-2xl font-bold text-primary">
                  {Math.round(
                    (newScore.pencegahan + newScore.akuntabilitas + newScore.nilaiEtika + 
                     newScore.kepatuhan + newScore.keberlanjutan + newScore.komunikasi) / 6
                  )}%
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Batal</Button>
              <Button onClick={handleAdd} disabled={!newScore.assessmentPeriod || !newScore.assessedBy} data-testid="button-save">
                Simpan Assessment
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Current Score Overview */}
      {latestScore && (
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between gap-2">
              <div>
                <CardTitle>Skor Terkini</CardTitle>
                <CardDescription>Periode: {latestScore.assessmentPeriod}</CardDescription>
              </div>
              <div className="text-right">
                <p className="text-4xl font-bold text-primary">{latestScore.overallScore}</p>
                {getMaturityBadge(latestScore.maturityLevel)}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {dimensions.map((dim) => {
                const currentValue = latestScore[dim.key as keyof PANCEKScore] as number;
                const previousValue = previousScore ? (previousScore[dim.key as keyof PANCEKScore] as number) : currentValue;
                return (
                  <div key={dim.key} className="text-center">
                    <div className="w-16 h-16 rounded-full mx-auto mb-2 relative">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle
                          className="text-muted"
                          strokeWidth="6"
                          stroke="currentColor"
                          fill="transparent"
                          r="28"
                          cx="32"
                          cy="32"
                        />
                        <circle
                          className={dim.color.replace("bg-", "text-")}
                          strokeWidth="6"
                          strokeDasharray={175.9}
                          strokeDashoffset={175.9 - (175.9 * currentValue) / 100}
                          strokeLinecap="round"
                          stroke="currentColor"
                          fill="transparent"
                          r="28"
                          cx="32"
                          cy="32"
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-sm font-bold">
                        {currentValue}
                      </span>
                    </div>
                    <p className="text-xs font-medium">{dim.label}</p>
                    {previousScore && getChange(currentValue, previousValue)}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Maturity Level Guide */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Target className="w-5 h-5" />
            Maturity Level
          </CardTitle>
          <CardDescription>Panduan level kematangan PANCEK</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            {maturityLevels.map((level) => (
              <div 
                key={level.value} 
                className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
                  latestScore?.maturityLevel === level.value ? "ring-2 ring-primary bg-primary/5" : "bg-muted/50"
                }`}
              >
                <div className={`w-3 h-3 rounded-full ${level.color}`} />
                <div>
                  <p className="font-medium text-sm">{level.label}</p>
                  <p className="text-xs text-muted-foreground">{level.score}%</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Historical Scores */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Riwayat Assessment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {scores.map((score, index) => (
              <div 
                key={score.id} 
                className={`p-4 rounded-lg ${index === 0 ? "bg-primary/5 border border-primary/20" : "bg-muted/50"}`}
                data-testid={`card-score-${score.id}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <p className="font-medium">{score.assessmentPeriod}</p>
                      {index === 0 && <Badge variant="secondary" className="text-xs">Terbaru</Badge>}
                      {getMaturityBadge(score.maturityLevel)}
                    </div>
                    <div className="grid grid-cols-6 gap-2">
                      {dimensions.map((dim) => (
                        <div key={dim.key} className="text-center">
                          <Progress 
                            value={score[dim.key as keyof PANCEKScore] as number} 
                            className="h-2 mb-1"
                          />
                          <p className="text-xs text-muted-foreground">
                            {(score[dim.key as keyof PANCEKScore] as number)}%
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">{score.overallScore}</p>
                    <p className="text-xs text-muted-foreground">{score.assessedBy}</p>
                  </div>
                </div>
                {score.recommendations.length > 0 && (
                  <div className="mt-3 pt-3 border-t">
                    <p className="text-xs font-medium mb-1">Rekomendasi:</p>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      {score.recommendations.map((rec, i) => (
                        <li key={i} className="flex items-start gap-1">
                          <Award className="w-3 h-3 mt-0.5 text-primary flex-shrink-0" />
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
