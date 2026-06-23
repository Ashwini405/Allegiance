import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata = { title: 'Foods & Agri — Allegiance India' };

export default function Foods() {
  return (
    <>
      <Nav active="foods" divisionLabel="Foods &amp; Agri" />

      <div className="nav-division foods">
        <div className="div-label">Allegiance India · <em>Foods &amp; Agri</em></div>
        <ul>
          <li><Link href="/foods" className="active">Overview</Link></li>
          <li><Link href="/foods">Products</Link></li>
          <li><Link href="/foods">Marine</Link></li>
          <li><Link href="/foods">Trade</Link></li>
          <li><Link href="/foods">Distribution</Link></li>
          <li><Link href="/foods">Biofuel</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </div>

      <section className="div-hero foods">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            <span className="current">Foods &amp; Agri</span>
          </div>
          <h1>From Indian farms and coasts <br />to <em>global tables.</em></h1>
          <p className="lead">Allegiance&apos;s foods division spans five business lines &mdash; agriculture, marine, food processing, distribution &amp; logistics, and biofuel (in establishment) &mdash; serving buyers across China, Vietnam, Europe, and the USA. AEO-certified Star Export House.</p>
          <div className="cta-group">
            <Link href="/contact" className="btn btn-primary">Browse Catalogue <span className="arrow">→</span></Link>
            <Link href="/contact" className="btn btn-secondary">Request a Sample</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker" style={{ color: 'var(--foods-deep)' }}>What We Do</div>
              <h2>Five business lines. <em style={{ color: 'var(--foods-deep)' }}>One supply chain.</em></h2>
            </div>
            <div className="right">
              <p>Every product we export passes through our own sourcing networks, processing, and documentation discipline &mdash; whether you&apos;re a retailer in Düsseldorf, an importer in Qingdao, or a HoReCa distributor in the USA.</p>
            </div>
          </div>

          <div className="category-list">
            {[
              {
                num: '01.',
                tag: 'Business Line One',
                title: 'Agriculture',
                titleEm: '& Spices',
                lead: 'Direct sourcing from Guntur&apos;s spice belt and Andhra Pradesh&apos;s farmer networks — rice, chillies, turmeric, lentils, and a full range of spice powders and blends. Bulk, retail, HoReCa, and private label formats.',
                items: ['Rice', 'Chillies', 'Turmeric', 'Lentils', 'Chilli Powder', 'Masala Powders', 'Spice Mixes &amp; Rubs'],
              },
              {
                num: '02.',
                tag: 'Business Line Two',
                title: 'Marine',
                titleEm: '& Seafood',
                lead: 'Marine sourcing along Andhra Pradesh&apos;s East Coast aquaculture belt — exported raw to international buyers, supplied both raw and marinated to domestic markets including freshwater varieties like Rohu and Catla.',
                items: ['Shrimp', 'Sea Fish', 'Squid', 'Cuttle Fish', 'Rohu (local)', 'Catla (local)'],
                split: { exp: 'Export — Raw only', dom: 'Domestic — Raw &amp; Marinated' },
              },
              {
                num: '03.',
                tag: 'Business Line Three',
                title: 'Food Processing',
                titleEm: '',
                lead: 'Value-addition across our processing network &mdash; turning raw agricultural inputs and seafood into retail-ready and shelf-ready products. Retort, frozen, and ambient formats for retail, HoReCa, and institutional buyers.',
                items: ['Chilli, Spices &amp; Masala', 'Retort — Ready to Eat', 'Shrimp Processing', 'Fish Processing', 'Snacks'],
              },
              {
                num: '04.',
                tag: 'Business Line Four',
                title: 'Distribution',
                titleEm: '& Logistics',
                lead: 'In-country logistics within India, plus an international distribution network — Spark International for China and Vietnam, Asiara Enterprises for the European Union. Handles food and seafood movement at every stage.',
                items: ['Within India — Allegiance', 'In China &amp; Vietnam — Spark', 'In Europe — Asiara'],
              },
              {
                num: '05.',
                tag: 'Business Line Five · Future',
                title: 'Biofuel',
                titleEm: '— Under Establishment',
                lead: 'A natural extension of our agricultural footprint — plant-based ethanol production from rice and maize, leveraging our existing grain supply chains. Infrastructure planning and feedstock contracts in progress.',
                items: ['Ethanol — Plant Based', 'From Rice', 'From Maize', 'Under Establishment'],
              },
            ].map((c, i) => (
              <div key={i} className="category-row">
                <div className="num">{c.num}</div>
                <h3>
                  <span className="small">{c.tag}</span>
                  {c.title}{c.titleEm && <> <em style={{ fontStyle: 'italic', color: 'var(--foods-deep)' }}> {c.titleEm}</em></>}
                </h3>
                <div className="body">
                  <p dangerouslySetInnerHTML={{ __html: c.lead }} />
                  {c.split && (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 16, marginBottom: 6 }}>
                      <div style={{ background: 'var(--foods-soft)', padding: '10px 14px', borderLeft: '3px solid var(--foods)' }}>
                        <div style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--foods-deep)' }} dangerouslySetInnerHTML={{ __html: c.split.exp }} />
                      </div>
                      <div style={{ background: 'var(--foods-soft)', padding: '10px 14px', borderLeft: '3px solid var(--foods)' }}>
                        <div style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--foods-deep)' }} dangerouslySetInnerHTML={{ __html: c.split.dom }} />
                      </div>
                    </div>
                  )}
                  <div className="items">
                    {c.items.map((it, j) => <span key={j} dangerouslySetInnerHTML={{ __html: it }} />)}
                  </div>
                </div>
                <div className="cta">
                  <Link href="/contact">View Range →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker" style={{ color: 'var(--foods-deep)' }}>Where We Operate</div>
              <h2>Four facilities. <em style={{ color: 'var(--foods-deep)' }}>Vertically integrated.</em></h2>
            </div>
            <div className="right">
              <p>From sourcing to dispatch, every step happens inside the Allegiance network. Owned facilities, owned quality systems, owned cold chain.</p>
            </div>
          </div>

          <div className="facilities">
            {[
              ['Guntur', 'Andhra Pradesh', 'Agri & RTE Hub', 'Spices, chillies, turmeric, cumin, coriander, rice, masala mixes, ready-to-cook and ready-to-eat processing.'],
              ['Cochin', 'Kerala', 'Marine & RTE Hub', 'Marine and seafood freezing; ready-to-cook and ready-to-eat food processing for international markets.'],
              ['Visakhapatnam', 'Andhra Pradesh', 'Marine Freezing', 'Dedicated marine and seafood freezing facility, supporting export of premium Vannamei, fish and cephalopods.'],
              ['Bhimavaram', 'Andhra Pradesh', 'Marine Freezing', 'Specialist seafood freezing facility located close to East Coast aquaculture clusters — minimising chain time.'],
            ].map((f, i) => (
              <div key={i} className="facility">
                <div className="city">{f[0]}</div>
                <div className="state">{f[1]}</div>
                <div className="type">{f[2]}</div>
                <p>{f[3]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker">Trade Flows</div>
              <h2>What flows. <em>Where.</em></h2>
            </div>
            <div className="right">
              <p>Active import and export routes &mdash; sourcing where it makes commercial sense, exporting where buyers value Indian quality. Distribution within each territory handled by Allegiance, Spark, or Asiara.</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            <div style={{ background: 'rgba(22,180,80,0.06)', border: '1px solid rgba(22,180,80,0.2)', borderTop: '3px solid var(--foods-bright)', padding: '34px 32px' }}>
              <div style={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--foods-bright)', fontWeight: 700, marginBottom: 8 }}>Export &rarr;</div>
              <h4 style={{ fontFamily: 'var(--serif)', fontSize: 24, fontWeight: 500, color: 'white', marginBottom: 22 }}>From India to the World</h4>
              {[
                { dst: '→ China', what: 'Chillies, cumin, shrimp, sea fish' },
                { dst: '→ Vietnam', what: 'Seafood, chillies, groundnuts' },
                { dst: '→ Europe', what: 'Shrimp, spices, rice, seafood, snacks, dry fish, ready-to-eat' },
                { dst: '→ USA', what: 'Shrimps' },
              ].map((r, i, arr) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '130px 1fr', gap: 18, padding: '13px 0', borderBottom: i < arr.length - 1 ? '1px solid rgba(255,255,255,0.1)' : 'none' }}>
                  <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 17, color: 'var(--foods-bright)' }}>{r.dst}</div>
                  <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)' }}>{r.what}</div>
                </div>
              ))}
            </div>
            <div style={{ background: 'rgba(240,0,0,0.04)', border: '1px solid rgba(255,107,107,0.2)', borderTop: '3px solid #FF6B6B', padding: '34px 32px' }}>
              <div style={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#FF6B6B', fontWeight: 700, marginBottom: 8 }}>&larr; Import</div>
              <h4 style={{ fontFamily: 'var(--serif)', fontSize: 24, fontWeight: 500, color: 'white', marginBottom: 22 }}>Sourcing to India</h4>
              {[
                { src: '← Vietnam', what: 'Star anise, cashew' },
                { src: '← Ivory Coast', what: 'Cashew' },
              ].map((r, i, arr) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '130px 1fr', gap: 18, padding: '13px 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 17, color: '#FF6B6B' }}>{r.src}</div>
                  <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)' }}>{r.what}</div>
                </div>
              ))}
              <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', gap: 18, padding: '13px 0' }}>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', fontStyle: 'italic' }}>Network</div>
                <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)' }}>Spark International handles in-territory logistics across China &amp; Vietnam; Asiara handles distribution across Europe.</div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
            {[
              { flag: 'India', t: 'Allegiance — Domestic Distribution', d: 'Allegiance handles sourcing, processing, and domestic distribution within India, with onward dispatch to international markets.', color: 'var(--red)' },
              { flag: 'China & Vietnam', t: 'Spark International', d: 'Spark handles sourcing and distribution within China and Vietnam — local presence, local relationships.', color: 'var(--navy-light, #1D2B82)' },
              { flag: 'European Union', t: 'Asiara Enterprises KFT', d: 'Asiara — Budapest-based — handles pan-European distribution with in-market warehousing and compliance.', color: 'var(--foods-bright)' },
            ].map((c, i) => (
              <div key={i} style={{ background: 'white', padding: '28px 28px', borderTop: `3px solid ${c.color}` }}>
                <div style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: c.color, fontWeight: 700, marginBottom: 8 }}>{c.flag}</div>
                <h5 style={{ fontFamily: 'var(--serif)', fontSize: 19, color: 'var(--navy)', marginBottom: 10, fontWeight: 500 }}>{c.t}</h5>
                <p style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--ink-soft)' }}>{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker" style={{ color: 'var(--foods-deep)' }}>Foods Credentials</div>
              <h2>Certifications that <em style={{ color: 'var(--foods-deep)' }}>clear every border.</em></h2>
            </div>
            <div className="right">
              <p>Eight active certifications and a paperwork discipline that means your shipment moves while others wait at the docks. Each one is verifiable on request.</p>
            </div>
          </div>

          <div className="cert-strip">
            {['ISO\n9001:2015', 'Star\nExport House', 'AEO\nCustoms', 'FSSAI', 'MPEDA', 'APEDA', 'Spices\nBoard', 'FIEO'].map((c, i) => (
              <div key={i} className="cert-badge" style={{ borderTop: '3px solid var(--foods)' }}>
                {c.split('\n').map((line, j) => (
                  <span key={j}>{line}{j < c.split('\n').length - 1 && <br />}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt final-cta">
        <div className="container">
          <div className="kicker" style={{ color: 'var(--foods-deep)', justifyContent: 'center', display: 'flex' }}>Let&apos;s Begin</div>
          <h2>Source from a partner that <em style={{ color: 'var(--foods-deep)' }}>owns the chain.</em></h2>
          <p>Talk to our trade team about volumes, specifications, private label options, or your specific market requirements.</p>
          <div className="cta-group">
            <Link href="/contact" className="btn btn-primary" style={{ background: 'var(--foods)' }}>Request a Sample <span className="arrow">→</span></Link>
            <Link href="/contact" className="btn btn-secondary">Schedule a Call</Link>
          </div>
        </div>
      </section>

      <Footer variant="foods" />
    </>
  );
}
