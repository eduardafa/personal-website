interface Entry {
  title: string;
  place: string;
  years: string;
  text?: string;
}
const entries = (list: Entry[]) => list;

/** Everything here comes from Eduarda's LinkedIn profile. Don't add facts that aren't there or from Eduarda. */
export const about = {
  description: 'Eduarda França, software developer in St. John’s, Canada: back-end systems and the cloud infrastructure under them.',
  lead: 'I build back-end systems and run the cloud infrastructure under them.',
  intro: [
    'I’m a software developer in St. John’s, Canada. I started out as a civil structural engineer, working on bridges and buildings in Brazil. During a master’s in oil reservoir simulation I spent more than three years programming in MATLAB, and then I moved to software.',
    'I use Claude Code every day, for infrastructure as much as for application code, and I’ve been helping my team pick it up.',
  ],
  experienceTitle: 'Experience',
  experience: entries([
    {
      title: 'Software Developer, DevOps & Cloud',
      place: 'Enaimco, St. John’s, Canada',
      years: '2023 to now',
      text: 'A digital twin platform for looking after offshore equipment. I’m a back-end developer and also its DevOps and cloud developer. I write APIs in TypeScript and Node.js, and own our DevOps on Azure: the CI/CD pipeline, environments in Terraform, monitoring and weekly releases. Changing how we back up cut our database costs by about 30%.',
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
      text: 'Algorithms that optimize location and flow control in oil reservoirs.',
    },
    {
      title: 'Civil Structural Engineer',
      place: 'PCA Engenharia, Brazil',
      years: '2016 to 2019',
      text: 'Structures in steel and concrete, especially bridges and viaducts. I started there as an intern in 2014.',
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
    { name: 'Languages', items: 'TypeScript, Node.js, Go, Python' },
    { name: 'Cloud', items: 'Azure, AWS, Terraform, Docker, GitHub Actions, Linux' },
    { name: 'Data', items: 'MongoDB, PostgreSQL, Redis' },
    { name: 'Monitoring and quality', items: 'New Relic, PostHog, SonarQube' },
  ],
};
