import { cx } from '../../cx.js';

export default function Container({ className, children }) {
  return <div className={cx('mx-auto w-full max-w-page px-lg py-lg', className)}>{children}</div>;
}
