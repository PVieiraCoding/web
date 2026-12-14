import Link from "next/link";
import React from "react";
import Layout from "./Layout";

const Footer = () => {
  return (
    <footer
      className="w-full border-t-2 border-solid border-dark
      font-medium text-lg dark:text-light dark:border-light sm:text-base"
    >
      <Layout className="py-8 flex items-center justify-between lg:flex-col lg:gap-4 lg:py-6">
        <span>
          {new Date().getFullYear()} &copy; All Rights Reserved.
        </span>

        <div className="flex items-center gap-4 lg:py-2">
          <span>
            Built with{" "}
            <span className="text-primary text-2xl px-1 dark:text-primaryDark">
              &#9825;
            </span>{" "}
            by
          </span>

          <Link
            href="https://pvieiracoding.github.io/web/"
            target="_blank"
            className="underline underline-offset-2"
          >
            Pedro Vieira
          </Link>

          <span className="h-4 w-px bg-dark/20 dark:bg-light/20"></span>

          <Link
            href="/privacy"
            className="underline underline-offset-2"
          >
            Privacy Policy
          </Link>
        </div>

        <Link
          href="https://www.buymeacoffee.com/pvieiracoding"
          target="_blank"
          className="underline underline-offset-2"
        >
          Buy Me A Coffee
        </Link>
      </Layout>
    </footer>
  );
};
export default Footer;
