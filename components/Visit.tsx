import { business } from "@/lib/constants";
import { EnquiryForm } from "./EnquiryForm";

export function Visit() {
  return (
    <section id="visit" className="visit" aria-labelledby="visit-title">
      <div className="edge visit-grid">
        <div>
          <h2 id="visit-title" className="title">Come and try some on</h2>
          <address>{business.address.full}</address>
          <div className="actions">
            <a href={business.mapsDirectionsHref} target="_blank" rel="noopener noreferrer" className="button">Get directions</a>
            <a href={business.phoneHref} className="button button-white">Call {business.phone}</a>
          </div>
          <p className="visit-note">{business.hours ?? "Please call to check today's hours before you set out."}</p>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
