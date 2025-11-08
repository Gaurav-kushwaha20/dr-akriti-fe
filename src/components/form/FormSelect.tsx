import { useField } from 'formik';
import Select from 'react-select';
import { ComponentProps } from 'react';
import { ErrorMessage } from 'formik';

interface IReactSelect extends ComponentProps<'input'> {
  name: string;
  label: string;
  options: { value: string | boolean; label: string }[];
  className?: string;
  labelClassName?: string;
}

const FormSelect: React.FC<IReactSelect> = ({
  name,
  label,
  options,
  className,
  labelClassName,
  disabled,
  placeholder,
}) => {
  const [field, meta, helpers] = useField(name);

  // Find the currently selected value
  const selectedOption = options?.find((opt) => opt.value === field.value) || null;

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
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && (
        <label
          className={`typo-manrope-small-body-text-medium text-text-500 ${labelClassName}`}
          htmlFor={name}
        >
          {label}
        </label>
      )}

      <Select
        id={name}
        instanceId={name}
        options={options}
        value={selectedOption}
        onChange={(option) => helpers.setValue((option as any)?.value)}
        onBlur={() => helpers.setTouched(true)}
        placeholder={placeholder}
        isSearchable
        isDisabled={disabled}
        classNames={{
          control: () => `
                  !p-1.5 !border !rounded-lg !bg-form-color 
                  typo-manrope-small-body-text-medium text-text-400
                  ${getBorderClass()}
               `,
          placeholder: () => 'typo-manrope-small-body-text-medium text-Black-200',
          input: () => 'typo-manrope-small-body-text-medium text-text-400',
          option: () => 'typo-manrope-small-body-text-medium',
          singleValue: () => 'typo-manrope-small-body-text-medium text-text-400',
        }}
      />

      <ErrorMessage name={name} component="div" className="text-red-500 text-sm" />
    </div>
  );
};

export default FormSelect;
