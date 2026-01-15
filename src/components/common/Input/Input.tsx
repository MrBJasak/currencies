import { TextInput } from 'flowbite-react';
import type { InputProps } from './types';

export const Input = ({ label, value, onChange, placeholder = '', disabled = false, type = 'text' }: InputProps) => {
  return (
    <div className='mt-3'>
      <label className='text-sm font-medium text-gray-900 block mb-1'>{label}</label>
      <TextInput
        type={type}
        value={value}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        placeholder={placeholder}
        disabled={disabled}
      />
    </div>
  );
};
