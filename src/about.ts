import type { Lang } from './i18n/ui';

interface Entry {
  title: string;
  place: string;
  years: string;
  text?: string;
}

interface About {
  description: string;
  lead: string;
  intro: string[];
  experienceTitle: string;
  experience: Entry[];
  educationTitle: string;
  education: Entry[];
  toolsTitle: string;
  tools: { name: string; items: string }[];
}

/** Everything here comes from Eduarda's LinkedIn profile. Don't add facts that aren't there or from Eduarda. */
export const aboutText: Record<Lang, About> = {
  en: {
    description: 'Eduarda França, software developer in St. John’s, Canada: back-end systems and the cloud infrastructure under them.',
    lead: 'I build back-end systems and run the cloud infrastructure under them.',
    intro: [
      'I’m a software developer in St. John’s, Canada. I started out as a civil structural engineer, working on bridges and buildings in Brazil. During a master’s in oil reservoir simulation I spent more than three years programming in MATLAB, and then I moved to software.',
      'I use Claude Code every day, for infrastructure as much as for application code, and I’ve been helping my team pick it up.',
    ],
    experienceTitle: 'Experience',
    experience: [
      {
        title: 'Software Developer',
        place: 'Enaimco, St. John’s, Canada',
        years: '2023 to now',
        text: 'A digital twin platform for looking after offshore equipment. I write its APIs in TypeScript and Node.js, and look after how it’s built, released and run on Azure. Changing how we back up cut our database costs by about 30%.',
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
    ],
    educationTitle: 'Education',
    education: [
      { title: 'Master’s in Civil Engineering, oil reservoir simulation', place: 'Universidade Federal de Pernambuco', years: '2019 to 2022' },
      { title: 'Specialization in Concrete Structures', place: 'Universidade Paulista', years: '2016 to 2018' },
      { title: 'Bachelor’s in Civil Engineering', place: 'UNINOVAFAPI', years: '2011 to 2016' },
    ],
    toolsTitle: 'What I work with',
    tools: [
      { name: 'Languages', items: 'TypeScript, Node.js, Go, Python' },
      { name: 'Cloud', items: 'Azure, AWS, Terraform, Docker, GitHub Actions, Linux' },
      { name: 'Data', items: 'MongoDB, PostgreSQL, Redis' },
      { name: 'Monitoring and quality', items: 'New Relic, PostHog, SonarQube' },
    ],
  },
  pt: {
    description: 'Eduarda França, desenvolvedora de software em St. John’s, Canadá: sistemas de back-end e a infraestrutura de nuvem por trás deles.',
    lead: 'Desenvolvo sistemas de back-end e cuido da infraestrutura de nuvem por trás deles.',
    intro: [
      'Sou desenvolvedora de software em St. John’s, no Canadá. Comecei como engenheira civil estrutural, trabalhando com pontes e edifícios no Brasil. Durante um mestrado em simulação de reservatórios de petróleo, programei em MATLAB por mais de três anos, e depois mudei para software.',
      'Uso o Claude Code todos os dias, tanto para infraestrutura quanto para código de aplicação, e tenho ajudado meu time a adotá-lo.',
    ],
    experienceTitle: 'Experiência',
    experience: [
      {
        title: 'Desenvolvedora de Software',
        place: 'Enaimco, St. John’s, Canadá',
        years: '2023 até hoje',
        text: 'Uma plataforma de gêmeos digitais para cuidar de equipamentos offshore. Escrevo as APIs em TypeScript e Node.js e cuido de como ela é construída, lançada e mantida no Azure. Mudar a forma como fazemos backup reduziu o custo dos bancos de dados em cerca de 30%.',
      },
      {
        title: 'Desenvolvedora Back-end',
        place: 'askLisa, Brasil (remoto)',
        years: '2022',
        text: 'Chatbots para Microsoft Teams e Slack, escritos em Go. Também fiz parte do time que migrou uma API de Node.js para Go.',
      },
      {
        title: 'Pesquisadora',
        place: 'Universidade Federal de Pernambuco, Brasil',
        years: '2019 a 2022',
        text: 'Algoritmos que otimizam a localização e o controle de vazão em reservatórios de petróleo.',
      },
      {
        title: 'Engenheira Civil Estrutural',
        place: 'PCA Engenharia, Brasil',
        years: '2016 a 2019',
        text: 'Estruturas de aço e concreto, principalmente pontes e viadutos. Comecei lá como estagiária em 2014.',
      },
    ],
    educationTitle: 'Formação',
    education: [
      { title: 'Mestrado em Engenharia Civil, simulação de reservatórios de petróleo', place: 'Universidade Federal de Pernambuco', years: '2019 a 2022' },
      { title: 'Especialização em Estruturas de Concreto', place: 'Universidade Paulista', years: '2016 a 2018' },
      { title: 'Graduação em Engenharia Civil', place: 'UNINOVAFAPI', years: '2011 a 2016' },
    ],
    toolsTitle: 'Com o que trabalho',
    tools: [
      { name: 'Linguagens', items: 'TypeScript, Node.js, Go, Python' },
      { name: 'Nuvem', items: 'Azure, AWS, Terraform, Docker, GitHub Actions, Linux' },
      { name: 'Dados', items: 'MongoDB, PostgreSQL, Redis' },
      { name: 'Monitoramento e qualidade', items: 'New Relic, PostHog, SonarQube' },
    ],
  },
};
