export function renderPrivacyView(mount: HTMLElement): void {
  mount.innerHTML = `
    <section class="spa-view-enter" aria-label="Privacy Policy">
      <div class="spa-header-bar">
        <div>
          <h1 class="spa-header-bar__title">Privacy Policy</h1>
          <p class="spa-header-bar__sub">
            Boilermaker GRC · Ashqelon, Israel · Updated July 29, 2026
          </p>
        </div>
        <a class="btn btn--secondary btn--sm" href="#/">← Home</a>
      </div>

      <article class="detail-pane" style="max-height: none;">
        <div class="blog-prose">
          <h3>1. Scope</h3>
          <p>
            Applies to Boilermaker GRC (<code>boilermakergrc.com</code>), associated subdomains
            (<code>dommonitor.boilermakergrc.com</code>, <code>tempsurvey.boilermakergrc.com</code>),
            and Android testing builds (<em>Psycho Drive: Chase</em>, <em>Flat</em>, and <em>Ego</em>).
          </p>
          <h3>2. Data &amp; Embeds</h3>
          <p>
            This static site runs no ad trackers. YouTube previews use privacy-enhanced
            <code>youtube-nocookie.com</code> embeds that only load when you press play. Tester or
            consultancy contact details are used solely to respond to your request.
          </p>
          <h3>3. GDPR &amp; CalOPPA</h3>
          <p>
            You may request access, correction, or deletion of personal contact data at any time.
            I do not sell personal data.
          </p>
          <h3>4. Governing Law &amp; Contact</h3>
          <p>
            Governed under the laws of Israel. Questions:
            <a href="mailto:cypherea@gmail.com">cypherea@gmail.com</a>.
          </p>
        </div>
      </article>
    </section>
  `;
}
