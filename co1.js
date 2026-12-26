export function taskSummary(tasks = []) {
  return tasks.reduce(
    (summary, task) => {
      if (task.status === "OPEN") {
        summary.open += 1;
      } else if (task.status === "DONE") {
        summary.done += 1;
      }
      summary.total += 1;
      return summary;
    },
    { open: 0, done: 0, total: 0 }
  );
}
