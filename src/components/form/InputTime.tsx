import React from 'react';
import { useField } from 'formik';

interface InputTimeProps {
  label: string;
  name: string;
  placeholder?: string;
  required?: boolean;
  timeIntervals?: number;
}

const InputTime: React.FC<InputTimeProps> = ({
  label,
  name,
  placeholder,
  required,
  timeIntervals = 15,
}) => {
  const [field, meta, helpers] = useField<string | null>(name);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    helpers.setValue(val === '' ? null : val);
  };

  const handleBlur = () => helpers.setTouched(true);

  const getBorderClass = () => {
    if (meta.touched && meta.error) return 'border-error';
    if (meta.touched && !meta.error) return 'border-Black-100';
    return 'border-Black-200';
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="block mb-1 typo-manrope-small-body-text-medium">
        {label}
        {required && <span className="text-red-600">*</span>}
      </label>

      <input
        type="time"
        value={field.value ?? ''}
        onChange={handleChange}
        onBlur={handleBlur}
        placeholder={placeholder}
        step={timeIntervals * 60}
        className={`w-full p-3 border rounded-[12px] ${getBorderClass()}`}
      />

      {meta.touched && meta.error && <p className="mt-1 typo-error">{`${meta.error}`}</p>}
    </div>
  );
};

export default InputTime;
