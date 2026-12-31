/**
 * Link, NavLink và navigate có gắn ngôn ngữ: trong mã trang chỉ viết đường dẫn trơn ('/apparatus/x'),
 * tiền tố ngôn ngữ ('/vi') được thêm ở đây. Đổi quy ước URL chỉ cần sửa src/i18n/locales.ts.
 */
import { useCallback } from 'react';
import {
  Link as RouterLink,
  NavLink as RouterNavLink,
  useNavigate,
  type LinkProps,
  type NavigateOptions,
  type NavLinkProps,
} from 'react-router-dom';
import { useI18n } from './context.tsx';

export function Link({ to, ...rest }: Omit<LinkProps, 'to'> & { to: string }) {
  const { path } = useI18n();
  return <RouterLink to={path(to)} {...rest} />;
}

export function NavLink({ to, ...rest }: Omit<NavLinkProps, 'to'> & { to: string }) {
  const { path } = useI18n();
  return <RouterNavLink to={path(to)} {...rest} />;
}

export function useLocaleNavigate() {
  const navigate = useNavigate();
  const { path } = useI18n();
  return useCallback((to: string, opts?: NavigateOptions) => navigate(path(to), opts), [navigate, path]);
}
