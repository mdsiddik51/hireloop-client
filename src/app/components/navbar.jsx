"use client";

import NextLink from "next/link";

const Navbar = () => {
  return (
    <div className="w-full px-7 py-7 bg-black">
      <nav className="mx-auto h-14 max-w-300 rounded-2xl bg-linear-to-r from-[#232323] via-[#1b1b1b] to-[#232323] shadow-lg">
        <div className="flex h-full items-center">
          <div className="flex w-57.5 items-center pl-6">
            <img
              src="/images/logo.png"
              alt="Hireloop Logo"
              className="h-9 w-auto"
            />
          </div>

          <div className="flex flex-1 items-center justify-end">
            <div className="flex items-center gap-10 text-sm">
              <NextLink
                href="/jobs"
                className="text-white transition-colors hover:text-gray-300"
              >
                Browse Jobs
              </NextLink>

              <NextLink
                href="/company"
                className="text-white transition-colors hover:text-gray-300"
              >
                Company
              </NextLink>

              <NextLink
                href="/pricing"
                className="text-white transition-colors hover:text-gray-300"
              >
                Pricing
              </NextLink>

              <div className="h-5 w-px bg-white/20" />

              <NextLink
                href="/signin"
                className="font-medium text-[#6C63FF] hover:text-[#7c74ff]"
              >
                Sign In
              </NextLink>

              <button
                type="button"
                className="
                  mr-6
                  rounded-xl
                  bg-[#635BFF]
                  px-7
                  py-2
                  font-medium
                  text-white
                  shadow-[0_0_20px_rgba(99,91,255,0.35)]
                  transition-all
                  hover:bg-[#574fff]
                "
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
