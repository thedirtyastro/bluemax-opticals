import type { Metadata } from "next";
import { Frame } from "@/components/Frame";
import { business } from "@/lib/constants";

// Starting template: have this reviewed before launch.
export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicy() {
  return (
    <Frame>
      <article className="edge section legal">
          <h1 className="title">Privacy Policy</h1>
            <section>
              <h2>Information we collect</h2>
              <p>
                When you use our enquiry form, call, or message us on WhatsApp, we may receive
                your name, phone number, and any details you choose to share about your enquiry.
              </p>
            </section>
            <section>
              <h2>How we use it</h2>
              <p>
                We use this information only to respond to your enquiry, arrange an eye test or
                appointment, and provide after-sales support.
              </p>
            </section>
            <section>
              <h2>Contact</h2>
              <p>
                Questions about this policy can be sent to {business.name} at {business.phone}.
              </p>
            </section>
      </article>
    </Frame>
  );
}
