import { useState, useEffect, type CSSProperties } from 'react'

// DATA

const PROJECTS = [
  {
    id: 1,
    tag: 'Robotics',
    title: 'Autonomous Health-Care Robot',
    excerpt:
      'Developed an autonomous healthcare telepresence robot designed to streamline remote patient management. Built on a dual-controller architecture (**Arduino Uno + ESP32**), the system integrates an **L298N-driven DC drivetrain** with an **ultrasonic and IR sensor array** for smart obstacle avoidance and navigation. Features a servo-stabilized **interactive telepresence interface** (onboard tablet) that allows physicians to conduct live, high-definition video consultations directly at the patient\'s bedside.',
    stack: ['C++', 'PID Control', 'UART', 'FreeRTOS'],
    date: 'Mar 2026',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=720&h=420&fit=crop&auto=format',
  },
  {
    id: 2,
    tag: 'Freelance',
    title: 'WhatsApp Automation Suite for SME Order Management',
    excerpt:
      'Multi-tenant automation layer via n8n and Twilio. Reduced manual response time by 87% across 14 active SME clients, processing 2,400+ daily messages without human intervention.',
    stack: ['n8n', 'Python', 'Twilio API', 'Webhooks', 'PostgreSQL'],
    date: 'Jan 2026',
    image: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=720&h=420&fit=crop&auto=format',
  },
  {
    id: 3,
    tag: 'ML / Vision',
    title: 'Real-Time Gesture Control Interface',
    excerpt:
      'MediaPipe hand-tracking pipeline mapped to OS-level controls. 94.3% recognition accuracy at 30fps on consumer hardware - no calibration, works in varied lighting.',
    stack: ['Python', 'MediaPipe', 'OpenCV', 'PyAutoGUI'],
    date: 'Nov 2025',
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=720&h=420&fit=crop&auto=format',
  },
  {
    id: 4,
    tag: 'Hardware',
    title: 'IoT Environmental Monitor - 4-Layer PCB',
    excerpt:
      'Full-stack PCB designed in KiCAD for ESP32 sensor node with BMP280, BME680, and LoRa module. 8-month field deployment across 6 remote agricultural sites.',
    stack: ['KiCAD', 'ESP32', 'LoRa', 'Embedded C', 'MQTT'],
    date: 'Sep 2025',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=720&h=420&fit=crop&auto=format',
  },
]

const LIFELOG = [
  {
    id: 1,
    title: 'Spiti Valley on Two Wheels',
    location: 'Himachal Pradesh',
    date: 'Apr 2026',
    tag: 'Travel',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=700&h=900&fit=crop&auto=format',
    tall: true,
  },
  {
    id: 2,
    title: 'Golden Temple at 5AM - Worth Every Minute',
    location: 'Amritsar, Punjab',
    date: 'Dec 2025',
    tag: 'Culture',
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=620&h=380&fit=crop&auto=format',
    tall: false,
  },
  {
    id: 3,
    title: '36 Hours, No Sleep, One Hackathon',
    location: 'LPU Campus, Phagwara',
    date: 'Feb 2026',
    tag: 'Campus Life',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=620&h=380&fit=crop&auto=format',
    tall: false,
  },
  {
    id: 4,
    title: 'The Road to Rohtang - First Snow',
    location: 'Manali, Himachal Pradesh',
    date: 'Oct 2025',
    tag: 'Travel',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&h=380&fit=crop&auto=format',
    tall: false,
  },
]

