export interface Link {
  label: string
  href: string
}

export const sections = {
  experience: { label: 'Experience', heading: 'Experience' },
  projects: { label: 'Projects', heading: 'Selected projects' },
  stack: { label: 'Skills', heading: 'Technical skills' },
  credentials: { label: 'Credentials', heading: 'Credentials & recognition' },
}

/**
 * Every technology shown on the site. The key is the logo file name in public/images/logos/tech/.
 * Set `mono` for dark logos so they turn white in dark mode.
 */
export const tech = {
  powershell: { name: 'PowerShell' },
  python: { name: 'Python' },
  bash: { name: 'Bash', mono: true },
  azure: { name: 'Azure' },
  'azure-devops': { name: 'Azure DevOps' },
  aws: { name: 'AWS', mono: true },
  dynamodb: { name: 'DynamoDB' },
  'google-cloud': { name: 'Google Cloud' },
  bigquery: { name: 'BigQuery' },
  docker: { name: 'Docker' },
  kubernetes: { name: 'Kubernetes' },
  helm: { name: 'Helm', mono: true },
  terraform: { name: 'Terraform' },
  'github-actions': { name: 'GitHub Actions' },
  jenkins: { name: 'Jenkins' },
  git: { name: 'Git' },
  github: { name: 'GitHub', mono: true },
  linux: { name: 'Linux', mono: true },
  windows: { name: 'Windows Server' },
  vsphere: { name: 'VMware vSphere' },
  java: { name: 'Java' },
  spring: { name: 'Spring Boot' },
  kotlin: { name: 'Kotlin' },
  android: { name: 'Android' },
  typescript: { name: 'TypeScript' },
  react: { name: 'React' },
  nodejs: { name: 'Node.js' },
  express: { name: 'Express', mono: true },
  graphql: { name: 'GraphQL' },
  prisma: { name: 'Prisma', mono: true },
  mysql: { name: 'MySQL', mono: true },
  mongodb: { name: 'MongoDB' },
  tailwind: { name: 'Tailwind CSS' },
  vite: { name: 'Vite' },
  streamlit: { name: 'Streamlit' },
} satisfies Record<string, { name: string; mono?: boolean }>

export type TechId = keyof typeof tech

export const stack: { title: string; items: TechId[] }[] = [
  { title: 'Automation', items: ['powershell', 'python', 'bash'] },
  {
    title: 'Cloud',
    items: ['azure', 'azure-devops', 'aws', 'dynamodb', 'google-cloud', 'bigquery'],
  },
  {
    title: 'Infrastructure & CI/CD',
    items: ['docker', 'kubernetes', 'helm', 'terraform', 'github-actions', 'jenkins', 'git', 'github'],
  },
  { title: 'Systems', items: ['linux', 'windows', 'vsphere'] },
  {
    title: 'Applications & data',
    items: [
      'java',
      'spring',
      'kotlin',
      'android',
      'typescript',
      'react',
      'nodejs',
      'express',
      'graphql',
      'prisma',
      'mysql',
      'mongodb',
      'tailwind',
      'vite',
      'streamlit',
    ],
  },
]

export interface Image {
  src: string
  srcSet: string
  alt: string
  width: number
  height: number
}

/** Builds a WebP source set from width-suffixed variants and the unsuffixed original. */
function webp(path: string, width: number, height: number, smallerWidths: number[]) {
  const src = `images/${path}.webp`
  const variants = smallerWidths.map((size) => `images/${path}-${size}.webp ${size}w`)
  return { src, width, height, srcSet: [...variants, `${src} ${width}w`].join(', ') }
}

export interface Project {
  title: string
  description: string
  tech: TechId[]
  links: Link[]
  preview:
    | { kind: 'screenshot'; image: Image }
    | { kind: 'phones'; images: Image[] }
    | { kind: 'flow'; steps: { tech: TechId; title: string; detail: string }[] }
}

export interface Job {
  role: string
  /** Employer first, then the client. `logo` is a file in public/images/logos/companies/. */
  organisations: { name: string; relation: string; logo: string }[]
  context: string
  dates: string
  points: string[]
  tech: TechId[]
}

interface Credential {
  title: string
  detail: string
  date?: string
  href?: string
  icon: TechId | 'award' | 'degree'
}

export const profile = {
  name: 'Saurav Kumar',
  role: 'Site Reliability Engineer (SRE) | DevOps & AI Automation',
  specialties: ['Site Reliability', 'DevOps', 'AI Automation'],
  location: 'Hyderabad, India',
  tagline:
    'Engineering resilient release systems and automated recovery workflows at enterprise Azure scale.',
  resumeSummary:
    "At LTM, I use PowerShell and Python to automate disaster recovery and release workflows for Microsoft's Azure teams.",
  photo: {
    ...webp('profile/saurav-kumar', 800, 800, [224, 352]),
    alt: 'Portrait of Saurav Kumar',
  },
  email: 'saurav30798@gmail.com',
  github: 'https://github.com/apnasaurav',
  linkedin: 'https://www.linkedin.com/in/apnasaurav',
  resume: 'Saurav-Kumar-Resume.pdf',
}

export const impact = [
  { value: '94', unit: '%', label: 'Less time on release checks' },
  { value: '50', unit: '+', label: 'Workloads supported' },
  { value: '20', unit: '+', label: 'Engineers using my automation' },
]

