import React, { useState } from 'react'
import { useAuthStore } from '../store/useAuthStore';
import { MessageSquareIcon, Mail, Lock, EyeOff, Eye, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import AuthImagePattern from '../components/AuthImagePattern';

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const { login, isLoggingIn } = useAuthStore();
  const handleSubmit = (e) => { 
    e.preventDefault();
    login(formData);
  }
  return (
    <div className='h-screen grid lg:grid-cols-2'>
      {/* left side */}
      <div className='flex flex-col justify-center items-center p-6 sm:p-12'>
        <div className='w-full max-w-md space-y-8'>
          <div className='text-center mb-8'>
            <div className='flex flex-col items-center gap-2 group'>
              <div className='w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors'>
                <MessageSquareIcon  className='w-6 h-6 text-primary'/>
              </div>
              <h1 className='text-2xl font-bold mt-2'>Welcome back</h1>
              <p className='text-base-content/60'>Sign in to your account</p>
            </div>
          </div>
          <form onSubmit={handleSubmit} className='space-y-6'>
            <div className='form-control'>
              <label className="label">
                <span className='label-text font-medium'>Email</span>
              </label>
              <div className="relative w-full">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/50 size-5 z-10 pointer-events-none" />
  
                <input
                  type="text"
                  placeholder="your@example.com"
                  className="input w-full pl-10 border-none"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className='form-control'>
              <label className="label">
                <span className='label-text font-medium'>Password</span>
              </label>
              <div className="relative w-full">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/50 size-5 z-10 pointer-events-none" />
  
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="input w-full pl-10 border-none"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
                <button type='button' className='absolute inset-y-0 right-0 pr-3 flex items-center'
                onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ?
                    (<EyeOff className='h-5 w-5 text-base-content/40'/>)
                    :
                    (<Eye className='h-5 w-5 text-base-content/40'/>)}
                </button>
              </div>
            </div>
            <button type='submit' className='btn btn-primary w-full' disabled={isLoggingIn}>
              {isLoggingIn ? 
                (
                  <>
                    <Loader2 className='h-5 w-5 animate-spin' />
                    Loading...
                  </>
                ) : 
                (
                  "Sign in"
              )}
            </button>
          </form>

          <div className='text-center'>
            <p className='text-base-content/60'>
              Don&apos;t have an account? {" "}
              <Link to={'/signup'} className='link link-primary'>
                Create account
              </Link>
            </p>
          </div>
        </div>
      </div>
      
      {/* right side */}
      <AuthImagePattern
        title={"Welcome back!"}
        subtitle={"Sign in to continue your conversation and catch up with your friends and people"}
      />
    </div>
  )
}

export default LoginPage