import React from 'react';
import useLogin from '../hooks/useLogin';

const LoginForm: React.FC = () => {
  const { formik } = useLogin();

  return (
    <div className="relative flex flex-col items-start gap-4 p-8 bg-white/10 rounded-xl backdrop-blur-md border border-white/20 shadow-lg w-[28rem]">
      {/* Title */}
      <h4 className="text-xl font-semibold tracking-wide text-brand-900">Admin Login</h4>

      {/* Form */}
      <form className="flex flex-col gap-6 w-full" onSubmit={formik.handleSubmit}>
        {/* Email Field */}
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-medium text-brand-900">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            className="w-full h-10 rounded-lg border bg-white text-sm text-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-500 px-3"
            {...formik.getFieldProps('email')} // connected to Formik
          />
          {formik.touched.email && formik.errors.email && (
            <span className="text-xs text-red-500">{formik.errors.email}</span>
          )}
        </div>

        {/* Password Field */}
        <div className="flex flex-col gap-2">
          <label htmlFor="password" className="text-sm font-medium text-brand-900">
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            className="w-full h-10 rounded-lg border bg-white text-sm text-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-500 px-3"
            {...formik.getFieldProps('password')} // connected to Formik
          />
          {formik.touched.password && formik.errors.password && (
            <span className="text-xs text-red-500">{formik.errors.password}</span>
          )}
        </div>

        {/* Remember + Forgot */}
        <div className="flex items-center justify-between text-xs text-text-600">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 rounded border text-brand-500"
              {...formik.getFieldProps('remember')}
            />
            Remember Me
          </label>

          <span className="cursor-pointer hover:text-brand-500 transition-colors">
            Forgot Password?
          </span>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="mt-2 flex justify-center items-center gap-2 w-full h-10 bg-brand-500 hover:bg-brand-600 transition-colors font-semibold text-white text-sm rounded-lg shadow-md"
        >
          Log In
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
