import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { LayoutGrid, Plus, Search, CheckCircle2, Clock, AlertTriangle, CircleDashed } from "lucide-react";
import type { RACITask } from "@shared/schema";

const mockTasks: RACITask[] = [
  {
    id: "1",
    taskName: "Audit Internal SMAP",
    description: "Pelaksanaan audit internal sistem anti penyuapan",
    responsible: "Internal Auditor",
    accountable: "Compliance Director",
    consulted: ["Legal Manager", "HR Manager"],
    informed: ["CEO", "CFO"],
    dueDate: "2024-02-15",
    status: "in-progress",
    createdAt: "2024-01-20",
  },
  {
    id: "2",
    taskName: "Review Kebijakan Anti Penyuapan",
    description: "Evaluasi dan update kebijakan tahunan",
    responsible: "Compliance Officer",
    accountable: "CEO",
    consulted: ["Legal Manager"],
    informed: ["All Department Heads"],
    dueDate: "2024-01-30",
    status: "completed",
    createdAt: "2024-01-15",
  },
  {
    id: "3",
    taskName: "Training Awareness Karyawan",
    description: "Pelatihan anti korupsi untuk seluruh karyawan",
    responsible: "HR Manager",
    accountable: "Compliance Director",
    consulted: ["Training Coordinator"],
    informed: ["All Employees"],
    dueDate: "2024-02-28",
    status: "not-started",
    createdAt: "2024-01-10",
  },
  {
    id: "4",
    taskName: "Due Diligence Vendor Baru",
    description: "Screening vendor untuk kontrak Q1 2024",
    responsible: "Procurement Manager",
    accountable: "CFO",
    consulted: ["Legal Manager", "Compliance Officer"],
    informed: ["Department Heads"],
    dueDate: "2024-01-25",
    status: "overdue",
    createdAt: "2024-01-05",
  },
];

