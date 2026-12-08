import { cx } from '../../cx.js';

const sizes = {
  sm: 'h-md w-lg',
  lg: 'h-xl w-2xl',
};

export default function Thumbnail({ src, alt = '', size = 'sm', className }) {
  return <img src={src} alt={alt} className={cx('rounded-sm object-cover', sizes[size], className)} />;
}
