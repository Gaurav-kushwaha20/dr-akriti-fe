import { useGetDataQuery } from '@/api/api';
import { IDetailsProps } from '@/types';
import { IAdmin } from '../Interface/IAdmin';

export const useGetAdminDetails = ({}: IDetailsProps) => {
  const {
    data,
    isLoading,
    isError,
    isSuccess,
    refetch: refetchAdminDetails,
  } = useGetDataQuery<{
    data: IAdmin;
    isLoading: boolean;
    isError: boolean;
    isSuccess: boolean;
  }>({
    // url: endpoints.membershipStatus.details.replace("id", id),
    url: '',
  });
  return {
    data,
    isLoading,
    isError,
    isSuccess,
    refetchAdminDetails,
  };
};