const BRAIN_DUMPS = [
  {
    id: 0,
    title: 'Why ECE students should learn n8n before Python',
    date: 'Jul 5, 2026',
    readTime: '4 min',
    excerpt: "Automation literacy is the new baseline skill. You don't need a Flask server to automate 80% of your workflow - and that's precisely the point.",
    content: [
      {
        type: 'p',
        text: "I'll say something that might ruffle a few feathers in the CS crowd: if you're an ECE student trying to break into automation or freelance work, you're better off spending your first 20 hours on n8n than on Python. I know. Let me explain before you close the tab.",
      },
      {
        type: 'h2',
        text: 'The problem with starting with Python',
      },
      {
        type: 'p',
        text: "Python is a phenomenal language. I use it every day. But when an ECE student first opens a tutorial and sees pip install, virtual environments, Flask boilerplate, JSON parsing, and HTTP headers all in the same hour - most of them don't quit because Python is hard. They quit because the distance between 'I want to automate this' and 'the thing actually works' feels impossibly long.",
      },
      {
        type: 'p',
        text: "n8n collapses that distance. You connect a webhook node to a WhatsApp node to a Google Sheets node - and something real happens in under 20 minutes. That feedback loop is priceless when you're just starting to build the mental model of how APIs, data, and triggers actually relate to each other.",
      },
      {
        type: 'h2',
        text: 'What n8n actually teaches you',
      },
      {
        type: 'p',
        text: "Here is what is sneaky about n8n: it is teaching you HTTP, JSON, authentication flows, error handling, and webhook architecture - just visually, and with instant feedback. By the time you come back to Python, you already understand what requests.post() is actually doing. You are not memorizing syntax blindly; you are mapping code to mental models you have already built.",
      },
      {
        type: 'p',
        text: "I built a full WhatsApp order management system for 14 SME clients using n8n before I ever wrote a single line of Python for automation. The clients didn't care about the language. They cared that it worked, at scale, without breaking.",
      },
      {
        type: 'h2',
        text: 'When Python takes over',
      },
      {
        type: 'p',
        text: "Once you hit the ceiling of what a no-code tool can do - custom ML inference, complex data transformations, hardware-in-the-loop automation - that is when Python makes total sense. And by then, you have the context to learn it properly. Learn n8n first. Python second. Your freelance bank account will thank you.",
      },
    ],
  },
  {
    id: 1,
    title: 'The quiet problem with building in public',
    date: 'Jun 28, 2026',
    readTime: '3 min',
    excerpt: 'Performance anxiety dressed as transparency. Real building is ugly, iterative, and mostly invisible.',
    content: [
      {
        type: 'p',
        text: "There is a version of building in public that I deeply respect: the honest, warts-and-all journal of someone figuring things out in real time. And then there is the version that has colonised LinkedIn and Twitter - the highlight reel with a vulnerability filter slapped on top.",
      },
      {
        type: 'h2',
        text: 'The performance trap',
      },
      {
        type: 'p',
        text: "When building in public becomes a content strategy before it becomes a genuine practice, something breaks. You start making product decisions based on what will make a good post. You ship half-baked features because the announcement is more exciting than the refinement. You avoid the boring weeks - and real building is mostly boring weeks - because there is nothing to post about.",
      },
      {
        type: 'p',
        text: "I caught myself doing this with one of my automation projects. I would spend 2 hours on a feature and 45 minutes crafting how to announce it. The ratio was wrong. The feature suffered.",
      },
      {
        type: 'h2',
        text: 'What real transparency looks like',
      },
      {
        type: 'p',
        text: "Real building is: three days debugging a webhook that returns 200 but doesn't actually trigger. It is deleting a week of work because you architected it wrong. It is a client call where you have to say 'I don't know yet, give me a day.' None of that makes a satisfying LinkedIn post. But that is where the actual skill lives.",
      },
      {
        type: 'p',
        text: "I am not saying don't share your work. Share it. But share it when it is ready to teach someone something - not when it is ready to impress someone. The audience you want to build is the one that values your thinking, not your output velocity.",
      },
      {
        type: 'h2',
        text: 'A simple test',
      },
      {
        type: 'p',
        text: "Before you post: are you sharing this because it is genuinely useful to someone, or because you haven't posted in a week and feel the anxiety? If it is the latter - sit with that for a minute. The work will be better for it.",
      },
    ],
  },
  {
    id: 2,
    title: 'LLMs as collaborative conscience, not creative crutch',
    date: 'Jun 14, 2026',
    readTime: '6 min',
    excerpt: 'Six months of daily AI use taught me the bottleneck was never generating ideas - it was knowing which ones actually mattered.',
    content: [
      {
        type: 'p',
        text: "Six months ago I made a commitment: I would use an LLM every single day across every domain of my work - coding, writing, circuit design reviews, client communication, decision-making. I wanted to understand not the tool's ceiling, but my own patterns of using it.",
      },
      {
        type: 'h2',
        text: 'What I expected vs. what happened',
      },
      {
        type: 'p',
        text: "I expected to become faster at generating outputs. I did. But the more interesting thing that happened is I became sharper at evaluating them. When you can generate 10 approaches to a problem in 3 minutes, the scarce resource is no longer ideation - it is judgment. Knowing which of the 10 approaches is worth pursuing, which cut against your actual constraints, which would make a senior engineer wince.",
      },
      {
        type: 'p',
        text: "That judgment doesn't come from the model. It comes from you. And ironically, using AI daily made me far more aware of my own gaps in judgment - because they became visible faster.",
      },
      {
        type: 'h2',
        text: 'The crutch pattern',
      },
      {
        type: 'p',
        text: "The people I see struggling with AI tools are the ones who treat every output as gospel. They accept the first response without questioning it. They paste generated code without reading it. They let the model's confident tone substitute for their own critical thinking. The model doesn't know your codebase, your client, your constraints, or your taste. You do.",
      },
      {
        type: 'h2',
        text: 'The collaborative conscience pattern',
      },
      {
        type: 'p',
        text: "The people getting the most out of these tools are using them as a second voice - one that surfaces blind spots, asks 'but what about X?', generates options they can evaluate against their own knowledge. It is closer to pair programming with a very well-read generalist than to outsourcing your thinking.",
      },
      {
        type: 'p',
        text: "My daily practice: I use AI to pressure-test decisions I have already made 80% of my way through. Not to make the decision - to challenge it. The distinction matters more than any prompt technique I have ever read about.",
      },
    ],
  },
  {
    id: 3,
    title: 'What competitive robotics taught me about shipping fast',
    date: 'May 30, 2026',
    readTime: '5 min',
    excerpt: 'A broken bot that competes teaches more than a perfect bot that never leaves the bench. On velocity, tolerance, and iteration.',
    content: [
      {
        type: 'p',
        text: "The first robot my team competed with had a motor controller that overheated under load, a sensor array that drifted in fluorescent lighting, and a Bluetooth module that dropped connection when another team's bot came within three metres. We placed 4th. The second robot - built with everything we learned from that disaster - placed 2nd.",
      },
      {
        type: 'h2',
        text: 'The feedback differential',
      },
      {
        type: 'p',
        text: "There is no simulation, no code review, no peer feedback session that delivers the quality of information you get from a real environment with real stakes. Our overheating motor controller taught us more about thermal management in 90 seconds of competition than three weeks of bench testing did. The environment is the teacher. You just have to be in it.",
      },
      {
        type: 'p',
        text: "This is something I have carried into every project since. Deploy to a real user early - even if it is rough. Not because polish doesn't matter (it does), but because the real user will show you things the spec never could.",
      },
      {
        type: 'h2',
        text: 'Velocity vs. speed',
      },
      {
        type: 'p',
        text: "Shipping fast doesn't mean shipping sloppy. It means having a ruthless prioritisation system: what is the smallest version of this thing that can generate real feedback? Everything else is inventory - work you have done that no one has validated yet. Inventory is risk.",
      },
      {
        type: 'p',
        text: "In the WhatsApp automation project, I shipped the basic order-capture flow to one client in week one before I had the invoice generation, the database schema, or the reporting dashboard. They used it for four days and surfaced three requirements I would never have thought to spec. That saved me probably two weeks of rework.",
      },
      {
        type: 'h2',
        text: 'Tolerance for embarrassment',
      },
      {
        type: 'p',
        text: "The thing no one talks about: shipping fast requires a specific kind of ego tolerance. You have to be okay with people seeing your work before it is impressive. The builders I admire most have this in spades. They would rather learn from a public stumble than maintain a private illusion of competence. That is the real skill.",
      },
    ],
  },
  {
    id: 4,
    title: 'On the virtue of boring, reliable automations',
    date: 'May 19, 2026',
    readTime: '3 min',
    excerpt: "Everyone wants AI agents. I want a cron job that has run flawlessly for 18 months without once waking me up at 3am.",
    content: [
      {
        type: 'p',
        text: "The automation world has a glamour problem. Everyone wants to build autonomous AI agents that self-heal, self-optimise, and handle edge cases you have not thought of yet. Meanwhile, the actual work - the work that makes clients renew contracts, the work that pays the bills - is a cron job that runs at 6am every day, exports a spreadsheet, and sends a Slack message. It has not failed once in 14 months.",
      },
      {
        type: 'h2',
        text: 'Boring is a feature',
      },
      {
        type: 'p',
        text: "When I talk to non-technical clients about what they actually want from automation, the answer is almost always a variant of 'I want to stop thinking about this thing.' Not: 'I want a sophisticated system that adapts to context.' Just: please, reliably, every time, without drama.",
      },
      {
        type: 'p',
        text: "Boring automations are reliable because they have fewer moving parts. Fewer moving parts means fewer failure modes. Fewer failure modes means fewer 3am alerts. If your automation requires active maintenance, it is not freeing up cognitive load - it is just relocating it.",
      },
      {
        type: 'h2',
        text: 'The operational cost nobody talks about',
      },
      {
        type: 'p',
        text: "Every fancy feature you add to an automation pipeline has an operational shadow: monitoring, alerting, debugging, and the mental overhead of knowing it might break in a way you have not anticipated. Sophisticated systems have sophisticated failure modes. Simple systems fail simply - and simple failures are easy to fix at a reasonable hour.",
      },
      {
        type: 'h2',
        text: 'My personal rule',
      },
      {
        type: 'p',
        text: "Before I add any non-trivial component to an automation - an LLM call, a complex conditional, a third-party service - I ask: what is the fallback if this breaks? If the answer is 'the whole thing stops working,' I either add a graceful fallback or simplify the design. The goal is not to build impressive systems. It is to build systems that quietly do their job while you do yours.",
      },
    ],
  },
]

