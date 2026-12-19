import {
  parseReport,
  REPORT_BODY_MAX,
  REPORT_KEEP_DAYS,
  REPORTS_PER_DAY,
  REPORTS_PER_HOUR,
} from '../../shared/report';
import type { Env } from './env';
import { HttpError, json, readJson } from './http';
import { isKnownQuestion } from './courses';
import { address, hit } from './rate';

const DAY = 24 * 60 * 60;

/**
 * Keeps a student's report. Anonymous for now (issue #9, stage A), so it is limited per
 * internet address and for everyone together; the daily workflow turns new reports into an
 * issue. Old reports and spent counters go on the way.
 */
export async function createReport(request: Request, env: Env): Promise<Response> {
  const now = Date.now();
  await hit(env.DB, 'report', address(request), REPORTS_PER_HOUR, 60 * 60, now);
  await hit(env.DB, 'reports', 'everyone', REPORTS_PER_DAY, DAY, now);
  // The question is checked against the published courses once the report's shape is.
  const report = parseReport(await readJson(request, REPORT_BODY_MAX), () => true);
  if (!report || !(await isKnownQuestion(env, report.course, report.question)))
    throw new HttpError(400, 'Not a report');
  await env.DB.batch([
    env.DB.prepare(
      'INSERT INTO reports (course, question, kind, text, created_at) VALUES (?1, ?2, ?3, ?4, ?5)',
    ).bind(report.course, report.question, report.kind, report.text, now),
    env.DB.prepare('DELETE FROM reports WHERE created_at < ?1').bind(
      now - REPORT_KEEP_DAYS * DAY * 1000,
    ),
    env.DB.prepare('DELETE FROM counters WHERE until < ?1').bind(now),
  ]);
  return json({ ok: true }, 201);
}
