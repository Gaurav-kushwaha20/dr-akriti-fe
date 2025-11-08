import InputDate from '@/components/form/InputDate';
import InputText from '@/components/form/FormTextField';
import FormSelect from '@/components/form/FormSelect';
import InputTime from '@/components/form/InputTime';

const AppointmentForm = () => {
  return (
    <div className="w-full space-y-5">
      <FormSelect
        label="Name"
        name="name"
        options={[
          { label: 'Ram Shankar Karki', value: 'user1' },
          { label: 'Shyam Bahadur', value: 'ifjdsf' },
        ]}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* <FormSelect
          label="Select Department"
          name="department"
          placeholder="Select Department"
          options={[
            { label: "Cardiology", value: "cardiology" },
            { label: "Neurology", value: "neurology" },
            { label: "Orthopedics", value: "orthopedics" },
          ]}
        /> */}

        <FormSelect
          label="Department"
          name="department"
          options={[
            { label: 'Pre-IVF', value: 'user1' },
            { label: 'Intra-IVF', value: 'ifjdsf' },
          ]}
        />
        <FormSelect
          label="Service Type"
          name="serviceType"
          options={[
            { label: 'IVF Cycle', value: 'user1' },
            { label: 'Shyam Bahadur', value: 'ifjdsf' },
          ]}
        />
        <FormSelect
          label="Doctor"
          name="doctor"
          options={[
            { label: 'Dr. Smith', value: 'user1' },
            { label: 'Dr. Johnson', value: 'ifjdsf' },
          ]}
        />
        <FormSelect
          label="Appointment Type"
          name="appointmentType"
          options={[
            { label: 'New Patient', value: 'new_patient' },
            { label: 'Follow-up', value: 'follow_up' },
          ]}
        />
      </div>

      <FormSelect
        label="Clinic"
        name="clinic"
        options={[
          { label: 'Clinic A', value: 'clinic_a' },
          { label: 'Clinic B', value: 'clinic_b' },
        ]}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormSelect
          label="Payment Method"
          name="paymentMethod"
          options={[
            { label: 'Credit Card', value: 'credit_card' },
            { label: 'PayPal', value: 'paypal' },
          ]}
        />
        <InputText label="Amount" name="amount" placeholder="Enter Amount" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <InputDate label="Appointment Date" name="appointmentDate" />
        <InputTime label="Start Time" name="startTime" />
        <InputTime label="End Time" name="endTime" />
      </div>
    </div>
  );
};

export default AppointmentForm;
