import uxCopy from './ux-copy.json'

const brand = uxCopy.brand
const marketing = uxCopy.marketing
const home = marketing.homepage

const iconUrls = {
  doc: 'https://res.cloudinary.com/dmukukwp6/image/upload/doc_2fa451a8e4.png',
  notebook: 'https://res.cloudinary.com/dmukukwp6/image/upload/document_001e7ec29a.png',
  pricing: 'https://res.cloudinary.com/dmukukwp6/image/upload/pricing_04a97aa301.png',
  spreadsheet: 'https://res.cloudinary.com/dmukukwp6/image/upload/spreadsheet_2d556ac08a.png',
  video: 'https://res.cloudinary.com/dmukukwp6/image/upload/video_4159554b6d.png',
  envelope: 'https://res.cloudinary.com/dmukukwp6/image/upload/envelope_modern_f1c74ae9dd.png',
  forums: 'https://res.cloudinary.com/dmukukwp6/image/upload/forums_b1926ec5fa.png',
  compass: 'https://res.cloudinary.com/dmukukwp6/image/upload/tour_2994e40ea9.png',
  switch: 'https://res.cloudinary.com/dmukukwp6/image/upload/switch_modern_5aa70666d1.png',
  posthog: 'https://res.cloudinary.com/dmukukwp6/image/upload/posthog_bdd451f4e8.png',
  invite: 'https://res.cloudinary.com/dmukukwp6/image/upload/invite_8454a37bed.png',
  handbook: 'https://res.cloudinary.com/dmukukwp6/image/upload/handbook_modern_cf862d2ae6.png',
  shoppingBag: 'https://res.cloudinary.com/dmukukwp6/image/upload/Icon_Shopping_Bag_Style_Modern_cd937c7872.png',
  typewriter: 'https://res.cloudinary.com/dmukukwp6/image/upload/typewriter_modern_ac5baf1493.png',
  trash: 'https://res.cloudinary.com/dmukukwp6/image/upload/trash_modern_b4f09eff8f.png',
} as const

export type DesktopIconItem = {
  label: string
  href: string
  icon: string
  external?: boolean
}

export type FeatureTab = {
  id: string
  label: string
  title: string
  bodyLeft: string
  bodyRight: string
  leftLinks: string[]
  rightLinks: string[]
  promptPlaceholder: string
  chips: string[]
}

export type OperatorCard = {
  fileLabel: string
  title: string
  body: string
  note: string
}

const operatorCards: OperatorCard[] = home.personaStrip.personas.map((persona, index) => ({
  fileLabel:
    index === 0
      ? 'gtm.mdx'
      : index === 1
        ? 'cx.mdx'
        : index === 2
          ? 'marketing.mdx'
          : 'back-office.mdx',
  title: persona.label,
  body: persona.description,
  note:
    index === 0
      ? 'Use your own CRM, call notes, and account context.'
      : index === 1
        ? 'Keep the tone, escalation rules, and system boundaries intact.'
        : index === 2
          ? 'Ship variations fast, then score them against past winners.'
          : 'Reconcile the repetitive work without inventing a new SaaS layer.',
}))

