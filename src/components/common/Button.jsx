import { Link } from "../../router";
import Icon from "./Icon";

// variant: primary | secondary | ghost | danger | accent    size: sm | md | lg
export default function Button({
  variant = "primary",
  size = "md",
  to,
  full,
  icon,
  loading,
  children,
  className = "",
  ...rest
}) {
  const cls = `btn btn--${variant} btn--${size} ${full ? "btn--full" : ""} ${className}`;
  const content = (
    <>
      {icon && <Icon name={icon} size={size === "sm" ? 16 : 18} />}
      {loading ? "Bitte warten…" : children}
    </>
  );
  if (to)
    return (
      <Link to={to} className={cls} {...rest}>
        {content}
      </Link>
    );
  return (
    <button
      type="button"
      className={cls}
      disabled={loading || rest.disabled}
      {...rest}
    >
      {content}
    </button>
  );
}
