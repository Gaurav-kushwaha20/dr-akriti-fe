import FormSelect from '@/components/form/FormSelect';
import InputText from '@/components/form/FormTextField';

const SuperAdminForm = () => {
  return (
    <div className="w-full space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <InputText label="First Name" name="firstName" placeholder="First Name" />
        <InputText label="Last Name" name="lastName" placeholder="Last Name" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <InputText label="Email" name="email" type="email" placeholder="Email" />
        <InputText label="Phone Number" name="phoneNumber" type="tel" placeholder="Phone Number" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormSelect
          label="Role"
          name="role"
          options={[
            { label: 'Admin', value: 'admin' },
            { label: 'Super Admin', value: 'superAdmin' },
          ]}
          placeholder="Role"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <InputText label="User Name" name="userName" type="text" placeholder="User Name" />
        <InputText label="Password" name="password" type="password" placeholder="Password" />
      </div>
    </div>
  );
};

export default SuperAdminForm;
