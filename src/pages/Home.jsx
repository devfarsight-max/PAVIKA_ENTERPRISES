import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Handshake,
  MapPin,
  PackageCheck,
  Search,
  Truck,
} from "lucide-react";
import { Reveal, CTA } from "../components/Shared";
import { images, products } from "../data";
export default function Home() {
  return (
    <>
      <section className="hero shell">
        <Reveal className="hero-copy">
          <div className="eyebrow">
            <span />
            B2B TRADING • KANPUR, INDIA
          </div>
          <h1>
            We source.
            <br />
            You <em>move forward.</em>
          </h1>
          <p>
            A dependable trading partner for businesses that need the right
            products, commercially suitable solutions and a smoother path from
            requirement to supply.
          </p>
          <div className="hero-actions">
            <Link className="button" to="/contact">
              Discuss your requirement <ArrowUpRight />
            </Link>
            <Link to="/products">Explore products →</Link>
          </div>
        </Reveal>
        <Reveal className="hero-visual">
          <img src={images.hero} alt="Industrial components" />
          <div className="floating-card">
            <PackageCheck />
            <div>
              <b>Product-agnostic sourcing</b>
              <span>Built around your requirement</span>
            </div>
          </div>
        </Reveal>
        <div className="trust-row">
          <span>RELIABLE SOURCING</span>
          <span>COMMERCIAL FIT</span>
          <span>TIMELY COORDINATION</span>
          <span>B2B FOCUSED</span>
        </div>
      </section>
      <section className="intro shell">
        <div className="section-label">PAVIKA ENTERPRISE</div>
        <Reveal>
          <h2>
            Trade made simpler,
            <br />
            <i>from enquiry to supply.</i>
          </h2>
          <p>
            We bring procurement, supplier coordination and dependable execution
            together—helping businesses source what their operations demand.
          </p>
          <Link className="inline-link" to="/about">
            Discover our story →
          </Link>
        </Reveal>
      </section>
      <section className="home-highlights">
        <div className="shell highlight-grid">
          {[
            [
              "01",
              "Multi-category",
              "One sourcing relationship for varied product requirements.",
            ],
            [
              "02",
              "B2B focused",
              "Commercial thinking shaped around business operations.",
            ],
            [
              "03",
              "Kanpur based",
              "Coordinating customers and suppliers from an industrial hub.",
            ],
          ].map((x, i) => (
            <Reveal key={x[0]} delay={i * 0.08}>
              <span>{x[0]}</span>
              <b>{x[1]}</b>
              <p>{x[2]}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="dark-section">
        <div className="shell">
          <Reveal className="section-head">
            <div className="section-label">WHAT WE SOURCE</div>
            <div>
              <h2>
                One partner.
                <br />
                <i>Many possibilities.</i>
              </h2>
              <p>
                Our work is requirement-led, not catalogue-limited. We assess
                each need by product, specification, volume and commercial
                suitability.
              </p>
            </div>
          </Reveal>
          <div className="category-grid">
            {products.map(([t, c, I], i) => (
              <Reveal key={t} delay={i * 0.06}>
                <article>
                  <div className="card-top">
                    <span>0{i + 1}</span>
                    <I />
                  </div>
                  <h3>{t}</h3>
                  <p>{c}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Link className="light-link" to="/products">
            View all product capabilities →
          </Link>
        </div>
      </section>
      <section className="why shell">
        <Reveal className="why-image">
          <img src={images.worker} alt="Industrial worker" />
          <div className="home-location">
            <MapPin />
            <span>
              Based in Kanpur
              <br />
              <b>Serving B2B requirements</b>
            </span>
          </div>
        </Reveal>
        <Reveal className="why-copy">
          <div className="section-label">WHY PAVIKA</div>
          <h2>
            Built for how business <i>really moves.</i>
          </h2>
          <p>
            Supply is about understanding the requirement, finding the right
            commercial fit and keeping every party aligned.
          </p>
          <ul>
            <li>
              <Handshake />
              <span>
                <b>Relationship-led</b>Long-term coordination
              </span>
            </li>
            <li>
              <Search />
              <span>
                <b>Requirement-focused</b>Solutions shaped around your need
              </span>
            </li>
            <li>
              <Truck />
              <span>
                <b>Execution-minded</b>Clear follow-through
              </span>
            </li>
          </ul>
        </Reveal>
      </section>
      <section className="home-process">
        <div className="shell">
          <Reveal className="home-process-head">
            <div>
              <div className="section-label">A SIMPLE PROCESS</div>
              <h2>
                From requirement
                <br />
                <i>to reliable supply.</i>
              </h2>
            </div>
            <p>
              Clear checkpoints keep the product, commercial expectations and
              coordination aligned from the beginning.
            </p>
          </Reveal>
          <div className="home-steps">
            {[
              [
                "01",
                "Tell us what you need",
                "Share product, quantity, specification, location and timeline.",
              ],
              [
                "02",
                "We find the right fit",
                "We approach suitable sources and align availability and terms.",
              ],
              [
                "03",
                "You review & confirm",
                "You receive a clear proposal to evaluate before moving ahead.",
              ],
              [
                "04",
                "We coordinate supply",
                "We stay connected with all parties through execution.",
              ],
            ].map((x, i) => (
              <Reveal className="home-step" key={x[0]} delay={i * 0.07}>
                <span>{x[0]}</span>
                <CheckCircle2 />
                <h3>{x[1]}</h3>
                <p>{x[2]}</p>
                {i < 3 && <ArrowRight />}
              </Reveal>
            ))}
          </div>
          <Link className="inline-link" to="/services">
            Explore our services →
          </Link>
        </div>
      </section>
      <section className="home-people shell">
        <Reveal className="home-people-copy">
          <div className="section-label">PEOPLE BEHIND THE SUPPLY</div>
          <h2>
            Coordination that keeps
            <br />
            <i>business moving.</i>
          </h2>
          <p>
            Good trading depends on people checking details, communicating
            clearly and following through. Our approach keeps human attention at
            the centre of each requirement.
          </p>
          <Link className="button" to="/about">
            More about Pavika <ArrowUpRight />
          </Link>
        </Reveal>
        <div className="home-people-images">
          <Reveal>
            <img src={images.factory} alt="Industrial team at work" />
          </Reveal>
          <Reveal delay={0.12}>
            <img
              src={images.inventory}
              alt="Warehouse team checking inventory"
            />
          </Reveal>
        </div>
      </section>
      <section className="growth-strip">
        <div className="shell">
          <Reveal>
            <div className="section-label">BUILT TO GROW</div>
            <h2>
              Stronger supply capabilities.
              <br />
              Broader customer relationships.
              <br />
              <i>Sustainable business volumes.</i>
            </h2>
          </Reveal>
          <Reveal>
            <p>
              Pavika Enterprise aims to expand its trading network responsibly
              by strengthening supplier relationships, improving working
              capacity and supporting customers with regular, dependable
              solutions.
            </p>
          </Reveal>
        </div>
      </section>
      <CTA />
    </>
  );
}
