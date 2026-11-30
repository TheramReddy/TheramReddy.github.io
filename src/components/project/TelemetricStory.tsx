import type { ReactNode } from 'react'
import { pad2 } from '@/lib/utils'
import { ChapterBlock, Frame, type Chapter } from './ScobinStory'
import {
  ArtBridge, ArtDigging, ArtEmptyCorner, ArtFixOnce, ArtFormOrConversation, ArtFourJobs, ArtFourStages, ArtIceberg,
  ArtInsideWalls, ArtLoop, ArtStairsRamp, ArtStartingPoint, ArtTrustLayers, ArtWall,
} from './TelemetricArt'
// the fonts of the designs, for the illustrations only; the page text keeps the site's own
import '@fontsource-variable/stack-sans-text'
import '@fontsource-variable/geist-mono'
import './telemetric.css'

/** Every screen is a 1440 × 900 Figma frame exported at 2x. `cap` is the frame's name in the file. */
const SCREENS = {
  'privacy-proof': ['privacy, proof', 'Privacy proof page showing 0 outside AI calls in 30 days, outbound connections with outside AI switched off, hidden data types like card numbers, and retention periods.'],
  'setup-hardware-scan': ['setup, hardware scan', 'Setup step 3 of 7, Scan hardware: 60 people at once, six checks from Processor to Network, a driver needing install, and Starter, Business and Advanced packs.'],
  home: ['home', 'Home with a “What do you need to do?” box, three Finance preset cards led by Invoice to ERP, a Carry on list and a Waiting for you list.'],
  'ask-answer': ['ask, answer', 'Ask thread on the Uline March invoice: five answer steps, one figure removed, an answer citing $351.80 of freight, two source PDFs and three follow-up actions.'],
  'ask-how-answered': ['ask, how this was answered', 'The same Ask answer with a “How this was answered” side panel listing Planner, Researcher, Reader, Analyst, Writer and Checker with timings and a Save as preset button.'],
  'learning-playbook': ['learning, playbook', 'Learning Playbook for Finance: pinned and recent notes such as “Anything over $10k goes to Lena”, with a “Picked up this week” panel offering Keep, Edit and Undo.'],
} as const

type Screen = keyof typeof SCREENS
const src = (name: Screen) => `/projects/telemetric/${name}.webp`

/** A product screen in its pixel window, the way the other case studies show a Figma frame. */
const Shot = ({ name }: { name: Screen }) => (
  <Frame cap={SCREENS[name][0]}>
    <img src={src(name)} width={2880} height={1800} loading="lazy" decoding="async" alt={SCREENS[name][1]} />
  </Frame>
)

/** One illustration on its drawing ground. */
const Tile = ({ children }: { children: ReactNode }) => <div className="tl-tile">{children}</div>

/** A drawing and the text it belongs to. `close` is the line the document ends the drawing with. */
type Part = { art: ReactNode; text: ReactNode[]; close?: string }
type Section = { id: string; title?: string; parts: Part[]; screen?: Screen }

/**
 * One section of the document. The left column carries the title with the drawing right under it, the right column
 * the text that drawing belongs to; a section's further drawings follow the same way, and its screen closes it.
 */
function SectionBlock({ s }: { s: Section }) {
  return (
    <section className="tl-section" id={s.id} aria-labelledby={s.title ? `${s.id}-h` : undefined} aria-label={s.title ? undefined : 'Introduction'}>
      {s.parts.map((part, i) => (
        <div className={`chapter tl-pair${i || !s.title ? ' tl-row' : ''}`} key={i}>
          <div className="chapter-copy tl-lead">
            {i === 0 && s.title && <h3 id={`${s.id}-h`}>{s.title}</h3>}
            <Tile>{part.art}</Tile>
          </div>
          <div className="chapter-text">
            {part.text.map((t, n) => <p key={n}>{t}</p>)}
            {part.close && <p className="chapter-decision">{part.close}</p>}
          </div>
        </div>
      ))}
      {s.screen && <Shot name={s.screen} />}
    </section>
  )
}