export const siteContent = {
  brand: {
    name: brand.name,
    shortName: brand.nameShort,
    tagline: brand.tagline,
    taglineLong: brand.taglineLong,
    philosophy: brand.philosophy,
    shortDescription: marketing.global.shortDescription,
  },
  taskbar: {
    links: [
      { label: 'Product OS', href: '#product-os' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Docs', href: '#reading' },
      { label: 'Community', href: '#operators' },
      { label: 'Company', href: '#why' },
      { label: 'More', href: '#cta' },
    ],
    ctaLabel: 'Join workshop',
  },
  desktopIcons: {
    switchIcon: iconUrls.switch,
    left: [
      { label: 'home.mdx', href: '#top', icon: iconUrls.doc },
      { label: 'starter-kit.mdx', href: '#product-os', icon: iconUrls.notebook },
      { label: 'pricing.csv', href: '#pricing', icon: iconUrls.pricing },
      { label: 'operators.mdx', href: '#operators', icon: iconUrls.spreadsheet },
      { label: 'demo.mov', href: '#demo', icon: iconUrls.video },
      { label: 'docs/', href: '#reading', icon: iconUrls.notebook },
      { label: 'talk-to-jai.txt', href: 'mailto:hello@trydogfooding.com', icon: iconUrls.envelope, external: true },
      { label: 'ask-a-question.md', href: 'mailto:hello@trydogfooding.com', icon: iconUrls.forums, external: true },
      { label: 'join-workshop.ics', href: '#cta', icon: iconUrls.compass },
    ] satisfies DesktopIconItem[],
    right: [
      { label: 'Why dogfooding?', href: '#why', icon: iconUrls.posthog },
      { label: 'Devlog', href: 'https://github.com/trydogfooding/cli', icon: iconUrls.invite, external: true },
      { label: 'Community handbook', href: '#reading', icon: iconUrls.handbook },
      { label: 'Case studies', href: '#operators', icon: iconUrls.shoppingBag },
      { label: 'Work together', href: 'mailto:hello@trydogfooding.com', icon: iconUrls.typewriter, external: true },
      { label: 'Trash', href: '#footer', icon: iconUrls.trash },
    ] satisfies DesktopIconItem[],
  },
  window: {
    title: 'home.mdx',
    toolbarCta: 'Join workshop',
  },
  hero: {
    eyebrow: home.hero.eyebrow,
    headline: home.hero.headline,
    subheadline: home.hero.subheadline,
    body: home.hero.subhead,
    primaryCta: { label: home.hero.primaryCta.label, href: '#cta' },
    secondaryCta: { label: 'Install with dogfood', href: '#install' },
    utilityLinks: [
      { label: 'Open source', href: 'https://github.com/trydogfooding/cli', external: true },
      { label: 'Watch the walkthrough', href: '#demo' },
      { label: 'Talk to Jai', href: 'mailto:hello@trydogfooding.com', external: true },
    ],
    trustNote: home.hero.trustNote,
    image: 'https://res.cloudinary.com/dmukukwp6/image/upload/lazy_a2afd552f7',
  },
  install: {
    eyebrow: 'Install in one prompt',
    heading: 'Set up the starter kit without turning this into an infra project.',
    body: home.howItWorks.steps[0].description,
    command: 'curl -sSL get.trydogfooding.com | sh',
    secondaryCommand: 'npx dogfood init',
    note: 'Prefer npm? Use the CLI directly. The workspace stays on your machine.',
  },
  featureTabs: [
    {
      id: 'workflows',
      label: 'Run your own workflows',
      title: 'Build the software for the work you already do',
      bodyLeft:
        'Start with one repetitive workflow, keep the language in your own terms, and ship against the stack you already use.',
      bodyRight:
        'Dogfood does not ask you to become a developer. It gives you the minimum scaffolding required to make useful software that you will actually run.',
      leftLinks: ['Triage tickets', 'Draft outreach', 'Review campaign variants', 'Reconcile month-end'],
      rightLinks: ['Customer Experience', 'GTM', 'Marketing', 'Back office'],
      promptPlaceholder: 'What workflow should I automate first?',
      chips: ['Learn', 'Build', 'Ship'],
    },
    {
      id: 'stack',
      label: 'Connect your stack',
      title: 'Bring the tools and data you already trust',
      bodyLeft:
        'The CLI sets up Claude Code, installs the integration layer, and gives each workflow a stable local workspace.',
      bodyRight:
        'You keep the systems you already use. Dogfood is the operator-friendly layer that connects them, not a replacement platform pretending to own your stack.',
      leftLinks: ['HubSpot', 'Zendesk', 'Meta Ads', 'Google Ads'],
      rightLinks: ['Notion', 'Slack', 'NetSuite', 'Ramp'],
      promptPlaceholder: 'Which tools do you use day-to-day?',
      chips: ['Connect', 'Verify', 'Run'],
    },
    {
      id: 'data',
      label: 'Use real data',
      title: 'Run against your actual workflow, not a demo dataset',
      bodyLeft:
        'Operators already know the scenario, edge cases, and tone. The missing part is turning that knowledge into something the machine can run.',
      bodyRight:
        'Dogfood creates a local workspace, keeps workflow history on disk, and gives you a repeatable place to refine prompts, outputs, and guardrails.',
      leftLinks: ['Workspace README', 'CLAUDE.md context', 'Workflow templates', 'Run history'],
      rightLinks: ['Your voice', 'Your rules', 'Your data', 'Your machine'],
      promptPlaceholder: 'Run this against the real account data',
      chips: ['Context', 'Outputs', 'History'],
    },
    {
      id: 'scale',
      label: 'Scale with your team',
      title: 'Start alone, then scale only when the workflow earns it',
      bodyLeft:
        'The free workshop gets you to one working workflow. The cohort gets you to three. Membership helps you keep shipping after the first burst of momentum.',
      bodyRight:
        'Scheduling, version control, and team-sharing stay legible because the workspace is plain files in a git repo. The same starter kit supports every stage.',
      leftLinks: ['Free workshop', 'The cohort', 'Membership', 'Team deployments'],
      rightLinks: ['Cron', 'GitHub Actions', 'Git', 'Documented SOPs'],
      promptPlaceholder: 'How do we turn this into a team habit?',
      chips: ['Workshops', 'Cohorts', 'Membership'],
    },
  ] satisfies FeatureTab[],
  operators: {
    heading: home.caseStudyTeaser.heading,
    body: home.caseStudyTeaser.subhead,
    placeholder: home.caseStudyTeaser.placeholderNote,
    cards: operatorCards,
  },
  stack: {
    eyebrow: 'Starter kit',
    heading: 'One starter kit for operators, legible to technical teammates',
    body:
      'Dogfood is an open source CLI that sets up Claude Code, connects your stack, scaffolds a local workspace, and wraps runs with the boring reliability work that people forget to build for themselves.',
    bullets: [
      'A local workspace you own, version, and keep.',
      'Workflow templates shaped around operator roles.',
      'Integrations for GTM, CX, marketing, and back office stacks.',
      'Append-only run history plus docs-first context files.',
      'Opt-in telemetry only. Off by default.',
    ],
    image: 'https://res.cloudinary.com/dmukukwp6/image/upload/data_warehouse_2c3928e9ad',
    footnote: 'README: trydogfooding starter kit.md',
  },
  pricing: {
    heading: 'Workshop-first pricing',
    body:
      'The CLI is free forever. Education and community are where we charge. Start with a free workshop, then keep going only if the practice fits how you work.',
    rows: [
      {
        index: '1',
        label: 'Free workshop',
        freeTier: 'One live 60 minute session',
        pricing: 'Free',
      },
      {
        index: '2',
        label: 'The Dogfooding Cohort',
        freeTier: 'Four weeks, capped size',
        pricing: 'Paid',
      },
      {
        index: '3',
        label: 'Dogfood membership',
        freeTier: 'Community, templates, office hours',
        pricing: 'Paid',
      },
      {
        index: '4',
        label: 'Team deployment',
        freeTier: 'For teams that need rollout help',
        pricing: 'Custom',
      },
    ],
    image: 'https://res.cloudinary.com/dmukukwp6/image/upload/dont_burn_money_28d5861fad',
  },
  builder: {
    heading: 'Claude Code, made usable for operators',
    body: home.socialProof.description,
    note:
      'TryDogfooding is the layer that turns workshop teaching, templates, and operator context into a repeatable build practice.',
    chips: ['Teach the workflow', 'Run it locally', 'Keep shipping'],
    image: 'https://res.cloudinary.com/dmukukwp6/image/upload/reading_at_night_8397c5198c',
    promptPreview: 'What can I automate this week?',
  },
  why: {
    heading: 'Why we call it dogfooding',
    body: home.whyDogfoodingBanner.body,
    points: [
      'The people closest to the work should be able to build for themselves.',
      'The CLI runs on your machine. We do not host your workflows.',
      'Everything we teach gets used on our own flagship product in public.',
      'Support stays specific because it is grounded in real operator scenarios.',
    ],
  },
  reading: {
    heading: 'Bedtime reading',
    body: 'Still here? These are the docs and surfaces that explain what this project is, what it is not, and how the practice works.',
    links: [
      { label: 'Manifesto', href: '#why' },
      { label: 'Starter kit overview', href: '#product-os' },
      { label: 'Workshop-first pricing', href: '#pricing' },
      { label: 'Open source repo', href: 'https://github.com/trydogfooding/cli', external: true },
      { label: 'Contact the builder', href: 'mailto:hello@trydogfooding.com', external: true },
    ],
  },
  cta: {
    heading: home.finalCta.heading,
    body: home.finalCta.subhead,
    image: 'https://res.cloudinary.com/dmukukwp6/image/upload/posthog_ai_light_8daa46cb81',
    options: [
      'Pick your operator track.',
      'Bring one real workflow.',
      'Leave with something running.',
    ],
    priceLabel: 'Starts at:',
    priceValue: 'Free',
    priceDetail: 'Workshop first, then cohort and membership when you are ready.',
    primaryCta: { label: home.finalCta.primaryCta.label, href: 'mailto:hello@trydogfooding.com' },
    secondaryCta: { label: 'See the starter kit', href: '#product-os' },
    footnote: '*TryDogfooding runs on your machine. We do not host your workflows.',
  },
  footer: {
    columns: [
      {
        heading: 'Product',
        links: [
          { label: 'Starter kit', href: '#product-os' },
          { label: 'Operators', href: '#operators' },
          { label: 'Pricing', href: '#pricing' },
          { label: 'Reading', href: '#reading' },
        ],
      },
      {
        heading: 'Learn',
        links: [
          { label: 'Why dogfooding', href: '#why' },
          { label: 'Feature walkthrough', href: '#demo' },
          { label: 'Workshop', href: '#cta' },
          { label: 'GitHub', href: 'https://github.com/trydogfooding/cli', external: true },
        ],
      },
      {
        heading: 'Company',
        links: [
          { label: 'About the project', href: '#why' },
          { label: 'Contact', href: 'mailto:hello@trydogfooding.com', external: true },
          { label: 'Open source', href: 'https://github.com/trydogfooding/cli', external: true },
        ],
      },
    ],
    legal: ['Privacy placeholder', 'Terms placeholder', 'Data handling placeholder'],
    copyright: marketing.global.footer.copyright,
  },
  art: {
    garden: 'https://res.cloudinary.com/dmukukwp6/image/upload/c_scale,w_1401/keyboard_garden_light_opt_compressed_5094746caf',
    texture: 'https://res.cloudinary.com/dmukukwp6/image/upload/texture_tan_9608fcca70.png',
  },
} as const
