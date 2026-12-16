export const getCompletionPercent = (doneTaskCount: number, taskCount: number) =>
  taskCount === 0 ? 0 : Math.floor((doneTaskCount / taskCount) * 100)