function getStatusBadge(status: string) {
  switch (status) {
    case "completed":
      return <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"><CheckCircle2 className="w-3 h-3 mr-1" /> Selesai</Badge>;
    case "in-progress":
      return <Badge variant="secondary" className="bg-blue-500/10 text-blue-600 dark:text-blue-400"><Clock className="w-3 h-3 mr-1" /> Berjalan</Badge>;
    case "overdue":
      return <Badge variant="destructive"><AlertTriangle className="w-3 h-3 mr-1" /> Terlambat</Badge>;
    case "not-started":
      return <Badge variant="secondary" className="bg-muted text-muted-foreground"><CircleDashed className="w-3 h-3 mr-1" /> Belum Mulai</Badge>;
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
}

export default function RACITracker() {
  const [tasks, setTasks] = useState<RACITask[]>(mockTasks);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [consultedInput, setConsultedInput] = useState("");
  const [informedInput, setInformedInput] = useState("");
  const [newTask, setNewTask] = useState({
    taskName: "",
    description: "",
    responsible: "",
    accountable: "",
    consulted: [] as string[],
    informed: [] as string[],
    dueDate: "",
  });

  const filteredTasks = tasks.filter(
    (task) =>
      task.taskName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.responsible.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddConsulted = () => {
    if (consultedInput.trim() && !newTask.consulted.includes(consultedInput.trim())) {
      setNewTask({ ...newTask, consulted: [...newTask.consulted, consultedInput.trim()] });
      setConsultedInput("");
    }
  };

  const handleAddInformed = () => {
    if (informedInput.trim() && !newTask.informed.includes(informedInput.trim())) {
      setNewTask({ ...newTask, informed: [...newTask.informed, informedInput.trim()] });
      setInformedInput("");
    }
  };

  const handleAdd = () => {
    const task: RACITask = {
      id: String(Date.now()),
      ...newTask,
      status: "not-started",
      createdAt: new Date().toISOString().split("T")[0],
    };
    setTasks([task, ...tasks]);
    setNewTask({
      taskName: "",
      description: "",
      responsible: "",
      accountable: "",
      consulted: [],
      informed: [],
      dueDate: "",
    });
    setIsDialogOpen(false);
  };

  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.status === "completed").length,
    inProgress: tasks.filter((t) => t.status === "in-progress").length,
    overdue: tasks.filter((t) => t.status === "overdue").length,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2" data-testid="text-page-title">
            <LayoutGrid className="w-6 h-6 text-primary" />
            RACI Tracker
          </h1>
          <p className="text-muted-foreground">Pemetaan tanggung jawab dengan matriks RACI</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-task">
              <Plus className="w-4 h-4 mr-2" />
              Tambah Tugas
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Tambah Tugas RACI</DialogTitle>
              <DialogDescription>Definisikan tanggung jawab dengan jelas</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nama Tugas</Label>
                <Input
                  id="name"
                  value={newTask.taskName}
                  onChange={(e) => setNewTask({ ...newTask, taskName: e.target.value })}
                  placeholder="Nama tugas"
                  data-testid="input-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="desc">Deskripsi</Label>
                <Textarea
                  id="desc"
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                  placeholder="Detail tugas"
                  data-testid="input-description"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="responsible">
                    <span className="inline-flex items-center gap-1">
                      <span className="w-5 h-5 rounded bg-blue-500 text-white text-xs flex items-center justify-center font-bold">R</span>
                      Responsible
                    </span>
                  </Label>
                  <Input
                    id="responsible"
                    value={newTask.responsible}
                    onChange={(e) => setNewTask({ ...newTask, responsible: e.target.value })}
                    placeholder="Yang mengerjakan"
                    data-testid="input-responsible"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="accountable">
                    <span className="inline-flex items-center gap-1">
                      <span className="w-5 h-5 rounded bg-emerald-500 text-white text-xs flex items-center justify-center font-bold">A</span>
                      Accountable
                    </span>
                  </Label>
                  <Input
                    id="accountable"
                    value={newTask.accountable}
                    onChange={(e) => setNewTask({ ...newTask, accountable: e.target.value })}
                    placeholder="Yang bertanggung jawab"
                    data-testid="input-accountable"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-5 h-5 rounded bg-amber-500 text-white text-xs flex items-center justify-center font-bold">C</span>
                    Consulted
                  </span>
                </Label>
                <div className="flex gap-2">
                  <Input
                    value={consultedInput}
                    onChange={(e) => setConsultedInput(e.target.value)}
                    placeholder="Tambah yang dikonsultasi"
                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAddConsulted())}
                    data-testid="input-consulted"
                  />
                  <Button type="button" variant="outline" onClick={handleAddConsulted}>+</Button>
                </div>
                {newTask.consulted.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {newTask.consulted.map((c) => (
                      <Badge key={c} variant="secondary" className="cursor-pointer" onClick={() => setNewTask({ ...newTask, consulted: newTask.consulted.filter((x) => x !== c) })}>
                        {c} x
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <Label>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-5 h-5 rounded bg-violet-500 text-white text-xs flex items-center justify-center font-bold">I</span>
                    Informed
                  </span>
                </Label>
                <div className="flex gap-2">
                  <Input
                    value={informedInput}
                    onChange={(e) => setInformedInput(e.target.value)}
                    placeholder="Tambah yang diinformasikan"
                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAddInformed())}
                    data-testid="input-informed"
                  />
                  <Button type="button" variant="outline" onClick={handleAddInformed}>+</Button>
                </div>
                {newTask.informed.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {newTask.informed.map((i) => (
                      <Badge key={i} variant="secondary" className="cursor-pointer" onClick={() => setNewTask({ ...newTask, informed: newTask.informed.filter((x) => x !== i) })}>
                        {i} x
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="due">Due Date</Label>
                <Input
                  id="due"
                  type="date"
                  value={newTask.dueDate}
                  onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                  data-testid="input-duedate"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Batal</Button>
              <Button onClick={handleAdd} disabled={!newTask.taskName || !newTask.responsible || !newTask.accountable} data-testid="button-save">
                Simpan Tugas
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Tugas</p>
            <p className="text-2xl font-bold">{stats.total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Selesai</p>
            <p className="text-2xl font-bold text-emerald-500">{stats.completed}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Berjalan</p>
            <p className="text-2xl font-bold text-blue-500">{stats.inProgress}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Terlambat</p>
            <p className="text-2xl font-bold text-red-500">{stats.overdue}</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Cari tugas..."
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
                <TableHead>Tugas</TableHead>
                <TableHead>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-4 h-4 rounded bg-blue-500 text-white text-xs flex items-center justify-center font-bold">R</span>
                  </span>
                </TableHead>
                <TableHead>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-4 h-4 rounded bg-emerald-500 text-white text-xs flex items-center justify-center font-bold">A</span>
                  </span>
                </TableHead>
                <TableHead>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-4 h-4 rounded bg-amber-500 text-white text-xs flex items-center justify-center font-bold">C</span>
                  </span>
                </TableHead>
                <TableHead>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-4 h-4 rounded bg-violet-500 text-white text-xs flex items-center justify-center font-bold">I</span>
                  </span>
                </TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTasks.map((task) => (
                <TableRow key={task.id} data-testid={`row-task-${task.id}`}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{task.taskName}</p>
                      <p className="text-sm text-muted-foreground line-clamp-1">{task.description}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{task.responsible}</TableCell>
                  <TableCell className="text-sm">{task.accountable}</TableCell>
                  <TableCell className="text-sm max-w-[100px] truncate">{task.consulted.join(", ")}</TableCell>
                  <TableCell className="text-sm max-w-[100px] truncate">{task.informed.join(", ")}</TableCell>
                  <TableCell className="text-sm">{task.dueDate}</TableCell>
                  <TableCell>{getStatusBadge(task.status)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