const SKILLS: Record<string, string[]> = {
  Embedded: ['Embedded C/C++', 'STM32', 'Arduino', 'ESP32', 'RTOS', 'UART / SPI / I2C'],
  'AI / ML': ['Python', 'OpenCV', 'MediaPipe', 'TF Lite', 'LangChain', 'Prompt Engineering'],
  Automation: ['n8n', 'Zapier', 'Webhooks', 'REST APIs', 'Twilio', 'Notion API'],
  'Design & PCB': ['KiCAD', 'Altium', 'Figma', 'React', 'TypeScript', 'Tailwind CSS'],
}

// THEME

function useTheme(dark: boolean) {
  return {
    bg: dark ? '#080808' : '#F5F4EF',
    surface: dark ? '#111111' : '#FFFFFF',
    elevated: dark ? '#191919' : '#ECEAE3',
    fg: dark ? '#EDEDED' : '#0A0A0A',
    fgDim: dark ? '#888888' : '#555555',
    fgMuted: dark ? '#444444' : '#AAAAAA',
    accent: dark ? '#00FF87' : '#009955',
    accentBg: dark ? 'rgba(0,255,135,0.07)' : 'rgba(0,153,85,0.07)',
    accentBorder: dark ? 'rgba(0,255,135,0.18)' : 'rgba(0,153,85,0.18)',
    border: dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.08)',
    headerBg: dark ? 'rgba(8,8,8,0.92)' : 'rgba(245,244,239,0.93)',
  }
}

