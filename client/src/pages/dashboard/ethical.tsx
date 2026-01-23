import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Brain, CheckCircle2, XCircle, ArrowRight, RotateCcw, Trophy } from "lucide-react";

const scenarios = [
  {
    id: "1",
    title: "Permintaan Vendor",
    difficulty: "mudah",
    category: "Gratifikasi",
    scenario: "Seorang vendor yang sedang dalam proses tender menawarkan tiket VIP konser senilai Rp 5.000.000 kepada Anda sebagai 'apresiasi' atas kerja sama yang baik selama ini. Apa yang harus Anda lakukan?",
    options: [
      { id: "a", text: "Menerima tiket karena ini hanya apresiasi biasa", isCorrect: false, feedback: "Ini dapat dianggap sebagai penyuapan karena vendor sedang dalam proses tender." },
      { id: "b", text: "Menolak dengan sopan dan melaporkan ke atasan", isCorrect: true, feedback: "Benar! Menolak dan melaporkan adalah langkah yang tepat untuk menjaga integritas." },
      { id: "c", text: "Menerima tapi tidak mengungkapkan kepada siapapun", isCorrect: false, feedback: "Menyembunyikan hadiah adalah pelanggaran serius terhadap kebijakan anti penyuapan." },
      { id: "d", text: "Meminta agar tiket dikirim ke alamat pribadi", isCorrect: false, feedback: "Ini justru memperburuk situasi dengan mencoba menyembunyikan pemberian." },
    ],
  },
  {
    id: "2",
    title: "Konflik Kepentingan",
    difficulty: "sedang",
    category: "COI",
    scenario: "Anda adalah manajer pengadaan dan perusahaan sepupu Anda mengikuti tender. Perusahaan sepupu memiliki penawaran terbaik dari segi teknis dan harga. Bagaimana seharusnya Anda bertindak?",
    options: [
      { id: "a", text: "Melanjutkan proses karena penawaran terbaik", isCorrect: false, feedback: "Meskipun penawaran terbaik, Anda tetap memiliki konflik kepentingan yang harus diungkapkan." },
      { id: "b", text: "Mengundurkan diri dari proses tender dan melaporkan COI", isCorrect: true, feedback: "Benar! Mengundurkan diri dan melaporkan konflik adalah tindakan yang tepat." },
      { id: "c", text: "Meminta sepupu untuk mengundurkan diri dari tender", isCorrect: false, feedback: "Ini bukan solusi - Anda tetap harus melaporkan konflik kepentingan." },
      { id: "d", text: "Tidak mengungkapkan hubungan karena penawaran memang terbaik", isCorrect: false, feedback: "Tidak mengungkapkan COI adalah pelanggaran serius." },
    ],
  },
  {
    id: "3",
    title: "Permintaan Atasan",
    difficulty: "sulit",
    category: "Whistleblowing",
    scenario: "Atasan langsung Anda meminta untuk 'mengatur' dokumen tender agar vendor tertentu menang. Vendor tersebut adalah perusahaan yang baru saja memberikan kontribusi besar ke yayasan pribadi atasan Anda. Apa yang akan Anda lakukan?",
    options: [
      { id: "a", text: "Menuruti karena ini perintah atasan", isCorrect: false, feedback: "Mengikuti perintah yang tidak etis tetap membuat Anda bersalah." },
      { id: "b", text: "Menolak tapi tidak melaporkan siapapun", isCorrect: false, feedback: "Menolak saja tidak cukup - pelanggaran harus dilaporkan." },
      { id: "c", text: "Melaporkan melalui kanal whistleblowing yang tersedia", isCorrect: true, feedback: "Benar! Melaporkan melalui kanal resmi adalah langkah yang tepat dan dilindungi." },
      { id: "d", text: "Membicarakan masalah ini dengan rekan kerja lain", isCorrect: false, feedback: "Bergosip bukanlah cara yang tepat - gunakan kanal resmi." },
    ],
  },
  {
    id: "4",
    title: "Penawaran Bisnis",
    difficulty: "sedang",
    category: "Due Diligence",
    scenario: "Sebuah perusahaan asing menawarkan kerjasama dengan margin keuntungan yang sangat tinggi. Namun, perusahaan tersebut memiliki reputasi yang kurang jelas dan berlokasi di negara dengan tingkat korupsi tinggi. Apa langkah pertama yang harus diambil?",
    options: [
      { id: "a", text: "Langsung menolak karena berisiko tinggi", isCorrect: false, feedback: "Menolak tanpa due diligence bisa melewatkan peluang bisnis yang sah." },
      { id: "b", text: "Menerima penawaran karena margin tinggi", isCorrect: false, feedback: "Menerima tanpa due diligence adalah tindakan berisiko tinggi." },
      { id: "c", text: "Melakukan due diligence menyeluruh terlebih dahulu", isCorrect: true, feedback: "Benar! Due diligence adalah langkah wajib sebelum bekerjasama dengan pihak ketiga." },
      { id: "d", text: "Meminta pendapat rekan kerja saja", isCorrect: false, feedback: "Due diligence formal diperlukan, bukan hanya opini informal." },
    ],
  },
];

