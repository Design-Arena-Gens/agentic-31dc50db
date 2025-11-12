'use client';

import { FormEvent, useMemo, useState } from 'react';
import styles from './page.module.css';

type ToneOption = 'Empowering' | 'Urgent' | 'Inspirational' | 'Calm Authority' | 'Challenger';
type EditStyle = 'Documentary' | 'Fast-Paced' | 'Cinematic' | 'Vlog' | 'Newsroom';

type ScriptInput = {
  channelName: string;
  topic: string;
  awarenessGoal: string;
  targetAudience: string;
  keyPoints: string;
  callToAction: string;
  tone: ToneOption;
  editingStyle: EditStyle;
};

type ScriptBlock = {
  title: string;
  duration: string;
  content: string;
};

type EditingBeat = {
  time: string;
  cue: string;
  direction: string;
};

type PlanResult = {
  script: ScriptBlock[];
  editingBeats: EditingBeat[];
  proTips: string[];
};

const defaultInput: ScriptInput = {
  channelName: 'Impact Lens',
  topic: 'Digital minimalism',
  awarenessGoal: 'Help viewers recognise how compulsive scrolling drains focus and offer a practical reset',
  targetAudience: 'Young professionals who feel burned out by social media',
  keyPoints: `Micro hits of dopamine trick our brain into confusing novelty with progress
The average person loses 3+ hours a day to unconscious scrolling
Simple habit swaps rewire our reward system
Small boundaries compound into a meaningful life upgrade`,
  callToAction: 'Download our free 7-day focus reboot kit and share your first win in the comments.',
  tone: 'Empowering',
  editingStyle: 'Cinematic'
};

const toneDescriptors: Record<ToneOption, string> = {
  Empowering: 'supportive yet charged with forward momentum',
  Urgent: 'compressed pacing with heightened stakes',
  Inspirational: 'story-driven storytelling with evocative language',
  'Calm Authority': 'measured and data-forward with confident delivery',
  Challenger: 'bold, provocative voice that questions the status quo'
};

const editingAngles: Record<EditStyle, string> = {
  Documentary: 'layer motion graphics with vérité-style b-roll, ambient sound beds, and lower-third captions',
  'Fast-Paced': 'lean on kinetic typography, smash cuts, rhythmic zooms, and glitch transitions synced to beats',
  Cinematic: 'mix slow-motion hero shots, dramatic lighting, lens flares, and sweeping sound design',
  Vlog: 'keep handheld movement, fourth-wall glances, and on-screen annotations that feel personal',
  Newsroom: 'alternate between presenter a-roll, on-screen data cards, and polished over-the-shoulder graphics'
};

const targetDurationSeconds = 330;

const formatTime = (totalSeconds: number) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

const splitPoints = (raw: string) =>
  raw
    .split(/\n|,/)
    .map((item) => item.replace(/^[\s-•\d.]+/, '').trim())
    .filter(Boolean);

