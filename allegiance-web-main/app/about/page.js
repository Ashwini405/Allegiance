import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata = { title: 'About — Allegiance India' };

export default function About() {
  return (
    <>
      <Nav active="about" divisionLabel="Group" />

      <section className="hero" style={{ paddingBottom: 90 }}>
        <div className="hero-inner" style={{ gridTemplateColumns: '1fr' }}>
          <div>
            <div className="eyebrow">About Allegiance India · Heritage Since 2016</div>
            <h1 style={{ maxWidth: 1000 }}>A <em>multi-vertical</em> Indian enterprise, <span className="light">built deliberately.</span></h1>
            <p className="lead" style={{ maxWidth: 720 }}>Headquartered in Guntur, Andhra Pradesh. Operating across food &amp; agriculture, infrastructure, and healthcare. A decade of export heritage as RV Corp &mdash; now operating as Allegiance India.</p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker" style={{ color: 'var(--foods-deep)' }}>Our Heritage</div>
              <h2>Before Allegiance, <em style={{ color: 'var(--foods-deep)' }}>there was RV Corp.</em></h2>
            </div>
            <div className="right">
              <p>The Allegiance India of today is the evolution of an export business founded a decade ago. Understanding RV Corp is understanding why Allegiance delivers what it promises.</p>
            </div>
          </div>

          <div style={{ background: 'linear-gradient(135deg, #FAF7F0 0%, var(--paper-warm) 100%)', borderLeft: '4px solid var(--foods)', padding: '56px 56px' }}>
            <div style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--foods-deep)', fontWeight: 700, marginBottom: 18 }}>&mdash; Established 2016 &middot; Guntur, Andhra Pradesh</div>
            <h3 style={{ fontFamily: 'var(--serif)', fontSize: 38, fontWeight: 400, color: 'var(--navy)', marginBottom: 18, letterSpacing: '-0.02em' }}>RV Corp &mdash; Our Founding Chapter</h3>
            <p style={{ fontFamily: 'var(--serif)', fontSize: 22, lineHeight: 1.4, fontStyle: 'italic', color: 'var(--ink)', marginBottom: 26 }}>
              A Guntur-based export and trading company specialising in premium Indian spices, agricultural commodities, and food products.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48 }}>
              <div>
                <p style={{ fontSize: 15, lineHeight: 1.75, color: 'var(--ink-soft)', marginBottom: 16 }}>
                  RV Corp was established in 2016 in Guntur &mdash; one of Asia&apos;s largest chilli trading hubs and Andhra Pradesh&apos;s globally recognised spice belt &mdash; with a vision to bring premium-quality Indian spices and agricultural products to global markets.
                </p>
                <p style={{ fontSize: 15, lineHeight: 1.75, color: 'var(--ink-soft)' }}>
                  The company built its reputation on direct farmer relationships, disciplined documentation, and a procurement model rooted in quality consistency &mdash; principles that continue to define Allegiance today.
                </p>
              </div>
              <div>
                <p style={{ fontSize: 15, lineHeight: 1.75, color: 'var(--ink-soft)', marginBottom: 16 }}>
                  What began with chilli and spice exports grew into broader agricultural trade and international sourcing across China, Vietnam, Europe, and the USA.
                </p>
                <p style={{ fontSize: 15, lineHeight: 1.75, color: 'var(--ink-soft)' }}>
                  The Star Export House status and AEO certification Allegiance carries today were earned by RV Corp through years of disciplined export performance. In 2021, operations were reorganised under the Allegiance India banner.
                </p>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 0, marginTop: 36, borderTop: '1px solid var(--line)', paddingTop: 30 }}>
              {[
                { f: '2016', l: 'RV Corp Founded' },
                { f: '10 yrs', l: 'Export Heritage' },
                { f: '4+', l: 'Export Markets' },
                { f: '★', l: 'AP Best Entrepreneur 2021' },
              ].map((s, i, arr) => (
                <div key={i} style={{ padding: i === 0 ? '0 24px 0 0' : i === arr.length - 1 ? '0 0 0 24px' : '0 24px', borderRight: i < arr.length - 1 ? '1px solid var(--line)' : 'none' }}>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 34, fontStyle: 'italic', color: 'var(--foods-deep)', lineHeight: 1, marginBottom: 6 }}>{s.f}</div>
                  <div style={{ fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--ink-soft)', fontWeight: 600 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker">Our Story</div>
              <h2>The thread that <em>connects everything.</em></h2>
            </div>
            <div className="right">
              <p>From a chilli exporter in Guntur to a multi-vertical group operating across three continents &mdash; the thread connecting our businesses is not their products. It is the operating discipline behind them.</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80 }}>
            <div>
              <p style={{ fontFamily: 'var(--serif)', fontSize: 28, lineHeight: 1.35, marginBottom: 32, fontWeight: 400 }}>
                The same <em style={{ color: 'var(--red)', fontStyle: 'italic' }}>operating discipline</em> that earned RV Corp Star Export House recognition runs through every business we operate today.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.75, color: 'var(--ink-soft)', marginBottom: 20 }}>The same documentation rigour that earned us AEO and Star Export House recognition. The same emphasis on quality control and on-time delivery that wins repeat business across continents. The same investment in long-term partnerships over short-term margins.</p>
              <p style={{ fontSize: 16, lineHeight: 1.75, color: 'var(--ink-soft)' }}>In our food business, this means farm-to-ship ownership across the entire supply chain &mdash; from chilli farms in Andhra and shrimp ponds along the East Coast through our processing network and onward to buyers in Europe, China, Vietnam, and the USA.</p>
            </div>
            <div>
              <p style={{ fontSize: 16, lineHeight: 1.75, color: 'var(--ink-soft)', marginBottom: 20 }}>In 2024 we extended this philosophy into infrastructure &mdash; railway construction projects for Indian Railways alongside a real estate development business spanning plots, flats, and commercial property &mdash; committing the same standards of safety, documentation and delivery to government contracts and private development.</p>
              <p style={{ fontSize: 16, lineHeight: 1.75, color: 'var(--ink-soft)', marginBottom: 32 }}>In 2025 we entered healthcare manufacturing &mdash; co-founding Corevitals to manufacture the FDA-approved, CE-marked NICaS non-invasive cardiac monitoring system in India, in partnership with Israel&apos;s NI Medical. A biofuel venture producing plant-based ethanol from rice and maize is under establishment.</p>
              <p style={{ fontFamily: 'var(--serif)', fontSize: 22, lineHeight: 1.4, color: 'var(--navy)', fontWeight: 500, fontStyle: 'italic', borderTop: '1px solid var(--line)', paddingTop: 24 }}>
                Three businesses. One operating standard. A single source of accountability.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker">Our Journey</div>
              <h2>A decade of <em>milestones.</em></h2>
            </div>
            <div className="right">
              <p>From RV Corp&apos;s founding in 2016, through Allegiance India&apos;s formation, to the multi-vertical group operating today.</p>
            </div>
          </div>

          <div className="milestones">
            {[
              ['2016', 'RV Corp Founded in Guntur', 'RV Corp established in Guntur, Andhra Pradesh — focused initially on red chillies, turmeric, and spice exports from the heart of India&apos;s spice belt.', 'rv'],
              ['2019', 'Expansion to European & US Markets', 'Export markets developed across Europe and the USA. Portfolio broadened from chillies into cumin, turmeric, agro commodities, and shrimp.', 'rv'],
              ['2020', 'Star Export House & AEO Recognition', 'Government of India confers Star Export House status. Authorised Economic Operator certification granted by Indian Customs — faster clearance, priority handling, pre-verified compliance.', 'rv'],
              ['2021', 'Best Entrepreneur Award & Allegiance India Established', 'Best Entrepreneur Award conferred by the Government of Andhra Pradesh. Operations reorganised under the Allegiance India banner.', 'ai'],
              ['2024', 'Diversification — Railway & Real Estate', 'Allegiance India enters railway construction for Indian Railways, alongside a real estate business spanning plots, flats, and commercial property development in Andhra Pradesh.', 'ai'],
              ['2025', 'Corevitals — Healthcare Manufacturing', 'Corevitals co-founded by Sandeep Kumar V to manufacture the NICaS non-invasive cardiac monitoring system in India, in partnership with Israel&apos;s NI Medical. Biofuel venture enters establishment phase.', 'ai'],
            ].map((m, i) => {
              const isRV = m[3] === 'rv';
              return (
                <div key={i} className="milestone" style={isRV ? { '--milestone-accent': 'var(--foods)' } : {}}>
                  <div className="year" style={isRV ? { color: 'var(--foods-deep)' } : {}}>{m[0]}</div>
                  <div className="event">
                    <div style={{ display: 'inline-block', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700, padding: '4px 10px', background: isRV ? 'var(--foods-soft)' : 'rgba(240,0,0,0.08)', color: isRV ? 'var(--foods-deep)' : 'var(--red-deep)', marginBottom: 10 }}>{isRV ? 'RV Corp Era' : 'Allegiance Era'}</div>
                    <h4>{m[1]}</h4>
                    <p dangerouslySetInnerHTML={{ __html: m[2] }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker">Group Structure</div>
              <h2>How we&apos;re <em>organised.</em></h2>
            </div>
            <div className="right">
              <p>Allegiance India LLP is the parent entity. Three operating divisions sit within it — each with its own leadership, operations team, and compliance regime. Two international subsidiaries support the food business.</p>
            </div>
          </div>

          <div style={{ background: 'var(--paper-warm)', padding: 60, border: '1px solid var(--line-soft)' }}>
            <div style={{ textAlign: 'center', marginBottom: 50 }}>
              <div style={{ display: 'inline-block', background: 'var(--navy)', color: 'white', padding: '28px 60px', minWidth: 380 }}>
                <div style={{ fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginBottom: 6 }}>Parent Entity · Guntur, India</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 26, fontWeight: 500 }}>Allegiance India LLP</div>
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{ display: 'inline-block', width: 1, height: 30, background: 'var(--ink-soft)' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 30, marginBottom: 40 }}>
              {[
                ['Division 01', 'Foods & Exports', 'Spices · Seafood · RTC · RTE', 'var(--foods)', 'var(--foods-deep)'],
                ['Division 02', 'Infrastructure', 'Railway Construction · Civil Works', 'var(--infra)', 'var(--infra-deep)'],
                ['Division 03', 'Healthcare', 'NICaS Distribution · ICU · Cardiology', 'var(--health)', 'var(--health-deep)'],
              ].map((d, i) => (
                <div key={i} style={{ background: 'white', borderTop: `4px solid ${d[3]}`, padding: 28 }}>
                  <div style={{ fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: d[4], fontWeight: 700, marginBottom: 8 }}>{d[0]}</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 22, color: 'var(--navy)', fontWeight: 500, marginBottom: 6 }}>{d[1]}</div>
                  <div style={{ fontSize: 13, color: 'var(--ink-soft)' }}>{d[2]}</div>
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginBottom: 16, fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--ink-soft)', fontWeight: 600 }}>
              International Subsidiaries — Foods Division
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30, maxWidth: 800, margin: '0 auto' }}>
              <div style={{ background: 'white', borderLeft: '3px solid var(--red)', padding: '24px 28px' }}>
                <div style={{ fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--red)', fontWeight: 600, marginBottom: 8 }}>🇨🇳 China</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 20, color: 'var(--navy)', fontWeight: 500 }}>Qingdao Spark International Co. Ltd</div>
                <div style={{ fontSize: 13, color: 'var(--ink-soft)', marginTop: 6 }}>Asian sourcing · East Asia distribution</div>
              </div>
              <div style={{ background: 'white', borderLeft: '3px solid var(--foods)', padding: '24px 28px' }}>
                <div style={{ fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--foods-deep)', fontWeight: 600, marginBottom: 8 }}>🇭🇺 Hungary</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 20, color: 'var(--navy)', fontWeight: 500 }}>Asiara Enterprises KFT</div>
                <div style={{ fontSize: 13, color: 'var(--ink-soft)', marginTop: 6 }}>Pan-European distribution · EU markets</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer variant="group" />
    </>
  );
}
