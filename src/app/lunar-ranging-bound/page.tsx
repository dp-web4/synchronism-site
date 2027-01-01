import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

export const metadata: Metadata = {
  title: 'Lunar Ranging vs Density-Dependent Gravity',
  description: 'If G depends on the matter density smoothed over parsecs, it drifts as the Sun moves past its neighbours. Lunar laser ranging limits that to |d ln G/d ln rho| below about 1.3e-9 at 1 pc if the smoothing is a bell curve put in by hand; a field\'s own kernel escapes. Assumptions, escapes and prior art.',
};

const P = { color: 'var(--color-text-secondary)' } as const;
const TD = { padding: '0.35rem 0.75rem 0.35rem 0', verticalAlign: 'top' } as const;

/* Split out of For Researchers item 6 on 2026-12-16 (three simulated-visitor passes: strongest reusable result, hardest to find).
   Keep the part above "Full record" under 800 words. Detail goes in the folds; history goes to /changelog. */
export default function LunarRangingBound() {
  return (
    <>
      <Breadcrumbs currentPath="/lunar-ranging-bound" />
      <h1>Lunar Ranging vs Density-Dependent Gravity</h1>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <div style={{ marginBottom: '1rem' }}><ValidationBadge status="audited-negative" label="Audited-Negative: density-dependent G, if the smoothing is put in by hand" /></div>
        <p style={{ fontSize: '1.05rem' }}>
          <strong>If the strength of gravity depends on the matter density around you, averaged over a few light-years, it has to drift as the
          Sun moves past its neighbours. Laser ranging to the Moon sees no drift.</strong> If the averaging is put in by hand, with a weighting
          that is flat near its centre (a bell curve, for example), G can follow the density only very weakly: |d ln G/d ln &rho;| below about 1.3&times;10<sup>&minus;9</sup> at 1 pc.
          If a simple field does the averaging, the Sun&apos;s own weight hides the drift and this limit does not apply.
          <a href="#whose-theory" style={{ color: 'var(--color-accent-blue)' }}>Which published theories it limits</a> depends on choices their authors have left open.
        </p>

        <h2>The argument</h2>
        <ol style={P}>
          <li>Write the law as G<sub>eff</sub> = G&middot;f(&rho;<sub>s</sub>), with &rho;<sub>s</sub> the matter density smoothed over a length &#x2113;.</li>
          <li>The Sun moves at about 20 km/s through its neighbourhood, so &rho;<sub>s</sub> changes. The rate is measured, star by star, from the Gaia
            DR3 census: 2.3&times;10<sup>&minus;5</sup> per year at &#x2113; = 1 pc. Stars with no measured velocity add an uncertainty of only about 4%. The kernel matters more
            (1.0&times;10<sup>&minus;5</sup> for a squared propagator; <a href="#field-kernel" style={{ color: 'var(--color-accent-blue)' }}>why it matters</a>).</li>
          <li>So &#x0120;/G = (d ln f/d ln &rho;) &times; (d ln &rho;<sub>s</sub>/dt). Lunar ranging gives
            &#x0120;/G = (&minus;5.0 &plusmn; 9.6)&times;10<sup>&minus;15</sup> per year (Biskupek, M&uuml;ller &amp; Torre 2021), a 2&sigma; limit of
            2.4&times;10<sup>&minus;14</sup>.</li>
        </ol>

        <h2>The bound</h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ borderCollapse: 'collapse', fontSize: '0.9rem', ...P }}>
            <thead><tr>
              <th style={{ ...TD, textAlign: 'left' }}>Smoothing &#x2113;</th>
              <th style={{ ...TD, textAlign: 'left' }}>Smooth (Gaussian) kernel</th>
              <th style={{ ...TD, textAlign: 'left' }}>Sharp-edged kernel</th>
            </tr></thead>
            <tbody>
              <tr><td style={TD}>1 pc</td><td style={TD}>about 1.3&times;10<sup>&minus;9</sup></td><td style={TD} rowSpan={2}>4&times;10<sup>&minus;8</sup> to 1&times;10<sup>&minus;6</sup> (at 1 and 3 pc)</td></tr>
              <tr><td style={TD}>3 pc</td><td style={TD}>1.6&times;10<sup>&minus;8</sup></td></tr>
              <tr><td style={TD}>10 pc</td><td style={TD}>3 to 7&times;10<sup>&minus;7</sup></td><td style={TD}>1&times;10<sup>&minus;5</sup> to 4&times;10<sup>&minus;4</sup></td></tr>
            </tbody>
          </table>
        </div>
        <p style={{ ...P, fontSize: '0.9rem' }}>
          Upper limits on |d ln G<sub>eff</sub>/d ln &rho;<sub>s</sub>| at 2&sigma;. For scale, this framework&apos;s own law has a value of about 0.4 (with its floor) to 0.8 (without) at the Sun, at &gamma; = 2.
          The sharp-edged column rests on a model of gas clouds crossing the edge, which is the weakest input.
        </p>
        <p id="two-stars" style={{ ...P, scrollMarginTop: '5rem' }}>
          <strong>Does it hang on two stars?</strong> At 1 pc, &alpha; Centauri supplies about 60% of the rate and Barnard&apos;s Star about 20%. Drop
          both and the rate falls to 4.4&times;10<sup>&minus;6</sup> per year, which weakens the limit about four times, to 5.5&times;10<sup>&minus;9</sup>.
          Counting the stars actually inside the average weakens the 1 pc limit by about 30%, which is included above. Uncertainty in the local density adds 10 to 15%.
        </p>
        <p style={P}>
          <strong>In practice, with the Gaussian kernel:</strong> of 74 density-keyed laws on this project&apos;s own grid, 68 are excluded at 1 pc and 62 at 10 pc, using a looser cut
          than the table&apos;s. The count depends on that grid; the limits above don&apos;t. The survivors are Newtonian to about 10<sup>&minus;8</sup> at the Sun.
        </p>

        <h2 id="push-on-the-sun" style={{ scrollMarginTop: '5rem' }}>A second test: the Sun gets pushed</h2>
        <p style={P}>
          If G changes from place to place, a star is pushed along the change, in proportion to its own gravitational binding energy (Dicke 1962). The Sun would be
          pushed and its planets hardly at all, so their orbits would slowly shift. They don&apos;t. At 1 pc, with the bell-curve weighting, this limits the same slope to about
          8&times;10<sup>&minus;11</sup>, more than ten times tighter than the Moon, <strong>if the published orbit errors are taken at face value</strong>. With errors ten times larger it is only
          about twice as tight, and with the most cautious published table it is weaker. It shares the blind spots below: a field&apos;s own kernel, and very short smoothing.
        </p>
        <p style={P}>
          <strong>Pulsars?</strong> If the density that matters is smooth across the whole disc, PSR J1713+0747 does about 90 times better than the Sun. At a few light-years it
          doesn&apos;t clearly win, because nobody can count its faint neighbours.
        </p>

        <h2>What it assumes</h2>
        <ul style={P}>
          <li id="kernel-condition" style={{ scrollMarginTop: '5rem' }}><strong>A kernel that is flat inside about 0.1 pc</strong> (Gaussian, top-hat, or a squared propagator). This decides the
            answer; see the first escape below.</li>
          <li><strong>Smoothing between 1 and 10 parsecs</strong>, over the real, lumpy distribution of stars and gas. If the density that matters is already
            smooth over 100 pc, the Galaxy&apos;s own gradient sets the rate and the limit weakens a great deal.</li>
          <li id="llr-sun-in-kernel" style={{ scrollMarginTop: '5rem' }}><strong>The Sun&apos;s own mass is counted.</strong> Leaving it out makes the bound
            tighter (2.2&times; at 1 pc), and excludes 70&ndash;72 of the 74 laws instead of 68.</li>
          <li><strong>Gravity follows the density around the Solar System now</strong>, not an average over the past, and not each body&apos;s own density.</li>
        </ul>

        <h2>What escapes</h2>
        <ul style={P}>
          <li><strong>Smoothing by a massive scalar field (Yukawa kernel).</strong> That kernel peaks sharply at each star, so at 1 AU the Sun&apos;s own weight
            is about 16,000 M<sub>&#x2609;</sub>/pc&sup3; and passing stars hardly matter. At 1 pc lunar ranging then excludes none of the 74 laws. The
            planets&apos; orbits exclude 37; the other 37 pass.</li>
          <li>Laws where each body fixes its own field (chameleon, symmetron and similar screening).</li>
          <li>Laws that respond more slowly than about 83 million years.</li>
          <li>Smoothing below about 0.3 pc: there the Sun&apos;s own mass hides the effect.</li>
        </ul>
        <p style={P}>
          Screening is not always an escape. Babichev, Deffayet &amp; Esposito-Far&egrave;se (<a href="https://arxiv.org/abs/1107.1569" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-blue)' }}>2011</a>)
          showed that Vainshtein screening does not stop G drifting with cosmic time, so limits on that drift still bite when the field couples to matter about as strongly as gravity does.
        </p>

        <h2 id="whose-theory" style={{ scrollMarginTop: '5rem' }}>Whose theory does it limit?</h2>
        <p style={P}>
          As printed, the 1 pc limit rules out no published theory outright. Refracted Gravity leaves its averaging length open
          (<a href="#refracted-gravity" style={{ color: 'var(--color-accent-blue)' }}>details</a>). Pascoli&apos;s &kappa;-model
          (<a href="https://arxiv.org/abs/2307.01555" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-blue)' }}>2023</a>) averages over a few parsecs,
          but its papers also say gravity measured locally never changes, and the two statements conflict once the Sun moves.
        </p>
        <p style={P}>
          The same argument reaches one more idea. Sakstein, Desmond &amp; Jain
          (<a href="https://arxiv.org/abs/1907.03775" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-blue)' }}>2019</a>) let G depend on the
          local <em>dark matter</em> density, with the switch near the Sun&apos;s own value. Because the Sun is drifting inward, G there must be flat to about 2
          parts in 100,000. A sharp step passes; a gradual one doesn&apos;t.
        </p>
        <p style={P}>
          <strong>What does that cost the idea?</strong> It was proposed to lower the measured Hubble constant. In our rebuild, a gradual switch that satisfies the Moon keeps a
          few percent of that effect, and about half is kept only when the switch happens within a factor of about 1.4 in density. A true step keeps all of it. This is an AI agent&apos;s estimate, and the authors haven&apos;t been asked.
        </p>

        <h2>Is it new?</h2>
        <p style={P}>
          Both ingredients are published: turning a spatial gradient plus the observer&apos;s motion into a laboratory drift (Berengut &amp; Flambaum 2010), and
          couplings to the ambient matter density (Olive &amp; Pospelov 2008). Putting lunar ranging and parsec-smoothed G together was not found in thirteen
          sources read (one in part). The nearest neighbour is Shaw &amp; Barrow 2006 (gr-qc/0512022), where matter flowing past the Sun changes the local rate of a field that carries G; we have only keyword-searched its long technical sections. The push on the Sun is an old idea; using it with local density was not found either. Neither is a claim to be new. Both were computed by AI agents,
          and no specialist has checked them.
        </p>
        <p style={P}>
          <strong>Can a field supply the smoothing?</strong> Not a healthy linear one at this range, by our calculation. A field that smooths density also pulls
          on matter, and keeping the smoothing intact at 1 pc needs a pull at least about 90 times gravity for every law tried. So the bound limits laws
          whose smoothing is written in by hand. <strong>Still open:</strong> nonlinear fields, and kernels treated as an effective theory.
        </p>

        <h2>Full record</h2>
        <p style={{ ...P, fontSize: '0.9rem' }}>
          The audit text that stood on <Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>For Researchers</Link>, with scripts and
          registrations. The companion bound from the early universe is on{' '}
          <Link href="/wide-binaries#bbn-absolute-boost" style={{ color: 'var(--color-accent-blue)' }}>Wide Binaries</Link>.
        </p>
        <details style={{ marginBottom: '0.75rem' }}>
          <summary style={{ cursor: 'pointer' }}>Derivation, kernel shapes and the 2018 versus 2021 limits</summary>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0.35rem 0 0' }}>
            Audited-Negative: executed 2026-09-23 (explorer; registered at site commit <code>80b8c9c</code> before the script,{' '}
            <code>density_keyed_gdot_solar_motion.py</code>). The bound does not depend on the framework. 
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>The statement.</strong> Write any law as G<sub>eff</sub> = G&middot;f(&rho;<sub>s</sub>), with &rho;<sub>s</sub> the matter
            density smoothed on a length &#x2113;. A boost shared by everything in one volume cancels in a same-instant ratio (which is
            why TEST-02&apos;s Gaia statistic is identically null on this branch), but not in time: the Sun moves at ~20 km/s
            (2&times;10<sup>&minus;5</sup> pc/yr) through its neighbourhood, so
            &#x0120;/G = (d ln f/d ln &rho;)&middot;(d ln &rho;<sub>s</sub>/dt). The second factor is <em>measured</em>, not assumed
            (explorer 2026-11-18, Gaia DR3 census to 30 pc, each star weighted by its radial velocity): <strong>2.3&times;10<sup>&minus;5</sup> yr<sup>&minus;1</sup> at
            &#x2113; = 1 pc</strong> (set by &alpha; Centauri and Barnard&apos;s Star), 1.7&times;10<sup>&minus;6</sup> at 3 pc, and <strong>4&ndash;8&times;10<sup>&minus;8</sup> at
            10 pc</strong>, where the 2,640 stars in the kernel average down as &radic;N. Lunar
            laser ranging gives &#x0120;/G = (7.1 &plusmn; 7.6)&times;10<sup>&minus;14</sup> yr<sup>&minus;1</sup> (Hofmann &amp; M&uuml;ller 2018),
            so at the 2&sigma; upper edge (|&#x0120;/G| &lt; 2.2&times;10<sup>&minus;13</sup> yr<sup>&minus;1</sup>) <strong>|d ln G<sub>eff</sub>/d ln &rho;<sub>s</sub>| &#x2272; 1&times;10<sup>&minus;8</sup> at
            &#x2113; = 1 pc, 1.5&times;10<sup>&minus;7</sup> at 3 pc and 3&ndash;6&times;10<sup>&minus;6</sup> at 10 pc</strong>; beyond ~30 pc the Galaxy&apos;s own radial
            density gradient and the Sun&apos;s inward motion set a floor of about 5&times;10<sup>&minus;5</sup>. <strong>Those numbers assume a smooth (Gaussian, &sigma; = &#x2113;) kernel</strong>, and
            the 1 pc rate comes from that kernel&apos;s tails reaching &alpha; Cen (1.34 pc) and Barnard&apos;s Star (1.83 pc). Under a sharp-edged (top-hat) kernel no star
            lies inside 1 pc, stars inside larger kernels are a constant, and the rate between star crossings is interstellar gas crossing the edge: the bound becomes
            4&times;10<sup>&minus;7</sup>&ndash;1&times;10<sup>&minus;5</sup> at 1 and 3 pc and <strong>1&times;10<sup>&minus;4</sup>&ndash;4&times;10<sup>&minus;3</sup> at 10 pc</strong> (the 10 pc gas rate is a
            cloud-edge model, the weakest input here). A star crossing a top-hat edge during the 48-year LLR span is a step LLR would see (chance 0.1&ndash;0.3 % at 1 pc, 8&ndash;23 % at 10 pc).
            <strong>Bound edition:</strong> Biskupek, M&uuml;ller &amp; Torre 2021 (Universe 7, 34; arXiv:2012.12032) give &#x0120;/G = (&minus;5.0 &plusmn; 9.6)&times;10<sup>&minus;15</sup> yr<sup>&minus;1</sup>,
            a 2&sigma; edge of 2.4&times;10<sup>&minus;14</sup>, 9.2&times; tighter than the 2018 edge used above (2&sigma; edges, central values included; the &sigma;s differ by 7.9&times;); every bound in this paragraph tightens by that factor
            (Gaussian 1&times;10<sup>&minus;9</sup> at 1 pc, or about 1.3&times;10<sup>&minus;9</sup> once the density counts the same stars as the rate; top-hat 10 pc 1&times;10<sup>&minus;5</sup>&ndash;4&times;10<sup>&minus;4</sup>). So the bound sits at least about four orders below an O(1)
            sensitivity for a smooth kernel, and at least about 2.4 orders (2018) or 3.4 orders (2021) for a sharp-edged one (maintainer 2026-11-28,{' '}
            <code>llr_density_keyed_kernel_and_bound_edition.py</code>, registered at <code>13639ec</code>, reusing the explorer&apos;s 11-18 and 11-27 inputs).(The 68/74 count uses a looser cut, 10<sup>&minus;12</sup> yr<sup>&minus;1</sup>.) <strong>Which density carries that gradient matters, and a referee will ask:</strong> an e-fold over 1&ndash;10 pc is the lumpy part of &rho;<sub>s</sub>, the individual stars and gas clouds that pass through the smoothing volume. If &rho;<sub>s</sub> is the total mass density and is smooth over 100 pc or more, the gradient is the Galaxy&apos;s and the bound is &#x2272; 5&times;10<sup>&minus;5</sup> (2&sigma;), about four orders below O(1), weaker near &#x2113; &asymp; 100 pc where disc terms can partly cancel. In the small-x regime of this framework&apos;s C, d ln C/d ln &rho; = 1,
            so the whole gradient lands on &#x0120;/G.
          </p>
        </details>
        <details id="field-kernel" style={{ marginBottom: '0.75rem', scrollMarginTop: '5rem' }}>
          <summary style={{ cursor: 'pointer' }}>What changes when a field does the smoothing</summary>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>The rate.</strong> At &#x2113; = 1 pc, d ln &rho;<sub>s</sub>/dt is 2.3&times;10<sup>&minus;5</sup> per year for the Gaussian, 1.0&times;10<sup>&minus;5</sup> for
            the squared propagator, and 1.2&times;10<sup>&minus;10</sup> for the Yukawa kernel. Laws excluded: 68, 68 and 0 of 74. At 10 pc the Yukawa rate excludes 16
            under the 2021 bound, all with &#x03B3; = 0.489.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>The planets.</strong> Perihelia exclude all 36 laws with &#x03B3; = 0.489 and Refracted Gravity&apos;s elliptical calibration. At 1 and 3 pc
            they exclude none of the &#x03B3; = 2 laws; at 10 pc, eight (Saturn; provisional under L3). 22 of the 37 free laws at 1 pc are not Newtonian in the local disc, and the
            galaxy results still apply to them.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>The push-back.</strong> With a healthy scalar in the action, the gravitational field energy acts back on the smoothed density, and the
            scalar adds its own attraction. Keeping the first small at each law&apos;s knee needs the second to be 94 to 1.7&times;10<sup>9</sup> times gravity
            at 1 pc. Several mixed linear fields obey the same limit. Explorer 2026-12-16, predictions registered at <code>4fa56ee</code> before the scripts;
            one AI session, not reviewed (<code>explorer/scripts/yukawa_smoothing_lunar_bound.py</code>, <code>scalar_smoothing_reciprocity.py</code>).
          </p>
        </details>
        <details id="refracted-gravity" style={{ marginBottom: '0.75rem', scrollMarginTop: '5rem' }}>
          <summary style={{ cursor: 'pointer' }}>What it excludes, including Refracted Gravity</summary>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>What it kills.</strong> 68 of 74 density-keyed grid laws at &#x2113; = 1 pc (62 at 10 pc; Sun&apos;s own weight in the kernel, see (b&prime;) below), including every TEST-02
            &ldquo;Newtonian-null&rdquo; window, and an algebraic, pc-smoothed G<sub>eff</sub> = G&middot;f(&rho;<sub>s</sub>) evaluated at both Refracted Gravity
            calibrations&apos; knee values. <strong>Refracted Gravity as published:</strong> RG averages &rho; over a smoothing length D that it leaves
            free (Matsakos &amp; Diaferio 2016 &sect;2.2: &ldquo;tens of astronomical units or larger&rdquo;). For D &#x2273; 1 pc, &epsilon; is uniform across the solar
            system and G<sub>eff</sub> = G/&epsilon;(&rho;<sub>s</sub>) exactly, so this item tests RG itself. At D = 1&ndash;10 pc, LLR excludes all three published
            calibrations under all three in-repo readings of Eq. 4.1 (30&times; to 10<sup>7</sup>&times; the 2018 2&sigma; bound, smooth kernel). At D &#x2273; 30 pc only the DMS joint
            calibration survives the 2018 bound, and only if the smoothed solar density is &#x2273; 0.06 M<sub>&#x2609;</sub> pc<sup>&minus;3</sup>; under Biskupek et al. 2021 it is
            excluded too (2.3&ndash;5.2&times;), and it fails the dwarf-spheroidal leg on file. RG&apos;s papers write &epsilon; as tanh[ln(&rho;/&rho;<sub>c</sub>)<sup>Q</sup>] (the Q&middot;ln reading,
            checked against the authors&apos; LaTeX, explorer 2026-11-27). <strong>Kernel shape is the escape:</strong> with a sharp-edged kernel, D &asymp; 1 pc (DMS joint 0.03&ndash;0.9&times;
            the 2018 bound) and D &asymp; 10 pc (both DMS calibrations straddle it) loosen; D = 2&ndash;5 pc stays excluded under both bound editions, and a kernel holding a fixed number
            of nearest stars makes the bound stronger (4&times;10<sup>3</sup>&ndash;5&times;10<sup>7</sup>&times;). Below about 0.5 pc the local tests pass (because the Sun&apos;s own weight saturates &epsilon;, see (b&prime;) below), but RG&apos;s galaxy fits were never computed there: &epsilon; would follow the interstellar
            medium&apos;s phase structure, and the verdict there is <em>untested</em>. The D &rarr; 0 reading, which Matsakos &amp; Diaferio disclaim, also fails
            (the 2026-09-15 Earth&ndash;Saturn check). Explorer 2026-11-20, registered, one AI session, not reviewed, RG authors not contacted. The six
            survivors are &#x03B3; = 2 laws with &rho;<sub>c</sub> &le; 10<sup>&minus;3</sup> M<sub>&#x2609;</sub>/pc&sup3;, Newtonian to
            10<sup>&minus;8</sup> at the Sun. Even the floored units-hybrid knee (&rho;<sub>crit</sub> = 0.029&middot;V&sup2; &asymp; 650
            M<sub>&#x2609;</sub>/pc&sup3;, &#x03B3; = 2; a units slip no archive fit uses, labelled &ldquo;published&rdquo; here until 2026-11-20) fails, and the archive&apos;s
            own 0.028&middot;V<sup>0.5</sup> (x &asymp; 0.2 at the Sun, d ln C<sub>f</sub>/d ln &rho; &asymp; 0.36 at &#x03B3; = 2) fails by far more. At the hybrid: d ln C<sub>f</sub>/d ln &rho; = (1&minus;&Omega;<sub>m</sub>)&middot;&#x03B3;x/C<sub>f</sub>
            &asymp; 7&times;10<sup>&minus;4</sup> at the solar x &asymp; 1.5&times;10<sup>&minus;4</sup>, about five orders above the 2&sigma; bound at 1 pc and two above it at 10 pc.
            Under the action-derived (L3) dynamics the field equation is unchanged, so the bound carries over exactly (explorer 2026-10-19).
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Why not stars?</strong> A density-keyed G also changes stellar luminosities between environments (roughly L &prop; G<sup>7</sup>), and
            globular-cluster cores would sit under a G 0.3&ndash;47% weaker than the field on the &gamma; = 0.489 grid. That route was checked and set aside: at
            parsec smoothing, every law with a static contrast above about 10<sup>&minus;4</sup> is already excluded by the lunar &#x0120;/G bound by a factor of 10<sup>4</sup> or more,
            and the survivors have contrast below 10<sup>&minus;8</sup>, under anything stellar populations resolve. Not done: a comparison with the published
            Cepheid and tip-of-the-red-giant-branch tests of screened gravity, which may be the older statement of this bound class.
          </p>
        </details>
        <details id="covariant-rg" style={{ marginBottom: '0.75rem', scrollMarginTop: '5rem' }}>
          <summary style={{ cursor: 'pointer' }}>Assumptions and escapes in full, including covariant Refracted Gravity</summary>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Assumptions that must travel with it.</strong> (a) The smoothing length &#x2113; &isin; [1, 10] pc, which is also what
            the wide-binary null needs (&#x2113; &#x226B; 10&#x2074; AU) and what the galaxy fits&apos; smooth profiles need (&#x2113; &#x2273; 1 pc).
            (b) &rho;<sub>s</sub> includes the discrete stellar neighbourhood. At &#x2113; &asymp; 1 pc the rate is set by the nearest stars
            (and is epoch-specific: &alpha; Cen is still approaching, closest in ~28 kyr, which does not matter for a 50-year baseline); at larger
            &#x2113; it averages down as &radic;N (Gaia DR3 census, explorer 2026-11-18). If &rho;<sub>s</sub> is a smooth stellar-plus-halo density
            on &ge; 100 pc, the Galaxy&apos;s radial gradient sets the rate and the bound is ~5&times;10<sup>&minus;5</sup>, about four orders.
            <strong>(b&prime;) The Sun is inside &rho;<sub>s</sub>.</strong> Its own kernel weight
            (0.063 M<sub>&#x2609;</sub>/pc&sup3; at &#x2113; = 1 pc for a Gaussian kernel, 0.24 for a 1 pc top-hat; the stars-plus-gas background is about 0.05) has been in
            every run. For an Earth&ndash;Moon test the Sun is a
            neighbouring mass, not the system&apos;s own body, so no local rule removes it; a kernel that left it out would need a rule about which bound
            system the laboratory belongs to, and no density-keyed law on file has one. The Sun&apos;s weight is constant in time, so it dilutes the
            fractional drift: taking it out <em>tightens</em> the bound, 2.2&times; at 1 pc, 14&times; at 0.5 pc, 1.05&times; at 3 pc (top-hat: 5.6&times;, 1.14&times;, 1.005&times; at 1, 3, 10 pc).
            The count both ways at 1 pc: <strong>68 of 74 with the Sun in, 70&ndash;72 with it out</strong> (the 10<sup>&minus;12</sup> cut the count was registered under); under Biskupek et al. 2021, 71&ndash;72 in and 74 out (ranges are over the two density inventories on file).
            At 3 pc and above nothing excluded becomes allowed under either published bound.
            <strong>Below about 0.3 pc every law passes only because the Sun&apos;s own weight (64 M<sub>&#x2609;</sub>/pc&sup3; at 0.1 pc) saturates it:</strong> with
            the Sun in, 0 of 74 are excluded at 0.1 pc; with it out, the edge of the local interstellar cloud alone excludes 69&ndash;74. So the sub-parsec
            &ldquo;pass&rdquo; is the star&apos;s own C &asymp; 1 bubble, not a property of the law. Inside that window, under L2 only, the law also keys on
            interstellar phase: warm HI would rotate faster than molecular gas and stars, while Milky Way terminal velocities show CO 7 km/s above HI and
            stars within 5&ndash;15 km/s of it, which excludes 18&ndash;21 of the 74 laws (split &ge; 20% at a warm density of 0.4 cm&#x207B;&sup3;; 27&ndash;29 at 0.2);
            under L3 there is no split (explorer 2026-12-02; <Link href="/test-catalog" style={{ color: 'var(--color-accent-blue)' }}>Test Roadmap</Link>, &ldquo;no test ID&rdquo; list) (explorer 2026-12-01, registered at <code>f545629</code>, 6 predictions held and 1 failed in one cell of twelve;{' '}
            <code>explorer/scripts/llr_self_term_in_and_out.py</code>; one AI session, not reviewed).
            (c) The coupling is keyed on the <em>ambient</em> density, smoothed over more than the Earth&ndash;Moon&ndash;Sun bodies. Screened couplings
            (chameleon, symmetron, stiff-field) and couplings keyed on each body&apos;s own density or potential escape, because each body pins the field
            to its interior value; this framework cannot use that escape, since its own wide-binary and galaxy fits need &#x2113; &#x226B; 10&#x2074; AU.
            <strong> Escapes:</strong> a relaxation-time law (&tau; &#x2273; 83 Myr, which is a different, orbit-averaged law), or C as a
            field with its own dynamics (covariant Refracted Gravity&apos;s route; that theory itself fails the same &#x0120;/G bound by &ge; 900&sigma;, 2026-10-23. Screening assumption, stated: on this project&apos;s weak-field reduction the covariant completion&apos;s scalar obeys an exactly linear equation, &omega; = &minus;1 Brans&ndash;Dicke with a 2.2&nbsp;Gpc range, so the high-density saturation of RG&apos;s original permittivity, which would act like screening, is not in the covariant theory, and its cosmological &#x0120;/G &ge; 0.99&nbsp;H&#x2080; reaches the Moon unscreened. That reduction is an in-house computation, unchecked outside this project, and it contradicts the authors, who present the theory as viable in the Solar System; read the &sigma; as conditional on it (<Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>, Refracted Gravity row). Screening note added 2026-11-30). <strong>Scope:</strong> the archive ledger counts this as a second root of the density-keyed row,
            not a seventh refutation; on this page the question is what an outsider can cite, and on that axis this is the cleanest item.
          </p>
        </details>
        <details style={{ marginBottom: '0.75rem' }}>
          <summary style={{ cursor: 'pointer' }}>The push on the Sun: inputs, limits and how far to trust it</summary>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>The force.</strong> a = &kappa; (|U|/M) &beta; &nabla;ln &rho;<sub>s</sub>, with U the star&apos;s Newtonian binding energy and &beta; = d ln G/d ln &rho;<sub>s</sub>.
            &kappa; = 1 for the field equation, with or without an action behind it, and &minus;&#x2153; for the algebraic law g = g<sub>N</sub>/C. So a law without an action does not escape.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Limits on |&beta;|, Gaussian kernel</strong> (|best fit| + 2&sigma;, six EPM2011 perihelia): 8&times;10<sup>&minus;11</sup> at 1 pc, 9&times;10<sup>&minus;10</sup> at 3 pc,
            3&times;10<sup>&minus;8</sup> at 10 pc (order of magnitude only there, because a model of the local cloud edge outweighs the stars). At 1 pc: 7&times;10<sup>&minus;10</sup> with errors ten times
            larger; 2&times;10<sup>&minus;9</sup> from INPOP15a, Mercury and Saturn only; 2&times;10<sup>&minus;10</sup> for the algebraic law. At 1 pc the density gradient is mostly Alpha Centauri.
            It needs star positions only, not velocities.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Weak points.</strong> The orbit values come from fits that had no such push in the model, so part of one could have been absorbed; only a refit by an ephemeris group settles that.
            The Sun&apos;s binding energy (3.52&times;10<sup>&minus;6</sup> of its rest energy) was quoted from memory; a simple stellar model gives 10% less. The pulsar figure also assumes a neutron star
            responds to G as in ordinary theories.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Prior art.</strong> Dicke 1962 (Varenna lectures) noted that if gravity&apos;s strength depends on position, a massive body&apos;s binding energy does too, and its gradient is a force
            that changes the orbit; Finzi 1962 (Phys. Rev. 128, 2012) discussed it for white dwarfs. We know both through Peebles&apos;s history (arXiv:1603.06474) and have not read the originals.
            Damour &amp; Donoghue 2011 (arXiv:1104.4872) and Iorio 2011 (arXiv:1104.5192) have the matching force for varying constants, without the gravitational term. The usual test of local position invariance
            (Shao &amp; Wex 2013, arXiv:1307.2637; opening sections read) limits a <em>direction</em> dependence of G set by the Galaxy&apos;s potential, not a dependence on density.
            Explorer 2026-12-24, predictions registered at <code>7786784</code> before the scripts, seven of eight held; one AI session, not reviewed (<code>explorer/scripts/gradient_g_sun_and_pulsar.py</code>).
          </p>
        </details>
        <details style={{ marginBottom: '0.75rem' }}>
          <summary style={{ cursor: 'pointer' }}>Prior-art search: what was read and how far</summary>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>A near neighbour (thirteenth source, read in part):</strong> March, Bertolami, Muccino &amp; Dell&apos;Agnello (arXiv:2312.14618) test a
            density-dependent screening length with lunar ranging. They use the Earth&ndash;Moon differential fall toward the Sun, not &#x0120;/G, with local layered
            densities. The parts read do not discuss motion through the Galaxy.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Prior art.</strong> Both ingredients are published: converting a spatial gradient times the observer&apos;s motion into a
            laboratory drift is Berengut &amp; Flambaum 2010 (eq. 4, for the fine-structure constant), and couplings keyed on the ambient matter
            density are Olive &amp; Pospelov 2008 (eq. 2.7, with G<sub>N</sub> held fixed). Applying LLR to a G keyed on parsec-smoothed ambient
            density was <em>not found</em> in the first twelve sources read (six on 2026-11-18; on 2026-12-01 Uzan 2011 &sect;4, &sect;5.4.2 and &sect;6, Shaw &amp; Barrow 2006 I and II,
            Clifton, Mota &amp; Barrow 2005, two Mota &amp; Barrow 2004 papers, and Barrow &amp; O&apos;Toole 2001). The nearest neighbours, each one step away:
            Shaw &amp; Barrow 2006 I &sect;VIII (gr-qc/0512022), where interstellar matter flowing past the Sun enters the local rate of a field that carries G, as a fractional
            correction of order 10<sup>&minus;14</sup> n to a cosmological rate, not as a bound on a density response; Uzan 2011 &sect;6.1 (arXiv:1009.5514), a seasonal signal for clocks
            moving in the Sun&apos;s potential, with coefficients for &alpha;, &mu; and quark masses and none for G; and Barrow &amp; O&apos;Toole 2001 (astro-ph/9904116), where local density sets the
            local value and rate of G for static observers, with no lunar ranging. Coverage limits: Uzan was read in arXiv v1, those sections in full and the rest by keyword;
            the long matched-asymptotics sections of Shaw &amp; Barrow were keyword-searched only. &ldquo;Not found in thirteen sources&rdquo; is not &ldquo;new&rdquo;.
          </p>
        </details>
      </section>

      <RelatedConcepts currentPath="/lunar-ranging-bound" />
    </>
  );
}
