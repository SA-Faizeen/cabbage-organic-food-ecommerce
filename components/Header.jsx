"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Container from "./Container";
import AccountIcon from "./icons/AccountIcon";
import { BsCart3 } from "react-icons/bs";
import LanguageIcon from "./icons/LanguageIcon";
import { FiSearch } from "react-icons/fi";
import NavLink from "./NavLink";
import { PiSignInLight, PiUserPlusLight } from "react-icons/pi";

export default function Header() {
  const [open, setOpen] = useState(false);
  const closeDropdown = () => setOpen(false);

  return (
    <header>
      <section data-top-header className="bg-forest py-3 text-white">
        <Container className="flex items-center justify-between">
          <div>Welcome to Xprako! | Call: +1 800 833 9780</div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <button
                data-account-btn
                type="button"
                aria-label="Account menu"
                aria-expanded={open}
                className={`relative z-50 flex size-10 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/15 active:bg-white/20 ${open ? "bg-white/20" : ""}`}
                onClick={() => setOpen(!open)}
              >
                <AccountIcon className="h-5 w-auto text-white" />
              </button>

              <div
                data-dropdown
                className={`account-dropdown ${open ? "shown" : ""}`}
              >
                <ul className="relative divide-y divide-[#E2E2EB]">
                  <li>
                    <Link onClick={closeDropdown} href="/login" className="account-link">
                      <PiSignInLight className="text-xl" />
                      Login
                    </Link>
                  </li>
                  <li>
                    <Link onClick={closeDropdown} href="/register" className="account-link">
                      <PiUserPlusLight className="text-xl" />
                      Register
                    </Link>
                  </li>
                </ul>
              </div>
              <div
                data-overlay
                className={`fixed inset-0 z-40 ${open ? "block" : "hidden"}`}
                onClick={closeDropdown}
              ></div>
            </div>
            <BsCart3 width={18} height={17} />
            <span>|</span>
            <LanguageIcon className={`size-3.75`} />
            EN
          </div>
        </Container>
      </section>

      <section data-bottom-header className="bg-white py-5">
        <Container className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/logo.svg"
              alt="Cabbage Logo"
              width={28}
              height={33}
              className="h-8 w-auto"
            />
            <span className="text-2xl font-bold tracking-tight text-gray-900">
              Cabbage
            </span>
          </Link>

          {/* Nav Links */}
          <nav className="flex items-center gap-8">
            <Link href="/" className="nav-links">
              Home
            </Link>
            <NavLink href="/about" className="nav-links">
              About
            </NavLink>
            <NavLink href="/shop" className="nav-links">
              Shop
            </NavLink>
            <NavLink href="/pages" className="nav-links">
              Pages
            </NavLink>
            <NavLink href="/blog" className="nav-links">
              Blog
            </NavLink>
            <NavLink href="/contact" className="nav-links">
              Contact
            </NavLink>
          </nav>

          {/* Search Bar */}
          <div className="flex w-[320px] items-center rounded-full bg-gray-100 py-1.5 pr-1.5 pl-5 shadow-sm">
            <input
              type="text"
              placeholder="Find Products"
              className="w-full border-none bg-transparent text-sm text-gray-800 placeholder-gray-400 outline-none"
            />
            <button
              aria-label="Search"
              className="flex items-center justify-center rounded-full bg-brand p-2.5 text-white transition-colors hover:bg-brand-dark"
            >
              <FiSearch className="size-4" />
            </button>
          </div>
        </Container>
      </section>
    </header>
  );
}
