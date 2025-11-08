import { X } from 'lucide-react';
import React from 'react';
import DatePicker from 'react-datepicker';

interface IProps {
  value: Date | string | null;
  setValue: (value: Date | null) => void;
}

export function parseDateOrNull(value: string | Date | null): Date | null {
  return value && !isNaN(Date.parse(value.toString())) ? new Date(value) : null;
}

const InputDate: React.FC<IProps> = ({ setValue, value }) => {
  return (
    <div className="relative">
      <DatePicker
        selected={parseDateOrNull(value)}
        onChange={(date) => setValue(date || new Date())}
        dateFormat="yyyy-MM-dd"
        placeholderText="Select a date"
        className="w-full border border-gray-300 rounded px-3 py-2 text-sm 
            focus:outline-none focus:ring-2 focus:ring-primary-500 
            cursor-pointer"
        calendarClassName="rounded-lg shadow-lg border border-gray-200"
      />
      <button
        className="absolute cursor-pointer right-2 top-1/2 -translate-y-1/2"
        onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
          e.preventDefault();
          setValue(null);
        }}
      >
        <X size={14} />
      </button>
    </div>
  );
};

export default InputDate;
