import React from "react";

function Register({ setToggle, toggle }) {
  return (
    <div className="flex flex-col gap-6 items-center justify-center max-w-lg w-full">
      <div className="flex flex-col gap-1 w-full">
        <h1 className="text-3xl font-medium">Create your account</h1>
        <p className="text-lg text-neutral-400">
          Get started by creating a secure account.
        </p>
      </div>

      <form className="flex flex-col gap-6 w-full">
        <div className="flex flex-col gap-4">
          <div className="grid gap-2">
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              type="text"
              placeholder="John Doe"
              minLength={2}
              required
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="abc@example.com"
              minLength={2}
              required
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="••••••••••"
              minLength={2}
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="h-14 text-lg font-medium bg-black text-white rounded-xl"
        >
          Create Account
        </button>
      </form>

      <p className="text-lg text-neutral-400">
        Already have an account?{" "}
        <button
          className="text-blue-500 cursor-pointer"
          onClick={() => setToggle(!toggle)}
        >
          Sign In
        </button>
      </p>
    </div>
  );
}

export default Register;