// HELPERS

const MONO: CSSProperties = { fontFamily: "'Geist Mono', monospace" }
const DISPLAY: CSSProperties = { fontFamily: "'Chakra Petch', sans-serif" }

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function SectionLabel({ number, label, t }: { number: string; label: string; t: ReturnType<typeof useTheme> }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '40px' }}>
      <span style={{ ...MONO, fontSize: '10px', letterSpacing: '0.25em', color: t.accent, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
        {number} &mdash; {label}
      </span>
      <div style={{ flex: 1, height: '1px', background: t.border }} />
    </div>
  )
}

function TagPill({ text, t }: { text: string; t: ReturnType<typeof useTheme> }) {
  return (
    <span style={{ ...MONO, fontSize: '9px', letterSpacing: '0.15em', textTransform: 'uppercase', color: t.accent, background: t.accentBg, border: `1px solid ${t.accentBorder}`, padding: '3px 8px', borderRadius: '2px' }}>
      {text}
    </span>
  )
}

function StackBadge({ text, t }: { text: string; t: ReturnType<typeof useTheme> }) {
  return (
    <span style={{ ...MONO, fontSize: '9px', letterSpacing: '0.08em', color: t.fgDim, background: t.elevated, border: `1px solid ${t.border}`, padding: '3px 8px', borderRadius: '2px' }}>
      {text}
    </span>
  )
}

// BLOG DETAIL PAGE

