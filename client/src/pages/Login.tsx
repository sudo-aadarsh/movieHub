import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await api.post('/auth/login', { username, password });
      login(data);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid username or password. Try admin/admin123');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative h-screen w-full flex items-center justify-center bg-black">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bca1-0758328f77b5/80469440-bb9d-4351-93bb-b790d9a42142/US-en-20220502-popsignuptwilight-perspective_alpha_website_medium.jpg" 
          className="w-full h-full object-cover opacity-50"
          alt="background"
        />
        <div className="absolute inset-0 bg-black/60 bg-gradient-to-t from-black via-transparent to-black" />
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-[450px] p-16 bg-black/75 rounded-md backdrop-blur-sm border border-white/5">
        <h2 className="text-white text-3xl font-bold mb-8">Sign In</h2>
        {error && (
          <div className="bg-[#e87c03] text-white text-[14px] p-4 rounded mb-4">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Username"
            className="w-full bg-[#333] border-none rounded px-5 py-4 text-white placeholder-gray-500 focus:bg-[#454545] outline-none transition"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full bg-[#333] border-none rounded px-5 py-4 text-white placeholder-gray-500 focus:bg-[#454545] outline-none transition"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-[#e50914] text-white py-4 rounded font-bold mt-6 hover:bg-[#f6121d] transition disabled:bg-gray-600 disabled:cursor-not-allowed"
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div className="flex justify-between items-center mt-4 text-gray-500 text-sm">
          <div className="flex items-center gap-1">
             <input type="checkbox" id="remember" className="accent-gray-500" />
             <label htmlFor="remember">Remember me</label>
          </div>
          <p className="hover:underline cursor-pointer">Need help?</p>
        </div>

        <div className="mt-16 text-gray-500">
           <p>New to MovieHub? <span className="text-white hover:underline cursor-pointer">Sign up now.</span></p>
           <p className="text-xs mt-4 leading-tight">
             This page is protected by Google reCAPTCHA to ensure you're not a bot. <span className="text-blue-600 hover:underline cursor-pointer">Learn more.</span>
           </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
