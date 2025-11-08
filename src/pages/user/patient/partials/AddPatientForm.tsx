import FormSelect from '@/components/form/FormSelect';
import InputText from '@/components/input/InputText';

const AddPatientForm = () => {
  return (
    <div className="w-full space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <InputText label="Full Name" name="fullName" placeholder="Enter Full Name" />
        <InputText label="User Name" name="userName" placeholder="Enter User Name" />
        <InputText label="Email" name="email" type="email" placeholder="Enter Email" />
        <InputText
          label="Phone Number"
          name="phoneNumber"
          type="tel"
          placeholder="Enter Phone Number"
        />
        <FormSelect
          label="User Type"
          name="userType"
          placeholder="Select User Type"
          options={[
            { label: 'Pre-IVF', value: 'Pre-IVF' },
            { label: 'Active-IVF', value: 'Active-IVF' },
            { label: 'General', value: 'General' },
          ]}
        />
        <FormSelect
          label="Treatment Interest"
          name="treatmentInterest"
          placeholder="Select Treatment Interest"
          options={[
            { label: 'IVF', value: 'IVF' },
            { label: 'Consultation', value: 'Consultation' },
          ]}
        />
      </div>
    </div>
  );
};

export default AddPatientForm;
