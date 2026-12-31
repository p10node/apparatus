import { Fragment } from 'react';

/** Renders an interface string, turning *this part* into <em>. Keeps interface text as plain, translatable strings with no HTML. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/\*([^*]+)\*/);
  return (
    <>
      {parts.map((p, i) => (i % 2 ? <em key={i}>{p}</em> : <Fragment key={i}>{p}</Fragment>))}
    </>
  );
}
