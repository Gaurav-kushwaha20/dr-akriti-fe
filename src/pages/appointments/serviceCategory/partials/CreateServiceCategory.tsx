import ExtendedForm from '@/components/extended-components/ExtendedForm';
import ServiceCategoryForm from './ServiceCategoryForm';
import { useCreateServiceCategory } from '../hooks/useCreateServiceCategory';

interface IProps {
  handleCloseModal: () => void;
}

const CreateServiceCategory: React.FC<IProps> = ({ handleCloseModal }) => {
  const appointment = useCreateServiceCategory({ handleCloseModal });
  return (
    <ExtendedForm
      formik={appointment.formik}
      isSubmitting={appointment.isLoading}
      submitText="Create Service"
    >
      <ServiceCategoryForm />
    </ExtendedForm>
  );
};

export default CreateServiceCategory;
