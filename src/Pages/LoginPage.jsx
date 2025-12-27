import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const { email, password } = formData;

    if (!email || !password) {
      toast.error("Please fill all fields");
      return;
    }

    // Get stored user data
    const storedUser = JSON.parse(localStorage.getItem('user'));
    
    if (!storedUser) {
      toast.error("No account found. Please sign up first.");
      return;
    }

    // Check credentials
    if (email === storedUser.email && password === storedUser.password) {
      // Set login status
      // sessionStorage.setItem('isLoggedIn', 'true');
      // sessionStorage.setItem('userEmail', email);
      
      // toast.success("Login Successful!");

      // localStorage.setItem("isLoggedIn", "true");
      
      // Redirect to home page after successful login
      setTimeout(() => {
        navigate('/home');
      }, 1500);
    } else {
      toast.error("Invalid email or password");
    }
  }

  return (
    <div className='bg-slate-200 min-h-screen flex justify-center items-center'>
      <div className='bg-white p-8 rounded-xl shadow-lg w-[400px]'>
        <h2 className='text-2xl font-bold text-green-500 mb-6 text-center'>Login</h2>
        <form className='flex flex-col gap-4' onSubmit={handleSubmit}>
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
          <button
            type='submit'
            className='w-full p-3 rounded-lg bg-green-500 text-white font-semibold hover:bg-green-600 transition-all'
          >
            Login
          </button>
        </form>
        <p className='mt-4 text-center'>
          Don't have an account?{' '}
          <span
            className='text-green-500 cursor-pointer font-semibold'
            onClick={() => navigate('/signup')}
          >
            Signup
          </span>
        </p>
      </div>
      <ToastContainer position="top-center" autoClose={2000}/>
    </div>
  );
}

export default LoginPage;