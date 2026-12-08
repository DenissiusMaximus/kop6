import { cx } from '../../cx.js';

const variants = {
  primary: 'bg-primary text-on-primary hover:bg-primary-hover',
  secondary: 'border border-border bg-surface text-fg hover:bg-surface-muted',
  ghost: 'bg-transparent text-fg hover:bg-surface-muted',
  subtle: 'bg-transparent text-muted hover:bg-surface-muted',
  warning: 'bg-transparent text-warning hover:bg-surface-muted',
  danger: 'bg-danger text-on-primary hover:opacity-90',
};

const sizes = {
  sm: 'px-sm py-xs text-sm',
  md: 'px-md py-sm text-sm',
  lg: 'px-lg py-md text-base',
};

export default function Button({
  as: Component = 'button',
  variant = 'primary',
  size = 'md',
  disabled = false,
  className,
  children,
  ...rest
}) {
  const props = Component === 'button' ? { type: 'button', disabled } : { 'aria-disabled': disabled || undefined };

  return (
    <Component
      className={cx(
        'inline-flex cursor-pointer items-center justify-center gap-xs rounded-md font-medium no-underline transition-colors',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
        'aria-disabled:pointer-events-none aria-disabled:opacity-50 disabled:cursor-not-allowed disabled:opacity-50',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
      {...rest}
    >
      {children}
    </Component>
  );
}
