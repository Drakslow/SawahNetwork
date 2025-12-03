import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  Users,
  MapPin,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  Settings,
  Cable,
  Thermometer,
  Droplets,
  Wind,
  FlaskConical,
} from 'lucide-react';
import { Badge } from './ui/badge';
import { toast } from 'sonner@2.0.3';

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'penyuluh';
}

interface Land {
  id: number;
  name: string;
  address: string;
  owner: string;
  area: string;
  cropType: string;
  penyuluhId: number;
  sensors: Sensor[];
}

interface Sensor {
  id: number;
  dataType: 'suhu' | 'kelembapan' | 'oksigen' | 'ph';
  url: string;
  port: string;
}

interface AdminDashboardProps {
  onLogout: () => void;
}

const sensorIcons = {
  suhu: Thermometer,
  kelembapan: Droplets,
  oksigen: Wind,
  ph: FlaskConical,
};

const sensorLabels = {
  suhu: 'Suhu',
  kelembapan: 'Kelembapan',
  oksigen: 'Oksigen',
  ph: 'pH',
};

export function AdminDashboard({ onLogout }: AdminDashboardProps) {
  // Users State
  const [users, setUsers] = useState<User[]>([
    {
      id: 1,
      name: 'Admin Utama',
      email: 'admin@wsn.com',
      phone: '081234567890',
      role: 'admin',
    },
    {
      id: 2,
      name: 'Budi Santoso',
      email: 'budi@wsn.com',
      phone: '081234567891',
      role: 'penyuluh',
    },
    {
      id: 3,
      name: 'Siti Nurhaliza',
      email: 'siti@wsn.com',
      phone: '081234567892',
      role: 'penyuluh',
    },
  ]);
  const [isUserDialogOpen, setIsUserDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [userForm, setUserForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'penyuluh' as 'admin' | 'penyuluh',
    password: '',
  });

  // Lands State
  const [lands, setLands] = useState<Land[]>([
    {
      id: 1,
      name: 'Sawah Indah 1',
      address: 'Jl. Raya Sawah No. 123, Subang',
      owner: 'Pak Surya Wijaya',
      area: '2.5 Hektar',
      cropType: 'Padi',
      penyuluhId: 2,
      sensors: [
        { id: 1, dataType: 'suhu', url: 'http://sensor1.local', port: '8080' },
        { id: 2, dataType: 'kelembapan', url: 'http://sensor2.local', port: '8080' },
      ],
    },
  ]);
  const [isLandDialogOpen, setIsLandDialogOpen] = useState(false);
  const [editingLand, setEditingLand] = useState<Land | null>(null);
  const [landForm, setLandForm] = useState({
    name: '',
    address: '',
    owner: '',
    area: '',
    cropType: '',
    penyuluhId: 0,
  });

  // Sensor State
  const [isSensorDialogOpen, setIsSensorDialogOpen] = useState(false);
  const [currentLandForSensor, setCurrentLandForSensor] = useState<number | null>(null);
  const [editingSensor, setEditingSensor] = useState<Sensor | null>(null);
  const [sensorForm, setSensorForm] = useState({
    dataType: 'suhu' as 'suhu' | 'kelembapan' | 'oksigen' | 'ph',
    url: '',
    port: '',
  });
  const [isSensorListDialogOpen, setIsSensorListDialogOpen] = useState(false);

  // User Management Functions
  const handleAddUser = () => {
    setEditingUser(null);
    setUserForm({ name: '', email: '', phone: '', role: 'penyuluh', password: '' });
    setIsUserDialogOpen(true);
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setUserForm({ ...user, password: '' });
    setIsUserDialogOpen(true);
  };

  const handleDeleteUser = (id: number) => {
    setUsers(users.filter((u) => u.id !== id));
    toast.success('Pengguna berhasil dihapus');
  };

  const handleSaveUser = () => {
    if (!userForm.name || !userForm.email || !userForm.phone || (!editingUser && !userForm.password)) {
      toast.error('Semua field harus diisi');
      return;
    }

    if (editingUser) {
      setUsers(users.map((u) => (u.id === editingUser.id ? { ...u, ...userForm } : u)));
      toast.success('Pengguna berhasil diupdate');
    } else {
      const newUser = {
        id: Math.max(...users.map((u) => u.id), 0) + 1,
        name: userForm.name,
        email: userForm.email,
        phone: userForm.phone,
        role: userForm.role,
      };
      setUsers([...users, newUser]);
      toast.success('Pengguna berhasil ditambahkan');
    }
    setIsUserDialogOpen(false);
  };

  // Land Management Functions
  const handleAddLand = () => {
    setEditingLand(null);
    setLandForm({ name: '', address: '', owner: '', area: '', cropType: '', penyuluhId: 0 });
    setIsLandDialogOpen(true);
  };

  const handleEditLand = (land: Land) => {
    setEditingLand(land);
    setLandForm({
      name: land.name,
      address: land.address,
      owner: land.owner,
      area: land.area,
      cropType: land.cropType,
      penyuluhId: land.penyuluhId,
    });
    setIsLandDialogOpen(true);
  };

  const handleDeleteLand = (id: number) => {
    setLands(lands.filter((l) => l.id !== id));
    toast.success('Lahan berhasil dihapus');
  };

  const handleSaveLand = () => {
    if (!landForm.name || !landForm.address || !landForm.owner || !landForm.area || !landForm.cropType || !landForm.penyuluhId) {
      toast.error('Semua field harus diisi');
      return;
    }

    if (editingLand) {
      setLands(
        lands.map((l) =>
          l.id === editingLand.id
            ? { ...l, ...landForm }
            : l
        )
      );
      toast.success('Lahan berhasil diupdate');
    } else {
      const newLand = {
        id: Math.max(...lands.map((l) => l.id), 0) + 1,
        ...landForm,
        sensors: [],
      };
      setLands([...lands, newLand]);
      toast.success('Lahan berhasil ditambahkan');
    }
    setIsLandDialogOpen(false);
  };

  // Sensor Management Functions
  const handleConnectSensor = (landId: number) => {
    setCurrentLandForSensor(landId);
    setEditingSensor(null);
    setSensorForm({ dataType: 'suhu', url: '', port: '' });
    setIsSensorDialogOpen(true);
  };

  const handleViewSensors = (landId: number) => {
    setCurrentLandForSensor(landId);
    setIsSensorListDialogOpen(true);
  };

  const handleEditSensor = (sensor: Sensor) => {
    setEditingSensor(sensor);
    setSensorForm({ dataType: sensor.dataType, url: sensor.url, port: sensor.port });
    setIsSensorListDialogOpen(false);
    setIsSensorDialogOpen(true);
  };

  const handleDeleteSensor = (sensorId: number) => {
    if (currentLandForSensor === null) return;

    setLands(
      lands.map((land) =>
        land.id === currentLandForSensor
          ? { ...land, sensors: land.sensors.filter((s) => s.id !== sensorId) }
          : land
      )
    );
    toast.success('Sensor berhasil dihapus');
  };

  const handleSaveSensor = () => {
    if (!sensorForm.url || !sensorForm.port || currentLandForSensor === null) {
      toast.error('URL dan Port harus diisi');
      return;
    }

    setLands(
      lands.map((land) => {
        if (land.id === currentLandForSensor) {
          if (editingSensor) {
            return {
              ...land,
              sensors: land.sensors.map((s) =>
                s.id === editingSensor.id ? { ...s, ...sensorForm } : s
              ),
            };
          } else {
            const newSensor = {
              id: Math.max(...land.sensors.map((s) => s.id), 0) + 1,
              ...sensorForm,
            };
            return { ...land, sensors: [...land.sensors, newSensor] };
          }
        }
        return land;
      })
    );

    toast.success(editingSensor ? 'Sensor berhasil diupdate' : 'Sensor berhasil ditambahkan');
    setIsSensorDialogOpen(false);
    setIsSensorListDialogOpen(true);
  };

  const getPenyuluhName = (penyuluhId: number) => {
    const penyuluh = users.find((u) => u.id === penyuluhId);
    return penyuluh ? penyuluh.name : 'Tidak ada';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100">
      <header className="bg-white shadow-sm border-b border-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="bg-green-600 p-2 rounded-lg">
                <Settings className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-green-800">Admin Dashboard</h1>
                <p className="text-green-600">WSN Management System</p>
              </div>
            </div>
            <Button
              onClick={onLogout}
              variant="outline"
              className="border-green-300 text-green-700 hover:bg-green-50"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Keluar
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="users" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2 mb-6">
            <TabsTrigger value="users" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              <Users className="w-4 h-4 mr-2" />
              Pengguna
            </TabsTrigger>
            <TabsTrigger value="lands" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
              <MapPin className="w-4 h-4 mr-2" />
              Lahan
            </TabsTrigger>
          </TabsList>

          {/* Users Tab */}
          <TabsContent value="users">
            <Card className="border-green-200 bg-white">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-green-800">Manajemen Pengguna</CardTitle>
                  <Button onClick={handleAddUser} className="bg-green-600 hover:bg-green-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Tambah Pengguna
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nama</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>No. Telepon</TableHead>
                      <TableHead>Tipe Akses</TableHead>
                      <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>{user.phone}</TableCell>
                        <TableCell>
                          <Badge
                            className={
                              user.role === 'admin'
                                ? 'bg-purple-600'
                                : 'bg-blue-600'
                            }
                          >
                            {user.role === 'admin' ? 'Admin' : 'Penyuluh'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEditUser(user)}
                            className="mr-2 text-green-600 hover:text-green-700 hover:bg-green-50"
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteUser(user.id)}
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
          </TabsContent>

          {/* Lands Tab */}
          <TabsContent value="lands">
            <Card className="border-green-200 bg-white">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-green-800">Manajemen Lahan</CardTitle>
                  <Button onClick={handleAddLand} className="bg-green-600 hover:bg-green-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Tambah Lahan
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nama Lahan</TableHead>
                      <TableHead>Pemilik</TableHead>
                      <TableHead>Luas</TableHead>
                      <TableHead>Jenis Tanaman</TableHead>
                      <TableHead>Penyuluh</TableHead>
                      <TableHead>Sensor</TableHead>
                      <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {lands.map((land) => (
                      <TableRow key={land.id}>
                        <TableCell>{land.name}</TableCell>
                        <TableCell>{land.owner}</TableCell>
                        <TableCell>{land.area}</TableCell>
                        <TableCell>{land.cropType}</TableCell>
                        <TableCell>{getPenyuluhName(land.penyuluhId)}</TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleConnectSensor(land.id)}
                              className="border-green-300 text-green-700 hover:bg-green-50"
                            >
                              <Cable className="w-4 h-4 mr-1" />
                              Hubungkan
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleViewSensors(land.id)}
                              className="border-blue-300 text-blue-700 hover:bg-blue-50"
                            >
                              Lihat ({land.sensors.length})
                            </Button>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEditLand(land)}
                            className="mr-2 text-green-600 hover:text-green-700 hover:bg-green-50"
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteLand(land.id)}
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
          </TabsContent>
        </Tabs>
      </main>

      {/* User Dialog */}
      <Dialog open={isUserDialogOpen} onOpenChange={setIsUserDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-green-800">
              {editingUser ? 'Edit Pengguna' : 'Tambah Pengguna'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="userName">Nama</Label>
              <Input
                id="userName"
                value={userForm.name}
                onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
                placeholder="Masukkan nama"
                className="border-green-300"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="userEmail">Email</Label>
              <Input
                id="userEmail"
                type="email"
                value={userForm.email}
                onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                placeholder="Masukkan email"
                className="border-green-300"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="userPhone">No. Telepon</Label>
              <Input
                id="userPhone"
                value={userForm.phone}
                onChange={(e) => setUserForm({ ...userForm, phone: e.target.value })}
                placeholder="Masukkan nomor telepon"
                className="border-green-300"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="userRole">Tipe Akses</Label>
              <Select
                value={userForm.role}
                onValueChange={(value: 'admin' | 'penyuluh') =>
                  setUserForm({ ...userForm, role: value })
                }
              >
                <SelectTrigger className="border-green-300">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="penyuluh">Penyuluh</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="userPassword">Password {editingUser && '(Kosongkan jika tidak diubah)'}</Label>
              <Input
                id="userPassword"
                type="password"
                value={userForm.password}
                onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
                placeholder="Masukkan password"
                className="border-green-300"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsUserDialogOpen(false)}
              className="border-green-300"
            >
              Batal
            </Button>
            <Button onClick={handleSaveUser} className="bg-green-600 hover:bg-green-700">
              Simpan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Land Dialog */}
      <Dialog open={isLandDialogOpen} onOpenChange={setIsLandDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-green-800">
              {editingLand ? 'Edit Lahan' : 'Tambah Lahan'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="landName">Nama Lahan</Label>
              <Input
                id="landName"
                value={landForm.name}
                onChange={(e) => setLandForm({ ...landForm, name: e.target.value })}
                placeholder="Masukkan nama lahan"
                className="border-green-300"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="landAddress">Alamat</Label>
              <Input
                id="landAddress"
                value={landForm.address}
                onChange={(e) => setLandForm({ ...landForm, address: e.target.value })}
                placeholder="Masukkan alamat"
                className="border-green-300"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="landOwner">Nama Pemilik</Label>
              <Input
                id="landOwner"
                value={landForm.owner}
                onChange={(e) => setLandForm({ ...landForm, owner: e.target.value })}
                placeholder="Masukkan nama pemilik"
                className="border-green-300"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="landArea">Luas</Label>
              <Input
                id="landArea"
                value={landForm.area}
                onChange={(e) => setLandForm({ ...landForm, area: e.target.value })}
                placeholder="Contoh: 2.5 Hektar"
                className="border-green-300"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="landCropType">Jenis Tanaman</Label>
              <Input
                id="landCropType"
                value={landForm.cropType}
                onChange={(e) => setLandForm({ ...landForm, cropType: e.target.value })}
                placeholder="Contoh: Padi, Strawberry"
                className="border-green-300"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="landPenyuluh">Penyuluh</Label>
              <Select
                value={landForm.penyuluhId.toString()}
                onValueChange={(value) =>
                  setLandForm({ ...landForm, penyuluhId: parseInt(value) })
                }
              >
                <SelectTrigger className="border-green-300">
                  <SelectValue placeholder="Pilih penyuluh" />
                </SelectTrigger>
                <SelectContent>
                  {users
                    .filter((u) => u.role === 'penyuluh')
                    .map((user) => (
                      <SelectItem key={user.id} value={user.id.toString()}>
                        {user.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsLandDialogOpen(false)}
              className="border-green-300"
            >
              Batal
            </Button>
            <Button onClick={handleSaveLand} className="bg-green-600 hover:bg-green-700">
              Simpan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Sensor Dialog */}
      <Dialog open={isSensorDialogOpen} onOpenChange={setIsSensorDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-green-800">
              {editingSensor ? 'Edit Sensor Node' : 'Hubungkan Sensor Node'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="sensorDataType">Tipe Data</Label>
              <Select
                value={sensorForm.dataType}
                onValueChange={(value: 'suhu' | 'kelembapan' | 'oksigen' | 'ph') =>
                  setSensorForm({ ...sensorForm, dataType: value })
                }
              >
                <SelectTrigger className="border-green-300">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="suhu">
                    <div className="flex items-center">
                      <Thermometer className="w-4 h-4 mr-2" />
                      Suhu
                    </div>
                  </SelectItem>
                  <SelectItem value="kelembapan">
                    <div className="flex items-center">
                      <Droplets className="w-4 h-4 mr-2" />
                      Kelembapan
                    </div>
                  </SelectItem>
                  <SelectItem value="oksigen">
                    <div className="flex items-center">
                      <Wind className="w-4 h-4 mr-2" />
                      Oksigen
                    </div>
                  </SelectItem>
                  <SelectItem value="ph">
                    <div className="flex items-center">
                      <FlaskConical className="w-4 h-4 mr-2" />
                      pH
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="sensorUrl">URL</Label>
              <Input
                id="sensorUrl"
                value={sensorForm.url}
                onChange={(e) => setSensorForm({ ...sensorForm, url: e.target.value })}
                placeholder="Contoh: http://sensor.local atau http://192.168.1.100"
                className="border-green-300"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sensorPort">Port</Label>
              <Input
                id="sensorPort"
                value={sensorForm.port}
                onChange={(e) => setSensorForm({ ...sensorForm, port: e.target.value })}
                placeholder="Contoh: 8080"
                className="border-green-300"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsSensorDialogOpen(false);
                if (editingSensor) {
                  setIsSensorListDialogOpen(true);
                }
              }}
              className="border-green-300"
            >
              Batal
            </Button>
            <Button onClick={handleSaveSensor} className="bg-green-600 hover:bg-green-700">
              Simpan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Sensor List Dialog */}
      <Dialog open={isSensorListDialogOpen} onOpenChange={setIsSensorListDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-green-800">Daftar Sensor Node</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            {currentLandForSensor && (
              <>
                <div className="mb-4">
                  <p className="text-green-600">
                    Lahan: {lands.find((l) => l.id === currentLandForSensor)?.name}
                  </p>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Tipe Data</TableHead>
                      <TableHead>URL</TableHead>
                      <TableHead>Port</TableHead>
                      <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {lands
                      .find((l) => l.id === currentLandForSensor)
                      ?.sensors.map((sensor) => {
                        const Icon = sensorIcons[sensor.dataType];
                        return (
                          <TableRow key={sensor.id}>
                            <TableCell>
                              <div className="flex items-center space-x-2">
                                <Icon className="w-4 h-4 text-green-600" />
                                <span>{sensorLabels[sensor.dataType]}</span>
                              </div>
                            </TableCell>
                            <TableCell>{sensor.url}</TableCell>
                            <TableCell>{sensor.port}</TableCell>
                            <TableCell className="text-right">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleEditSensor(sensor)}
                                className="mr-2 text-green-600 hover:text-green-700 hover:bg-green-50"
                              >
                                <Pencil className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteSensor(sensor.id)}
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    {lands.find((l) => l.id === currentLandForSensor)?.sensors.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={3} className="text-center text-gray-500">
                          Belum ada sensor terpasang
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </>
            )}
          </div>
          <DialogFooter>
            <Button
              onClick={() => setIsSensorListDialogOpen(false)}
              className="bg-green-600 hover:bg-green-700"
            >
              Tutup
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