export const projects: Project[] = [
  {
    title: 'Disaster Resource Coordination System',
    description:
      'Helps teams allocate relief supplies and track alerts from USGS, GDACS and NASA. Separate circuit breakers keep the other feeds running if one fails.',
    tech: ['react', 'express', 'mysql', 'docker'],
    links: [
      { label: 'View code', href: 'https://github.com/apnasaurav/DisasterResourceCo-ordinationSystem' },
    ],
    preview: {
      kind: 'screenshot',
      image: {
        ...webp('projects/disaster-resource-coordination/dashboard', 1120, 700, [800]),
        alt: 'Relief coordination dashboard with demo inventory and live disaster alerts',
      },
    },
  },
  {
    title: 'Serverless Items API',
    description:
      'A Java 21 REST API on AWS Lambda. GitHub Actions deploys the service and its infrastructure using short-lived credentials instead of stored AWS keys.',
    tech: ['aws', 'github-actions', 'spring', 'dynamodb'],
    links: [
      { label: 'View code', href: 'https://github.com/apnasaurav/lambda-java-freetier' },
      {
        label: 'API reference',
        href: 'https://github.com/apnasaurav/lambda-java-freetier/blob/main/docs/API.md',
      },
    ],
    preview: {
      kind: 'flow',
      steps: [
        { tech: 'github-actions', title: 'Actions', detail: 'Build' },
        { tech: 'aws', title: 'AWS SAM', detail: 'Deploy' },
        { tech: 'java', title: 'Lambda', detail: 'Run' },
        { tech: 'dynamodb', title: 'DynamoDB', detail: 'Store' },
      ],
    },
  },
  {
    title: 'LionDrive',
    description:
      'A home screen for Android car head units, with a GPS speedometer, media controls and navigation shortcuts.',
    tech: ['kotlin', 'android'],
    links: [
      { label: 'View code', href: 'https://github.com/apnasaurav/Lion-CarPlay-Launcher' },
      {
        label: 'APK release',
        href: 'https://github.com/apnasaurav/Lion-CarPlay-Launcher/releases/latest',
      },
    ],
    preview: {
      kind: 'screenshot',
      image: {
        ...webp('projects/liondrive/driving', 1120, 630, [800]),
        alt: 'Car dashboard with a speedometer at a simulated 72 km/h, a running lion, the time and the weather',
      },
    },
  },
  {
    title: 'App Inspector',
    description:
      'An offline Android tool for exploring app manifests, components, APK files and DEX classes without root access.',
    tech: ['kotlin', 'android'],
    links: [
      { label: 'View code', href: 'https://github.com/apnasaurav/AppInspector' },
      { label: 'APK release', href: 'https://github.com/apnasaurav/AppInspector/releases/latest' },
    ],
    preview: {
      kind: 'phones',
      images: [
        {
          ...webp('projects/app-inspector/components', 320, 694, [224]),
          alt: 'Component list for an installed app, with its activities and intent filters',
        },
        {
          ...webp('projects/app-inspector/manifest', 320, 694, [224]),
          alt: 'Decoded Android manifest with syntax colouring',
        },
        {
          ...webp('projects/app-inspector/classes', 320, 694, [224]),
          alt: 'Compiled classes found inside an app, filtered by package',
        },
      ],
    },
  },
]

export const jobs: Job[] = [
  {
    role: 'Cloud Engineer',
    organisations: [
      { name: 'LTM', relation: 'Employer (formerly LTIMindtree)', logo: 'ltm.svg' },
      { name: 'Microsoft', relation: 'Client', logo: 'microsoft.svg' },
    ],
    context: 'Azure Site Recovery & Azure Migrate',
    dates: 'Jan 2024 – Present',
    points: [
      'Cut release check time by 94% (4 hours to 15 minutes) with PowerShell scripts used by 20+ engineers.',
      'Manage recovery readiness for 50+ Windows and Linux workloads and diagnose replication failures.',
      'Orchestrate failover, reprotection and failback across Azure, VMware, Hyper-V and physical servers.',
      'Built a shared runtime for Bash, PowerShell and Python scripts on Azure Container Apps Jobs.',
      'Developed a Python tool to prepare data imports from BigQuery schemas and configured its Kubernetes deployment with Helm.',
      'Designed REST API workflows to refresh recovery vault health, poll job status and handle errors.',
    ],
    tech: ['azure', 'powershell', 'python', 'bash', 'docker', 'kubernetes', 'helm'],
  },
]

export const credentials: { title: string; items: Credential[] }[] = [
  {
    title: 'Certification & training',
    items: [
      {
        icon: 'azure',
        title: 'Azure Fundamentals (AZ-900)',
        detail: 'Microsoft certification',
        date: 'Sep 2025',
        href: 'https://learn.microsoft.com/api/credentials/share/en-in/Sauravkumar-5575/3E3BA3FD025472FD?sharingId=2794406949C9AC11',
      },
      {
        icon: 'aws',
        title: 'DevOps on AWS',
        detail: 'AWS specialization on Coursera',
        date: 'Dec 2023',
        href: 'https://www.coursera.org/account/accomplishments/specialization/3JPLFK4KRSWF',
      },
      {
        icon: 'google-cloud',
        title: 'Architecting with Google Compute Engine',
        detail: 'Google Cloud specialization on Coursera',
        date: 'Nov 2021',
        href: 'https://www.coursera.org/account/accomplishments/specialization/B6WAQM2HA4KA',
      },
    ],
  },
  {
    title: 'Education & awards',
    items: [
      {
        icon: 'degree',
        title: 'B.Tech, Electrical Engineering',
        detail: 'Haldia Institute of Technology, CGPA 8.41/10',
        date: '2019 – 2023',
      },
      {
        icon: 'award',
        title: 'Spot Award',
        detail: 'Technical debugging and infrastructure automation',
        date: '2025',
      },
      {
        icon: 'award',
        title: 'Automation Champion',
        detail: 'OS upgrade automation and standardized procedures',
      },
    ],
  },
]
