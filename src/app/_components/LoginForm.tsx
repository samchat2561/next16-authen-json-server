"use client"

import { loginAction } from "../actions/auth"

const LoginForm = () => {
  return (
    <form action={loginAction} className="mt-4 space-y-6">
      <div>
        <label className="text-slate-900 text-sm font-medium mb-2 block">Email</label>
        <input
          type='email'
          name='email'
          placeholder='Enter your email'
          required
          className="w-full text-slate-900 text-sm border border-slate-300 px-4 py-3 pr-8 rounded-md outline-blue-600"
        />
      </div>

      <div>
        <label className="text-slate-900 text-sm font-medium mb-2 block">Password</label>
        <input
          type='password'
          name='password'
          placeholder='Enter your password'
          required
          className="w-full text-slate-900 text-sm border border-slate-300 px-4 py-3 pr-8 rounded-md outline-blue-600"
        />
      </div>

      <div className="mt-12!">
        <button type="submit" className="w-full py-2 px-4 text-[15px] font-medium tracking-wide rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none cursor-pointer">
          Sign in
        </button>
      </div>
    </form>
  )
}

export default LoginForm
