import { Fragment } from 'react';

/** Hiện một chuỗi chữ giao diện, đổi *đoạn này* thành <em>. Giữ chữ giao diện là chuỗi thuần, dịch được, không chứa HTML. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/\*([^*]+)\*/);
  return (
    <>
      {parts.map((p, i) => (i % 2 ? <em key={i}>{p}</em> : <Fragment key={i}>{p}</Fragment>))}
    </>
  );
}
