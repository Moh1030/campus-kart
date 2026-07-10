import Button from "./Button";

export default function EmptyState({
  title = "Nothing Found",
  description = "There is nothing to display.",
  actionText,
  onAction,
  icon,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      {icon && <div className="mb-4 text-5xl">{icon}</div>}

      <h2 className="text-xl font-semibold text-gray-900">{title}</h2>

      <p className="mt-2 max-w-sm text-sm text-gray-500">{description}</p>

      {actionText && (
        <Button className="mt-6" onClick={onAction}>
          {actionText}
        </Button>
      )}
    </div>
  );
}