/*
 * The copy is the case study document, as written. Each section is one of its sections, and each drawing sits
 * under the title, beside the paragraphs it illustrates; `close` is the line the document ends that drawing with.
 */
const intro: Section = {
  id: 'tl-intro',
  parts: [
    { art: <ArtFourStages label="What Telemetric does, in four stages: ask anything, run presets, show its work, learn the company" />, text: ['The models themselves aren’t the hard part anymore. What I kept finding, as I read and sketched, were the moments where a person gets lost: the first screen, the empty box, the wait, the answer you can’t check, the tool that forgets what you told it yesterday. Each section below is one of those moments, and what I chose to design for it.', 'I design for three people throughout. Sam runs IT and is not an AI engineer. Lena leads Finance and wants her team’s processes done her team’s way. Omar could be anyone else in the building.'] },
    { art: <ArtEmptyCorner label="Where Telemetric sits, private against easy: self-hosted kits and enterprise platforms keep data inside but need specialists, public chatbots are easy but data leaves, and Telemetric sits in the corner that is both" />, text: ['Today a company can have private AI or easy AI, rarely both. Self-hosted kits keep data in but need engineers; public chatbots are easy but send data out.'] },
    { art: <ArtBridge label="The bridge: presets, steps, sources and notes span the gap between everyday work and private models, over an empty box, jargon and unchecked answers" />, text: ['The models themselves can run privately already. What’s missing is everything between them and an ordinary working day, and that gap is where most pilots fall. The rest of this case study is the bridge.'] },
  ],
}

