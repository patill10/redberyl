import assert from "node:assert/strict";
import { co1 } from "./co1.js";

const mixedTasks = [
  { id: "T1", title: "Review", status: "OPEN" },
  { id: "T2", title: "Merge", status: "DONE" },
  { id: "T3", title: "Deploy", status: "OPEN" },
];
assert.deepStrictEqual(taskSummary(mixedTasks), {
  open: 2,
  done: 1,
  total: 3,
});

assert.deepStrictEqual(taskSummary([]), {
  open: 0,
  done: 0,
  total: 0,
});

const allDoneTasks = [
  { id: "T1", title: "Design", status: "DONE" },
  { id: "T2", title: "Test", status: "DONE" },
];
assert.deepStrictEqual(taskSummary(allDoneTasks), {
  open: 0,
  done: 2,
  total: 2,
});
