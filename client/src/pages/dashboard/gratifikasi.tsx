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
import { Plus, Gift, Search, ArrowDownLeft, ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import type { Gratifikasi } from "@shared/schema";

const mockGratifikasi: Gratifikasi[] = [
  {
    id: "1",
    type: "diterima",
    giverReceiver: "PT Mitra Utama",
    itemDescription: "Hampers Lebaran",
    estimatedValue: 500000,
    occasion: "Hari Raya Idul Fitri",
    action: "dilaporkan",
    status: "approved",
    notes: "Dikembalikan ke pengirim",
    createdAt: "2024-01-20",
  },
  {
    id: "2",
    type: "diberikan",
    giverReceiver: "Dinas Perizinan",
    itemDescription: "Souvenir Perusahaan",
    estimatedValue: 150000,
    occasion: "Kunjungan Kerja",
    action: "diterima",
    status: "approved",
    notes: "Sesuai SOP pemberian souvenir",
    createdAt: "2024-01-18",
  },
  {
    id: "3",
    type: "diterima",
    giverReceiver: "Vendor ABC",
    itemDescription: "Voucher Belanja",
    estimatedValue: 1000000,
    occasion: "Tidak ada acara khusus",
    action: "ditolak",
    status: "pending",
    notes: "Menunggu keputusan atasan",
    createdAt: "2024-01-15",
  },
];

function formatCurrency(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value);
}

function getTypeBadge(type: string) {
  return type === "diterima" 
    ? <Badge variant="secondary" className="bg-blue-500/10 text-blue-600 dark:text-blue-400"><ArrowDownLeft className="w-3 h-3 mr-1" /> Diterima</Badge>
    : <Badge variant="secondary" className="bg-violet-500/10 text-violet-600 dark:text-violet-400"><ArrowUpRight className="w-3 h-3 mr-1" /> Diberikan</Badge>;
}

function getActionBadge(action: string) {
  switch (action) {
    case "diterima":
      return <Badge variant="outline" className="border-emerald-500 text-emerald-600">Diterima</Badge>;
    case "ditolak":
      return <Badge variant="outline" className="border-red-500 text-red-600">Ditolak</Badge>;
    case "dilaporkan":
      return <Badge variant="outline" className="border-amber-500 text-amber-600">Dilaporkan</Badge>;
    default:
      return <Badge variant="outline">{action}</Badge>;
  }
}

function getStatusBadge(status: string) {
  return status === "approved"
    ? <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"><CheckCircle2 className="w-3 h-3 mr-1" /> Approved</Badge>
    : <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 dark:text-amber-400"><Clock className="w-3 h-3 mr-1" /> Pending</Badge>;
}