const sections: Section[] = [
  {
    id: 'tl-privacy',
    title: 'Privacy should be something you can see.',
    parts: [
      { art: <ArtInsideWalls label="Your AI lives inside the house: documents, people and the server sit inside the company’s walls, and the line out to public AI is crossed out, with 0 calls out" />, text: ['People don’t skip the company’s tools because they don’t care about privacy. In one survey, 57% of employees at large US companies had put confidential data into public AI tools, and 68% did it from personal accounts. The public tool was simply easier, and privacy lived in a policy nobody reads.', <>So in Telemetric it lives on the screen. A small <em>On your servers</em> label sits in the corner of every page, and clicking it opens a plain answer: nothing left the building. It reassures without asking anyone to read anything.</>], close: 'The files, the people and the AI all sit inside the same walls. The only line to the outside is the one Telemetric never draws.' },
    ],
    screen: 'privacy-proof',
  },
  {
    id: 'tl-setup',
    title: 'Setup should feel like a conversation, not a form.',
    parts: [
      { art: <ArtFormOrConversation label="Setup as a form versus setup as a conversation: six empty technical fields such as model_id and quantization, beside three plain questions that arrive already answered" />, text: ['The tools that run AI privately today are built for technical people, and the enterprise platforms are sold as large projects. Sam, who runs IT for 200 people, sits between them. He can run a server, but every field asking him for a quantization level or a context length is something he has to go and look up.', 'So each step asks one plain question he can answer, and arrives with a sensible answer already filled in. Instead of a spec sheet, the hardware scan gives him a sentence about people, not parts. He reads it, agrees, and moves on.'] },
      { art: <ArtStairsRamp label="Stairs for specialists, a ramp for everyone: six steps from Drivers to Access on one side, and a ramp of three plain questions on the other, both reaching working AI" />, text: [], close: 'The destination is the same. One way asks Sam to climb through drivers, models and serving. The other asks him three things he already knows.' },
    ],
    screen: 'setup-hardware-scan',
  },
  {
    id: 'tl-start',
    title: 'Nobody needs an empty box. They need a starting point.',
    parts: [
      { art: <ArtStartingPoint label="An empty box versus a starting point built from references: three files, Q3 ledger, INV-4471 and March note, dropped into one request as part of the sentence" />, text: ['I assumed people needed help writing prompts. A 2026 study of 5,000 knowledge workers said otherwise: the real barrier was not knowing what to use AI for in their own job. A quarter had no work use case at all.', <>An empty box asks people to bring the idea, and the idea is exactly what’s missing. So Home leads with the work a team already does, saved as presets like <em>Invoice to ERP entry</em>. And the box accepts more than words. Omar can drop a ledger, an invoice or last month’s report straight into his request, where it becomes part of the sentence. He points at what he means instead of describing it.</>] },
      { art: <ArtWall label="Knowing what to ask is the wall: a wall between a person and the work itself, with a way under it that starts from what they already do" />, text: [], close: 'The wall isn’t skill. It’s knowing what to ask. Presets go underneath it, starting people from work they already recognise.' },
    ],
    screen: 'home',
  },
  {
    id: 'tl-jobs',
    title: 'Most questions are really several questions.',
    parts: [
      { art: <ArtIceberg label="Most of a question is under the surface: what Omar types is the tip, and the four jobs that happen are shown as steps below the waterline" />, text: [<><em>Why did supplier costs go up in Q3, and can you draft a note to the CFO?</em> sounds like one request. It’s four: find the invoices, read them, do the maths, write the note. When all of that happens out of sight, a wrong number has nowhere to be caught, and Omar has no way to know which part to doubt.</>] },
      { art: <ArtFourJobs label="One sentence broken into the four jobs inside it: find the invoices, read them, do the maths, write the note, ending in one answer with its checks and sources" />, text: ['So the wait shows the parts. As Telemetric works, each job inside Omar’s sentence becomes a short line that ticks off in plain words. By the time the answer arrives, he already knows what it’s made of.'] },
      { art: <ArtDigging label="From files to know-how: layers of files, facts, answers and how we work, searched on everyone’s behalf, with know-how brought to the surface" />, text: [], close: 'People ask from the outside, in plain words. Telemetric does the digging through files, facts and past answers, and brings back the part that matters: how this company actually works.' },
    ],
    screen: 'ask-answer',
  },
  {
    id: 'tl-layers',
    title: 'Show as much of the work as someone wants, and no more.',
    parts: [
      { art: <ArtTrustLayers label="Trust in layers: the answer first, then steps one click deeper, sources two clicks deeper and checks three clicks deeper" />, text: ['Surveys keep finding that people act on AI answers without checking them. In a business, that answer ends up in an invoice or an email under someone’s name. But showing everything at once doesn’t fix that. It just buries the answer people came for.', 'So the work comes in layers. The answer leads, in one sentence. One click shows the steps behind it, the next shows the sources with the exact line highlighted, and the last shows the checks it passed. Most people stop at the first layer. The ones who go deeper are usually the people the rest of the team trusts, and they’re the ones the tool needs to win over.'], close: 'The detail is always there, and never in the way.' },
    ],
    screen: 'ask-how-answered',
  },
  {
    id: 'tl-once',
    title: 'A correction should only be needed once.',
    parts: [
      { art: <ArtFixOnce label="A correction on Monday, remembered on Thursday: Lena’s fix is noted with Undo beside it, Thursday’s draft is already right, and the note lives in the playbook" />, text: ['MIT’s research on enterprise AI found that most pilots stall because the tools never learn how a company works. Every Monday, someone corrects the same thing again, and eventually they stop bothering.', <>So when Lena fixes a draft, a small line appears beneath it: <em>Noted: Finance wants anything over 5% explained first.</em> Undo sits right beside it. When Omar asks for a variance note on Thursday, the draft already does it, and nobody had to tell him. The notes collect in a playbook that reads like a notebook, not a settings page, where Lena can edit, pin or remove any of them. The hard part was tone: a note appears once, says little, and gets out of the way, so being remembered never feels like being watched.</>] },
      { art: <ArtLoop label="Every answer makes the next one better: ask, answer, check and fix in a loop around the playbook" />, text: [], close: 'Nobody steps out of their work to teach it. Asking, checking and fixing are the teaching, and the playbook sits quietly in the middle.' },
    ],
    screen: 'learning-playbook',
  },
]

