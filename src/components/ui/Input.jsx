import { clsx } from "clsx";
import Icon from "./Icon";

/**
 * Input — Styled input matching Stitch design tokens.
 * @param {object} props
 * @param {string} [props.placeholder]
 * @param {string} [props.type="text"]
 * @param {string} [props.value]
 * @param {function} [props.onChange]
 * @param {string} [props.icon] - Material Symbols icon name for leading icon
 * @param {string} [props.className] - Additional CSS classes
 */
export default function Input({
  placeholder,
  type = "text",
  value,
  onChange,
  icon,
  className = "",
  ...rest
}) {
  return (
    <div className={clsx("relative", className)}>
      {icon && (
        <Icon
          name={icon}
          size={20}
          className="absolute left-[12px] top-1/2 -translate-y-1/2 text-outline"
        />
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={clsx(
          "w-full bg-surface-container-low border border-outline-variant rounded-xl",
          "text-[14px] leading-[20px] text-on-surface placeholder:text-outline",
          "focus:ring-2 focus:ring-primary-container focus:border-primary-container outline-none",
          "transition-all",
          icon ? "pl-10 pr-[16px] py-[8px]" : "px-[16px] py-[8px]"
        )}
        {...rest}
      />
    </div>
  );
}
