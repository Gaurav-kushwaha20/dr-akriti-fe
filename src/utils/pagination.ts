import { useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { OnChangeFn, PaginationState } from '@tanstack/react-table';

export const usePagination = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Initialize from URL
  const initialPage = Number(searchParams.get('page') || 1);
  const initialPageSize = Number(searchParams.get('pageSize') || 5);

  // Local state for React Table
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: initialPage - 1,
    pageSize: initialPageSize,
  });

  // Sync state → URL
  const handlePaginationChange: OnChangeFn<PaginationState> = (updater) => {
    const newPagination = typeof updater === 'function' ? updater(pagination) : updater;

    setPagination(newPagination);

    setSearchParams((prev) => {
      prev.set('page', (newPagination.pageIndex + 1).toString());
      prev.set('pageSize', newPagination.pageSize.toString());
      return prev;
    });
  };

  // Sync URL → state (when user manually edits query params)
  useEffect(() => {
    const page = Number(searchParams.get('page') || 1);
    const pageSize = Number(searchParams.get('pageSize') || 5);

    setPagination({
      pageIndex: page - 1,
      pageSize,
    });
  }, [searchParams]);

  return { pagination, handlePaginationChange };
};
