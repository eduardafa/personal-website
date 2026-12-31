import { links } from '../links';
import type { AgentName, Part } from './parts';
import type { Terminal } from './games/types';

interface Agent {
  mark: string;
  welcome: (path: string) => Part[];
  answer: (question: string) => Part[];
}

export function createAgents(t: Terminal): Record<AgentName, Agent> {
  const { claude, codex } = t.agents;
  const openTokenbar: Part = { run: `${t.commands.open} ${t.names.tokenbar}` };
  const askPermission = (): Part => ({
    step: [
      `● Bash(${t.sudoHire})\n\n${claude.proceed}`,
      ...claude.choices.flatMap((text, i): Part[] => [`\n${i ? ' ' : '>'} `, { run: `${i + 1}`, text: `${i + 1}. ${text}`, inside: 'claude' }]),
    ],
  });

  return {
    claude: {
      mark: '>',
      welcome: (path) => [{ mascot: true }, `${claude.header}\n${path}`],
      answer: (question) => {
        if (['1', '2', 'y', 'yes'].includes(question)) return [`● Bash(${t.sudoHire})\n  ⎿  ${t.hired} `, { link: links.linkedin }];
        if (['3', 'n', 'no'].includes(question)) return [{ step: [`● ${claude.tryAgain}\n`] }, askPermission()];
        if (/hire|hiring|recruit|eduarda/.test(question)) {
          return [
            { step: ['● Read(', { run: 'cat experience.txt', text: 'experience.txt' }, `)\n  ⎿  ${claude.read}\n`] },
            { step: [`● Search("${claude.search}")\n  ⎿  ${claude.found}\n`] },
            askPermission(),
          ];
        }
        return [
          { step: [`● ${claude.cutShort}\n\n`] },
          { step: [{ accent: claude.limit, of: 'claude' }, `\n${claude.builtForThis} `, openTokenbar] },
        ];
      },
    },
    codex: {
      mark: '›',
      welcome: (path) => [{ accent: '>_', of: 'codex' }, ` ${codex.header}\n   ${path}`],
      answer: () => [
        { step: [`• ${codex.explored}\n\n`] },
        { step: [`• ${codex.blame}\n\n`] },
        { step: [{ accent: `■ ${codex.limit}`, of: 'codex' }, `\n${codex.builtForThis} `, openTokenbar] },
      ],
    },
  };
}
