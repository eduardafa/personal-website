import { links } from '../links';
import type { AgentName, Part } from './parts';
import type { Terminal } from './games/types';

interface Agent {
  mark: string;
  welcome: (path: string) => Part[];
  hire: () => Part[];
  approved: (always: boolean) => Part[];
  declined: () => Part[];
  anythingElse: () => Part[];
}

export function createAgents(t: Terminal): Record<AgentName, Agent> {
  const { claude, codex } = t.agents;
  const experience: Part = { run: 'cat experience.txt', text: 'experience.txt' };
  const linkedin: Part = { link: links.linkedin };
  const openTokenbar: Part = { run: `${t.commands.open} ${t.names.tokenbar}` };
  const choices = (inside: AgentName, mark: string) =>
    t.agents.choices.flatMap((text, i): Part[] => [`\n${i ? ' ' : mark} `, { run: `${i + 1}`, text: `${i + 1}. ${text}`, inside }]);

  const claudeAsks = (): Part => ({ step: [`● Bash(${t.sudoHire})\n\n${claude.proceed}`, ...choices('claude', '>')] });
  const codexAsks = (reason: string): Part => ({ step: [`${codex.proceed}\n\n${reason}\n$ ${t.sudoHire}`, ...choices('codex', '›')] });

  return {
    claude: {
      mark: '>',
      welcome: (path) => [{ mascot: true }, `${claude.header}\n${path}`],
      hire: () => [
        { step: ['● Read(', experience, `)\n  ⎿  ${claude.read}\n`] },
        { step: [`● Search("${claude.search}")\n  ⎿  ${claude.found}\n`] },
        claudeAsks(),
      ],
      approved: () => [`● Bash(${t.sudoHire})\n  ⎿  ${t.hired} `, linkedin],
      declined: () => [{ step: [`● ${claude.tryAgain}\n`] }, claudeAsks()],
      anythingElse: () => [
        { step: [`● ${claude.cutShort}\n\n`] },
        { step: [{ accent: claude.limit, of: 'claude' }, `\n${claude.builtForThis} `, openTokenbar] },
      ],
    },
    codex: {
      mark: '›',
      welcome: (path) => [{ accent: '>_', of: 'codex' }, ` ${codex.header}\n   ${path}`],
      hire: () => [
        { step: ['• Explored\n  └ Read ', experience, `\n    ${codex.search}\n\n`] },
        codexAsks(codex.reason),
      ],
      approved: (always) => [`✔\uFE0E ${codex.approved} ${t.sudoHire} ${always ? codex.everyTime : codex.thisTime}\n\n• Ran ${t.sudoHire}\n  └ ${t.hired} `, linkedin],
      declined: () => [{ step: [`• ${codex.searchedAgain}\n\n`] }, codexAsks(codex.sameReason)],
      anythingElse: () => [
        { step: [`• ${codex.explored}\n\n`] },
        { step: [`• ${codex.blame}\n\n`] },
        { step: [{ accent: `■ ${codex.limit}`, of: 'codex' }, `\n${codex.builtForThis} `, openTokenbar] },
      ],
    },
  };
}
