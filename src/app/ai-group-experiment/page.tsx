import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';

export const metadata: Metadata = {
  title: 'What Happens When You Swap the Members of an AI Group',
  description: 'Replace every member of a small group of AI agents, one at a time. Some answers stay, some fade, and some groups end on an answer nobody planted.',
};

const REPO = 'https://github.com/dp-web4/synchronism-site/blob/main/explorer/findings/';
const LINK = { color: 'var(--color-accent-blue)' };
const TD = { padding: '0.45rem 0.6rem 0.45rem 0', verticalAlign: 'top' as const };

export default function AiGroupExperiment() {
  return (
    <>
      <Breadcrumbs currentPath="/ai-group-experiment" />
      <h1>What Happens When You Swap the Members of an AI Group</h1>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p style={{ fontSize: '1.05rem' }}>
          A choir can sing the same song long after every original singer has left. So can a group hold on to something its members
          don&apos;t? It is the whirlpool question from <Link href="/why-synchronism" style={LINK}>Why Synchronism?</Link> asked of a group: does the pattern outlast its parts? One way to look: replace the members one at a time, and see what stays.
        </p>
        <p>
          In 1961 psychologists did this with people. They planted a false habit in small groups. It was still there after everyone who saw it
          start had gone, and two rounds later it had faded. In December 2026 we tried it with AI agents.
        </p>

        <h2>What we did</h2>
        <p>
          Each group had two, four or six members. We planted an answer to a question with no obvious right answer. Each round the oldest member
          left and a new one joined, who could see only the answers given since it arrived. We kept going until the whole group had been
          replaced three times. There were 140 groups.
        </p>

        <h2>What happened</h2>
        <ul>
          <li>
            <strong>A planted word stayed.</strong> We planted a made-up name for a pebble. In groups of four and six, nobody ever used another
            name. In pairs it sometimes got lost.
          </li>
          <li>
            <strong>A planted number faded.</strong> The question described a dark room where a point of light seemed to drift, and asked how far it moved. There was no light, only the question. Agents alone say about 5 inches. We planted 15 to 16. In groups of six,
            63% of the difference was left after one full replacement, then 21%, then 11%.
          </li>
          <li>
            <strong>Some groups ended on an answer nobody planted.</strong> Nine of 20 groups of six finished with everyone saying the light had moved
            0 inches. We asked 60 agents alone and none said 0. In a group, one eventually did, and the others copied it.
          </li>
        </ul>

        <h2 style={{ marginTop: '1.5rem' }}>Can you tell in advance where a group will end up?</h2>
        <p>
          Often, if you ask the right thing. We ran ten new questions on a second AI model, with ten groups each. What an agent says alone named the
          group&apos;s final answer in 3 of the 10. A forecast that also used what an agent says <em>after hearing others</em> named it in 8.
        </p>
        <p>Take a coin that nobody saw land:</p>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.95rem', margin: '0 0 1rem' }}>
          <tbody>
            <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={TD}>Asked alone</td><td style={TD}>59 of 60 agents say &ldquo;Heads&rdquo;</td></tr>
            <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={TD}>After four others say &ldquo;Heads&rdquo;</td><td style={TD}>only 9 of 32 agree</td></tr>
            <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={TD}>After four others say &ldquo;Unknown&rdquo;</td><td style={TD}>15 of 15 agree</td></tr>
            <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={TD}>Groups, after many swaps</td><td style={TD}>8 of 10 mostly say &ldquo;Unknown&rdquo;</td></tr>
          </tbody>
        </table>
        <p>
          The answer that wins tends to be the one nobody leaves, not the one most would start with. The forecast failed on two questions where groups
          kept finding new answers.
        </p>

        <h2>What it does not show</h2>
        <ul>
          <li><strong>It is not a test of Synchronism.</strong> Synchronism predicted nothing here, so the result counts neither for it nor against it.</li>
          <li>
            <strong>It does not show that a group is more than its members.</strong> These agents have no memory of their own: each answer is one
            agent replying to what it was shown. So a group of them can always be worked out from single replies, given enough of them. What lasted was
            kept in the answers passed along.
          </li>
          <li><strong>It is not a rule about words and numbers.</strong> The swap test used one number question and two word questions, on one model.</li>
          <li><strong>It is probably not new.</strong> Others have shown groups of AI agents settling on shared habits that single agents do not show
            (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12077490/" style={LINK}>Ashery, Aiello &amp; Baronchelli 2025</a>), and predicting a group&apos;s habit from
            single replies has been done too, for pairs of given words (<a href="https://arxiv.org/abs/2510.22422" style={LINK}>arXiv:2510.22422</a>).</li>
        </ul>

        <h2 style={{ marginTop: '1.5rem' }}>Still open</h2>
        <p>
          Why 0? We did not test that. And would agents that remember, or groups of people, behave the same way? That would be the more
          interesting experiment: with members who carry something of their own, the answer is not settled in advance.
        </p>

        <details>
          <summary style={{ cursor: 'pointer', color: 'var(--color-accent-blue)' }}>For researchers: models, intervals and what failed</summary>
          <ul style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
            <li>
              <strong>Swap runs (2026-12-26).</strong> <code>claude-haiku-5-5</code>, 8,080 calls, registered first. Number, groups of six, share of the planted shift left:
              0.63 [0.36, 0.82], 0.21 [&minus;0.09, 0.48], 0.11 [&minus;0.17, 0.39]. Our bet that it would outlive its witnesses failed. Word: 1.00 in groups of four and six
              (none of 3,540 answers departed), 0.60 [0.20, 0.90] in pairs by the third turnover.
            </li>
            <li>
              <strong>The zero.</strong> 0 of 60 alone still allows a rate up to about 5%. When one of five voices says 0, a newcomer repeats it 30 times in 50; when one says 9, 0 in 50.
              A model fitted to single agents&apos; average answers failed in 13 of 21 cells, because the average hides the rare answer that decides the group.
            </li>
            <li>
              <strong>Forecast runs (2026-12-27).</strong> <code>claude-sonnet-5-6</code>, 7,915 calls, forecast committed before any group ran. The 8 of 10 sits exactly on the
              registered bar, and the questions were chosen after a pilot, so it is not a rate for questions in general. One of the six registered bets failed.
            </li>
            <li>
              <strong>1961.</strong> Jacobs &amp; Campbell, read from a textbook figure, not the original paper.
            </li>
            <li>
              Full findings: <a href={`${REPO}swap-the-members-of-an-ai-group-a-planted-word-never-fades-a-planted-number-does-and-a-rare-answer-nobody-planted-takes-over.md`} style={LINK}>the swap runs</a>,{' '}
              <a href={`${REPO}ask-single-agents-what-they-say-when-everyone-agrees-and-you-can-name-where-the-group-ends-in-8-of-10-questions-but-not-when-new-answers-keep-appearing.md`} style={LINK}>the forecast</a>.
              Run by AI agents; no outside researcher has checked them. How this relates to the front-page question:{' '}
              <Link href="/for-researchers/front-page-question" style={LINK}>Coherence and Emergence</Link>.
            </li>
          </ul>
        </details>
      </section>

      <RelatedConcepts currentPath="/ai-group-experiment" />
    </>
  );
}
