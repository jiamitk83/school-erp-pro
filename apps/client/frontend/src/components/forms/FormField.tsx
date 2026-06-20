import { forwardRef } from 'react';
import { UseFormRegister, FieldValues, FieldErrors } from 'react-hook-form';

interface FormFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
  register?: UseFormRegister<FieldValues>;
  errors?: FieldErrors<FieldValues>;
  required?: boolean;
}

export const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
  ({ label, name, register, errors, required, className = '', ...props }, ref) => {
    const hasError = errors && errors[name];

    return (
      <div className={className}>
        <label htmlFor={name} className="form-label">
          {label}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
        <input
          id={name}
          {...(register ? register(name) : {})}
          {...props}
          className={`form-input ${hasError ? 'border-red-500 focus:ring-red-500' : ''}`}
        />
        {hasError && (
          <p className="text-xs text-red-600 mt-1">
            {String((errors as any)?.[name]?.message || 'This field is required')}
          </p>
        )}
      </div>
    );
  }
);