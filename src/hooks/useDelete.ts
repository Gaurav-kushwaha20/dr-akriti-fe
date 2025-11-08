import { useDeleteDataMutation } from '@/api/api';
import useDisclosure from '@/hooks/useDisclousre';
import { showSuccessMessage } from '@/utils/toast';
import { updateSearchParams } from '@/utils/updateSearchParams';
import useStringState from '@/utils/useStringState';
import { useEffect } from 'react';
import { SetURLSearchParams } from 'react-router-dom';

interface IProps {
  searchParams: URLSearchParams;
  setSearchParams: SetURLSearchParams;
  endpoints: string;
  invalidates?: string[];
}

export const useDelete = ({ searchParams, setSearchParams, endpoints, invalidates }: IProps) => {
  const [deleteEntry, { isLoading }] = useDeleteDataMutation();
  const deleteState = useDisclosure(false);
  const deleteIdState = useStringState();
  useEffect(() => {
    const deleteIdParams = searchParams.get('delete_id');
    const deleteParams = searchParams.get('delete');
    if (deleteParams === 'active') deleteState.open();
    if (deleteIdParams) deleteIdState.setValue(deleteIdParams);
  }, [searchParams]);

  const handleCancel = () => {
    searchParams.delete('delete');
    searchParams.delete('delete_id');
    setSearchParams(searchParams, { replace: true });
    deleteState.close();
  };

  const handleDelete = async () => {
    const response = (await deleteEntry({
      url: endpoints.replace(':id', deleteIdState.values),
      invalidateTag: [...invalidates!],
    })) as { data: { message: string } };
    if (response?.data?.message) showSuccessMessage(response?.data?.message);
  };

  const handleOpenModal = (id: string) =>
    updateSearchParams(searchParams, setSearchParams, {
      delete: 'active',
      delete_id: id,
    });
  return {
    handleCancel,
    idOpen: deleteState.isOpen,
    deleteId: deleteIdState.values,
    handleDelete,
    isLoading,
    handleOpenModal,
  };
};