const createPlan = (input: ScriptInput): PlanResult => {
  const points = splitPoints(input.keyPoints);
  const filledPoints = points.length > 0 ? points : ['Why this issue matters right now', 'Where we see the hidden cost every day', 'What a better future looks like when we take action'];

  const script: ScriptBlock[] = [];
  const editingBeats: EditingBeat[] = [];

  let currentSeconds = 0;

  const pushBlock = (title: string, seconds: number, content: string, direction: string) => {
    const start = currentSeconds;
    const end = currentSeconds + seconds;
    const range = `${formatTime(start)} – ${formatTime(end)}`;
    script.push({ title, duration: range, content });
    editingBeats.push({ time: formatTime(start), cue: title, direction });
    currentSeconds = end;
  };

  pushBlock(
    'Cold Open Hook',
    24,
    `Quick punch in. "${input.topic}" is quietly reshaping the lives of ${input.targetAudience}. Today on ${input.channelName}, we're exposing the hidden pattern that most people miss.`,
    `Start with a bold stat or visual metaphor that dramatizes the stakes around ${input.topic}. Layer in a subtle whoosh and rhythmic hit to lock attention immediately.`
  );

  pushBlock(
    'Scene Setting',
    56,
    `I’m ${input.channelName ? `from ${input.channelName}` : 'your host'}, and this isn’t a doom scroll. It’s a reset. ${input.awarenessGoal}. You’ll walk away with a plan that feels actionable today.`,
    'Cut between host a-roll and rapid-fire b-roll that illustrates the everyday tension your audience feels. Keep text overlays tight and legible.'
  );

  pushBlock(
    'Why It Matters Now',
    48,
    `Here’s the reality: the tiniest interactions we ignore compound into a tidal wave. In the next five minutes we’ll reframe how you see ${input.topic}, expose the cost of staying numb, and spark momentum.`,
    'Use a wide-to-close push on the host while animating a simple timeline on screen. Reinforce stakes with a heartbeat-esque riser under the music bed.'
  );

  const baseAllocated = 24 + 56 + 48 + 52 + 42;
  const remainingSeconds = Math.max(targetDurationSeconds - baseAllocated, 150);
  const secondsPerPoint = Math.max(Math.round(remainingSeconds / filledPoints.length), 35);

  filledPoints.forEach((point, index) => {
    const chapterTitle = `Chapter ${index + 1}: ${point.charAt(0).toUpperCase()}${point.slice(1)}`;
    const narrative = [
      `Story beat:`,
      `• Paint a vivid micro-story from your audience’s daily life that reveals "${point}".`,
      `• Bridge to the emotional cost and the data point that validates it.`,
      `• Show what flips when we apply a mindful shift inspired by ${input.topic}.`,
      `Language stays ${toneDescriptors[input.tone]}.`
    ].join('\n');

    const direction =
      index === 0
        ? `Intercut between macro drone shots and intimate close-ups. Drop in kinetic captions that pulse with each keyword from "${point}".`
        : `Stack b-roll that contrasts the "before" and "after" worlds for "${point}". Let the soundtrack swell, then breathe to spotlight voiceover.`;

    pushBlock(chapterTitle, secondsPerPoint, narrative, direction);
  });

  pushBlock(
    'Action Montage',
    52,
    `Rapid-fire toolkit: Summarize the three smallest moves viewers can try tonight. Tie each to a sensory cue, a schedule anchor, and the mindset shift that keeps it sticky.`,
    `Build a three-column split screen: host, supporting b-roll, minimal text steps. Sync cuts to the downbeat. Lean into ${editingAngles[input.editingStyle]}.`
  );

  pushBlock(
    'Closer & CTA',
    42,
    `${input.callToAction} This is how we scale the awareness into results. You’re not just watching— you’re building proof that change is possible.`,
    'Pull back to a wide hero shot. Add soft lens flare, drop music to 20%, and leave two seconds of breathable silence before the end card.'
  );

  const proTips: string[] = [
    `Record a-roll in two framings to give yourself options for punch-in emphasis during the ${input.topic} breakdown.`,
    `Capture b-roll that embodies each chapter: environment, hands-in-action, and a symbolic macro shot to cover jump cuts.`,
    `Color grade with a cool-to-warm shift; start cooler during pain points and warm up as solutions appear.`,
    `Mirror comments or stats from your community to reinforce that this video is bespoke for ${input.targetAudience}.`
  ];

  return { script, editingBeats, proTips };
};

