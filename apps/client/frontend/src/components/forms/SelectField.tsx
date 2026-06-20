import { forwardRef } from 'react';
import { UseFormRegister, FieldValues, FieldErrors } from 'react-hook-form';

interface SelectFieldProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  name: string;
  register?: UseFormRegister<FieldValues>;
  errors?: FieldErrors<FieldValues>;
  options: Array<{ value: string; label: string }>;
  required?: boolean;
}

export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(
  ({ label, name, register, errors, options, required, className = '', ...props }, ref) => {
    const hasError = errors && errors[name];

    return (
      <div className={className}>
        <label htmlFor={name} className="form-label">
          {label}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
        <select
          id={name}
          {...(register ? register(name) : {})}
          {...props}
          className={`form-select ${hasError ? 'border-red-500 focus:ring-red-500' : ''}`}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {hasError && (
          <p className="text-xs text-red-600 mt-1">
            {String((errors as any)?.[name]?.message || 'This field is required')}
          </p>
        )}
      </div>
    );
  }
);