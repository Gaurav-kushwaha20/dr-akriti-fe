import { useState, useMemo } from 'react';

export const useRowSelection = <T>(data: T[]) => {
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());

  const toggleRow = (index: number) => {
    setSelectedRows((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) newSet.delete(index);
      else newSet.add(index);
      return newSet;
    });
  };

  const toggleAllRows = () => {
    setSelectedRows((prev) => {
      if (prev.size === data.length) return new Set();
      return new Set(data.map((_, idx) => idx));
    });
  };

  const allSelected = useMemo(() => selectedRows.size === data.length, [selectedRows, data]);

  return {
    selectedRows,
    setSelectedRows,
    toggleRow,
    toggleAllRows,
    allSelected,
  };
};
