import ExtendedForm from '@/components/extended-components/ExtendedForm';
import DepartmentForm from './DepartmentForm';
import { useCreateDepartment } from '../hooks/useCreateDepartment';

interface AddDepartmentProps {
  handleCloseModal: () => void;
}

const CreateDepartment = ({ handleCloseModal }: AddDepartmentProps) => {
  const department = useCreateDepartment({ handleCloseModal });
  return (
    <ExtendedForm
      formik={department.formik}
      isSubmitting={department.isLoading}
      submitText="Create Department"
    >
      <DepartmentForm />
    </ExtendedForm>
  );
};

export default CreateDepartment;
