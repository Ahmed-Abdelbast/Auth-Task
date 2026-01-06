'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useFormik } from 'formik';
import toast, { Toaster } from 'react-hot-toast';
import { loginUser } from '../server/login';

const Login = () => {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // ده هيتأكد اننا في client
    setIsClient(true);
  }, []);

  const formik = useFormik({
    initialValues: { email: '', password: '' },
    onSubmit: async (values) => {
      const res = await loginUser(values);
      if (res.error) {
        toast.error(res.error);
      } else if (isClient) { // بس نخزن في localStorage على client
        localStorage.setItem('token', res.data.data.token);
        toast.success(res.data.message);

        if (res.data.data.email_verified_at) {
          router.push('/home');
        } else {
          router.push('/verify');
        }
      }
    },
  });

  if (!isClient) return null; // safety during SSR

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-400 via-black to-pink-500 bg-cover bg-center relative">
      <Toaster position="top-right" />
      <div className="max-w-md w-full p-8 bg-white rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center mb-6">Login</h2>
        <form onSubmit={formik.handleSubmit} className="space-y-4">
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formik.values.email}
            onChange={formik.handleChange}
            className="w-full px-4 py-2 border rounded-lg"
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={formik.values.password}
            onChange={formik.handleChange}
            className="w-full px-4 py-2 border rounded-lg"
          />
          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-linear-to-r from-blue-400 via-black to-pink-500  hover:from-pink-500 hover:to-blue-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition duration-200 transform hover:scale-105"
          >
            Login
          </button>
        </form>
        <p className="mt-4 text-center text-sm">
          Don't have an account?{' '}
          <span
            className="text-blue-600 cursor-pointer hover:underline"
            onClick={() => router.push('/register')}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
