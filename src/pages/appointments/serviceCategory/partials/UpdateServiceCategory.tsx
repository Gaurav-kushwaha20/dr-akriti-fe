import ExtendedForm from '@/components/extended-components/ExtendedForm';
import React from 'react';
import ServiceCategoryForm from './ServiceCategoryForm';
import { useUpdateServiceCategory } from '../hooks/useUpdateServiceCategory';

interface IProps {
  id: string | null | undefined;
  handleCloseModal: () => void;
}
const UpdateServiceCategory: React.FC<IProps> = ({ handleCloseModal, id }) => {
  if (!id) return;
  const serviceCategory = useUpdateServiceCategory({ id, handleCloseModal });
  return (
    <ExtendedForm formik={serviceCategory.formik} isSubmitting={serviceCategory.isLoading}>
      <ServiceCategoryForm />
    </ExtendedForm>
  );
};

export default UpdateServiceCategory;
