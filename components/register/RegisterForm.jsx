import React from "react";
import Container from "../Container";
import Link from "next/link";
import { inputClass } from "../login/LoginForm";
import { PiCheckBold } from "react-icons/pi";

export default function RegisterForm() {
  return (
    <section className={`py-30`}>
      <Container className={`flex justify-center`}>
        <div className="flex w-135 flex-col items-center bg-white px-13.5 py-9.75 shadow-[0px_3px_32px_rgba(39,28,145,0.071)]">
          <h2 id="register" className={`font-heading text-[32px] font-bold`}>
            Register
          </h2>
          <p className={`text-base text-body`}>
            Already have an account?{" "}
            <Link
              className={`text-ink underline-offset-4 hover:underline`}
              href="/login#login"
            >
              Log in instead.
            </Link>
          </p>
          <form className="mt-10.75 flex flex-col gap-6.25">
            <input
              type="text"
              required
              placeholder="Email Address"
              className={inputClass}
            />
            <input
              type="password"
              required
              placeholder="Create password"
              className={inputClass}
            />
            <span className={`-mt-2.25 hidden text-body`}>
              Password must contain(@, letter ,number)
            </span>
            <input
              type="text"
              required
              placeholder="First name"
              className={inputClass}
            />
            <input
              type="text"
              required
              placeholder="Last name"
              className={`${inputClass}`}
            />
            <input
              type="tel"
              required
              placeholder="Phone Number"
              className={inputClass}
            />

            <label className="flex cursor-pointer items-center gap-1">
              <span className="relative flex size-3.25 shrink-0">
                <input
                  type="checkbox"
                  required
                  className="peer size-full cursor-pointer appearance-none rounded-full border border-brand bg-white checked:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                />
                <PiCheckBold className="pointer-events-none absolute inset-0 m-auto hidden text-[9px] text-white peer-checked:block" />
              </span>
              <span>I agree Terms &amp; Conditions All Policy</span>
            </label>
            <button
              type="submit"
              className={`w-full cursor-pointer border border-transparent bg-brand py-2.75 text-white transition-colors hover:border-brand hover:bg-white hover:text-brand`}
            >
              Create Account
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}
