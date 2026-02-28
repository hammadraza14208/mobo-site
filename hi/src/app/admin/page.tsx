'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Input from '@/components/Input';
import Button from '@/components/Button';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Mock login - just navigate to dashboard
    if (email && password) {
      router.push('/admin/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">M</span>
          </div>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 text-center mb-2">
          Admin Panel
        </h1>
        <p className="text-gray-600 text-center mb-8">
          Enter your credentials to access the admin dashboard
        </p>

        <div className="space-y-4 mb-6">
          <Input
            type="email"
            label="Email Address"
            placeholder="admin@mobilehub.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            type="password"
            label="Password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <Button
          size="lg"
          className="w-full mb-4"
          onClick={handleLogin}
          disabled={!email || !password}
        >
          Sign In
        </Button>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900 font-medium mb-1">Demo Credentials</p>
          <p className="text-xs text-blue-800">
            Email: admin@mobilehub.com
            <br/>
            Password: any password
          </p>
        </div>
      </div>
    </div>
  );
}
