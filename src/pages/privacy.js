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
              This website is hosted on GitHub Pages and serves as a personal
              portfolio showcasing professional experience, projects and
              technical skills.
            </p>

            <p className="mb-6">
              No personal information is collected directly through this
              website.
            </p>

            <p className="mb-6">
              If you choose to contact me through email, LinkedIn, Facebook or
              other social media channels, any information provided will be
              used solely to respond to your enquiry.
            </p>

            <p className="mb-6">
              This website is hosted by GitHub Pages. GitHub may collect
              technical information such as IP addresses, browser information
              and cookies as part of its hosting infrastructure.
            </p>

            <p className="mb-6">
              For more information, please refer to the following GitHub
              policies:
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
              For privacy-related enquiries or requests regarding personal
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
