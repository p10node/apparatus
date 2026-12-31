import { useSyncExternalStore } from 'react';
import { useSearchParams } from 'react-router-dom';

const noop = () => () => {};

/**
 * false khi dựng trên máy chủ và trong lần hydrate đầu tiên, true từ lần vẽ sau đó (và ngay từ đầu nếu không hydrate).
 * Dùng cho phần giao diện phụ thuộc thứ máy chủ không biết, để HTML dựng sẵn và lần hydrate khớp nhau.
 */
export const useHydrated = () => useSyncExternalStore(noop, () => true, () => false);

const EMPTY = new URLSearchParams();

/**
 * Như useSearchParams, nhưng trả về rỗng cho tới khi hydrate xong. Trang dựng sẵn không có ?query
 * (một tệp HTML cho mỗi đường dẫn), nên bộ lọc trên URL chỉ được áp sau khi hydrate, không làm lệch HTML.
 */
export function useUrlParams(): ReturnType<typeof useSearchParams> {
  const [params, setParams] = useSearchParams();
  return [useHydrated() ? params : EMPTY, setParams];
}
