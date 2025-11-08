import ExtendedForm from '@/components/extended-components/ExtendedForm';
import { useCreateFeature } from './hooks/useCreateFeature';
import FeatureForm from './FeatureForm';

interface AddFeatureProps {
  handleCloseModal: () => void;
}

const AddFeature = ({ handleCloseModal }: AddFeatureProps) => {
  const feature = useCreateFeature({ handleCloseModal });
  return (
    <ExtendedForm formik={feature.formik} isSubmitting={feature.isLoading} submitText="Add">
      <FeatureForm />
    </ExtendedForm>
  );
};

export default AddFeature;
