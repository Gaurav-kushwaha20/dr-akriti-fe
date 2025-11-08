import { deleteSearchParams, updateSearchParams } from '@/utils/updateSearchParams';
import { SetURLSearchParams } from 'react-router-dom';
import useDisclosure from './useDisclousre';
import { useEffect } from 'react';

interface IProps {
  searchParams: URLSearchParams;
  setSearchParams: SetURLSearchParams;
}

export const useAddModal = ({ searchParams, setSearchParams }: IProps) => {
  const isOpen = useDisclosure();
  const addParams = searchParams.get('add') ?? 'inactive';
  useEffect(() => {
    if (addParams === 'active') isOpen.open();
    else isOpen.close();
  }, [searchParams]);

  const handleOpenModal = () => {
    updateSearchParams(searchParams, setSearchParams, { add: 'active' });
  };

  const handleCloseModal = () => {
    deleteSearchParams(searchParams, setSearchParams, ['add']);
  };

  return { handleOpenModal, isOpen: isOpen.isOpen, handleCloseModal: handleCloseModal };
};