export default function Page() {
  const [form, setForm] = useState<ScriptInput>(defaultInput);
  const [plan, setPlan] = useState<PlanResult | null>(createPlan(defaultInput));
  const [copyState, setCopyState] = useState<'idle' | 'copied'>('idle');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPlan(createPlan(form));
    setCopyState('idle');
  };

  const scriptForClipboard = useMemo(() => {
    if (!plan) return '';
    const scriptBlocks = plan.script
      .map((block) => `${block.title} (${block.duration})\n${block.content}`)
      .join('\n\n');
    const editingSection = plan.editingBeats
      .map((beat) => `[${beat.time}] ${beat.cue} → ${beat.direction}`)
      .join('\n');
    const tips = plan.proTips.map((tip, index) => `${index + 1}. ${tip}`).join('\n');

    return `YOUTUBE AWARENESS SCRIPT\n\n${scriptBlocks}\n\nEDITING TIMELINE\n${editingSection}\n\nPRO TIPS\n${tips}`;
  }, [plan]);

  const handleCopy = async () => {
    if (!scriptForClipboard) return;
    try {
      await navigator.clipboard.writeText(scriptForClipboard);
      setCopyState('copied');
      setTimeout(() => setCopyState('idle'), 2500);
    } catch (error) {
      console.error('Failed to copy script', error);
    }
  };

  return (
    <main className={styles.page}>
      <div className={styles.grid}>
        <section className={styles.header}>
          <span className={styles.badge}>Channel-Ready Agent</span>
          <h1 className={styles.title}>Awareness Video Architect</h1>
          <p className={styles.subtitle}>
            Drop in your channel context and instantly pull a 5-6 minute script, edit timeline, and pro tips tuned for awareness-driven storytelling.
          </p>
        </section>

        <section className={styles.content}>
          <div className={styles.card}>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.group}>
                <label className={styles.label} htmlFor="channelName">
                  Channel Identity
                </label>
                <input
                  id="channelName"
                  className={styles.input}
                  placeholder="Your channel or creator name"
                  value={form.channelName}
                  onChange={(event) => setForm((prev) => ({ ...prev, channelName: event.target.value }))}
                />
              </div>

              <div className={styles.group}>
                <label className={styles.label} htmlFor="topic">
                  Video Topic
                </label>
                <input
                  id="topic"
                  className={styles.input}
                  placeholder="The awareness theme you want to spotlight"
                  value={form.topic}
                  onChange={(event) => setForm((prev) => ({ ...prev, topic: event.target.value }))}
                  required
                />
              </div>

              <div className={styles.group}>
                <label className={styles.label} htmlFor="awarenessGoal">
                  Awareness Goal
                </label>
                <textarea
                  id="awarenessGoal"
                  className={styles.textarea}
                  placeholder="What shift in understanding do you want viewers to take away?"
                  value={form.awarenessGoal}
                  onChange={(event) => setForm((prev) => ({ ...prev, awarenessGoal: event.target.value }))}
                  required
                />
              </div>

              <div className={styles.group}>
                <label className={styles.label} htmlFor="targetAudience">
                  Primary Audience
                </label>
                <input
                  id="targetAudience"
                  className={styles.input}
                  placeholder="Who are you speaking to?"
                  value={form.targetAudience}
                  onChange={(event) => setForm((prev) => ({ ...prev, targetAudience: event.target.value }))}
                />
              </div>

              <div className={styles.group}>
                <label className={styles.label} htmlFor="tone">
                  Narrative Tone
                </label>
                <select
                  id="tone"
                  className={`${styles.input} ${styles.select}`}
                  value={form.tone}
                  onChange={(event) => setForm((prev) => ({ ...prev, tone: event.target.value as ToneOption }))}
                >
                  <option value="Empowering">Empowering</option>
                  <option value="Urgent">Urgent</option>
                  <option value="Inspirational">Inspirational</option>
                  <option value="Calm Authority">Calm Authority</option>
                  <option value="Challenger">Challenger</option>
                </select>
                <span className={styles.helper}>{toneDescriptors[form.tone]}</span>
              </div>

              <div className={styles.group}>
                <label className={styles.label} htmlFor="editingStyle">
                  Editing Direction
                </label>
                <select
                  id="editingStyle"
                  className={`${styles.input} ${styles.select}`}
                  value={form.editingStyle}
                  onChange={(event) => setForm((prev) => ({ ...prev, editingStyle: event.target.value as EditStyle }))}
                >
                  <option value="Cinematic">Cinematic</option>
                  <option value="Documentary">Documentary</option>
                  <option value="Fast-Paced">Fast-Paced</option>
                  <option value="Vlog">Vlog</option>
                  <option value="Newsroom">Newsroom</option>
                </select>
                <span className={styles.helper}>{editingAngles[form.editingStyle]}</span>
              </div>

              <div className={styles.group}>
                <label className={styles.label} htmlFor="keyPoints">
                  Anchor Points
                </label>
                <textarea
                  id="keyPoints"
                  className={styles.textarea}
                  placeholder="List the mind-shifting beats you want to cover"
                  value={form.keyPoints}
                  onChange={(event) => setForm((prev) => ({ ...prev, keyPoints: event.target.value }))}
                  required
                />
                <span className={styles.helper}>Separate each idea with a new line or comma.</span>
              </div>

              <div className={styles.group}>
                <label className={styles.label} htmlFor="callToAction">
                  Call to Action
                </label>
                <textarea
                  id="callToAction"
                  className={styles.textarea}
                  placeholder="What do you want viewers to do right after watching?"
                  value={form.callToAction}
                  onChange={(event) => setForm((prev) => ({ ...prev, callToAction: event.target.value }))}
                  required
                />
              </div>

              <div className={styles.actions}>
                <button type="button" className={`${styles.button} ${styles.buttonSecondary}`} onClick={handleCopy} disabled={!plan}>
                  {copyState === 'copied' ? 'Copied!' : 'Copy Script & Timeline'}
                </button>
                <button type="submit" className={`${styles.button} ${styles.buttonPrimary}`}>
                  Generate Playbook
                </button>
              </div>
            </form>
          </div>

          <div className={styles.card}>
            {plan ? (
              <div className={styles.sections}>
                <div>
                  <h2 className={styles.sectionTitle}>Narrative Script</h2>
                  <div className={styles.sections}>
                    {plan.script.map((block) => (
                      <div key={block.title} className={styles.scriptBlock}>
                        <h3>{block.title}</h3>
                        <span className={styles.duration}>{block.duration}</span>
                        <p className={styles.scriptContent}>{block.content}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className={styles.sectionTitle}>Editing Timeline</h2>
                  <div className={styles.editingList}>
                    {plan.editingBeats.map((beat) => (
                      <div key={beat.cue} className={styles.editingItem}>
                        <strong>[{beat.time}] {beat.cue}</strong>
                        <div>{beat.direction}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className={styles.sectionTitle}>Pro Tips</h2>
                  <div className={styles.tips}>
                    {plan.proTips.map((tip, index) => (
                      <div key={index} className={styles.tipItem}>
                        {tip}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <p className={styles.emptyState}>Your tailored script and edit plan will appear here.</p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
