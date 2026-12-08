import { cx } from '../../cx.js';

const tones = {
  info: 'bg-primary-soft text-primary',
  danger: 'bg-danger-soft text-danger',
  success: 'bg-success-soft text-success',
  warning: 'bg-warning-soft text-warning',
};

export default function Alert({ tone = 'info', className, children }) {
  return (
    <div role={tone === 'danger' ? 'alert' : 'status'} className={cx('rounded-md px-md py-sm text-sm', tones[tone], className)}>
      {children}
    </div>
  );
}
