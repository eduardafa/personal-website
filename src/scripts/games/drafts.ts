import { find, type Demo } from './types';

export const drafts: Demo = ({ stage, pane, t }) => {
  const s = t.drafts;
  let current = 0;
  let right = 0;

  stage.innerHTML = `<p class="row dim"><span class="count"></span><span class="score"></span></p>
    <p class="note"></p><div class="choices"></div><p class="said dim" role="status"></p>`;
  const choices = find<HTMLElement>(stage, '.choices');

  function button(label: string, onClick: () => void, className = 'button') {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = className;
    el.textContent = label;
    el.addEventListener('click', onClick);
    return el;
  }
  function show(said: string) {
    const note = s.notes[current];
    find(stage, '.count').textContent = note ? `${s.note} ${current + 1}/${s.notes.length}` : s.done;
    find(stage, '.score').textContent = `${right} ${s.right}`;
    find(stage, '.note').textContent = note ? `“${note.text}”` : s.end;
    find(stage, '.said').textContent = said;
    choices.replaceChildren(
      ...(note ? note.choices.map((project) => button(t.names[project], () => choose(project))) : [button(s.again, restart, 'button go')]),
    );
  }
  function choose(project: string) {
    const { answer } = s.notes[current]!;
    const correct = project === answer;
    if (correct) right++;
    current++;
    show(`${correct ? s.correct : s.wrong} ${t.names[answer]}.`);
    pane.focus({ preventScroll: true });
  }
  function restart() {
    current = right = 0;
    show('');
    pane.focus({ preventScroll: true });
  }
  const onKey = (e: KeyboardEvent) => {
    const index = { ArrowLeft: 0, ArrowRight: 1 }[e.key];
    const project = index === undefined ? undefined : s.notes[current]?.choices[index];
    if (!project) return;
    e.preventDefault();
    choose(project);
  };
  pane.addEventListener('keydown', onKey);
  show('');
  return () => pane.removeEventListener('keydown', onKey);
};
