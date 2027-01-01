import type { Metadata } from "next";
import { Frame } from "@/components/Frame";
import { business } from "@/lib/constants";

// Starting template: have this reviewed before launch.
export const metadata: Metadata = {
  title: "Terms",
};

export default function Terms() {
  return (
    <Frame>
      <article className="edge section legal">
          <h1 className="title">Terms of Use</h1>
            <section>
              <h2>Using this website</h2>
              <p>
                This website is provided by {business.name} to share information about our
                products and services in Whitefield, Bengaluru, and to make it easy to get in
                touch with the store.
              </p>
            </section>
            <section>
              <h2>Product & service information</h2>
              <p>
                Details on this website are for general guidance. Please confirm current
                availability, pricing and specifics directly with the store before making a
                decision.
              </p>
            </section>
            <section>
              <h2>Contact</h2>
              <p>
                Questions about these terms can be sent to {business.name} at {business.phone}.
              </p>
            </section>
      </article>
    </Frame>
  );
}
