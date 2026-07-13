export default function Input({
  label,
  error,
  register,
  name,
  className = "",
  ...props
}) {
  const registerProps = register ? register(name) : {};

  return (
    <div className="space-y-1">
      {label && (
        <label htmlFor={name} className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      <input
        id={name}
        name={name}
        className={`
          w-full
          rounded-xl
          border
          px-4
          py-3
          text-sm
          outline-none
          transition
          ${
            error
              ? "border-red-500 focus:ring-red-200"
              : "border-gray-300 focus:border-orange-500 focus:ring-orange-100"
          }
          focus:ring-2
          ${className}
        `}
        {...registerProps}
        {...props}
      />

      {error && <p className="text-sm text-red-500">{error.message}</p>}
    </div>
  );
}