const risks: Chapter = {
  id: 'tl-risks',
  title: 'Watch where it could go wrong',
  body: [
    'A few parts of this worry me more than others.',
    'Showing the work could turn into clutter. Steps, sources, checks and notes are each small, but together they could crowd out the answer people came for. I’ve kept each one folded until it’s wanted, and I’m still finding where the line sits between reassuring and tiresome.',
    'Remembering could feel like being watched. A note after every edit might read as surveillance rather than help. I want notes to feel like a colleague’s memory, which means appearing rarely, saying little, and always being easy to undo. It also asks Lena to read the playbook now and then, and I need to see whether she will.',
    'And presets could narrow people instead of freeing them. If Home always shows the same five tasks, Omar may never discover the sixth. I want suggestions to come from what people actually ask, not only from what a lead set up on day one.',
  ],
  wide: true,
}

/** The sections of the Figma file's Components page, exported as SVG: file name, the section's name, and its size in px. */
const KIT: [string, string, number, number][] = [
  ['model-guide', 'Model guide', 1240, 682],
  ['ask-box', 'Ask box', 1586, 694], ['ask-box-references', 'Ask box / References', 1482, 518], ['reference-chip', 'Reference chip', 626, 266],
  ['preset-card', 'Preset card', 1266, 420], ['quick-question', 'Quick question', 640, 419], ['approval-card', 'Approval card', 640, 479],
  ['answer-card', 'Answer card', 2602, 656], ['answer-step', 'Answer step', 610, 352], ['popovers-and-states', 'Popovers and states', 2153, 346],
  ['noted-line', 'Noted line', 802, 430], ['playbook-note', 'Playbook note', 842, 596], ['privacy-label', 'Privacy label', 718, 511],
  ['setup-question', 'Setup question', 1762, 391], ['task-row', 'Task row', 1170, 414], ['lesson-row', 'Lesson row', 1170, 390],
  ['source-row', 'Source row', 1170, 422], ['server-row', 'Server row', 1170, 354], ['field-row', 'Field row', 650, 458],
  ['connection-row', 'Connection row', 930, 302], ['data-rule-row', 'Data rule row', 930, 302], ['command-menu', 'Command menu', 720, 550],
  ['panels-and-menus', 'Panels and menus', 2654, 602], ['linear-patterns', 'Linear patterns', 2693, 621], ['controls', 'Controls', 1663, 656],
  ['primitives', 'Primitives', 1551, 232],
]