function BlogDetailPage({ post, t, onBack }: { post: (typeof BRAIN_DUMPS)[number]; t: ReturnType<typeof useTheme>; onBack: () => void }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return (
    <div style={{ background: t.bg, color: t.fg, fontFamily: "'DM Sans', sans-serif", minHeight: '100vh', transition: 'background 0.3s, color 0.3s' }}>
      {/* Top bar */}
      <div style={{ borderBottom: `1px solid ${t.border}`, padding: '0 24px', height: '52px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 50, backdropFilter: 'blur(14px)', background: t.headerBg }}>
        <button
          onClick={onBack}
          style={{ ...MONO, fontSize: '10px', letterSpacing: '0.18em', color: t.accent, textTransform: 'uppercase', background: 'transparent', border: `1px solid ${t.accentBorder}`, padding: '5px 14px', borderRadius: '2px', cursor: 'pointer' }}
        >
          &larr; Back
        </button>
        <span style={{ ...MONO, fontSize: '10px', letterSpacing: '0.18em', color: t.fgMuted, textTransform: 'uppercase' }}>
          Brain Dump
        </span>
        <span style={{ ...MONO, fontSize: '9px', color: t.fgMuted, letterSpacing: '0.1em' }}>
          {post.readTime} read
        </span>
      </div>

      {/* Article */}
      <article style={{ maxWidth: '720px', margin: '0 auto', padding: '64px 24px 100px' }}>
        {/* Meta */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px', flexWrap: 'wrap' }}>
          <span style={{ ...MONO, fontSize: '9px', color: t.accent, letterSpacing: '0.2em', textTransform: 'uppercase', background: t.accentBg, border: `1px solid ${t.accentBorder}`, padding: '3px 10px', borderRadius: '2px' }}>
            Brain Dump
          </span>
          <span style={{ ...MONO, fontSize: '9px', color: t.fgMuted, letterSpacing: '0.1em' }}>{post.date}</span>
          <span style={{ width: '3px', height: '3px', borderRadius: '50%', background: t.fgMuted, display: 'inline-block' }} />
          <span style={{ ...MONO, fontSize: '9px', color: t.fgMuted, letterSpacing: '0.1em' }}>{post.readTime} read</span>
        </div>

        {/* Title */}
        <h1 style={{ ...DISPLAY, fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 700, color: t.fg, lineHeight: 1.15, letterSpacing: '-0.01em', marginBottom: '40px' }}>
          {post.title}
        </h1>

        <div style={{ height: '1px', background: t.border, marginBottom: '40px' }} />

        {/* Content blocks */}
        <div>
          {post.content.map((block, i) => {
            if (block.type === 'h2') {
              return (
                <h2 key={i} style={{ ...DISPLAY, fontSize: '20px', fontWeight: 700, color: t.fg, marginTop: '44px', marginBottom: '16px', letterSpacing: '-0.01em' }}>
                  {block.text}
                </h2>
              )
            }
            return (
              <p key={i} style={{ fontSize: '16px', color: t.fgDim, lineHeight: 1.85, marginBottom: '22px' }}>
                {block.text}
              </p>
            )
          })}
        </div>

        {/* Footer */}
        <div style={{ marginTop: '64px', paddingTop: '28px', borderTop: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <button
            onClick={onBack}
            style={{ ...MONO, fontSize: '10px', letterSpacing: '0.18em', color: t.accent, textTransform: 'uppercase', background: 'transparent', border: `1px solid ${t.accentBorder}`, padding: '8px 18px', borderRadius: '2px', cursor: 'pointer' }}
          >
            &larr; Back to Blog
          </button>
          <a
            href="mailto:nareshramrajasimhan18@gmail.com"
            style={{ ...MONO, fontSize: '10px', letterSpacing: '0.18em', color: t.fgDim, textTransform: 'uppercase', textDecoration: 'none' }}
          >
            Got thoughts? Write me &rarr;
          </a>
        </div>
      </article>
    </div>
  )
}

// MAIN APP

export default function App() {
  const [isDark, setIsDark] = useState(true)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [activeBlog, setActiveBlog] = useState<number | null>(null)
  const t = useTheme(isDark)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    document.body.style.background = t.bg
  }, [isDark, t.bg])

  // Show blog detail page
  if (activeBlog !== null) {
    return (
      <BlogDetailPage
        post={BRAIN_DUMPS[activeBlog]}
        t={t}
        onBack={() => setActiveBlog(null)}
      />
    )
  }

  return (
    <div style={{ background: t.bg, color: t.fg, fontFamily: "'DM Sans', sans-serif", minHeight: '100vh', transition: 'background 0.3s, color 0.3s' }}>

      {/* HEADER */}
      <header style={{ borderBottom: `1px solid ${t.border}`, position: 'sticky', top: 0, zIndex: 50, backdropFilter: 'blur(14px)', background: t.headerBg }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '52px' }}>
          <a href="#" style={{ ...DISPLAY, fontSize: '14px', fontWeight: 700, letterSpacing: '0.08em', color: t.fg, textDecoration: 'none' }}>
            NARESH RAM
          </a>
          <nav style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
            {[
              { label: 'Work', target: 'work' },
              { label: 'Blog', target: 'blog' },
              { label: 'Lifestyle', target: 'lifestyle' },
              { label: 'Contact', target: 'contact' },
            ].map(({ label, target }) => (
              <button
                key={label}
                onClick={() => scrollTo(target)}
                style={{ ...MONO, fontSize: '10px', letterSpacing: '0.18em', color: t.fgDim, textTransform: 'uppercase', background: 'transparent', border: 'none', cursor: 'pointer', padding: 0 }}
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => setIsDark(!isDark)}
              style={{ ...MONO, fontSize: '10px', letterSpacing: '0.15em', color: t.fgDim, textTransform: 'uppercase', background: 'transparent', border: `1px solid ${t.border}`, padding: '5px 12px', borderRadius: '2px', cursor: 'pointer', transition: 'border-color 0.2s, color 0.2s' }}
            >
              {isDark ? 'Light' : 'Dark'}
            </button>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section style={{ borderBottom: `1px solid ${t.border}`, maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 0 }}>
          {/* Left: identity + data panel */}
          <div style={{ borderRight: `1px solid ${t.border}`, padding: '52px 40px 52px 0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '40px', minWidth: '300px', flex: '0 0 420px' }}>
            <div>
              <div style={{ ...MONO, fontSize: '10px', letterSpacing: '0.3em', color: t.accent, textTransform: 'uppercase', marginBottom: '20px' }}>
                Portfolio 2026
              </div>
              <h1 style={{ ...DISPLAY, fontSize: 'clamp(44px, 6vw, 72px)', fontWeight: 700, lineHeight: 0.92, letterSpacing: '-0.02em', color: t.fg, marginBottom: '16px' }}>
                NARESH<br />RAM
              </h1>
              <p style={{ fontSize: '14px', color: t.fgDim, lineHeight: 1.6, maxWidth: '320px' }}>
                Electronics &amp; AI engineer building at the intersection of{' '}
                <span style={{ color: t.accent }}>embedded systems</span>,{' '}
                <span style={{ color: t.accent }}>machine vision</span>, and{' '}
                <span style={{ color: t.accent }}>workflow automation</span>.
              </p>
            </div>

            {/* Data panel */}
            <div style={{ background: t.elevated, border: `1px solid ${t.border}`, borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ ...MONO, fontSize: '9px', letterSpacing: '0.22em', color: t.fgMuted, textTransform: 'uppercase', padding: '12px 16px', borderBottom: `1px solid ${t.border}`, background: t.surface }}>
                Quick Facts
              </div>
              {[
                ['Age', '21'],
                ['Degree', 'B.Tech ECE - AI & Automation'],
                ['University', 'Lovely Professional University'],
                ['Location', 'Phagwara, Punjab, India'],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '10px 16px', borderBottom: `1px solid ${t.border}`, gap: '16px' }}>
                  <span style={{ ...MONO, fontSize: '9px', color: t.fgMuted, textTransform: 'uppercase', letterSpacing: '0.12em', flexShrink: 0 }}>{k}</span>
                  <span style={{ fontSize: '12px', color: t.fgDim, textAlign: 'right', lineHeight: 1.4 }}>{v}</span>
                </div>
              ))}
              <div style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: t.accent, boxShadow: `0 0 10px ${t.accent}`, flexShrink: 0 }} />
                <span style={{ ...MONO, fontSize: '9px', color: t.accent, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                  Open to opportunities
                </span>
              </div>
            </div>
          </div>

          {/* Right: featured project */}
          <div style={{ position: 'relative', overflow: 'hidden', minHeight: '480px', flex: 1 }}>
            <img
              src="https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=960&h=640&fit=crop&auto=format"
              alt="AI gesture control interface featured project"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.3) 55%, transparent 100%)' }} />
            <div style={{ position: 'absolute', top: '20px', left: '24px' }}>
              <span style={{ ...MONO, fontSize: '9px', letterSpacing: '0.2em', color: t.accent, textTransform: 'uppercase', background: 'rgba(0,0,0,0.5)', padding: '4px 10px', borderRadius: '2px', border: `1px solid ${t.accentBorder}` }}>
                Featured
              </span>
            </div>
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '28px 28px 32px' }}>
              <h2 style={{ ...DISPLAY, fontSize: 'clamp(18px, 2.8vw, 30px)', fontWeight: 700, color: '#FFFFFF', marginBottom: '10px', lineHeight: 1.15 }}>
                Real-Time Gesture Control Interface for OS Navigation
              </h2>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6, marginBottom: '16px' }}>
                MediaPipe + OpenCV pipeline - 94.3% accuracy at 30fps on consumer hardware
              </p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {['Python', 'MediaPipe', 'OpenCV'].map((s) => (
                  <span key={s} style={{ ...MONO, fontSize: '9px', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.5)', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', padding: '3px 8px', borderRadius: '2px' }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT HUB */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>

        {/* PROJECTS */}
        <section id="work" style={{ paddingTop: '60px', paddingBottom: '60px', borderBottom: `1px solid ${t.border}` }}>
          <SectionLabel number="01" label="Work & Tech Projects" t={t} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2px', background: t.border }}>
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} t={t} />
            ))}
          </div>
        </section>

        {/* LIFELOG */}
        <section id="lifestyle" style={{ paddingTop: '60px', paddingBottom: '60px', borderBottom: `1px solid ${t.border}` }}>
          <SectionLabel number="02" label="Holiday Fun & Lifelog" t={t} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridTemplateRows: '280px 280px', gap: '2px', background: t.border }}>
            <LifelogCard item={LIFELOG[0]} t={t} style={{ gridRow: 'span 2' }} />
            <LifelogCard item={LIFELOG[1]} t={t} style={{}} />
            <LifelogCard item={LIFELOG[2]} t={t} style={{}} />
            <LifelogCard item={LIFELOG[3]} t={t} style={{ gridColumn: 'span 2' }} />
          </div>
        </section>

        {/* BRAIN DUMP */}
        <section id="blog" style={{ paddingTop: '60px', paddingBottom: '60px', borderBottom: `1px solid ${t.border}` }}>
          <SectionLabel number="03" label="Brain Dump" t={t} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '0' }}>
            {/* Feed */}
            <div style={{ borderRight: `1px solid ${t.border}`, paddingRight: '40px' }}>
              {BRAIN_DUMPS.map((post, i) => (
                <BrainPost key={i} post={post} t={t} onRead={() => setActiveBlog(i)} />
              ))}
            </div>

            {/* Sidebar */}
            <div style={{ paddingLeft: '40px', display: 'flex', flexDirection: 'column', gap: '20px' }}>

              {/* Skill matrix */}
              <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ ...MONO, fontSize: '9px', letterSpacing: '0.22em', color: t.fgMuted, textTransform: 'uppercase', padding: '12px 16px', borderBottom: `1px solid ${t.border}`, background: t.elevated }}>
                  Skill Matrix
                </div>
                <div style={{ padding: '16px' }}>
                  {Object.entries(SKILLS).map(([category, skills]) => (
                    <div key={category} style={{ marginBottom: '16px' }}>
                      <div style={{ ...MONO, fontSize: '9px', letterSpacing: '0.18em', color: t.accent, textTransform: 'uppercase', marginBottom: '8px' }}>
                        {category}
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                        {skills.map((skill) => (
                          <span key={skill} style={{ fontSize: '11px', color: t.fgDim, background: t.elevated, border: `1px solid ${t.border}`, padding: '2px 8px', borderRadius: '2px' }}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Current status */}
              <div style={{ background: t.accentBg, border: `1px solid ${t.accentBorder}`, borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ ...MONO, fontSize: '9px', letterSpacing: '0.22em', color: t.accent, textTransform: 'uppercase', padding: '12px 16px', borderBottom: `1px solid ${t.accentBorder}` }}>
                  Current Status
                </div>
                <div style={{ padding: '16px' }}>
                  {[
                    { label: 'Working On', value: 'React / Node.js website development' },
                    { label: 'Reading', value: '"The 7 Habits of Highly Effective People"' },
                    { label: 'Listening', value: '"Run Away With Me" by Carly Rae Jepsen' },
                  ].map(({ label, value }) => (
                    <div key={label} style={{ marginBottom: '12px' }}>
                      <div style={{ ...MONO, fontSize: '9px', color: t.fgMuted, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '3px' }}>
                        {label}
                      </div>
                      <div style={{ fontSize: '12px', color: t.fg, lineHeight: 1.5 }}>{value}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Newsletter */}
              <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: '3px', padding: '20px' }}>
                <div style={{ ...MONO, fontSize: '9px', letterSpacing: '0.22em', color: t.fgMuted, textTransform: 'uppercase', marginBottom: '8px' }}>
                  Weekly Thoughts
                </div>
                <p style={{ fontSize: '12px', color: t.fgDim, lineHeight: 1.65, marginBottom: '14px' }}>
                  Engineering notes, automation finds, and the occasional half-formed idea. No spam. ~600 words, every Sunday.
                </p>
                {subscribed ? (
                  <div style={{ ...MONO, fontSize: '11px', color: t.accent, letterSpacing: '0.1em' }}>
                    You are in - see you next week!
                  </div>
                ) : (
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && email && setSubscribed(true)}
                      placeholder="your@email.com"
                      style={{ flex: 1, background: t.elevated, border: `1px solid ${t.border}`, color: t.fg, fontSize: '12px', padding: '8px 12px', borderRadius: '2px', fontFamily: "'DM Sans', sans-serif", minWidth: 0 }}
                    />
                    <button
                      onClick={() => email && setSubscribed(true)}
                      style={{ background: t.accent, color: '#000', ...MONO, fontSize: '9px', letterSpacing: '0.1em', fontWeight: 600, padding: '8px 14px', borderRadius: '2px', border: 'none', cursor: 'pointer', textTransform: 'uppercase', flexShrink: 0 }}
                    >
                      Join
                    </button>
                  </div>
                )}
              </div>

              {/* Social links */}
              <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: '3px', padding: '20px' }}>
                <div style={{ ...MONO, fontSize: '9px', letterSpacing: '0.22em', color: t.fgMuted, textTransform: 'uppercase', marginBottom: '14px' }}>
                  Find Me On
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {[
                    { label: 'GitHub', sub: '@naresh-coderrr', href: 'https://github.com/naresh-coderrr' },
                    { label: 'LinkedIn', sub: 'nareshram-raj', href: 'https://www.linkedin.com/in/nareshram-raj/' },
                    { label: 'Instagram', sub: '@itz_me_narasuz', href: 'https://www.instagram.com/itz_me_narasuz/' },
                  ].map(({ label, sub, href }) => (
                    <SocialCard key={label} label={label} sub={sub} href={href} t={t} />
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>
      </div>

      {/* FOOTER */}
      <footer id="contact" style={{ borderTop: `1px solid ${t.border}`, padding: '64px 24px 40px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px', alignItems: 'flex-end', marginBottom: '48px' }}>
            <div>
              <h2 style={{ ...DISPLAY, fontSize: 'clamp(42px, 8vw, 104px)', fontWeight: 700, lineHeight: 0.88, letterSpacing: '-0.03em', color: t.fg }}>
                {"LET'S"}<br />BUILD<br />
                <span style={{ color: t.accent }}>SOMETHING.</span>
              </h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'flex-start' }}>
              <a
                href="mailto:nareshramrajasimhan18@gmail.com"
                style={{ display: 'inline-block', background: t.accent, color: '#000', ...DISPLAY, fontSize: '13px', fontWeight: 700, letterSpacing: '0.06em', padding: '14px 28px', borderRadius: '2px', textDecoration: 'none', textTransform: 'uppercase' }}
              >
                Get in Touch &rarr;
              </a>
              <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                {[
                  { label: 'GitHub', href: 'https://github.com/naresh-coderrr' },
                  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nareshram-raj/' },
                  { label: 'Instagram', href: 'https://www.instagram.com/itz_me_narasuz/' },
                ].map(({ label, href }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    style={{ ...MONO, fontSize: '10px', letterSpacing: '0.15em', color: t.fgDim, textTransform: 'uppercase', textDecoration: 'none' }}
                  >
                    {label}
                  </a>
                ))}
              </div>
              <p style={{ fontSize: '12px', color: t.fgMuted, lineHeight: 1.6, maxWidth: '320px' }}>
                Available for freelance projects, internships, and collaborations in embedded systems, AI/ML applications, and automation engineering.
              </p>
            </div>
          </div>
          <div style={{ borderTop: `1px solid ${t.border}`, paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <span style={{ ...MONO, fontSize: '10px', color: t.fgMuted, letterSpacing: '0.1em' }}>
              &copy; 2026 NARESH RAM &mdash; ECE &times; AI &times; AUTOMATION
            </span>
            <span style={{ ...MONO, fontSize: '10px', color: t.fgMuted, letterSpacing: '0.1em' }}>
              PHAGWARA, PUNJAB, INDIA
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}

// SUB-COMPONENTS

function ProjectCard({ project, t }: { project: (typeof PROJECTS)[number]; t: ReturnType<typeof useTheme> }) {
  const [hovered, setHovered] = useState(false)
  return (
    <article
      style={{ background: t.bg, cursor: 'pointer', overflow: 'hidden' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{ overflow: 'hidden', height: '210px', background: t.elevated }}>
        <img
          src={project.image}
          alt={project.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.5s ease', transform: hovered ? 'scale(1.04)' : 'scale(1)' }}
        />
      </div>
      <div style={{ padding: '20px 20px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
          <TagPill text={project.tag} t={t} />
          <span style={{ ...MONO, fontSize: '9px', color: t.fgMuted, letterSpacing: '0.1em' }}>{project.date}</span>
        </div>
        <h3 style={{ ...DISPLAY, fontSize: '16px', fontWeight: 600, color: hovered ? t.accent : t.fg, lineHeight: 1.3, marginBottom: '8px', transition: 'color 0.2s' }}>
          {project.title}
        </h3>
        <p style={{ fontSize: '13px', color: t.fgDim, lineHeight: 1.7, marginBottom: '14px' }}>
          {project.excerpt.split(/\*\*(.+?)\*\*/g).map((part, i) =>
            i % 2 === 1 ? <strong key={i} style={{ color: t.fg, fontWeight: 600 }}>{part}</strong> : part
          )}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
          {project.stack.map((s) => (
            <StackBadge key={s} text={s} t={t} />
          ))}
        </div>
      </div>
    </article>
  )
}

function LifelogCard({ item, t, style }: { item: (typeof LIFELOG)[number]; t: ReturnType<typeof useTheme>; style: CSSProperties }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      style={{ position: 'relative', overflow: 'hidden', background: t.elevated, cursor: 'pointer', ...style }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={item.image}
        alt={item.title}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.5s ease', transform: hovered ? 'scale(1.04)' : 'scale(1)' }}
      />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.1) 55%, transparent 100%)' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '16px 18px 20px' }}>
        <span style={{ ...MONO, fontSize: '8px', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', background: 'rgba(0,0,0,0.4)', padding: '2px 7px', borderRadius: '1px', border: '1px solid rgba(255,255,255,0.12)' }}>
          {item.tag}
        </span>
        <div style={{ ...DISPLAY, fontSize: 'clamp(13px, 1.5vw, 17px)', fontWeight: 600, color: '#FFFFFF', marginTop: '7px', lineHeight: 1.2 }}>
          {item.title}
        </div>
        <div style={{ ...MONO, fontSize: '9px', color: 'rgba(255,255,255,0.45)', marginTop: '5px', letterSpacing: '0.1em' }}>
          {item.location} &middot; {item.date}
        </div>
      </div>
    </div>
  )
}

function BrainPost({ post, t, onRead }: { post: (typeof BRAIN_DUMPS)[number]; t: ReturnType<typeof useTheme>; onRead: () => void }) {
  const [hovered, setHovered] = useState(false)
  return (
    <article
      style={{ borderBottom: `1px solid ${t.border}`, padding: '22px 0 22px 16px', marginLeft: '-16px', borderLeft: `2px solid ${hovered ? t.accent : 'transparent'}`, cursor: 'pointer', transition: 'border-color 0.2s' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onRead}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
        <span style={{ ...MONO, fontSize: '9px', color: t.fgMuted, letterSpacing: '0.1em' }}>{post.date}</span>
        <span style={{ width: '3px', height: '3px', borderRadius: '50%', background: t.fgMuted, flexShrink: 0, display: 'inline-block' }} />
        <span style={{ ...MONO, fontSize: '9px', color: t.fgMuted, letterSpacing: '0.1em' }}>{post.readTime} read</span>
      </div>
      <h3 style={{ ...DISPLAY, fontSize: '18px', fontWeight: 600, color: hovered ? t.accent : t.fg, marginBottom: '7px', lineHeight: 1.3, transition: 'color 0.2s' }}>
        {post.title}
      </h3>
      <p style={{ fontSize: '13px', color: t.fgDim, lineHeight: 1.7, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' } as CSSProperties}>
        {post.excerpt}
      </p>
      <div style={{ ...MONO, fontSize: '9px', color: t.accent, letterSpacing: '0.18em', textTransform: 'uppercase', marginTop: '12px' }}>
        Read &rarr;
      </div>
    </article>
  )
}

function SocialCard({ label, sub, href, t }: { label: string; sub: string; href: string; t: ReturnType<typeof useTheme> }) {
  const [hovered, setHovered] = useState(false)
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{ background: hovered ? t.accentBg : t.elevated, border: `1px solid ${hovered ? t.accentBorder : t.border}`, padding: '10px 12px', borderRadius: '2px', textDecoration: 'none', display: 'block', transition: 'background 0.2s, border-color 0.2s' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{ ...MONO, fontSize: '10px', color: t.fg, letterSpacing: '0.1em', fontWeight: 600 }}>{label}</div>
      <div style={{ ...MONO, fontSize: '9px', color: t.fgMuted, letterSpacing: '0.05em', marginTop: '3px' }}>{sub}</div>
    </a>
  )
}
