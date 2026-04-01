import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { useAuthStore } from '../store/useAuthStore';
import { LogIn, UserPlus } from 'lucide-react';

export const Auth: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const { signIn, signUp, isLoading, error } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      await signIn(email, password);
    } else {
      await signUp(email, password, name);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary p-4">
      <Card className="max-w-md w-full p-12">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-warning neo-border-4 flex items-center justify-center font-black text-4xl mx-auto mb-4">
            H
          </div>
          <h1 className="text-4xl">HabitUp</h1>
          <p className="opacity-60 font-black uppercase text-sm mt-2">
            {isLogin ? 'Welcome back, legend!' : 'Join the elite trackers'}
          </p>
        </div>

        {error && (
          <div className="bg-danger text-white p-4 neo-border-3 mb-6 font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {!isLogin && (
            <Input
              label="Full Name"
              placeholder="Jules AI"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}
          <Input
            label="Email"
            type="email"
            placeholder="jules@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Button type="submit" variant="primary" fullWidth disabled={isLoading}>
            {isLoading ? 'Processing...' : isLogin ? (
              <>
                <LogIn size={20} /> Login
              </>
            ) : (
              <>
                <UserPlus size={20} /> Sign Up
              </>
            )}
          </Button>
        </form>

        <div className="mt-8 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="font-black uppercase text-sm hover:underline"
          >
            {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Login"}
          </button>
        </div>
      </Card>
    </div>
  );
};
