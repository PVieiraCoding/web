import Head from "next/head";
import Layout from "@/components/Layout";
import AnimatedText from "@/components/AnimatedText";
import TransitionEffect from "@/components/TransitionEffect";

export default function Privacy() {
  return (
    <>
      <Head>
        <title>Privacy Policy | Pedro Vieira Coding</title>
        <meta
          name="description"
          content="Privacy Policy for Pedro Vieira Coding."
        />
      </Head>

      <TransitionEffect />

      <main className="w-full dark:text-light">
        <Layout className="pt-16">
          <AnimatedText
            text="Privacy Policy"
            className="mb-16 !text-6xl lg:!text-5xl sm:!text-4xl"
          />

          <div className="mx-auto max-w-4xl text-lg leading-8">
            <p className="mb-6">
              Pedro Vieira Coding is a personal portfolio showcasing
              professional experience, projects and technical skills.
            </p>

            <p className="mb-6">
              This website does not directly collect personal information from
              visitors.
            </p>

            <p className="mb-6">
              If you choose to get in touch via email, LinkedIn, Facebook or
              other social media platforms, any information you provide will be
              used solely to respond to your enquiry.
            </p>

            <p className="mb-6">
              The site is hosted on GitHub Pages. As part of its hosting
              infrastructure, GitHub may process technical information such as
              IP addresses, browser details and cookies.
            </p>

            <p className="mb-6">
              Additional information is available in GitHub&apos;s privacy and
              cookie policies:
            </p>

            <ul className="mb-6 list-disc pl-6 space-y-2">
              <li>
                <a
                  href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-primary"
                >
                  GitHub Privacy Statement
                </a>
              </li>

              <li>
                <a
                  href="https://docs.github.com/en/site-policy/privacy-policies/github-cookies"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-primary"
                >
                  GitHub Cookie Policy
                </a>
              </li>
            </ul>

            <p className="mb-6">
              For privacy-related enquiries or requests concerning personal
              data, please contact:
              <br />
              <a
                href="mailto:pvieiracoding@gmail.com"
                className="underline hover:text-primary"
              >
                pvieiracoding@gmail.com
              </a>
            </p>

            <p className="text-sm opacity-75">
              Last updated: December 2026.
            </p>
          </div>
        </Layout>
      </main>
    </>
  );
}
