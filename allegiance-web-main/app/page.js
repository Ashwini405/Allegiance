import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Allegiance India — From origination to global distribution',
  description: 'A multi-vertical Indian enterprise spanning Foods & Agri, Infrastructure, and Healthcare. Heritage since 2016. Star Export House & AEO certified.',
};

export default function Home() {
  return (
    <>
      <Nav active="home" divisionLabel="Group" />

      <section className="hero">
        <div className="hero-inner">
          <div>
            <div className="eyebrow">A Multi-Vertical Indian Enterprise</div>
            <h1>Rooted in <em>India.</em><br /><span className="light">Trusted across continents.</span></h1>
            <p className="lead">Allegiance India is a multi-vertical enterprise spanning food exports, rail infrastructure, and advanced healthcare technology — built in India, trusted across three continents.</p>
            <div className="cta-group">
              <Link href="#businesses" className="btn btn-primary">Explore Our Businesses <span className="arrow">→</span></Link>
              <Link href="/contact" className="btn btn-secondary">Get in Touch</Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card float-1">
              <div className="label">Established</div>
              <div className="figure">2021</div>
              <div className="desc">Founded in Guntur, Andhra Pradesh — the spice capital of India.</div>
            </div>
            <div className="hero-card float-2">
              <div className="label">Recognised</div>
              <div className="figure">Star Export House</div>
              <div className="desc">Government-conferred status. AEO certified by Indian Customs.</div>
            </div>
          </div>
        </div>
      </section>

      <section className="stat-strip">
        <div className="stat"><div className="figure">2016</div><div className="label">Heritage From</div></div>
        <div className="stat"><div className="figure"><em>3</em></div><div className="label">Divisions</div></div>
        <div className="stat"><div className="figure"><em>8</em></div><div className="label">Active Business Lines</div></div>
        <div className="stat"><div className="figure"><em>4+</em></div><div className="label">Export Markets</div></div>
        <div className="stat"><div className="figure"><em>3</em></div><div className="label">Countries Present</div></div>
      </section>

      <section className="section" id="businesses">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker">Our Businesses</div>
              <h2>One group. <em>Many disciplines.</em></h2>
            </div>
            <div className="right">
              <p>Allegiance operates across three divisions and eight active business lines. Explore the group either way &mdash; by division, or by business activity.</p>
            </div>
          </div>

          <div className="pillars">
            <Link href="/foods" className="pillar foods">
              <div className="num">Division 01</div>
              <h3>Foods &amp; Agri</h3>
              <div className="division-line">Allegiance India &middot; Foods</div>
              <p>Agriculture &amp; spices, marine &amp; seafood, food processing, trade &amp; logistics, and biofuel &mdash; in establishment. AEO-certified Star Export House serving global buyers.</p>
              <div className="tags">
                <span className="tag">Agriculture</span>
                <span className="tag">Marine</span>
                <span className="tag">Processing</span>
                <span className="tag">Biofuel</span>
              </div>
              <span className="explore">Explore Foods &amp; Agri <span className="arrow">&rarr;</span></span>
            </Link>

            <Link href="/infrastructure" className="pillar infra">
              <div className="num">Division 02</div>
              <h3>Infrastructure</h3>
              <div className="division-line">Allegiance India &middot; Construction</div>
              <p>Railway construction for Indian Railways &mdash; track laying, civil and structural works, station infrastructure &mdash; alongside real estate development in plots, flats, and commercial property.</p>
              <div className="tags">
                <span className="tag">Railway</span>
                <span className="tag">Real Estate</span>
                <span className="tag">Plots</span>
                <span className="tag">Commercial</span>
              </div>
              <span className="explore">Explore Infrastructure <span className="arrow">&rarr;</span></span>
            </Link>

            <Link href="/healthcare" className="pillar health">
              <div className="num">Division 03</div>
              <h3>Healthcare</h3>
              <div className="division-line">Corevitals &middot; An Allegiance Partnership</div>
              <p>Through Corevitals, Allegiance manufactures the NICaS non-invasive cardiac monitoring system in India, in partnership with Israel&apos;s NI Medical. FDA-cleared, CE-marked technology brought within reach of Indian hospitals.</p>
              <div className="tags">
                <span className="tag">NICaS</span>
                <span className="tag">Cardiology</span>
                <span className="tag">Indian Mfg</span>
                <span className="tag">NI Medical</span>
              </div>
              <span className="explore">Explore Healthcare <span className="arrow">&rarr;</span></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker">Global Presence</div>
              <h2>Three entities. <em>One standard.</em></h2>
            </div>
            <div className="right">
              <p>Allegiance India is the parent. Two international entities &mdash; Spark International and Asiara Enterprises &mdash; provide local sourcing and distribution within their territories.</p>
            </div>
          </div>

          <div className="presence-grid">
            <div className="presence-card">
              <div className="flag">India &middot; Parent Entity</div>
              <h4>Allegiance India</h4>
              <div className="role">Headquarters &middot; Guntur, Andhra Pradesh</div>
              <p>Manages exports, food processing, railway construction, real estate, and the Corevitals healthcare initiative. AEO-certified Star Export House.</p>
            </div>
            <div className="presence-card china">
              <div className="flag">China &middot; Vietnam</div>
              <h4>Spark International</h4>
              <div className="role">East &amp; Southeast Asia Subsidiary</div>
              <p>Sources food and seafood across China, Vietnam, and Thailand. Distributes Allegiance products into the Chinese and Southeast Asian markets.</p>
            </div>
            <div className="presence-card hungary">
              <div className="flag">Hungary &middot; European Union</div>
              <h4>Asiara Enterprises KFT</h4>
              <div className="role">Pan-European Distribution &middot; Budapest</div>
              <p>Distributes seafood, spices, rice, snacks, and ready-to-eat foods across the EU &mdash; with in-market warehousing and compliance.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker">Why Allegiance</div>
              <h2>Six reasons partners <em>choose us.</em></h2>
            </div>
            <div className="right">
              <p>The same operating philosophy runs through every business we operate.</p>
            </div>
          </div>

          <div className="why-grid">
            {[
              ['— i.', 'Heritage Since 2016', 'A decade of operating experience as RV Corp — Star Export House recognised, Best Entrepreneur Award winner.'],
              ['— ii.', 'A Ready-Made Global Network', 'Entities in China, Vietnam, and Hungary give you Asian supply and European distribution from day one.'],
              ['— iii.', 'Star Export House & AEO', 'Government-recognised status means faster customs, priority handling, and pre-verified compliance.'],
              ['— iv.', 'Diversification That De-Risks', 'Three uncorrelated verticals give us the resilience to invest, hold inventory, and honour commitments.'],
              ['— v.', 'Documentation That Clears Borders', 'Eight active certifications and the paperwork discipline that keeps shipments moving.'],
              ['— vi.', 'Built for Long-Term Partners', 'The buyers we onboarded as RV Corp in 2016 are still with us. We invest in relationships, not transactions.'],
            ].map((c, i) => (
              <div key={i} className="why-card">
                <div className="why-num">{c[0]}</div>
                <h4>{c[1]}</h4>
                <p>{c[2]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker">Credentials</div>
              <h2>Documents you <em>can verify.</em></h2>
            </div>
            <div className="right">
              <p>Every Allegiance shipment, project, and installation is backed by documentation that meets the standards of the most demanding regulatory regimes worldwide.</p>
            </div>
          </div>

          <div className="cert-strip">
            {['ISO\n9001:2015', 'Star\nExport House', 'AEO\nCustoms', 'FSSAI', 'MPEDA', 'APEDA', 'Spices\nBoard', 'FIEO'].map((c, i) => (
              <div key={i} className="cert-badge">
                {c.split('\n').map((line, j) => (
                  <span key={j}>{line}{j < c.split('\n').length - 1 && <br />}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker">Leadership</div>
              <h2>Driven by <em>vision.</em></h2>
            </div>
            <div className="right">
              <p>Allegiance is led by the same people who founded RV Corp in 2016 &mdash; bringing nearly a decade of combined operating experience to every business in the group.</p>
            </div>
          </div>

          <div className="founder-block">
            <div className="founder-portrait">
              <div className="name-plate">
                <div className="name">Sandeep Kumar V</div>
                <div className="role">Business Leadership</div>
              </div>
            </div>
            <div className="founder-text">
              <div className="pull">An <em>Indian enterprise</em>, built on documentation discipline and an obsession with delivery, can earn the trust of buyers anywhere in the world.</div>
              <p>&mdash; Sandeep Kumar V, Co-Founder, Allegiance India &middot; Co-Founder, Corevitals</p>
              <p>The Allegiance approach has been deliberate rather than opportunistic &mdash; entering each new vertical only when the group had the operational maturity to deliver to its own standards. Three businesses. One operating standard. A single source of accountability.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="newsroom" className="section">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker">Newsroom</div>
              <h2>Latest from <em>Allegiance.</em></h2>
            </div>
            <div className="right">
              <p>Announcements, milestones, and developments across the group.</p>
            </div>
          </div>

          <div className="presence-grid">
            <div className="presence-card">
              <div className="flag">Healthcare · May 2026</div>
              <h4>Corevitals partnership formalised to manufacture NICaS devices in India</h4>
              <div className="role">Division &middot; Healthcare</div>
              <p>Allegiance&apos;s healthcare venture, Corevitals, has formalised its partnership with NI Medical of Israel to manufacture the NICaS non-invasive cardiac monitoring system in India.</p>
            </div>
            <div className="presence-card china">
              <div className="flag">Infrastructure · April 2026</div>
              <h4>Railway construction division expands project pipeline across Andhra Pradesh</h4>
              <div className="role">Division &middot; Infrastructure</div>
              <p>The Infrastructure division has expanded its empanelled project pipeline with Indian Railways across multiple sites in Andhra Pradesh.</p>
            </div>
            <div className="presence-card hungary">
              <div className="flag">Foods &amp; Agri · March 2026</div>
              <h4>Biofuel venture enters establishment phase &mdash; ethanol from rice &amp; maize</h4>
              <div className="role">Division &middot; Foods &amp; Agri</div>
              <p>Allegiance&apos;s biofuel venture has entered the establishment phase, building on existing rice and maize supply chains for plant-based ethanol production.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer variant="group" />
    </>
  );
}