export default function EthicalSimulator() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [completed, setCompleted] = useState(false);

  const currentScenario = scenarios[currentIndex];
  const selectedOptionData = currentScenario.options.find((o) => o.id === selectedOption);

  const handleSelect = (optionId: string) => {
    if (showFeedback) return;
    setSelectedOption(optionId);
  };

  const handleSubmit = () => {
    if (!selectedOption) return;
    setShowFeedback(true);
    const isCorrect = currentScenario.options.find((o) => o.id === selectedOption)?.isCorrect;
    setScore({
      correct: score.correct + (isCorrect ? 1 : 0),
      total: score.total + 1,
    });
  };

  const handleNext = () => {
    if (currentIndex < scenarios.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setShowFeedback(false);
    } else {
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setShowFeedback(false);
    setScore({ correct: 0, total: 0 });
    setCompleted(false);
  };

  const getDifficultyBadge = (difficulty: string) => {
    switch (difficulty) {
      case "mudah":
        return <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">Mudah</Badge>;
      case "sedang":
        return <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 dark:text-amber-400">Sedang</Badge>;
      case "sulit":
        return <Badge variant="secondary" className="bg-red-500/10 text-red-600 dark:text-red-400">Sulit</Badge>;
      default:
        return <Badge variant="secondary">{difficulty}</Badge>;
    }
  };

  if (completed) {
    const percentage = Math.round((score.correct / score.total) * 100);
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2" data-testid="text-page-title">
            <Brain className="w-6 h-6 text-primary" />
            Ethical Simulator
          </h1>
          <p className="text-muted-foreground">Simulasi skenario dilema etika</p>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardHeader className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">Simulasi Selesai!</CardTitle>
            <CardDescription>Hasil pembelajaran Anda</CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <div>
              <p className="text-5xl font-bold text-primary">{percentage}%</p>
              <p className="text-muted-foreground">{score.correct} dari {score.total} jawaban benar</p>
            </div>
            <Progress value={percentage} className="h-3" />
            <div className="text-left p-4 rounded-lg bg-muted/50">
              <p className="font-medium mb-2">Feedback:</p>
              <p className="text-sm text-muted-foreground">
                {percentage >= 80
                  ? "Excellent! Anda memiliki pemahaman yang sangat baik tentang etika bisnis dan anti penyuapan."
                  : percentage >= 60
                  ? "Bagus! Namun masih ada ruang untuk meningkatkan pemahaman Anda."
                  : "Anda perlu lebih banyak belajar tentang kebijakan anti penyuapan dan etika bisnis."}
              </p>
            </div>
            <Button onClick={handleRestart} className="w-full" data-testid="button-restart">
              <RotateCcw className="w-4 h-4 mr-2" />
              Mulai Ulang
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2" data-testid="text-page-title">
            <Brain className="w-6 h-6 text-primary" />
            Ethical Simulator
          </h1>
          <p className="text-muted-foreground">Simulasi skenario dilema etika dengan feedback langsung</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline">Skor: {score.correct}/{score.total}</Badge>
          <Badge variant="secondary">
            {currentIndex + 1} / {scenarios.length}
          </Badge>
        </div>
      </div>

      <Progress value={((currentIndex + 1) / scenarios.length) * 100} className="h-2" />

      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <div className="flex items-center gap-2 mb-2">
            {getDifficultyBadge(currentScenario.difficulty)}
            <Badge variant="outline">{currentScenario.category}</Badge>
          </div>
          <CardTitle>{currentScenario.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="p-4 rounded-lg bg-muted/50">
            <p className="text-sm leading-relaxed">{currentScenario.scenario}</p>
          </div>

          <div className="space-y-3">
            {currentScenario.options.map((option) => (
              <button
                key={option.id}
                onClick={() => handleSelect(option.id)}
                disabled={showFeedback}
                className={`w-full p-4 rounded-lg border text-left transition-all ${
                  selectedOption === option.id
                    ? showFeedback
                      ? option.isCorrect
                        ? "border-emerald-500 bg-emerald-500/10"
                        : "border-red-500 bg-red-500/10"
                      : "border-primary bg-primary/5"
                    : showFeedback && option.isCorrect
                    ? "border-emerald-500 bg-emerald-500/10"
                    : "border-border hover:border-primary/50 hover:bg-muted/50"
                }`}
                data-testid={`option-${option.id}`}
              >
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0 text-sm font-medium">
                    {option.id.toUpperCase()}
                  </span>
                  <span className="flex-1">{option.text}</span>
                  {showFeedback && option.isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  )}
                  {showFeedback && selectedOption === option.id && !option.isCorrect && (
                    <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {showFeedback && selectedOptionData && (
            <div className={`p-4 rounded-lg ${selectedOptionData.isCorrect ? "bg-emerald-500/10 border border-emerald-500/20" : "bg-red-500/10 border border-red-500/20"}`}>
              <p className={`font-medium ${selectedOptionData.isCorrect ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>
                {selectedOptionData.isCorrect ? "Jawaban Benar!" : "Jawaban Kurang Tepat"}
              </p>
              <p className="text-sm mt-1">{selectedOptionData.feedback}</p>
            </div>
          )}

          <div className="flex justify-end gap-2">
            {!showFeedback ? (
              <Button onClick={handleSubmit} disabled={!selectedOption} data-testid="button-submit">
                Kirim Jawaban
              </Button>
            ) : (
              <Button onClick={handleNext} data-testid="button-next">
                {currentIndex < scenarios.length - 1 ? (
                  <>
                    Skenario Berikutnya
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                ) : (
                  "Lihat Hasil"
                )}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
