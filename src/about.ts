interface Entry {
  title: string;
  place: string;
  years: string;
  text?: string;
  points?: string[];
}
const entries = (list: Entry[]) => list;

/** Everything here comes from Eduarda's LinkedIn profile and resumes. Don't add facts that aren't there or from Eduarda. */
export const about = {
  description: 'Eduarda França, software developer in St. John’s, Canada: back-end systems and the cloud infrastructure under them.',
  lead: 'I build back-end systems and run the cloud infrastructure under them.',
  intro: [
    'I’m a software developer in St. John’s, Canada. I started out as a civil engineer in Brazil, working on structures like bridges. During my master’s I spent more than three years programming in MATLAB, and then I moved to software.',
    'I use Claude Code every day, for infrastructure as much as for application code, and I’ve been helping my team pick it up.',
  ],
  experienceTitle: 'Experience',
  experience: entries([
    {
      title: 'Software Developer, DevOps & Cloud',
      place: 'Enaimco, St. John’s, Canada',
      years: '2023 to now',
      text: 'A digital twin platform for inspecting, maintaining and repairing offshore equipment.',
      points: [
        'DevOps and cloud: I’m the main owner of the CI/CD pipeline, the Azure environments in Terraform, monitoring and the weekly release.',
        'Back end: APIs in TypeScript and Node.js on MongoDB, and helping move them from Express to Fastify with domain-driven design.',
        'Full stack and AI: features in React, and a RAG/LLM project in Python on the AI team.',
        'A new backup strategy cut database costs by about 30%, and regular restore tests show the backups work.',
      ],
    },
    {
      title: 'Back-end Developer',
      place: 'askLisa, Brazil (remote)',
      years: '2022',
      text: 'Chatbots for Microsoft Teams and Slack, written in Go. I was also on the team that moved a Node.js API to Go.',
    },
    {
      title: 'Researcher',
      place: 'Universidade Federal de Pernambuco, Brazil',
      years: '2019 to 2022',
      text: 'Optimization studies of oil reservoirs for organizations such as Petrobras and Energi Simulation, using genetic algorithms and other methods in MATLAB.',
    },
    {
      title: 'Civil Structural Engineer',
      place: 'PCA Engenharia, Brazil',
      years: '2016 to 2019',
      text: 'Planned, developed and supervised structural projects, especially large ones like bridges. I started there as an intern in 2014.',
    },
  ]),
  educationTitle: 'Education',
  education: entries([
    { title: 'Master’s in Civil Engineering, oil reservoir simulation', place: 'Universidade Federal de Pernambuco', years: '2019 to 2022' },
    { title: 'Specialization in Concrete Structures', place: 'Universidade Paulista', years: '2016 to 2018' },
    { title: 'Bachelor’s in Civil Engineering', place: 'UNINOVAFAPI', years: '2011 to 2016' },
  ]),
  toolsTitle: 'What I work with',
  tools: [
    { name: 'Code', items: 'TypeScript, Node.js, React, Go, Python' },
    { name: 'DevOps and cloud', items: 'Azure, Terraform, GitHub Actions, Docker, AWS basics' },
    { name: 'Data', items: 'MongoDB, Redis, PostgreSQL' },
    { name: 'Quality and monitoring', items: 'Playwright, Vitest, SonarQube, New Relic, PostHog' },
    { name: 'Also', items: 'Claude Code, Linear, Linux' },
  ],
};