export default function GratifikasiLog() {
  const [items, setItems] = useState<Gratifikasi[]>(mockGratifikasi);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newItem, setNewItem] = useState({
    type: "diterima" as "diterima" | "diberikan",
    giverReceiver: "",
    itemDescription: "",
    estimatedValue: 0,
    occasion: "",
    action: "dilaporkan" as "diterima" | "ditolak" | "dilaporkan",
    notes: "",
  });

  const filteredItems = items.filter(
    (item) =>
      item.giverReceiver.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.itemDescription.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    const item: Gratifikasi = {
      id: String(Date.now()),
      ...newItem,
      status: "pending",
      createdAt: new Date().toISOString().split("T")[0],
    };
    setItems([item, ...items]);
    setNewItem({
      type: "diterima",
      giverReceiver: "",
      itemDescription: "",
      estimatedValue: 0,
      occasion: "",
      action: "dilaporkan",
      notes: "",
    });
    setIsDialogOpen(false);
  };

  const stats = {
    total: items.length,
    received: items.filter((i) => i.type === "diterima").length,
    given: items.filter((i) => i.type === "diberikan").length,
    totalValue: items.reduce((acc, i) => acc + i.estimatedValue, 0),
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2" data-testid="text-page-title">
            <Gift className="w-6 h-6 text-primary" />
            Gratifikasi Log
          </h1>
          <p className="text-muted-foreground">Pencatatan penerimaan/pemberian hadiah</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-gratifikasi">
              <Plus className="w-4 h-4 mr-2" />
              Catat Gratifikasi
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Catat Gratifikasi</DialogTitle>
              <DialogDescription>Laporkan penerimaan atau pemberian hadiah</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Jenis</Label>
                  <Select
                    value={newItem.type}
                    onValueChange={(value) => setNewItem({ ...newItem, type: value as "diterima" | "diberikan" })}
                  >
                    <SelectTrigger data-testid="select-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="diterima">Diterima</SelectItem>
                      <SelectItem value="diberikan">Diberikan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Tindakan</Label>
                  <Select
                    value={newItem.action}
                    onValueChange={(value) => setNewItem({ ...newItem, action: value as "diterima" | "ditolak" | "dilaporkan" })}
                  >
                    <SelectTrigger data-testid="select-action">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="diterima">Diterima</SelectItem>
                      <SelectItem value="ditolak">Ditolak</SelectItem>
                      <SelectItem value="dilaporkan">Dilaporkan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="party">Pemberi/Penerima</Label>
                <Input
                  id="party"
                  value={newItem.giverReceiver}
                  onChange={(e) => setNewItem({ ...newItem, giverReceiver: e.target.value })}
                  placeholder="Nama pihak terkait"
                  data-testid="input-party"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="item">Deskripsi Barang/Hadiah</Label>
                <Input
                  id="item"
                  value={newItem.itemDescription}
                  onChange={(e) => setNewItem({ ...newItem, itemDescription: e.target.value })}
                  placeholder="Contoh: Hampers, Voucher, dll"
                  data-testid="input-item"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="value">Estimasi Nilai (Rp)</Label>
                  <Input
                    id="value"
                    type="number"
                    value={newItem.estimatedValue}
                    onChange={(e) => setNewItem({ ...newItem, estimatedValue: Number(e.target.value) })}
                    placeholder="0"
                    data-testid="input-value"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="occasion">Acara/Kesempatan</Label>
                  <Input
                    id="occasion"
                    value={newItem.occasion}
                    onChange={(e) => setNewItem({ ...newItem, occasion: e.target.value })}
                    placeholder="Hari Raya, Kunjungan, dll"
                    data-testid="input-occasion"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Catatan</Label>
                <Textarea
                  id="notes"
                  value={newItem.notes}
                  onChange={(e) => setNewItem({ ...newItem, notes: e.target.value })}
                  placeholder="Keterangan tambahan"
                  data-testid="input-notes"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Batal</Button>
              <Button onClick={handleAdd} disabled={!newItem.giverReceiver || !newItem.itemDescription} data-testid="button-save">
                Simpan
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Catatan</p>
            <p className="text-2xl font-bold">{stats.total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Diterima</p>
            <p className="text-2xl font-bold text-blue-500">{stats.received}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Diberikan</p>
            <p className="text-2xl font-bold text-violet-500">{stats.given}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Nilai</p>
            <p className="text-xl font-bold">{formatCurrency(stats.totalValue)}</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Cari gratifikasi..."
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
                <TableHead>Jenis</TableHead>
                <TableHead>Pemberi/Penerima</TableHead>
                <TableHead>Deskripsi</TableHead>
                <TableHead className="text-right">Nilai</TableHead>
                <TableHead>Tindakan</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredItems.map((item) => (
                <TableRow key={item.id} data-testid={`row-gratifikasi-${item.id}`}>
                  <TableCell>{getTypeBadge(item.type)}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{item.giverReceiver}</p>
                      <p className="text-sm text-muted-foreground">{item.occasion}</p>
                    </div>
                  </TableCell>
                  <TableCell>{item.itemDescription}</TableCell>
                  <TableCell className="text-right font-mono">{formatCurrency(item.estimatedValue)}</TableCell>
                  <TableCell>{getActionBadge(item.action)}</TableCell>
                  <TableCell>{getStatusBadge(item.status)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
