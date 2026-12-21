export function formatDate(date: string): string {
  if (!date) return "";

  const [year, month, day] = date.split("-");
  return `${day}-${month}-${year}`;
}

export function isOverdue(date: string): boolean {
  if (!date) return false;

  const today = new Date().toISOString().split("T")[0];
  return date < today;
}