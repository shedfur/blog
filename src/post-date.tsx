const formatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export default function PostDate({ date }: { date: Date }) {
  return <time dateTime={date.toISOString().slice(0, 10)}>{formatter.format(date)}</time>;
}

// MDX dates are calendar dates in MM/DD/YYYY format.
export function parsePostDate(published: string) {
  const [month, day, year] = published.split("/").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}
