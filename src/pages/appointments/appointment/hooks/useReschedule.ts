import { SetURLSearchParams } from 'react-router-dom';
import { useEffect } from 'react';
import { deleteSearchParams, updateSearchParams } from '@/utils/updateSearchParams';
import useStringState from '@/utils/useStringState';
import useDisclosure from '@/hooks/useDisclousre';

interface IProps {
  searchParams: URLSearchParams;
  setSearchParams: SetURLSearchParams;
}

export const useRescheduleModal = ({ searchParams, setSearchParams }: IProps) => {
  const isOpen = useDisclosure();
  const updateIdState = useStringState();
  const updateParams = searchParams.get('reschedule') ?? 'inactive';
  const updateIdParams = searchParams.get('reschedule_id');

  useEffect(() => {
    if (updateParams === 'active' && updateIdParams) {
      isOpen.open();
      updateIdState.setValue(updateIdParams);
    } else isOpen.close();
  }, [searchParams]);

  const handleOpenModal = (id: string) => {
    updateSearchParams(searchParams, setSearchParams, { reschedule: 'active', reschedule_id: id });
  };

  const handleCloseModal = () => {
    deleteSearchParams(searchParams, setSearchParams, ['reschedule', 'reschedule_id']);
  };

  return {
    isOpen: isOpen.isOpen,
    updateId: updateIdState.values,
    handleOpenModal,
    handleCloseModal,
  };
};
