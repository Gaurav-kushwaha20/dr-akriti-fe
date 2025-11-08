import ExtendedForm from '@/components/extended-components/ExtendedForm';
import { useCreateFinance } from '../hooks/useCreateFinance';
import FinanceForm from './FinanceForm';

interface IProps {
  handleCloseModal: () => void;
}

const CreateFinance: React.FC<IProps> = ({ handleCloseModal }) => {
  const finance = useCreateFinance({ handleCloseModal });
  return (
    <ExtendedForm
      formik={finance.formik}
      isSubmitting={finance.isLoading}
      submitText="Create Finance For Doctor"
    >
      <FinanceForm />
    </ExtendedForm>
  );
};

export default CreateFinance;
