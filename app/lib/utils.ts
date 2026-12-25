export function formatDate(date: string): string {
  if (!date) return "";

  const [year, month, day] = date.split("-");
  return `${day}-${month}-${year}`;
}

export function getOverdueDays(date: string): number {
  if (!date) return 0;

  const today = new Date();
  const dueDate = new Date(`${date}T00:00:00`);

  today.setHours(0, 0, 0, 0);

  const diff = today.getTime() - dueDate.getTime();

  return diff > 0 ? Math.floor(diff / (1000 * 60 * 60 * 24)) : 0;
}
