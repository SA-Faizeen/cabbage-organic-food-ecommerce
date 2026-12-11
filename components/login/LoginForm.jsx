import React from "react";
import Container from "../Container";
import Link from "next/link";

export const inputClass = `h-12.75 rounded-xs w-108 border outline-none border-[#C2C5E1] pl-3.25 transition-colors focus-within:border-brand placeholder:text-body`;
export default function LoginForm() {
  return (
    <section className={`py-30`}>
      <Container className={`flex justify-center`}>
        <div className="flex w-135 flex-col items-center bg-white px-13.5 py-9.75 shadow-[0px_3px_32px_rgba(39,28,145,0.071)]">
          <h2 id="login" className={`font-heading text-[32px] font-bold`}>
            Login
          </h2>
          <p className={`text-base text-body`}>
            Please login using account detail bellow.
          </p>
          <form className={`mt-10.75 flex flex-col gap-7`}>
            <input
              type="email"
              className={inputClass}
              placeholder="Email Address"
            />
            <input
              type="password"
              className={inputClass}
              placeholder="Password"
            />
            <Link
              href=""
              className={`-mt-2.25 w-fit text-body underline-offset-4 hover:underline`}
            >
              Forgot your password?
            </Link>
            <button
              type="submit"
              className={`cursor-pointer border border-brand px-47 py-3 text-brand transition-colors hover:border-transparent hover:bg-brand hover:text-white`}
            >
              Sign In
            </button>
            <Link
              href="/register#register"
              className={`w-fit self-center text-body underline-offset-4 hover:underline`}
            >
              Don&#39;t Have an Account? Create account
            </Link>
          </form>
        </div>
      </Container>
    </section>
  );
}
