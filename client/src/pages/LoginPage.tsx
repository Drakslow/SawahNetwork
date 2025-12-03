import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { Leaf } from 'lucide-react';

interface LoginPageProps {
  onLogin: (role: 'admin' | 'penyuluh') => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple role detection based on email/username
    // In a real app, this would be determined by backend authentication
    const role = emailOrPhone.includes('admin') ? 'admin' : 'penyuluh';
    onLogin(role);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-green-600 p-4 rounded-full mb-4">
            <Leaf className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-green-800">WSN</h1>
          <p className="text-green-600">Wireless Sawah Network</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="emailOrPhone">Email / No. Telepon</Label>
            <Input
              id="emailOrPhone"
              type="text"
              placeholder="Masukkan email atau nomor telepon"
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              className="border-green-200 focus:border-green-500 focus:ring-green-500"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Masukkan password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border-green-200 focus:border-green-500 focus:ring-green-500"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="remember"
                checked={rememberMe}
                onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                className="border-green-300 data-[state=checked]:bg-green-600"
              />
              <Label htmlFor="remember" className="cursor-pointer">
                Ingat Aku
              </Label>
            </div>

            <button
              type="button"
              className="text-green-600 hover:text-green-700 hover:underline"
            >
              Lupa Password?
            </button>
          </div>

          <Button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white"
          >
            Masuk
          </Button>
        </form>

        <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
          <p className="text-xs text-green-700 text-center">
            <span className="font-semibold">Demo:</span> Gunakan "admin" di email/username untuk akses admin
          </p>
        </div>
      </div>
    </div>
  );
}
