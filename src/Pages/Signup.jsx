import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function SignUp() { // Renamed component to match filename convention
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, password, confirmPassword } = formData;

    if (!name || !email || !password || !confirmPassword) {
      toast.error("Please fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    localStorage.setItem('user', JSON.stringify({ name, email, password }));
    toast.success("Signup Successful! Please login.");
    setTimeout(() => navigate('/login'), 1500);
  }

  return (
    <div className='bg-slate-200 min-h-screen flex justify-center items-center'>
      <div className='bg-white p-8 rounded-xl shadow-lg w-[400px]'>
        <h2 className='text-2xl font-bold text-green-500 mb-6 text-center'>Signup</h2>
        <form className='flex flex-col gap-4' onSubmit={handleSubmit}>
          <input
            type='text'
            name='name'
            placeholder='Full Name'
            className='p-3 rounded-lg border border-gray-300 outline-none focus:border-green-400'
            value={formData.name}
            onChange={handleChange}
          />
          <input
            type='email'
            name='email'
            placeholder='Email'
            className='p-3 rounded-lg border border-gray-300 outline-none focus:border-green-400'
            value={formData.email}
            onChange={handleChange}
          />
          <input
            type='password'
            name='password'
            placeholder='Password'
            className='p-3 rounded-lg border border-gray-300 outline-none focus:border-green-400'
            value={formData.password}
            onChange={handleChange}
          />
          <input
            type='password'
            name='confirmPassword'
            placeholder='Confirm Password'
            className='p-3 rounded-lg border border-gray-300 outline-none focus:border-green-400'
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          <button
            type='submit'
            className='w-full p-3 rounded-lg bg-green-500 text-white font-semibold hover:bg-green-600 transition-all'
          >
            Signup
          </button>
        </form>
        <p className='mt-4 text-center'>
          Already have an account?{' '}
          <span
            className='text-green-500 cursor-pointer font-semibold'
            onClick={() => navigate('/login')}
          >
            Login
          </span>
        </p>
      </div>
      <ToastContainer position="top-center" autoClose={2000}/>
    </div>
  );
}

export default SignUp;