import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import {
  ArrowLeft,
  MapPin,
  User,
  Calendar,
  BarChart3,
  Thermometer,
  Droplets,
  Wind,
  FlaskConical,
  Plus,
  Pencil,
  Trash2,
  Sprout,
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface LandDetailProps {
  landId: number;
  onBack: () => void;
}

interface Farmer {
  id: number;
  name: string;
  phone: string;
  role: string;
}

export function LandDetail({ landId, onBack }: LandDetailProps) {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [farmers, setFarmers] = useState<Farmer[]>([
    { id: 1, name: 'Budi Santoso', phone: '081234567890', role: 'Kepala Petani' },
    { id: 2, name: 'Siti Nurhaliza', phone: '081234567891', role: 'Petani' },
    { id: 3, name: 'Ahmad Yani', phone: '081234567892', role: 'Petani' },
  ]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingFarmer, setEditingFarmer] = useState<Farmer | null>(null);
  const [farmerForm, setFarmerForm] = useState({ name: '', phone: '', role: '' });

  const landDetails = {
    name: 'Sawah Indah 1',
    owner: 'Pak Surya Wijaya',
    area: '2.5 Hektar',
    cropType: 'Padi',
    dateAdded: '15 Januari 2024',
  };

  const currentData = {
    soilTemp: 28.5,
    humidity: 65,
    oxygen: 21.5,
    ph: 6.8,
  };

  // Mock data for hourly charts
  const generateHourlyData = () => {
    const data = [];
    for (let i = 0; i < 24; i++) {
      data.push({
        hour: `${i}:00`,
        suhu: 25 + Math.random() * 5,
        kelembapan: 60 + Math.random() * 15,
        oksigen: 20 + Math.random() * 2,
        ph: 6.5 + Math.random() * 0.8,
      });
    }
    return data;
  };

  const [chartData] = useState(generateHourlyData());

  const handleAddFarmer = () => {
    setEditingFarmer(null);
    setFarmerForm({ name: '', phone: '', role: '' });
    setIsDialogOpen(true);
  };

  const handleEditFarmer = (farmer: Farmer) => {
    setEditingFarmer(farmer);
    setFarmerForm({ name: farmer.name, phone: farmer.phone, role: farmer.role });
    setIsDialogOpen(true);
  };

  const handleDeleteFarmer = (id: number) => {
    setFarmers(farmers.filter((f) => f.id !== id));
  };

  const handleSaveFarmer = () => {
    if (editingFarmer) {
      setFarmers(
        farmers.map((f) =>
          f.id === editingFarmer.id ? { ...f, ...farmerForm } : f
        )
      );
    } else {
      const newFarmer = {
        id: Math.max(...farmers.map((f) => f.id), 0) + 1,
        ...farmerForm,
      };
      setFarmers([...farmers, newFarmer]);
    }
    setIsDialogOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100">
      <header className="bg-white shadow-sm border-b border-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Button
            onClick={onBack}
            variant="outline"
            className="border-green-300 text-green-700 hover:bg-green-50"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali ke Dashboard
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Land Information */}
        <Card className="border-green-200 bg-white">
          <CardHeader className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="w-6 h-6" />
              <span>{landDetails.name}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                <User className="w-5 h-5 text-green-600" />
                <div>
                  <p className="text-xs text-gray-600">Pemilik</p>
                  <p className="text-green-800">{landDetails.owner}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                <BarChart3 className="w-5 h-5 text-green-600" />
                <div>
                  <p className="text-xs text-gray-600">Luas</p>
                  <p className="text-green-800">{landDetails.area}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                <Sprout className="w-5 h-5 text-green-600" />
                <div>
                  <p className="text-xs text-gray-600">Jenis Tanaman</p>
                  <p className="text-green-800">{landDetails.cropType}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg col-span-1 md:col-span-2">
                <Calendar className="w-5 h-5 text-green-600" />
                <div>
                  <p className="text-xs text-gray-600">Ditambahkan</p>
                  <p className="text-green-800">{landDetails.dateAdded}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Current Sensor Data */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-orange-200 bg-orange-50">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2 text-orange-800">
                <Thermometer className="w-5 h-5" />
                <span>Suhu</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-orange-600">{currentData.soilTemp}°C</p>
              <p className="text-xs text-orange-600 mt-1">Normal</p>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-blue-50">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2 text-blue-800">
                <Droplets className="w-5 h-5" />
                <span>Kelembapan</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-blue-600">{currentData.humidity}%</p>
              <p className="text-xs text-blue-600 mt-1">Normal</p>
            </CardContent>
          </Card>

          <Card className="border-cyan-200 bg-cyan-50">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2 text-cyan-800">
                <Wind className="w-5 h-5" />
                <span>Oksigen</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-cyan-600">{currentData.oxygen}%</p>
              <p className="text-xs text-cyan-600 mt-1">Normal</p>
            </CardContent>
          </Card>

          <Card className="border-purple-200 bg-purple-50">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2 text-purple-800">
                <FlaskConical className="w-5 h-5" />
                <span>pH</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-purple-600">{currentData.ph}</p>
              <p className="text-xs text-purple-600 mt-1">Normal</p>
            </CardContent>
          </Card>
        </div>

        {/* Farmers Table */}
        <Card className="border-green-200 bg-white">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="text-green-800">Daftar Petani</CardTitle>
              <Button
                onClick={handleAddFarmer}
                className="bg-green-600 hover:bg-green-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Tambah Petani
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama</TableHead>
                  <TableHead>No. Telepon</TableHead>
                  <TableHead>Peran</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {farmers.map((farmer) => (
                  <TableRow key={farmer.id}>
                    <TableCell>{farmer.name}</TableCell>
                    <TableCell>{farmer.phone}</TableCell>
                    <TableCell>{farmer.role}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditFarmer(farmer)}
                        className="mr-2 text-green-600 hover:text-green-700 hover:bg-green-50"
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteFarmer(farmer.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Charts */}
        <Card className="border-green-200 bg-white">
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <CardTitle className="text-green-800">Grafik Data Sensor</CardTitle>
              <div className="flex items-center space-x-2">
                <Label htmlFor="date">Pilih Tanggal:</Label>
                <Input
                  id="date"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-auto border-green-300"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {/* Temperature Chart */}
              <div>
                <h3 className="mb-4 text-orange-800">Suhu (°C)</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hour" />
                    <YAxis domain={[20, 35]} />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="suhu"
                      stroke="#ea580c"
                      strokeWidth={2}
                      name="Suhu (°C)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Humidity Chart */}
              <div>
                <h3 className="mb-4 text-blue-800">Kelembapan (%)</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hour" />
                    <YAxis domain={[50, 80]} />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="kelembapan"
                      stroke="#2563eb"
                      strokeWidth={2}
                      name="Kelembapan (%)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Oxygen Chart */}
              <div>
                <h3 className="mb-4 text-cyan-800">Oksigen (%)</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hour" />
                    <YAxis domain={[18, 24]} />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="oksigen"
                      stroke="#0891b2"
                      strokeWidth={2}
                      name="Oksigen (%)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* pH Chart */}
              <div>
                <h3 className="mb-4 text-purple-800">pH</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hour" />
                    <YAxis domain={[6, 8]} />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="ph"
                      stroke="#9333ea"
                      strokeWidth={2}
                      name="pH"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Add/Edit Farmer Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-green-800">
              {editingFarmer ? 'Edit Petani' : 'Tambah Petani'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nama</Label>
              <Input
                id="name"
                value={farmerForm.name}
                onChange={(e) =>
                  setFarmerForm({ ...farmerForm, name: e.target.value })
                }
                placeholder="Masukkan nama"
                className="border-green-300"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">No. Telepon</Label>
              <Input
                id="phone"
                value={farmerForm.phone}
                onChange={(e) =>
                  setFarmerForm({ ...farmerForm, phone: e.target.value })
                }
                placeholder="Masukkan nomor telepon"
                className="border-green-300"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Peran</Label>
              <Input
                id="role"
                value={farmerForm.role}
                onChange={(e) =>
                  setFarmerForm({ ...farmerForm, role: e.target.value })
                }
                placeholder="Masukkan peran"
                className="border-green-300"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsDialogOpen(false)}
              className="border-green-300"
            >
              Batal
            </Button>
            <Button
              onClick={handleSaveFarmer}
              className="bg-green-600 hover:bg-green-700"
            >
              Simpan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
