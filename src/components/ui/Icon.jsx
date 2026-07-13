/**
 * Icon — Wrapper for Material Symbols Outlined
 * @param {object} props
 * @param {string} props.name - Material Symbols icon name
 * @param {string} [props.className] - Additional CSS classes
 * @param {number} [props.size=24] - Icon size in px
 * @param {boolean} [props.filled=false] - Whether to use filled variant
 */
export default function Icon({ name, className = "", size = 24, filled = false }) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={{
        fontSize: `${size}px`,
        fontVariationSettings: filled
          ? "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24"
          : "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24",
      }}
    >
      {name}
    </span>
  );
}
