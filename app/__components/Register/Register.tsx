'use client';
import { useFormik } from 'formik';
import { Poppins } from 'next/font/google';
import toast, { Toaster } from 'react-hot-toast';
import { registerUser } from '../server/register';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-poppins',
});

interface RegisterFormData {
  name: string;
  email: string;
  mobile: string;
  mobile_country_code: string;
  password: string;
  password_confirmation: string;
}

const Register: React.FC = () => {
  const router = useRouter();

  const registerForm = useFormik({
    initialValues: {
      name: '',
      email: '',
      mobile: '',
      mobile_country_code: '',
      password: '',
      password_confirmation: '',
    },
    onSubmit: async (values: RegisterFormData) => {
      const res = await registerUser(values);

      if (res.error) {
        toast.error(res.error);
      } else {
        console.log(res);

        if (typeof window !== 'undefined') {
          localStorage.setItem('token', res.data.data.token);
        }

        toast.success(`${res.data.message}`);
        router.push('/login');
      }
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-400 via-black to-pink-500 bg-cover bg-center relative">
      <Toaster position="top-right" reverseOrder={false} />
      <div className="absolute inset-0 bg-cover bg-center bg-opacity-30"></div>

      <div className="relative max-w-md w-full space-y-8 p-8 bg-white bg-opacity-90 backdrop-blur-md rounded-xl shadow-2xl border border-white border-opacity-20">
        <h2 className={`text-center text-3xl font-extrabold text-gray-800 ${poppins.variable}`}>
          Create an Account
        </h2>

        <form className="mt-8 space-y-6" onSubmit={registerForm.handleSubmit}>
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition duration-200"
              value={registerForm.values.name}
              onChange={registerForm.handleChange}
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition duration-200"
              value={registerForm.values.email}
              onChange={registerForm.handleChange}
            />
          </div>

          {/* Mobile */}
          <div className="flex space-x-2">
            <div className="flex-1">
              <label htmlFor="mobile_country_code" className="block text-sm font-medium text-gray-700">
                Country Code
              </label>
              <input
                id="mobile_country_code"
                name="mobile_country_code"
                type="text"
                required
                placeholder="+971"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition duration-200"
                value={registerForm.values.mobile_country_code}
                onChange={registerForm.handleChange}
              />
            </div>

            <div className="flex-1">
              <label htmlFor="mobile" className="block text-sm font-medium text-gray-700">
                Mobile
              </label>
              <input
                id="mobile"
                name="mobile"
                type="tel"
                required
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition duration-200"
                value={registerForm.values.mobile}
                onChange={registerForm.handleChange}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition duration-200"
              value={registerForm.values.password}
              onChange={registerForm.handleChange}
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="password_confirmation" className="block text-sm font-medium text-gray-700">
              Confirm Password
            </label>
            <input
              id="password_confirmation"
              name="password_confirmation"
              type="password"
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition duration-200"
              value={registerForm.values.password_confirmation}
              onChange={registerForm.handleChange}
            />
          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-linear-to-r from-blue-400 via-black to-pink-500 hover:from-pink-500 hover:to-blue-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition duration-200 transform hover:scale-105"
          >
            Register
          </button>

          {/* Login Link */}
          <p className="mt-4 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link href="/login" className="font-medium text-black hover:underline">
              Sign In
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
