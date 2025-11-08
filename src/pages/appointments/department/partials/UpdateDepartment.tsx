import ExtendedForm from '@/components/extended-components/ExtendedForm';
import DepartmentForm from './DepartmentForm';
import { useUpdateDepartment } from '../hooks/useUpdateDepartment';

interface AddDepartmentProps {
  handleCloseModal: () => void;
  id: string | null | undefined;
}

const UpdateDepartment = ({ handleCloseModal, id }: AddDepartmentProps) => {
  if (!id) return;
  const department = useUpdateDepartment({ handleCloseModal, id });
  return (
    <ExtendedForm
      formik={department.formik}
      isSubmitting={department.isLoading}
      submitText="Update Department"
    >
      <DepartmentForm />
    </ExtendedForm>
  );
};

export default UpdateDepartment;