/** The components behind the screens, each set as drawn in the Figma file. The pictures load as they scroll into view. */
function Kit() {
  return (
    <section className="tl-kit" id="tl-components" aria-labelledby="tl-components-h">
      <h3 className="in-action-title" id="tl-components-h">Components</h3>
      <ul>
        {KIT.map(([file, name, w, h]) => (
          <li key={file}>
            <p>{name}</p>
            <div className="tl-kit-board" tabIndex={0} role="group" aria-label={`${name}, scrollable`}>
              <img src={`/projects/telemetric/components/${file}.svg`} width={w} height={h} loading="lazy" decoding="async" draggable={false} alt={`${name} component, as drawn in the Figma file`} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Each gap, the one signal watched for it, and the result that would mean it works. */
const signals = [
  ['Ease', 'Would people choose it over a public tool for work?', '4 of 5 say yes'],
  ['Setup', 'Time for an IT admin to reach a first answer, unaided', 'Under an hour'],
  ['Use cases', 'New users finishing a real task in their first session', '4 of 5, in under 5 minutes'],
  ['Trust', 'People opening a source before they export', '4 of 5'],
  ['Learning', 'Edits needed per task, week 1 against week 8', 'At least 30% fewer'],
]

const learned = [
  ['Most AI problems are starting problems.', 'People rarely fail at the answer. They fail at knowing what to ask, so the design work happens before the first word is typed.'],
  ['Pointing beats describing.', 'Letting people drop in the thing they mean did more than any amount of prompt guidance.'],
  ['Show the work in layers.', 'Trust comes from being able to look, not from being made to look.'],
  ['A tool that learns has to show what it learned.', 'If people can’t see and undo a change, they won’t let it happen.'],
]

const sources: { what: string; links: [string, string][] }[] = [
  { what: 'TELUS Digital survey on confidential data in public AI tools', links: [['TechMonitor', 'https://www.techmonitor.ai/?p=414858']] },
  { what: 'PagerDuty and Wakefield Research, 2026 Shadow AI Survey', links: [['PagerDuty', 'https://www.pagerduty.com/?p=100313']] },
  { what: 'Employees relying on AI answers without checking', links: [['Fast Company', 'https://www.fastcompany.com/91325181/ai-work-survey-research']] },
  { what: 'Self-hosted tool comparisons', links: [['WZ-IT', 'https://wz-it.com/en/blog/open-webui-vs-anythingllm-comparison/'], ['DEV Community', 'https://dev.to/jovan_chan_9500711396d4e6/anythingllm-vs-open-webui-vs-librechat-in-2026-which-self-hosted-ai-interface-should-you-use-24cl']] },
  { what: 'Cohere North', links: [['TechCrunch', 'https://techcrunch.com/2025/08/06/coheres-new-ai-agent-platform-north-promises-to-keep-enterprise-data-secure/']] },
  { what: 'AI use-case gap among 5,000 knowledge workers', links: [['Insurance Business', 'https://www.insurancebusinessmag.com/ca/news/technology/are-your-staff-any-good-at-ai-562776.aspx']] },
  { what: 'MIT NANDA, The GenAI Divide 2025', links: [['Computing', 'https://www.computing.co.uk/news/2025/ai/mit-report-95pc-corporate-generative-ai-pilots-fail?itc=refresh']] },
]

export function TelemetricStory() {
  return (
    <div className="story">
      <SectionBlock s={intro} />
      {sections.map((x) => <SectionBlock key={x.id} s={x} />)}
      <ChapterBlock c={risks} />

      <section className="chapter wide" id="tl-test" aria-labelledby="tl-test-h">
        <div className="chapter-copy">
          <h3 id="tl-test-h">Find out if it works</h3>
          <div className="chapter-text">
            <p>I’m testing the working build in three rounds: IT admins setting up a test server, leads building and reviewing presets, and people from different teams doing real tasks. With groups of five, I’ll report what I see as counts, like <em>4 of 5</em>, rather than percentages that small numbers can’t support.</p>
            <p>Each gap gets one signal I can watch:</p>
            <table className="tl-table">
              <thead>
                <tr><th scope="col">Gap</th><th scope="col">What I’ll watch</th><th scope="col">What would tell me it works</th></tr>
              </thead>
              <tbody>
                {signals.map(([gap, watch, works]) => (
                  <tr key={gap}><th scope="row">{gap}</th><td>{watch}</td><td>{works}</td></tr>
                ))}
              </tbody>
            </table>
            <p>The screens I prioritised follow the same order as this case study: the hardware scan and model packs for Sam, then Home, Ask and <em>How this was answered</em> for everyone, then running and reviewing a preset, and finally the Learning page where Lena can read, approve and undo what the agents picked up.</p>
            <p className="chapter-decision">If it works, the measure won’t be how much the AI did. It will be whether Omar stopped opening the public tool, because the private one was simply the better place to work.</p>
          </div>
        </div>
      </section>

      <Kit />

      <section className="approach" aria-labelledby="tl-learned-h">
        <h3 className="in-action-title" id="tl-learned-h">What I learned</h3>
        <div className="rulebook px-plate">
          <span className="id-slot" aria-hidden="true" />
          <ol>
            {learned.map(([lesson, why], i) => (
              <li key={lesson}>
                <span className="rb-num" aria-hidden="true">{pad2(i + 1)}</span>
                <div>
                  <h4>{lesson}</h4>
                  <p>{why}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="chapter wide" id="tl-sources" aria-labelledby="tl-sources-h">
        <div className="chapter-copy">
          <h3 id="tl-sources-h">Sources</h3>
          <ul className="tl-sources">
            {sources.map((s) => (
              <li key={s.what}>
                {s.what}:{' '}
                {s.links.map(([name, href], i) => (
                  <span key={href}>
                    {i > 0 && ' · '}
                    <a href={href} target="_blank" rel="noopener noreferrer">{name}<span className="sr-only"> (opens in a new tab)</span></a>
                  </span>
                ))}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
