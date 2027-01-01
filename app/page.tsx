import Image from "next/image";
import { Frame } from "@/components/Frame";
import { LensReveal } from "@/components/LensReveal";
import { Visit } from "@/components/Visit";
import { business } from "@/lib/constants";
import { lenses, needs } from "@/lib/content";
import laugh from "@/public/images/laugh.webp";
import man from "@/public/images/man.webp";
import phoropter from "@/public/images/phoropter.webp";
import reader from "@/public/images/reader.webp";
import sunglasses from "@/public/images/sunglasses.webp";

const ask = (need: string) =>
  `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(`Hi ${business.name}, I would like to ask about ${need.toLowerCase()}.`)}`;

export default function Home() {
  return (
    <Frame>
      <section className="opening" aria-labelledby="title">
        <LensReveal />
        <div className="edge opening-copy">
          <h1 id="title">See Whitefield clearly</h1>
          <div>
            <p>Glasses, sunglasses, contact lenses and eye tests on Borewell Road.</p>
            <div className="actions">
              <a href="#visit" className="button">Visit the store</a>
              <a href={business.phoneHref} className="button button-quiet">Call {business.phone}</a>
            </div>
          </div>
        </div>
      </section>

      <section id="glasses" className="edge section glasses" aria-labelledby="glasses-title">
        <h2 id="glasses-title" className="title">What do you need to see?</h2>
        <div className="glasses-grid">
          <div className="glasses-photo"><Image src={laugh} alt="A woman in a bright sari and thin-rimmed glasses, laughing" placeholder="blur" sizes="(min-width: 901px) 40vw, 100vw" className="cover" /></div>
          <ul>
            {needs.map((need) => (
              <li key={need.id}>
                <h3>{need.name}</h3>
                <p>{need.who} {need.think}</p>
                <a href={ask(need.name)} target="_blank" rel="noopener noreferrer" className="link" aria-label={`Ask about ${need.name} on WhatsApp`}>Ask about these</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="faces" aria-label="People wearing glasses">
        <div><Image src={reader} alt="A young woman in glasses reading outdoors" placeholder="blur" sizes="(min-width: 901px) 46vw, 100vw" className="cover" /></div>
        <div><Image src={sunglasses} alt="A man in a printed shirt and dark sunglasses" placeholder="blur" sizes="(min-width: 901px) 22vw, 50vw" className="cover" /></div>
        <div><Image src={man} alt="A man in square metal glasses" placeholder="blur" sizes="(min-width: 901px) 32vw, 50vw" className="cover" /></div>
      </section>

      <section id="eye-test" className="edge section test" aria-labelledby="test-title">
        <div>
          <h2 id="test-title" className="title">Start with an eye test</h2>
          <p className="lead">The right lens depends on your prescription and how you use your eyes: reading, screens, driving, or all three.</p>
          <p>Tell us when suits you and we will arrange a time.</p>
          <a href="#visit" className="button">Ask for an eye test</a>
        </div>
        <div className="test-photo"><Image src={phoropter} alt="Phoropter, the instrument used to measure a glasses prescription" placeholder="blur" sizes="(min-width: 901px) 46vw, 100vw" className="cover" /></div>
      </section>

      <section id="lenses" className="edge lenses" aria-labelledby="lenses-title">
        <h2 id="lenses-title" className="title">Lenses in plain words</h2>
        <dl>{lenses.map((lens) => <div key={lens.name}><dt>{lens.name}</dt><dd>{lens.text}</dd></div>)}</dl>
      </section>

      <section className="edge section rating" aria-labelledby="rating-title">
        <h2 id="rating-title"><span>{business.rating.value}</span> from {business.rating.count} public reviews</h2>
        <a href={business.mapsReviewsHref} target="_blank" rel="noopener noreferrer" className="link">Read them on Google Maps</a>
      </section>

      <Visit />
    </Frame>
  );
}
