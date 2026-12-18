// Checks that the mock data follows the SRS rules (FR-PROJ, FR-PROG, FR-SCHED, DV rules).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const store = {};
const ctx = { window: {}, localStorage: { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } }, location: {}, Date, JSON, Math };
vm.createContext(ctx); vm.runInContext(fs.readFileSync('js/mock.js', 'utf8'), ctx);
const IP = ctx.window.IP, db = IP.db;

test('projects use only the four SRS statuses and span several years (FR-PROJ-005, FR-DASH-001)', () => {
  const ok = ['Not Started', 'Ongoing', 'Suspended', 'Completed'];
  assert.ok(db.projects.every((p) => ok.includes(p.status)));
  assert.ok(new Set(db.projects.map((p) => p.year)).size >= 3);
});
test('DV-03: required project fields and end date not earlier than start date', () => {
  for (const p of db.projects) { assert.ok(p.title && p.loc && p.year && p.start && p.end); assert.ok(p.end >= p.start, p.title); }
});
test('FR-PROG-002: percentages are 0 to 100 and each update belongs to a project', () => {
  for (const u of db.updates) { assert.ok(Number.isInteger(u.pct) && u.pct >= 0 && u.pct <= 100); assert.ok(IP.proj(u.pid)); }
});
test('FR-PROG-003: a For Review update does not change the official percentage', () => {
  assert.ok(db.updates.some((u) => u.pid === 7 && u.status === 'For Review' && u.pct === 72));
  assert.equal(IP.vpct(7), 64);
});
test('Update statuses are For Review, Validated or Returned; returned updates carry a remark (DV-07)', () => {
  for (const u of db.updates) { assert.ok(['For Review', 'Validated', 'Returned'].includes(u.status)); if (u.status === 'Returned') assert.ok(u.ret); }
});
test('DV-08: planned activity end is not earlier than its start', () => { for (const a of db.activities) assert.ok(a.end >= a.start, a.name); });
test('DV-10: completed projects have completion, turnover (not earlier) and warranty dates', () => {
  for (const p of db.projects.filter((x) => x.status === 'Completed')) { assert.ok(p.completion && p.turnover && p.warranty); assert.ok(p.turnover >= p.completion); }
});
test('Four SRS roles exist, usernames are unique, passwords follow DV-01', () => {
  assert.deepEqual([...new Set(db.users.map((u) => u.role))].sort(), ['Architect/Engineer Viewer', 'Contractor', 'Engineering Aid', 'Management Viewer', 'Project Engineer', 'System Administrator']);
  assert.equal(new Set(db.users.map((u) => u.u)).size, db.users.length);
  for (const u of db.users) assert.ok(u.pw.length >= 8 && /[A-Za-z]/.test(u.pw) && /\d/.test(u.pw));
});
test('Date helpers format MM/DD/YYYY and handle leap years', () => {
  assert.equal(IP.fmt('2026-12-06'), '12/06/2026'); assert.equal(IP.addDays('2028-02-28', 1), '2028-02-29'); assert.equal(IP.fmt(null), '-');
});
test('FR-AUTH-005: Chancellor and Vice-Chancellor accounts are view-only Management Viewers', () => {
  for (const u of ['chancellor', 'vice.chancellor']) assert.equal(IP.user(u).role, 'Management Viewer');
});
test('FR-PROG-004: every validated update records who validated it and when', () => {
  for (const u of db.updates.filter((x) => x.status === 'Validated')) assert.ok(u.vBy && u.vOn);
});
test('Contractor accounts are tied to a company that has projects; viewer roles exist', () => {
  const cons = db.users.filter((u) => u.role === 'Contractor');
  assert.ok(cons.length >= 2);
  for (const u of cons) assert.ok(db.projects.some((p) => p.con === u.contractor), u.u);
  assert.ok(db.users.some((u) => u.role === 'Architect/Engineer Viewer'));
});
