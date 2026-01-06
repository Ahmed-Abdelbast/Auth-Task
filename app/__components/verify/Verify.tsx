'use client';

import { useRouter } from 'next/navigation';
import { useFormik } from 'formik';
import toast, { Toaster } from 'react-hot-toast';
import { verifyUser } from '../server/verify';
import Link from 'next/link';
// import { verifyUser } from '../server/ver?ify'; // ملف server/verify.ts

const Verify = () => {
  const router = useRouter();

  const formik = useFormik({
    initialValues: {
      code: '',
    },
    onSubmit: async (values) => {
      const token = localStorage.getItem('token'); // ناخد التوكن اللي اتخزن بعد التسجيل
      if (!token) {
        toast.error('حدث خطأ! برجاء تسجيل الدخول أولاً.');
        router.push('/login');
        return;
      }

      const res = await verifyUser({ code: values.code, token });

      if (res.error) {
        toast.error(res.error);
      } else {
        toast.success(`${res.data.message}`);
        router.push('/home'); // الصفحة بعد التفعيل
      }
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-400 via-black to-pink-500 bg-cover bg-center relative">
      <Toaster position="top-right" />
      <div className="absolute  inset-0 bg-cover bg-center bg-opacity-30"></div>

      <div className="relative max-w-md w-full space-y-8 p-8 bg-white bg-opacity-90 backdrop-blur-md rounded-xl shadow-2xl border border-white border-opacity-20">
        <h2 className="text-center text-3xl font-extrabold text-gray-800">
          Verify Account
        </h2>

        <form className="mt-8 space-y-6" onSubmit={formik.handleSubmit}>
          <div>
            <label htmlFor="code" className="block text-sm font-medium text-gray-700">
              Verification Code
            </label>
            <input
              id="code"
              name="code"
              type="text"
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition duration-200"
              value={formik.values.code}
              onChange={formik.handleChange}
            />
          </div>

          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-linear-to-r from-blue-400 via-black to-pink-500  hover:from-pink-500 hover:to-blue-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition duration-200 transform hover:scale-105"
          >
            Verify
          </button>
          <p className="mt-4 text-center text-sm text-gray-600">
            Didn't receive code?{' '}
            <Link
              href="/login"
              className="font-medium text-black hover:underline cursor-pointer"
            >
              Go back to Login
            </Link>
          </p>

        </form>
      </div>
    </div>
  );
};

export default Verify;
