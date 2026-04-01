import React from 'react';
import { cn } from '../lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, className, ...props }) => {
  const id = React.useId();
  return (
    <div className="flex flex-col gap-2 w-full">
      {label && <label htmlFor={id} className="font-black uppercase tracking-tight text-sm">{label}</label>}
      <input
        id={id}
        className={cn(
          "neo-border-3 p-3 bg-white dark:bg-dark-bg focus:outline-none focus:bg-primary/10 transition-colors placeholder:text-gray-400",
          className
        )}
        {...props}
      />
    </div>
  );
};

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
}

export const Select: React.FC<SelectProps> = ({ label, options, className, ...props }) => {
  const id = React.useId();
  return (
    <div className="flex flex-col gap-2 w-full">
      {label && <label htmlFor={id} className="font-black uppercase tracking-tight text-sm">{label}</label>}
      <select
        id={id}
        className={cn(
          "neo-border-3 p-3 bg-white dark:bg-dark-bg focus:outline-none focus:bg-primary/10 transition-colors appearance-none cursor-pointer",
          className
        )}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};
