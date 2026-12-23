import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// Is the site up? Run by .github/workflows/uptime.yml every half hour (issue #31). What
// students need is asked for as they do: the page, and the course list, which goes through the
// server and its database. Down on every try, an issue is opened, which GitHub tells the owner
// of on the phone; up again, the issue is closed. One outage is one issue.

export const LABEL = 'site-down';
const TRIES = 4;
const BETWEEN_MS = 45_000;

/** What is wrong with an answer, or undefined when it is as it should be. */
export type Check = (status: number, body: string) => string | undefined;

export const pageCheck: Check = (status, body) =>
  status !== 200
    ? `answered ${status}`
    : body.includes('<div id="root">')
      ? undefined
      : 'answered with another page';

export const coursesCheck: Check = (status, body) => {
  if (status !== 200) return `answered ${status}`;
  try {
    const list: unknown = JSON.parse(body);
    return Array.isArray(list) && list.length ? undefined : 'answered with no courses';
  } catch {
    return 'answered with something that is not the course list';
  }
};

/** What to do with the outage's issue: open one, close the open one, or nothing. */
export const nextStep = (down: boolean, open: boolean): 'open' | 'close' | 'none' =>
  down === open ? 'none' : down ? 'open' : 'close';

async function problemOf(url: string, check: Check): Promise<string | undefined> {
  try {
    const answer = await fetch(url, { signal: AbortSignal.timeout(15_000), cache: 'no-store' });
    return check(answer.status, await answer.text());
  } catch {
    return 'did not answer';
  }
}

async function main() {
  const { homepage, api }: { homepage: string; api: string } = JSON.parse(
    readFileSync(new URL('../package.json', import.meta.url), 'utf8'),
  );
  const targets = [
    { name: 'The site', url: `${homepage}/`, check: pageCheck },
    { name: 'The server', url: `${api}/courses`, check: coursesCheck },
  ];
  let problems: string[] = [];
  for (let i = 0; i < TRIES; i++) {
    if (i) await new Promise((done) => setTimeout(done, BETWEEN_MS));
    const found = await Promise.all(
      targets.map(async ({ name, url, check }) => {
        const problem = await problemOf(url, check);
        return problem ? [`${name} (${url}) ${problem}.`] : [];
      }),
    );
    problems = found.flat();
    if (!problems.length) break;
    console.log(`try ${i + 1}: ${problems.join(' ')}`);
  }
  console.log(problems.length ? 'Down.' : 'Up.');
  if (!process.env.GH_TOKEN) return;

  const gh = (...args: string[]) => execFileSync('gh', args, { encoding: 'utf8' }).trim();
  const number = gh(
    ...['issue', 'list', '--label', LABEL, '--state', 'open', '--limit', '1'],
    ...['--json', 'number', '--jq', '.[0].number // empty'],
  );
  const step = nextStep(problems.length > 0, number !== '');
  if (step === 'open') {
    gh('label', 'create', LABEL, '--force', '--color', 'B60205', '--description', 'Not answering');
    const body = `${problems.map((p) => `- ${p}`).join('\n')}

Checked ${TRIES} times over a few minutes. What to do: \`CLAUDE.md\`, section 10. This issue
closes itself once everything answers again.`;
    gh('issue', 'create', '--title', 'The site is down', '--label', LABEL, '--body', body);
  } else if (step === 'close') {
    gh('issue', 'close', number, '--comment', 'Everything answers again.');
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
