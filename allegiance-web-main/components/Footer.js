import Link from 'next/link';

export default function Footer({ variant = 'group' }) {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="brand-block">
          <div className="brand-name">Allegiance <em>India</em></div>
          <div className="tag">Foods &amp; Agri · Infrastructure · Healthcare</div>
          <p>A multi-vertical Indian enterprise spanning food &amp; agriculture, infrastructure, and healthcare. Heritage since 2016 as RV Corp. Star Export House &amp; AEO certified.</p>
        </div>
        <div>
          <h5>Businesses</h5>
          <ul>
            <li><Link href="/foods">Foods &amp; Agri</Link></li>
            <li><Link href="/infrastructure">Infrastructure</Link></li>
            <li><Link href="/healthcare">Healthcare &middot; Corevitals</Link></li>
            <li><Link href="/foods">Biofuel &mdash; Coming Soon</Link></li>
          </ul>
        </div>
        <div>
          <h5>Group</h5>
          <ul>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/about">Our Heritage</Link></li>
            <li><Link href="/about">Leadership</Link></li>
            <li><Link href="/#newsroom">Newsroom</Link></li>
          </ul>
        </div>
        <div>
          <h5>Reach Us</h5>
          <ul>
            <li>Guntur &mdash; 522006</li>
            <li>Andhra Pradesh, India</li>
            <li style={{ marginTop: 14 }}><a href="tel:+919030934449">+91 90309 34449</a></li>
            <li><a href="mailto:info@allegianceindia.com">info@allegianceindia.com</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div>&copy; 2026 Allegiance India. All rights reserved. Heritage from RV Corp, 2016.</div>
        <div>Guntur &middot; Visakhapatnam &middot; Bhimavaram &middot; Cochin &middot; Qingdao &middot; Hanoi &middot; Budapest</div>
      </div>
    </footer>
  );
}
