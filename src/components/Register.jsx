import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import image1 from '/images/bg.jpg'; // Make sure path is correct
import { axiosinstance } from '../config/axios';
import toast from 'react-hot-toast';

const Register = () => {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  const password = watch('password', '');
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit =async (data) => {
    try {
      const response = await axiosinstance.post('register/',data)
      if (response?.data.status_code===6003){
        const token =response.data.data.access
        isAuth(token)
        toast.success(response.data.message)
        navigate('login/')
      }
      else if (response?.data.status_code===6002){
        toast.error(response.data.message)
      }
      else{
        toast.error("Register is failed")
      }
    } catch (error) {
      console.log(error)
    }
  };

  const passwordStrength = (() => {
    if (!password) return '';
    if (password.length >= 8 && /[A-Z]/.test(password) && /[@$!%*?&#]/.test(password)) {
      return 'Strong';
    }
    if (password.length >= 6) return 'Medium';
    return 'Weak';
  })();

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-end px-12 relative"
      style={{ backgroundImage: `url(${image1})` }}
    >
      {/* Optional: Overlay for contrast */}
      <div className="absolute inset-0 bg-black/10 z-0" />

      {/* Form container */}
      <div className="bg-white bg-opacity-95 shadow-xl rounded-3xl p-10 mr-[250px] w-full max-w-md z-10 relative">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Sign Up</h1>
          <p className="text-sm text-gray-500">Create your account</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-left">
          <input
            type="text"
            placeholder="First Name"
            className="w-full outline-none border border-gray-300 rounded-xl py-3 px-5"
            {...register('first_name', { required: 'First name is required' })}
          />
          {errors.first_name && <p className="text-sm text-red-500">{errors.first_name.message}</p>}

          <input
            type="text"
            placeholder="Last Name"
            className="w-full outline-none border border-gray-300 rounded-xl py-3 px-5"
            {...register('last_name', { required: 'Last name is required' })}
          />
          {errors.last_name && <p className="text-sm text-red-500">{errors.last_name.message}</p>}

          <input
            type="email"
            placeholder="Email"
            className="w-full outline-none border border-gray-300 rounded-xl py-3 px-5"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email',
              },
            })}
          />
          {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}

          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              className="w-full outline-none border border-gray-300 rounded-xl py-3 px-5"
              {...register('password', {
                required: 'Password is required',
                pattern: {
                  value: /^[A-Z][A-Za-z\d@$!%*?&]{7,}$/,
                  message: 'Start with uppercase, 8+ characters',
                },
                validate: {
                  hasSpecial: (value) => /[@$!%*?&#]/.test(value) || 'Include a special character',
                  hasAlphabet: (value) => /[A-Za-z]/.test(value) || 'Include alphabet characters',
                },
              })}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}

          {password && (
            <p
              className={`text-sm font-medium ${
                passwordStrength === 'Strong'
                  ? 'text-green-500'
                  : passwordStrength === 'Medium'
                  ? 'text-yellow-500'
                  : 'text-red-500'
              }`}
            >
              Password Strength: {passwordStrength}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 px-5 bg-pink-500 text-white text-sm font-semibold rounded-xl hover:bg-pink-600 transition"
          >
            SIGN UP
          </button>
        </form>

        <p className="text-sm mt-6 text-center">
          Already have an account?{' '}
          <Link to="/login" className="text-pink-500 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
