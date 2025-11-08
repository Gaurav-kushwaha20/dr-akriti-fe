import { SetURLSearchParams } from 'react-router-dom';
import useDisclosure from './useDisclousre';
import { useEffect } from 'react';
import { deleteSearchParams, updateSearchParams } from '@/utils/updateSearchParams';
import useStringState from '@/utils/useStringState';

interface IProps {
  searchParams: URLSearchParams;
  setSearchParams: SetURLSearchParams;
}

export const useUpdateModal = ({ searchParams, setSearchParams }: IProps) => {
  const isOpen = useDisclosure();
  const updateIdState = useStringState();
  const updateParams = searchParams.get('update') ?? 'inactive';
  const updateIdParams = searchParams.get('update_id');

  useEffect(() => {
    if (updateParams === 'active' && updateIdParams) {
      isOpen.open();
      updateIdState.setValue(updateIdParams);
    } else isOpen.close();
  }, [searchParams]);

  const handleOpenModal = (id: string) => {
    updateSearchParams(searchParams, setSearchParams, { update: 'active', update_id: id });
  };

  const handleCloseModal = () => {
    deleteSearchParams(searchParams, setSearchParams, ['update', 'update_id']);
  };

  return {
    isOpen: isOpen.isOpen,
    updateId: updateIdState.values,
    handleOpenModal,
    handleCloseModal,
  };
};
