import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { MapPin, Thermometer, Droplets, Wind, FlaskConical, LogOut } from 'lucide-react';

interface Land {
  id: number;
  name: string;
  address: string;
  soilTemp: number;
  humidity: number;
  oxygen: number;
  ph: number;
}

interface DashboardProps {
  onSelectLand: (landId: number) => void;
  onLogout: () => void;
}

const mockLands: Land[] = [
  {
    id: 1,
    name: 'Sawah Indah 1',
    address: 'Jl. Raya Sawah No. 123, Subang',
    soilTemp: 28.5,
    humidity: 65,
    oxygen: 21.5,
    ph: 6.8,
  },
  {
    id: 2,
    name: 'Lahan Padi Berkah',
    address: 'Desa Sukamaju, Karawang',
    soilTemp: 27.2,
    humidity: 70,
    oxygen: 20.8,
    ph: 6.5,
  },
  {
    id: 3,
    name: 'Sawah Makmur',
    address: 'Kp. Cibodas, Bandung',
    soilTemp: 26.8,
    humidity: 68,
    oxygen: 21.2,
    ph: 7.0,
  },
  {
    id: 4,
    name: 'Lahan Pertanian Jaya',
    address: 'Jl. Pertanian No. 45, Cianjur',
    soilTemp: 29.0,
    humidity: 62,
    oxygen: 21.8,
    ph: 6.9,
  },
];

export function Dashboard({ onSelectLand, onLogout }: DashboardProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100">
      <header className="bg-white shadow-sm border-b border-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="bg-green-600 p-2 rounded-lg">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-green-800">WSN Dashboard</h1>
                <p className="text-green-600">Wireless Sawah Network</p>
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
        <div className="mb-6">
          <h2 className="text-green-800 mb-2">Daftar Lahan</h2>
          <p className="text-green-600">Klik kartu untuk melihat detail lahan</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockLands.map((land) => (
            <Card
              key={land.id}
              className="cursor-pointer hover:shadow-lg transition-all duration-200 border-green-200 hover:border-green-400 bg-white"
              onClick={() => onSelectLand(land.id)}
            >
              <CardHeader className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-t-lg">
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5" />
                  <span>{land.name}</span>
                </CardTitle>
                <p className="text-green-50 flex items-start space-x-1 mt-2">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{land.address}</span>
                </p>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2 p-3 bg-orange-50 rounded-lg">
                    <Thermometer className="w-5 h-5 text-orange-600" />
                    <div>
                      <p className="text-xs text-gray-600">Suhu Tanah</p>
                      <p className="text-orange-700">{land.soilTemp}°C</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 p-3 bg-blue-50 rounded-lg">
                    <Droplets className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="text-xs text-gray-600">Kelembapan</p>
                      <p className="text-blue-700">{land.humidity}%</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 p-3 bg-cyan-50 rounded-lg">
                    <Wind className="w-5 h-5 text-cyan-600" />
                    <div>
                      <p className="text-xs text-gray-600">Oksigen</p>
                      <p className="text-cyan-700">{land.oxygen}%</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 p-3 bg-purple-50 rounded-lg">
                    <FlaskConical className="w-5 h-5 text-purple-600" />
                    <div>
                      <p className="text-xs text-gray-600">pH</p>
                      <p className="text-purple-700">{land.ph}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
