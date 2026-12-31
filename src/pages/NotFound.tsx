import { useI18n } from '../i18n/context.tsx';
import { Link } from '../i18n/routing.tsx';

export function NotFound({ what = 'page' }: { what?: 'page' | 'apparatus' | 'setup' }) {
  const { m } = useI18n();
  return (
    <div className="wrap page">
      <div className="empty">
        <h1>{m.notFound.title(what)}</h1>
        <p>{m.notFound.body}</p>
        <p>
          <Link className="btn" to="/apparatus">
            {m.notFound.catalog}
          </Link>{' '}
          <Link className="btn" to="/setups">
            {m.notFound.setups}
          </Link>
        </p>
      </div>
    </div>
  );
}
