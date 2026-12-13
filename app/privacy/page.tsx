import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { NavBar } from "@/components/NavBar";
import { TickerStrip } from "@/components/TickerStrip";

const EFFECTIVE_DATE = "December 13, 2026";
const PRIVACY_EMAIL = "privacy@atlasdigitaltrading.com";

export const metadata: Metadata = {
  title: "Privacy Policy | Atlas Digital Markets",
  description:
    "How Atlas Digital Markets collects, uses and protects personal information on atlasdigitaltrading.com, through demo requests, email updates, events and business contact, and how to exercise your privacy rights.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy | Atlas Digital Markets",
  },
};

function Mail() {
  return <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>;
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-atlas-bg">
      <NavBar />
      <div className="mt-[68px] sticky top-[68px] z-[999]">
        <TickerStrip />
      </div>
      <article className="mx-auto max-w-[760px] px-[clamp(16px,4vw,56px)] pb-24 pt-10">
        <span className="mb-4 inline-block rounded bg-[rgba(59,130,246,0.12)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-atlas-accent">
          Legal
        </span>
        <h1 className="font-display text-[clamp(28px,4vw,40px)] font-extrabold leading-tight text-atlas-white">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-atlas-gray-darker">
          Effective {EFFECTIVE_DATE}
        </p>
        <div
          className={[
            "prose prose-invert mt-10 max-w-none",
            "font-body",
            "prose-headings:font-display prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-pretty",
            "prose-h2:mt-12 prose-h2:mb-4 prose-h2:border-b prose-h2:border-atlas-border prose-h2:pb-3 prose-h2:text-atlas-white prose-h2:text-[1.25rem] sm:prose-h2:text-[1.35rem]",
            "prose-h3:mt-8 prose-h3:mb-2 prose-h3:text-atlas-offwhite prose-h3:text-[1.05rem]",
            "prose-p:leading-[1.75] prose-p:text-atlas-gray prose-p:my-4",
            "prose-li:text-atlas-gray prose-li:leading-[1.7] prose-li:my-1.5",
            "prose-a:font-medium prose-a:text-atlas-accent prose-a:no-underline hover:prose-a:underline prose-a:break-words",
            "prose-strong:font-semibold prose-strong:text-atlas-white",
          ].join(" ")}
        >
          <p>
            This Privacy Policy explains how Atlas Digital Markets, Inc.
            (&ldquo;Atlas,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;) collects,
            uses, shares and protects personal information when you visit
            atlasdigitaltrading.com (the &ldquo;Site&rdquo;), request a demo,
            sign up for updates, attend an event we host or co-host, or
            otherwise contact us. It does not cover the Atlas trading and
            analytics products, which are provided under separate agreements
            with our clients.
          </p>

          <h2>Who we are</h2>
          <p>
            Atlas Digital Markets, Inc. is a Delaware corporation and the
            controller of the personal information described in this policy.
            We are an online business. For any privacy question or request,
            email us at <Mail />.
          </p>

          <h2>Information we collect</h2>
          <h3>Information you give us</h3>
          <ul>
            <li>
              <strong>Demo requests.</strong> When you use the demo request
              form, we collect your first and last name, work email address,
              company, role, firm type, country, the products you are
              interested in, your implementation timeline, and any message you
              write. Only your first name and email address are required.
            </li>
            <li>
              <strong>Email updates and waitlists.</strong> When you subscribe
              to Atlas intelligence updates or join the Atlas Pro waitlist, we
              collect your email address and which list you joined.
            </li>
            <li>
              <strong>Email and business contact.</strong> When you email us,
              exchange business cards, meet us at an event, or work with us as
              a client, prospect, partner or supplier, we collect the
              information you choose to share, such as your name, job title,
              employer, contact details and the content of our
              correspondence.
            </li>
          </ul>

          <h3>Information collected automatically</h3>
          <ul>
            <li>
              <strong>Request and security data.</strong> Like most websites,
              the Site and the services that host and protect it receive your
              IP address and standard request information, such as browser
              type, device type, the page requested, the referring page, and
              the date and time. When you submit the demo request form, we
              include your IP address in the notification email we receive,
              and we log your IP address and browser information if a
              submission is rejected, so that we can detect and stop automated
              abuse.
            </li>
            <li>
              <strong>Aggregated analytics.</strong> We use Vercel Web
              Analytics to understand how the Site is used in aggregate, for
              example which pages are viewed and from which countries. It does
              not use cookies, and we use it only to count and compare page
              views, not to identify or profile individual visitors.
            </li>
            <li>
              <strong>Public market data and images.</strong> Some pages load
              public market data and images directly from third-party
              services, including CoinGecko, jsDelivr and Amazon Web Services.
              To deliver that content, your browser connects to those services,
              so they receive your IP address and standard request
              information. We do not send them anything else about you. The
              market data shown on the Site is public market data, not
              personal information.
            </li>
          </ul>

          <h3>Information from event co-hosts and partners</h3>
          <p>
            We sometimes host events, such as webinars, together with other
            companies. When an event co-host or partner shares registrant or
            attendee information with us, it is limited to people who agreed
            to be contacted afterward, and typically includes your name, work
            email address, company and job title, and whether you registered
            or attended. You can opt out of hearing from us at any time.
          </p>

          <h2>How we use information</h2>
          <ul>
            <li>To respond to your demo request, question or other message.</li>
            <li>
              To follow up with you about Atlas products and services, and
              about events you registered for or attended.
            </li>
            <li>
              To send the updates you subscribed to, and to contact waitlist
              members as access opens.
            </li>
            <li>
              To manage our business relationships with clients, prospects,
              partners and suppliers.
            </li>
            <li>
              To operate, secure and improve the Site, including detecting and
              preventing spam, fraud and abuse.
            </li>
            <li>
              To comply with law, enforce our rights, and respond to lawful
              requests.
            </li>
          </ul>
          <p>
            We do not sell personal information, and we do not share it for
            cross-context behavioral advertising. We do not use personal
            information for automated decision-making that produces legal or
            similarly significant effects.
          </p>

          <h2>Legal bases for processing</h2>
          <p>
            If you are in the European Economic Area or the United Kingdom, we
            rely on the following legal bases under the GDPR and UK GDPR:
          </p>
          <ul>
            <li>
              <strong>Legitimate interests,</strong> to respond to inquiries,
              follow up with business contacts and event attendees about our
              products, manage business relationships, and keep the Site
              secure. We only rely on this basis where those interests are not
              overridden by your rights and interests, and you can object at
              any time.
            </li>
            <li>
              <strong>Consent,</strong> where we ask for it, for example when
              you subscribe to updates or where the law requires consent for
              marketing email. You can withdraw consent at any time.
            </li>
            <li>
              <strong>Contract,</strong> to take steps you request before
              entering into an agreement with us, such as arranging a demo or
              preparing a proposal, and to perform agreements with clients and
              suppliers.
            </li>
            <li>
              <strong>Legal obligation,</strong> where we must process
              information to comply with the law.
            </li>
          </ul>

          <h2>Service providers and other disclosures</h2>
          <p>
            We share personal information only with service providers that
            help us run the Site and our business, and only as needed for them
            to provide their services to us:
          </p>
          <ul>
            <li>
              <strong>Vercel</strong> hosts the Site and provides the
              aggregated analytics described above.
            </li>
            <li>
              <strong>Cloudflare</strong> sits in front of the Site to deliver
              and protect it, and processes IP addresses and request
              information for that purpose.
            </li>
            <li>
              <strong>Resend</strong> delivers demo request notifications to us
              and stores the email addresses of subscribers and waitlist
              members.
            </li>
            <li>
              <strong>Our email provider</strong> hosts our email and the
              business correspondence and contact details we keep.
            </li>
          </ul>
          <p>
            We may also disclose information if required by law or legal
            process, to protect the rights, property or safety of Atlas or
            others, or as part of a merger, acquisition, financing or sale of
            assets, in which case the information would remain subject to
            this policy or one that is equally protective.
          </p>

          <h2>International transfers</h2>
          <p>
            Atlas is based in the United States, and our service providers may
            process information in the United States and other countries. If
            you are outside the United States, your information will be
            transferred to and processed in countries whose data protection
            laws may differ from yours. Where required, we rely on appropriate
            safeguards for these transfers, such as the European
            Commission&rsquo;s standard contractual clauses and the UK
            equivalent.
          </p>

          <h2>How long we keep information</h2>
          <ul>
            <li>
              <strong>Demo requests, inquiries, business contacts and event
              follow-up:</strong> while we have an active business
              relationship with you, or for up to three years after our last
              contact with you, unless you ask us to delete it sooner.
            </li>
            <li>
              <strong>Subscriber and waitlist email addresses:</strong> until
              you unsubscribe or ask us to remove you. We may keep a record of
              an unsubscribed address so that we do not email it again.
            </li>
            <li>
              <strong>Server, security and analytics logs:</strong> for the
              periods set by our hosting, security and analytics providers.
            </li>
          </ul>
          <p>
            We may keep information longer where the law requires it or where
            it is needed to resolve disputes or enforce our agreements.
          </p>

          <h2>Your rights</h2>
          <p>
            Depending on where you live, you may have the right to:
          </p>
          <ul>
            <li>access the personal information we hold about you;</li>
            <li>correct information that is inaccurate or incomplete;</li>
            <li>have your information deleted;</li>
            <li>
              object to, or ask us to restrict, how we use your information;
            </li>
            <li>
              receive your information in a portable format;
            </li>
            <li>withdraw consent where we rely on it; and</li>
            <li>
              opt out of marketing email at any time, using the unsubscribe
              link in our emails or by contacting us.
            </li>
          </ul>
          <p>
            <strong>California residents.</strong> Under California law you
            have the right to know what personal information we collect, use
            and disclose; to delete it; and to correct it. We will not
            discriminate against you for exercising these rights. As
            explained above, we do not sell or share personal information as
            those terms are defined in California law. The categories of
            personal information we collect are identifiers and contact
            details, professional information, internet and network activity
            information, and approximate location derived from IP address.
            You may use an authorized agent to make a request on your behalf.
          </p>
          <p>
            <strong>How to make a request.</strong> Email <Mail /> and tell us
            what you would like us to do. We may need to verify your identity
            before acting on a request, and we will respond within the time
            the law allows. If you are in the European Economic Area or the
            United Kingdom, you also have the right to complain to your local
            data protection supervisory authority. We would appreciate the
            chance to address your concern first.
          </p>

          <h2>Security</h2>
          <p>
            We use reasonable technical and organizational measures to protect
            personal information, including encrypted connections to the Site,
            access controls on the services that hold your information, and
            automated abuse protection on our forms. No method of transmission
            or storage is completely secure, and we cannot guarantee absolute
            security.
          </p>

          <h2>Cookies</h2>
          <p>
            Atlas does not set cookies on the Site, and the analytics we use
            are cookieless. We do not use advertising pixels or third-party
            tracking technologies. Cloudflare, which protects the Site, may set
            strictly necessary security cookies in some circumstances, for
            example to distinguish people from bots.
          </p>

          <h2>Children</h2>
          <p>
            The Site and our services are intended for professionals and are
            not directed to anyone under 16. We do not knowingly collect
            personal information from children. If you believe a child has
            given us personal information, contact us and we will delete it.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            We may update this policy from time to time. When we do, we will
            post the updated version on this page and change the effective
            date above. If we make material changes, we will take reasonable
            steps to let you know.
          </p>

          <h2>Contact us</h2>
          <p>
            For questions about this policy or our privacy practices, or to
            exercise your rights, email <Mail />.
          </p>
          <p>
            <Link href="/">Return to the home page</Link>
          </p>
        </div>
      </article>
      <Footer />
    </div>
  );
}
