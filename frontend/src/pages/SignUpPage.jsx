import React, { useState } from 'react'
import { useAuthStore } from '../store/useAuthStore'
import { MessageSquare, User, Mail, Lock, EyeOff, Eye, Loader2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import AuthImagePattern from '../components/AuthImagePattern'
import  toast  from 'react-hot-toast'
const SignUpPage = () => {

  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: ""
  })

  const { signup, isSigningUp } = useAuthStore()

  const validate = () => { 
    if (!formData.fullName.trim()) return toast.error('Full name is required')
    if (!formData.email.trim()) return toast.error('Email is required')
    if (!/\S+@\S+\.\S+/.test(formData.email)) return toast.error('Invalid email format')
    if (!formData.password) return toast.error('Password is required')
    if (formData.password.length < 8) return toast.error('Password must be more than 8 characters')
    
    return true
  }
  
  const handleSubmit = (e) => {
    e.preventDefault()

    const success = validate()

    if(success === true) signup(formData)
  }

  return (
    <div className='min-h-screen grid lg:grid-cols-2'>
      {/* left side */}
      <div className='flex flex-col justify-center items-center p-6 sm:p-12'>
        <div className='w-full max-md space-y-8'>
          {/* LOGO */}
          <div className='text-center mb-8'>
            <div className='flex flex-col items-center gap-2 group'>
              <div className='size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors'>
                <MessageSquare className='size-6 text-primary'/>
              </div>
              <h1 className='text-2xl font-bold mt-2'>Create Account</h1>
              <p className='text-base-content/60'>Get started with your free account</p>
            </div>
          </div>

          <form className='space-y-6' onSubmit={handleSubmit}>

            <div className='form-control'>
              <label className="label">
                <span className='label-text font-medium'>Full name</span>
              </label>
              <div className="relative w-full">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/70 size-5 z-10 pointer-events-none" />
  
                <input
                  type="text"
                  placeholder="Your name"
                  className="input w-full pl-10 border-none"
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                />
              </div>
            </div>

            <div className='form-control'>
              <label className='label'>
                <span className='label-text font-medium'>Email</span>
              </label>
              <div className="relative w-full">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/70 size-5 z-10 pointer-events-none" />
  
                <input
                  type="email"
                  placeholder="Your email"
                  className="input w-full pl-10 border-none"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className='form-control'>
              <label className='label'>
                <span className='label-text font-medium'>Password</span>
              </label>
              <div className="relative w-full">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/70 size-5 z-10 pointer-events-none" />
  
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Your password"
                  className="input w-full pl-10 border-none"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
                <button type='button' className='absolute inset-y-0 right-0 pr-3 flex items-center'
                onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ?
                    (
                    <EyeOff className='size-5 text-base-content/40' />
                    )
                      :
                    (
                      <Eye className='size-5 text-base-content/40'/>
                    )
                    }
                </button>
              </div>
            </div>

            <button className='btn btn-primary w-full' disabled={isSigningUp}>
              {isSigningUp ?
                (
                  <>
                    <Loader2 className='size-5 animate-spin' />
                    Loading...
                  </>
                )
                :
                (
                  "Create Account"
                )}
            </button>
          </form>

          <div className='text-center'>
            <p className='text-base-content/60'>
                Already have an account?{" "}
            <Link to={'/login'} className='link link-primary'>
                Sign in
            </Link>
            </p>
          </div>
        </div>
      </div>
      {/* right side */}

      <AuthImagePattern
        title='Join the communication'
        subtitle='Connect with people, friends, share the memories, and stay connected with them as long as you want'
      />  
    </div>
  )
}

export default SignUpPage