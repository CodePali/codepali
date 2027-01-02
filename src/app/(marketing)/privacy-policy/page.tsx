import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { contact } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "What CodePali collects when you visit this website or contact us, and how to have it deleted.",
};

// Update this page, and the date, whenever the site starts collecting
// something new, for example when adding analytics.
const lastUpdated = "2 January 2027";

const linkClass =
  "font-semibold text-brand underline underline-offset-4 hover:text-ink";

export default function PrivacyPolicyPage() {
  return (
    <Container className="py-14 sm:py-20 lg:py-24">
      <h1 className="text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl">
        Privacy policy
      </h1>
      <p className="mt-4 text-ink/80">Last updated {lastUpdated}</p>

      <div className="mt-10 max-w-[65ch] space-y-10 text-lg leading-relaxed [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_p]:mt-3">
        <p>
          We only ask for what we need to reply to you. We do not sell your
          details or use them for advertising.
        </p>

        <section>
          <h2>When you contact us</h2>
          <p>
            The contact form asks for your name, your email address and a
            message. We use them to reply to you and to discuss your project.
          </p>
          <p>
            If you email, call or message us on WhatsApp instead, we receive
            your address or number and whatever you choose to tell us.
          </p>
        </section>

        <section>
          <h2>When you visit the site</h2>
          <p>
            We do not use cookies, analytics or advertising trackers. Our
            hosting provider processes technical details such as your IP
            address and browser type, which it needs to deliver the pages and
            keep the site secure.
          </p>
        </section>

        <section>
          <h2>Companies that handle your details</h2>
          <p>These companies process information for us or carry messages:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6 marker:text-brand">
            <li>Vercel hosts this website.</li>
            <li>Resend delivers messages sent through the contact form.</li>
            <li>Google provides our email inbox, through Gmail.</li>
            <li>WhatsApp carries your messages if you contact us there.</li>
          </ul>
          <p>They may store information outside your country.</p>
        </section>

        <section>
          <h2>How long we keep it</h2>
          <p>
            We keep enquiries for as long as we need them to reply to you and
            work with you. You can ask us to delete them sooner.
          </p>
        </section>

        <section>
          <h2>Your choices</h2>
          <p>
            You can ask what we hold about you, or ask us to correct or delete
            it. Email{" "}
            <a href={`mailto:${contact.email}`} className={linkClass}>
              {contact.email}
            </a>
            . We may need to keep some records, such as invoices, if the law
            requires it.
          </p>
        </section>

        <section>
          <h2>Changes to this policy</h2>
          <p>
            If we change how we handle your details, we will update this page
            and the date at the top.
          </p>
        </section>
      </div>
    </Container>
  );
}
