import { beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import {
  TIMED_EVENT,
  TIMED_HISTORY_KEY,
  TIMED_SESSION_KEY,
  attemptsForExam,
  bestAttemptForExam,
  clearTimedSession,
  defaultTimedSession,
  loadTimedHistory,
  loadTimedSession,
  saveTimedAttempt,
  saveTimedSession,
} from "../lib/timed-exam";
import { installFakeBrowser } from "./helpers";

const env = installFakeBrowser();

beforeEach(() => env.reset());

const baseAttempt = {
  examId: "math-national-2023",
  date: "2026-12-20T10:00:00.000Z",
  score: 12,
  totalPoints: 20,
  pct: 60,
  seconds: 600,
  timePerQuestion: [10, 20],
  marked: 1,
  totalQuestions: 5,
};

test("default session starts closed at the exam duration", () => {
  const session = defaultTimedSession("exam-1", 120);
  assert.equal(session.examId, "exam-1");
  assert.equal(session.remaining, 7200);
  assert.equal(session.phase, "running");
  assert.equal(session.started, false);
  assert.equal(session.paused, false);
  assert.equal(session.finished, false);
  assert.equal(session.activeQuestion, 0);
  assert.deepEqual(session.answers, {});
  assert.equal(defaultTimedSession("exam-2", 0).remaining, 60);
});

test("session save and load are scoped to the matching exam", () => {
  const session = {
    ...defaultTimedSession("exam-1", 60),
    started: true,
    paused: true,
    remaining: 123,
    answers: { 0: "B" },
    activeQuestion: 1,
  };
  saveTimedSession(session);
  assert.deepEqual(loadTimedSession("exam-1"), session);
  assert.equal(loadTimedSession("other-exam"), null);

  localStorage.setItem(TIMED_SESSION_KEY, "{broken json");
  assert.equal(loadTimedSession("exam-1"), null);

  saveTimedSession(session);
  clearTimedSession();
  assert.equal(loadTimedSession("exam-1"), null);
});

test("saved attempts get ids, prepend newest first, and emit a change event", () => {
  const first = saveTimedAttempt({ ...baseAttempt, date: "2026-12-18T10:00:00.000Z" });
  const second = saveTimedAttempt({ ...baseAttempt, date: "2026-12-20T10:00:00.000Z" });
  const third = saveTimedAttempt({ ...baseAttempt, date: "2026-12-19T10:00:00.000Z" });

  assert.ok(first && second && third);
  assert.match(first.id, /^te-/);
  assert.equal(new Set([first.id, second.id, third.id]).size, 3);
  assert.deepEqual(
    attemptsForExam(baseAttempt.examId).map((item) => item.date),
    [
      "2026-12-20T10:00:00.000Z",
      "2026-12-19T10:00:00.000Z",
      "2026-12-18T10:00:00.000Z",
    ]
  );
  assert.equal(env.events.filter((type) => type === TIMED_EVENT).length, 3);
  assert.equal(attemptsForExam("missing-exam").length, 0);
});

test("history keeps at most 25 attempts per exam", () => {
  for (let i = 0; i < 30; i += 1) {
    saveTimedAttempt({
      ...baseAttempt,
      date: new Date(Date.UTC(2026, 11, 1, 10, i)).toISOString(),
    });
  }
  const list = attemptsForExam(baseAttempt.examId);
  assert.equal(list.length, 25);
  assert.equal(list[0].date, new Date(Date.UTC(2026, 11, 1, 10, 29)).toISOString());
  assert.equal(list[24].date, new Date(Date.UTC(2026, 11, 1, 10, 5)).toISOString());
});

test("best attempt picks the highest percent, then the higher score", () => {
  assert.equal(bestAttemptForExam(baseAttempt.examId), null);

  saveTimedAttempt({ ...baseAttempt, pct: 70, score: 14, date: "2026-12-18T10:00:00.000Z" });
  saveTimedAttempt({ ...baseAttempt, pct: 80, score: 8, date: "2026-12-19T10:00:00.000Z" });
  saveTimedAttempt({ ...baseAttempt, pct: 80, score: 9, date: "2026-12-20T10:00:00.000Z" });

  const best = bestAttemptForExam(baseAttempt.examId);
  assert.equal(best?.pct, 80);
  assert.equal(best?.score, 9);
});

test("corrupt history is ignored safely", () => {
  localStorage.setItem(TIMED_HISTORY_KEY, "not json");
  assert.deepEqual(loadTimedHistory(), {});
  assert.deepEqual(attemptsForExam(baseAttempt.examId), []);

  localStorage.setItem(TIMED_HISTORY_KEY, JSON.stringify({ [baseAttempt.examId]: "bad" }));
  assert.deepEqual(attemptsForExam(baseAttempt.examId), []);
});
