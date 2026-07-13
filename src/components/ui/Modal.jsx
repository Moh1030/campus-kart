import { clsx } from "clsx";

/**
 * Modal — Glassmorphic modal with backdrop blur and scale-in animation.
 * @param {object} props
 * @param {boolean} props.isOpen
 * @param {function} props.onClose
 * @param {React.ReactNode} props.children
 * @param {string} [props.className]
 */
export default function Modal({ isOpen, onClose, children, className = "" }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-on-surface/30 backdrop-blur-sm animate-[fadeIn_0.2s_ease]" />

      {/* Content */}
      <div
        className={clsx(
          "relative z-10 bg-white rounded-2xl shadow-[var(--shadow-float)] p-[32px] max-w-lg w-full mx-[16px]",
          "animate-[fadeInUp_0.3s_ease]",
          className
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
