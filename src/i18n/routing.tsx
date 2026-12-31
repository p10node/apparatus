/**
 * Language-aware Link, NavLink and navigate: page code only writes plain paths ('/apparatus/x'),
 * and the language prefix ('/vi') is added here. Changing the URL convention only means editing src/i18n/locales.ts.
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
