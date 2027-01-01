import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';

export const metadata: Metadata = {
  title: 'Results About Other People’s Theories',
  description: 'Wide binaries, open clusters, Cassini, Draco and a₀(z): five results that bear on MOND and its rivals.',
};

/* Split out of For Researchers on 2026-12-27. Old /for-researchers#anchors redirect here (MovedAnchors). */
export default function OtherTheories() {
  return (
    <>
      <Breadcrumbs currentPath="/for-researchers/other-theories" />
      <h1>Results About Other People&rsquo;s Theories</h1>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p style={{ fontSize: '1.05rem' }}>
          <strong>Five results that bear on MOND and its rivals.</strong> Four don&rsquo;t depend on this framework at all. Each came from one AI session, none is reviewed, and the authors concerned haven&rsquo;t been contacted.
        </p>

        <div id="other-theories" style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)', borderLeft: '3px solid #10b981', paddingLeft: '0.75rem', margin: '0 0 1.25rem', scrollMarginTop: '5rem' }}>
          <p style={{ margin: '0 0 0.4rem' }}>
            The other results on <Link style={{ color: 'var(--color-accent-blue)' }} href="/for-researchers">For Researchers</Link> concern this framework&apos;s own branches.
            The five results here do not depend on it, except the Cassini item: that family is this framework&apos;s acceleration branch, and its &gamma; = &frac12; member&apos;s failure is Hees et al. 2016. It stays here because its criterion (transition width and return to Newton) applies to any MOND interpolating function.
          </p>
          <ol style={{ margin: 0, paddingLeft: '1.2rem' }}>
            <li id="ot-wide-binaries" style={{ scrollMarginTop: '5rem' }}><strong>Wide binaries: the hidden-companion rate is the crux.</strong>{' '}
              Chae&apos;s 36 best-measured pairs fit Newton only if each star has 0.45&ndash;0.5 hidden companions. That is about the normal rate for Sun-like stars before any cleaning. The larger sample they came from shows about 0.2&ndash;0.3 after similar cuts. So the dispute comes down to one number that can be measured.
              <details style={{ margin: '0.3rem 0 0.8rem' }}>
                <summary style={{ cursor: 'pointer', color: 'var(--color-accent-blue)' }}>Numbers, conditions and sources</summary>
                <p style={{ margin: '0.4rem 0 0' }}>
              The question is how often a star has a physical companion that
              survives the RUWE, CMD, IPD and RV cuts. At a rate of 0.3 per star only about 7% of the 36-system sample is contaminated,
              yet the mixture estimate of the boost moves from 1.87 to about 1.2 [1.0, 1.6]. To explain the near-escape systems with Newton
              needs 0.45&ndash;0.5 per star, counted at all separations (the model removes companions Gaia would resolve), which is the all-separation field value for solar-type stars (Moe &amp; Di Stefano 2017) but 3&ndash;5&times; what the 2D parent
              implies under Chae&apos;s eccentricity prior. The parent sample&apos;s own rate, read from its velocity tail after similar cuts, is about 0.2, or 0.26 for its heaviest stars. That turns a deprojection dispute into a number, measurable in the parent sample but not by DR4 in the 36 themselves
              (DR4&apos;s flags there carry about a tenth of a perfect companion census; targeted radial velocities on #59, #6 and #54 reach half of it).
              The field rate counted only over orbits that fit inside a 2&ndash;10 kAU pair is 0.40&ndash;0.47 per star, and surveys of wide-pair
              components find the field rate (Tokovinin 2014, 2015, 2023; Riddle et al. 2015). Banik et al. 2024&apos;s fitted f<sub>CB</sub> = 0.63 &plusmn; 0.01
              is a different variable (per star after cuts, inside a 1.5-dex window near 0.3&ndash;50 AU) and does not convert to this one without their
              companion library.{' '}
              <strong>Two published fits sit well below it.</strong> Pittordis, Sutherland &amp; Shepherd 2025 (arXiv:2504.07569) draw inner orbits from the same
              separation distribution, prefer Newton, and infer 37% triples before cuts: about 0.2 per star. Chae &amp; Yoon 2026 (arXiv:2607.14450) calibrate 43 &plusmn; 5% of
              systems before a RUWE cut, about 0.25 per star, and find the anomaly remains. On the same velocity tail our mock and theirs agree (0.22 and 0.20 per star, explorer 2026-12-17, PREREG <code>26c761f</code>). The higher rate is needed only by the 36 systems.
              Conditional on one mock pipeline (explorer 2026-11-09; <Link href="/wide-binaries" style={{ color: 'var(--color-accent-blue)' }}>Wide Binaries</Link>).
              A dated DR4 reading (the parent rate; S1 flag counts declared non-decisive in advance) is in <code>explorer/findings/</code> (2026-11-17).
                </p>
              </details>
            </li>
            <li id="ot-open-clusters" style={{ scrollMarginTop: '5rem' }}><strong>Open clusters test one modified-inertia rule, the one without an external field effect.</strong>{' '}
              With binary stars cleaned out, the Hyades move 3.3&sigma; too slowly for this rule. Without the cleaning they fit it. Milgrom set the rule aside himself in 2011.
              <details style={{ margin: '0.3rem 0 0.8rem' }}>
                <summary style={{ cursor: 'pointer', color: 'var(--color-accent-blue)' }}>Numbers, conditions and sources</summary>
                <p style={{ margin: '0.4rem 0 0' }}>
              This is Milgrom&apos;s 2011 frequency-by-frequency
              rule, read with an internal acceleration. It is not modified inertia in general: in Milgrom&apos;s modified inertia a body&apos;s inertia depends on its whole
              trajectory, and a cluster star&apos;s trajectory is dominated by its Galactic orbit at about 1.8&nbsp;a&#x2080;, so that reading predicts near-Newtonian
              internal motion, which is what the cleaned data show. Only the frequency-by-frequency rule separates the internal motion from the orbit. Binary-cleaned dispersions sit near Newton: the Hyades at 0.21 &plusmn; 0.05 km/s are 0.91 of Newton,
              0.30 of the prediction and 3.3&sigma; below it with a 20% estimator systematic, and the Pleiades, M67 and NGC 188 are at 0.34&ndash;0.63.
              Conditional on the binary cleaning; uncleaned Gaia dispersions sit on the prediction (explorer 2026-11-11/12). Also conditional on a virial
              reading: the Hyades has documented tidal tails and is not in equilibrium (R&ouml;ser et al. 2019; Meingast &amp; Alves 2019). Tidal heating and expansion usually{' '}
              <em>inflate</em> &sigma;, which would push the equilibrium value further below the prediction, but their effect on the binary-cleaned inner stars,
              and on the cluster mass the prediction is built from, has not been modelled. Milgrom set this rule aside
              himself in 2011, so excluding it is low-yield; its use is as a clean test class (internal &#x226A; a&#x2080; inside an external field &gt; a&#x2080;).
              The same clusters&apos; tidal tails point the other way, for a different branch: Kroupa et al. 2022 (MNRAS, doi:10.1093/mnras/stac2563; arXiv:2210.13472)
              find more stars in the leading than the trailing tail in all five open clusters with tail data (Hyades, Praesepe, Coma Berenices, COIN-Gaia 13,
              NGC 752), near-symmetric under Newton and reproduced by MOND run with the Phantom of RAMSES code, a QUMOND solver with an external field.
              That tests QUMOND, not the modified-inertia rule above; whether the tails also bear on the virial reading has not been checked here.
                </p>
              </details>
            </li>
            <li id="ot-cassini" style={{ scrollMarginTop: '5rem' }}><strong>Cassini excludes every tanh-log (compander) interpolating function at SPARC&apos;s a&#x2080;.</strong>{' '}
              These functions return to Newton too slowly to pass Cassini: they miss by 5&ndash;7&sigma; or more for every &gamma; up to 2. A MOND function with a sharper transition passes.
              <details style={{ margin: '0.3rem 0 0.8rem' }}>
                <summary style={{ cursor: 'pointer', color: 'var(--color-accent-blue)' }}>Numbers, conditions and sources</summary>
                <p style={{ margin: '0.4rem 0 0' }}>
              The family&apos;s 10&ndash;90% transition is never
              narrower than 1.17 dex; the MOND function that passes (&delta; = 6 at &Upsilon;<sub>d</sub> &asymp; 0.54 without bulges) has a width of 1.01 dex
              (widths are shape-only, at a fixed a&#x2080;; &delta; = 4: 1.06, which fails Cassini at +9.2&sigma; once a&#x2080; is refit to SPARC; &delta; = 1: 1.73; simple &mu;: 1.91). The width gap is only 0.16 dex; what separates them more is the return to Newton: the
              compander approaches it as a power law, 1 &minus; C &asymp; 2x<sup>&minus;2&gamma;</sup>, the &delta; family exponentially, and at the same a&#x2080;
              and g<sub>N</sub> = 2a&#x2080;, &nu; &minus; 1 is 6&times;10<sup>&minus;5</sup> for &delta; = 6 against 3&times;10<sup>&minus;3</sup> for the compander at &gamma; = 3
              (<code>maintainer/scripts/delta6_width_vs_compander_floor.py</code>; at the same a&#x2080;, not each family&apos;s SPARC-profiled a&#x2080;).
              Calibrated against Desmond, Hees &amp; Famaey 2024 and Park et al. 2026 (explorer 2026-11-28), Cassini fails it at 11&ndash;14&sigma; with bulges kept and, on the most lenient footing (bulges removed, M/L centre free), at 5&ndash;7&sigma; for &gamma; = 2 and 4&ndash;5.5&sigma; for &gamma; = 3 (galaxy-level vs point-level errors), with a floor of 2.2&sigma; only as &gamma; &rarr; &infin;. The family has a sharpness ceiling: as &gamma; &rarr; &infin; at fixed a&#x2080;/&gamma; it tends to &mu; = tanh and cannot get sharper, while MOND&apos;s &delta; family can (&delta; = 3 passes at 1.3&sigma;).
              The framework&apos;s only rule for &gamma; caps it at 2. This holds for any theory using that family (<Link href="/tier-1-existing#TEST-25" style={{ color: 'var(--color-accent-blue)' }}>TEST-25</Link>).
              <strong> The instrument is calibrated (explorer 2026-11-28; pre-send checked for the instrument):</strong> it reproduces every Q<sub>2</sub> both papers print to &le; 0.3&nbsp;%, and their SPARC tensions to about 1&sigma;
              once per-galaxy distance and inclination float (13.3 / 12.3 / 2.8&sigma; in-house against the published 15.0 / 12.0 / 3.8&sigma;). On that footing it is, if anything, slightly lenient.
              The &ldquo;&delta; &#x2273; 2.5 threshold&rdquo; this item used to quote is not in Desmond et al.: their &delta; = 2.49 is a best fit to bulge-free galaxies, and Cassini&apos;s demand is a curve in (a&#x2080;, &delta;), not one number.
              The earlier in-house figures (14.5&ndash;19.3&sigma; with M/L pinned; a pass at &Upsilon;<sub>d</sub> &asymp; 1.2&ndash;1.4) came from a likelihood without those nuisances and are superseded (that pass needed distances and inclinations pinned: with them floating, no M/L centre up to 3 passes at &gamma; = 1&ndash;3, and the family passes only at its &gamma; &rarr; &infin; boundary &mu; = tanh, which is a MOND function; explorer 2026-11-30). Width convention for every no-bulge &sigma; here, in-house and probably published: point-level SPARC widths; a galaxy-block bootstrap widens the a&#x2080; width 2.7&ndash;2.8&times; and softens those tensions by 15&ndash;35% (MOND &delta; = 2: 5.6 &rarr; 3.9&sigma;), with no verdict moving. The 2026-11-07
              &ldquo;1.8&sigma; reproduces their 1.9&sigma;&rdquo; compared two different statistics.
              A SPARC-free form exists: a QUMOND completion that passes Cassini gives the Sun a boost of at most about 1.03, for either family, while the Milky Way&apos;s rotation curve needs about 1.1
              (Park et al. 2026, citing Sofue &amp; Kohno 2025). That leg is not yet pre-send checked: no Milky Way mass model has been read here.
                </p>
              </details>
            </li>
            <li id="ot-draco" style={{ scrollMarginTop: '5rem' }}><strong>One dwarf spheroidal, Draco, excludes saturating-boost gravity up to B<sub>max</sub> &asymp; 11&ndash;23.</strong>{' '}
              Draco&apos;s stars move so fast that any theory with a maximum boost needs that maximum to be above about 11&ndash;23. This restates the long-known high mass-to-light ratio of dwarf galaxies. Tides are the main way out.
              <details style={{ margin: '0.3rem 0 0.8rem' }}>
                <summary style={{ cursor: 'pointer', color: 'var(--color-accent-blue)' }}>Numbers, conditions and sources</summary>
                <p style={{ margin: '0.4rem 0 0' }}>
              In any theory whose boost over Newton saturates
              at B<sub>max</sub>, Draco (M/L = 4, after a six-system trials correction) excludes caps below about 11&ndash;23, with no light-deflection rule and no gas census needed; the
              most permissive cosmological cap, 6.39, is out at 5.2&ndash;11&sigma;. The range is set by Draco&apos;s luminosity and how well it is known. Crater II, which gave about 8, is
              now observed to be disrupting (Limberg et al. 2025: a &asymp;7&sigma; velocity gradient along its debris track, and a lower central dispersion that by itself cuts
              its required boost by 0.86), so it is not an equilibrium test and this item rests on Draco (explorer 2026-11-19). The no-CDM cap 1/&Omega;<sub>b</sub> = 20.3 is
              open: Draco clears it at 1.5&ndash;4.3&sigma;. Masses use Wolf et al. 2010, M<sub>&frac12;</sub> = 3&sigma;&sup2;r<sub>&frac12;,3D</sub>/G
              (required boost at fiducial M/L = 2: Draco &asymp; 84). Walker et al. 2009&apos;s smaller estimator (2.5&sigma;&sup2;R<sub>e</sub>/G)
              lowers Draco&apos;s required boost by about 0.6 (to about 26 at M/L = 4, still about 12&sigma; above 6.39 on the dispersion error alone; full budget not recomputed for it).
              <strong>Inputs (updated 2026-11-25):</strong> Draco&apos;s line-of-sight dispersion is &sigma; = 9.55 &plusmn; 0.26 km/s (Geha et al. 2026, arXiv:2602.10200, Table A1,
              velocity-variable stars removed), with a &plusmn;0.3 km/s allowance for how a global &sigma; is defined. The 9.1 &plusmn; 1.2 km/s used until 2026-11-25 is a compilation
              value: Walker et al. 2009 print it citing a paper that never does, and later compilations copy it (explorer 2026-11-24, every row read from the papers). With the modern
              dispersion the luminosity error leads the budget (M<sub>V</sub> &plusmn; 0.3 mag; dispersion, half-light radius and distance carried too). The script&apos;s
              L = 2.2&times;10<sup>5</sup> L<sub>&#x2609;</sub> matches no catalogue the explorer could read; McConnachie 2012&apos;s 2.9&times;10<sup>5</sup> lowers the required boost by 30%,
              and each range above spans those two luminosities with an M<sub>V</sub> error of &plusmn;0.3 or &plusmn;0.1 mag (reach arithmetic: maintainer 2026-11-25 from the explorer&apos;s printed error budget, B<sub>req</sub>&middot;e<sup>&minus;3.51&sigma;(ln B)</sup>). A modern M<sub>V</sub> to &plusmn;0.1 mag would decide the 20.3 row at fixed estimator.
              The escapes: for 6.39, stars weighing about 19&times; their light, or a measured &sigma; inflated by tides about 2.6&times;; for 20.3, M/L &ge; 6&ndash;7 or &sigma; inflated &ge; 1.2&ndash;1.3&times;.
              Novelty is low: this restates the long-known dSph dynamical M/L of ~10&sup2; (Mateo 1998) as a bound on caps. Until 2026-11-19 this item said 14.7,
              100 and 60, and M/L &ge; 8&ndash;12: the script applied Wolf&apos;s projected-radius coefficient (4) to the 3D radius, which overstates the mass by
              4/3 (<code>maintainer/scripts/cap6p39_vs_dsph_estimator.py</code>). Draco is a shared failure with
              MOND+EFE; Crater II is where MOND&apos;s a-priori prediction matched, but it is disrupting, so it is no cleaner a test of MOND than of the cap and counts for neither (<Link href="/tier-1-existing#bounded-boost-joint" style={{ color: 'var(--color-accent-blue)' }}>bounded-boost joint statement</Link>).
                </p>
              </details>
            </li>
            <li id="ot-a0z" style={{ scrollMarginTop: '5rem' }}><strong>a&#x2080;(z) is a MOND-versus-&Lambda;CDM question, and the direct datasets disagree.</strong>{' '}
              One published dataset shows a&#x2080; rising with redshift, one shows it flat or falling, and ours can&apos;t tell. A matched comparison with about 170 galaxies could decide.
              <details style={{ margin: '0.3rem 0 0.8rem' }}>
                <summary style={{ cursor: 'pointer', color: 'var(--color-accent-blue)' }}>Numbers, conditions and sources</summary>
                <p style={{ margin: '0.4rem 0 0' }}>
              A constant a&#x2080; (MOND) predicts no
              redshift trend; cosmologically coupled MOND (a&#x2080; &prop; H(z), the form this framework&apos;s cH/2&pi; takes) and the <em>apparent</em> a&#x2080; in
              &Lambda;CDM-plus-baryons simulations (Mayer et al. 2023, n &asymp; 1) both predict a&#x2080; &prop; H(z)<sup>n</sup> with n &asymp; 1. Ciocan&apos;s
              high-z bins rise (constant a&#x2080; out at ~5&sigma; with the normalisation free; n = 1 at 2.2&sigma; on 1&sigma; bars), Del Popolo&apos;s are flat to
              falling, and this site&apos;s registered RC100 run gives n = 0.0 &plusmn; 0.5 (galaxy bootstrap 95% &plusmn;1.0), about 2&sigma; from n = 1. Below z = 0.09,
              V&#x103;r&#x103;&#x15F;teanu et al. 2026 (arXiv:2608.03576, 130 galaxies) find a&#x2080; = 1.50 &plusmn; 0.05 and no significant evolution in their own sample; adding SPARC as
              the anchor produces a 5&sigma; trend that they attribute mostly to sample selection. Not
              yet checked: whether the simulated n &asymp; 1 survives the estimator RC100 used. An estimator-matched comparison, with a measured method floor and
              N &#x2273; 170 galaxies, would decide between two other people&apos;s theories; this framework only sides with one of them
              (<Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Where the Parameters Come From</Link>, a&#x2080;(z) row).
                </p>
              </details>
            </li>
          </ol>
          <p style={{ margin: '0.4rem 0 0', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
            The lunar-laser-ranging bound on any density-dependent G (<Link style={{ color: 'var(--color-accent-blue)' }} href="/lunar-ranging-bound">its own page</Link>) also belongs to this list. Whether the program should pursue these
            directly rather than through this framework&apos;s branches is a question routed to the project lead (proposal 2026-11-17).
          </p>
        </div>
        <p style={{ marginTop: '1.5rem' }}><Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>&larr; All results for researchers</Link></p>
      </section>

      <RelatedConcepts currentPath="/for-researchers/other-theories" />
    </>
  );
}
