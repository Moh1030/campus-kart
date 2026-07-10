export function getTimeAgo(timestamp) {
  if (!timestamp?.toDate) return "";

  const seconds = Math.floor(
    (Date.now() - timestamp.toDate().getTime()) / 1000,
  );

  const days = Math.floor(seconds / 86400);

  if (days > 0) return `${days}d ago`;

  const hours = Math.floor(seconds / 3600);

  if (hours > 0) return `${hours}h ago`;

  const mins = Math.floor(seconds / 60);

  return mins > 0 ? `${mins}m ago` : "Just now";
}
