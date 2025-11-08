import React from 'react';
import { ErrorMessage, useField } from 'formik';
import { cn } from '@/lib/utils';

interface IInputText extends React.InputHTMLAttributes<HTMLInputElement> {
  name: string;
  label: string;
  className?: string;
  labelClassName?: string;
  mainWrapperClassName?: string;
}

const FormInputField: React.FC<IInputText> = ({
  name,
  label,
  labelClassName,
  className,
  mainWrapperClassName,
  ...props
}) => {
  const [field, meta] = useField(name);

  const getBorderClass = () => {
    if (meta.touched && meta.error) {
      return 'border-error';
    }
    if (meta.touched && !meta.error) {
      return 'border-secondary-100';
    }
    return 'border-secondary-50';
  };

  return (
    <div className={cn(`w-full flex flex-col gap-2`, mainWrapperClassName)}>
      {label && (
        <label
          className={`typo-manrope-small-body-text-medium text-text-500 ${labelClassName}`}
          htmlFor={name}
        >
          {label}
        </label>
      )}
      <input
        id={name}
        type="text"
        className={cn(
          `w-full p-3 bg-secondary-50 typo-manrope-medium-body-text-medium text-text-300 rounded-[12px] border focus:outline-none placeholder:typo-manrope-medium-body-text-medium ${className} ${getBorderClass()}`
        )}
        {...field}
        {...props}
      />
      <ErrorMessage name={name} component="div" className="typo-error" />
    </div>
  );
};

export default FormInputField;
