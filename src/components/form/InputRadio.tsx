import React from 'react';
import { ErrorMessage, useField } from 'formik';
import { cn } from '@/lib/utils';

interface IRadioOption {
  value: string;
  label: string;
}

interface IRadioInput extends React.InputHTMLAttributes<HTMLInputElement> {
  name: string;
  label?: string;
  options: IRadioOption[];
  className?: string;
  labelClassName?: string;
  optionLabelClassName?: string;
  containerClassName?: string;
  optionWrapperClassname?: string;
}

const InputRadio: React.FC<IRadioInput> = ({
  name,
  label,
  options,
  labelClassName,
  className,
  optionLabelClassName,
  optionWrapperClassname,
  containerClassName,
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
    <div className={`flex flex-col gap-2 ${containerClassName}`}>
      {label && (
        <label className={`typo-manrope-small-body-text-medium text-text-500 ${labelClassName}`}>
          {label}
        </label>
      )}

      <div className={cn('flex flex-col gap-3 py-3', optionWrapperClassname)}>
        {options.map((option) => (
          <div key={option.value} className="flex items-center gap-2">
            <input
              id={`${name}-${option.value}`}
              type="radio"
              className={`w-5 h-5 rounded-full accent-text-500 ${getBorderClass()} ${className}`}
              {...field}
              value={option.value}
              checked={field.value === option.value}
              {...props}
            />
            <label
              htmlFor={`${name}-${option.value}`}
              className={`typo-manrope-extra-small-body-text-semi-bold text-text-500 ${optionLabelClassName}`}
            >
              {option.label}
            </label>
          </div>
        ))}
      </div>

      <ErrorMessage name={name} component="div" className="text-red-500 text-sm" />
    </div>
  );
};

export default InputRadio;
