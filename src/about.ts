export interface Entry {
  title: string;
  place: string;
  dates: string;
  text?: string;
  points?: (string | [topic: string, text: string])[];
}
const entries = (list: Entry[]) => list;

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
      dates: 'Feb 2023 to now',
      text: 'Enaimco builds a digital twin platform for offshore asset integrity: inspection, maintenance and repair.',
      points: [
        ['DevOps', 'I’m the primary owner of the GitHub Actions pipeline from merge to production, where I added automated security and code-quality checks with SonarQube. That includes Docker image builds, deployments and the weekly release.'],
        ['Cloud', 'I run the dev, staging and production environments on Azure with Terraform, including their cost, and led the move to OIDC / workload identity federation.'],
        ['Costs', 'A new MongoDB backup strategy cut database costs by about 30%, and by 55% on dev.'],
        ['Reliability', 'I’m on the disaster recovery team and set up regular restore tests, so we know the backups work. I’m also part of the on-call rotation and incident response, with monitoring and alerts in New Relic and PostHog.'],
        ['Back end', 'I build APIs in TypeScript and Node.js on MongoDB, and helped migrate from Express to Fastify with domain-driven design.'],
        ['Performance', 'I review MongoDB query and index design, and sped up slow API endpoints and the loading of 3D models.'],
        ['Full stack and AI', 'I’ve built product features in React, and worked on the AI team on a RAG/LLM project with Python, FastAPI and Docker.'],
        ['Testing', 'Unit, integration and end-to-end tests with Mocha, Chai, Vitest and Playwright.'],
        ['Teamwork', 'Code reviews, written specs, technical proposals and weekly updates. I use Claude Code daily and help the team adopt it.'],
      ],
    },
    {
      title: 'Back-end Developer',
      place: 'askLisa, Brazil (remote)',
      dates: 'May 2022 to Dec 2022',
      text: 'askLisa is a legal tech startup that gives immediate access to corporate information through its platform and chatbots.',
      points: [
        'Developed chatbots for Microsoft Teams and Slack in Go, with MongoDB and Redis, in a monolithic architecture.',
        'Was part of the team that migrated a Node.js API to Go.',
        'Developed and documented REST APIs.',
        'Worked with the product team and stakeholders on new features and on scaling the product.',
        'Deployed to production through a CI/CD pipeline, with SonarCloud for code quality and New Relic for monitoring.',
        'Worked with Docker and AWS: S3, SQS, SNS, SES and EC2.',
        'Worked in Scrum and Kanban, with Jira and Confluence.',
      ],
    },
    {
      title: 'Researcher',
      place: 'Universidade Federal de Pernambuco, Brazil',
      dates: 'Mar 2019 to Aug 2022',
      text: 'Optimization studies of oil reservoirs for organizations such as Petrobras and Energi Simulation, using genetic algorithms and other methods in MATLAB.',
    },
    {
      title: 'Civil Structural Engineer',
      place: 'PCA Engenharia, Brazil',
      dates: 'May 2016 to Feb 2019',
      text: 'Planned, developed and supervised structural projects, especially large ones like bridges. I started there as an intern in January 2014.',
    },
  ]),
  educationTitle: 'Education',
  education: entries([
    {
      title: 'Master’s in Civil Engineering',
      place: 'Universidade Federal de Pernambuco, Brazil',
      dates: '2019 to 2022',
      text: 'My area was the management and simulation of oil reservoirs, with studies for organizations such as Petrobras (Brazil) and Energi Simulation (Canada).',
      points: [
        ['Research', 'Computational optimization of location and flow control management in oil reservoirs.'],
        ['Methods', 'Genetic algorithms, sequential quadratic programming, sequential approximate optimization and adaptive surrogate models.'],
        ['Programming', 'More than three years of development and research in MATLAB.'],
        ['Scholarship', 'Funded by FACEPE, the science and technology foundation of the state of Pernambuco.'],
      ],
    },
    { title: 'Specialization in Concrete Structures', place: 'Universidade Paulista', dates: '2016 to 2018' },
    { title: 'Bachelor’s in Civil Engineering', place: 'UNINOVAFAPI', dates: '2011 to 2016' },
  ]),
  career: [
    ['Feb 2023', 'feat: join Enaimco, own DevOps and cloud'],
    ['May 2022', 'feat: write Go at askLisa'],
    ['Mar 2019', 'refactor: move from bridges to algorithms'],
    ['May 2016', 'feat: become a civil structural engineer'],
    ['Jan 2014', 'init: civil engineering intern'],
  ],
  glance: [
    ['Role', 'Software Developer, DevOps & Cloud'],
    ['Company', 'Enaimco'],
    ['City', 'St. John’s, Canada'],
    ['Uptime', '4+ years in software'],
    ['Code', 'TypeScript, Node.js, Go, Python'],
    ['Cloud', 'Azure, Terraform, GitHub Actions'],
  ],
  skillsTitle: 'Skills',
  skills: [
    { name: 'Code', items: 'TypeScript, Node.js (Express, Fastify), React, Go, Python (FastAPI), REST APIs' },
    { name: 'Practices', items: 'Domain-driven design (DDD), test-driven development (TDD), spec-driven development' },
    { name: 'DevOps and cloud', items: 'Azure, Terraform, GitHub Actions, Docker, AWS (S3, SQS, SNS, SES, EC2)' },
    { name: 'Data', items: 'MongoDB and MongoDB Atlas, Redis, PostgreSQL' },
    { name: 'AI', items: 'Claude Code, RAG, LLMs' },
    { name: 'Testing and quality', items: 'Playwright, Vitest, Mocha, Chai, SonarQube' },
    { name: 'Monitoring', items: 'New Relic, PostHog' },
    { name: 'Also', items: 'Linear, Linux' },
  ],
};
