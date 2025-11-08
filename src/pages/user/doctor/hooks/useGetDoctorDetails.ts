import { useGetDataQuery } from '@/api/api';
import { IDetailsProps } from '@/types';
import { IDoctor } from '../Interface/IDoctor';

export const useGetDoctorDetails = ({}: IDetailsProps) => {
  const {
    data,
    isLoading,
    isError,
    isSuccess,
    refetch: refetchDoctorDetails,
  } = useGetDataQuery<{
    data: IDoctor;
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
    refetchDoctorDetails,
  };
};
