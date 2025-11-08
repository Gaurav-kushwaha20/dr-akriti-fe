import InputDate from '@/components/form/InputDate';
import { InputFile } from '@/components/form/InputFile';
import InputText from '@/components/form/FormTextField';
import FormSelect from '@/components/form/FormSelect';

const Step1Form = () => {
  return (
    <div>
      <div className="gap-5 grid grid-cols-1 sm:grid-cols-2 mt-2 w-full">
        <InputText label="First Name" name="firstName" placeholder="Enter Your First Name" />
        <InputText label="Last Name" name="lastName" placeholder="Enter Your Last Name" />
        <InputText label="Email" name="email" placeholder="Enter Your Email Address" />
        <InputText label="Phone Number" name="phone" placeholder="Enter Your Phone Number" />
        <FormSelect
          label="Gender"
          name="gender"
          options={[
            { label: 'Male', value: 'male' },
            { label: 'Female', value: 'female' },
            { label: 'Other', value: 'other' },
          ]}
        />
        <InputDate
          label="Date of Birth"
          name="dateOfBirth"
          placeholder="Enter Your Date of Birth"
        />
      </div>
      <InputFile
        label="Profile Picture"
        name="profilePicture"
        placeholder="Upload Your Profile Picture"
      />
    </div>
  );
};

export default Step1Form;
