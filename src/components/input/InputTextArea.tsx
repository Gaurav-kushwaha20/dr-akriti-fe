import { useState } from 'react';
import { ComponentProps } from 'react';

interface ITextArea extends ComponentProps<'textarea'> {
  name: string;
  label: string;
  placeholder?: string;
  labelClassName?: string;
  textareaClassName?: string;
  errorClassName?: string;
  rows?: number;
  required?: boolean;
  value?: string;
  error?: string;
}

const InputTextArea: React.FC<ITextArea> = ({
  name,
  label,
  placeholder,
  className,
  rows = 4,
  required,
  value,
  error,
  ...props
}) => {
  const [touched, setTouched] = useState(false);

  const handleBlur = () => {
    setTouched(true);
  };

  return (
    <div className={`flex flex-col gap-2`}>
      <label htmlFor={name}>
        {label}
        {required && <span className="text-red-600">*</span>}
      </label>
      <textarea
        id={name}
        className={`w-full p-3 rounded-lg border-[0.3px] ${className} ${
          touched && error ? 'border-red-500' : 'border-text-200'
        }`}
        placeholder={placeholder}
        rows={rows}
        value={value || ''}
        onBlur={handleBlur}
        {...props}
      />
      {touched && error && <p className={`text-red-500 italic`}>{error}</p>}
    </div>
  );
};

export default InputTextArea;
