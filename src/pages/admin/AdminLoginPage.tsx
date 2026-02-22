import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Laptop } from 'lucide-react';

export const AdminLoginPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = (data: any) => {
    // Simulated login - in a real app, verify credentials
    if (data.email === 'admin@techvault.com' && data.password === 'admin') {
      login(data.email, 'admin');
      navigate('/admin');
    } else {
      alert('Invalid credentials. Try admin@techvault.com / admin');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg border">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-primary text-primary-foreground p-3 rounded-xl mb-4">
            <Laptop className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-bold">Admin Login</h1>
          <p className="text-muted-foreground">Sign in to access the dashboard</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Email Address</label>
            <Input
              {...register('email', { required: true })}
              placeholder="admin@techvault.com"
              type="email"
            />
            {errors.email && <span className="text-xs text-red-500">Email is required</span>}
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Password</label>
            <Input
              {...register('password', { required: true })}
              placeholder="••••••••"
              type="password"
            />
            {errors.password && <span className="text-xs text-red-500">Password is required</span>}
          </div>
          <Button type="submit" className="w-full">Sign In</Button>
        </form>
        <div className="mt-4 text-center text-xs text-muted-foreground">
          Demo credentials: admin@techvault.com / admin
        </div>
      </div>
    </div>
  );
};
