import { Dropdown, DropdownItem, TextInput } from 'flowbite-react';
import { useMemo, useState } from 'react';
import { useDebounce } from '../../../hooks/useDebounce';
import type { SelectProps } from './types';

export const Select = ({ value, options, onChange, label, disabled }: SelectProps) => {
  const selectedOption = options.find((opt) => opt.value === value);
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const filteredOptions = useMemo(() => {
    if (!debouncedSearchTerm) return options;

    return options.filter((option) => option.label.toLowerCase().includes(debouncedSearchTerm.toLowerCase()));
  }, [options, debouncedSearchTerm]);

  return (
    <div className='flex flex-col w-full'>
      {label && <label className='text-sm font-medium text-gray-900'>{label}</label>}
      <Dropdown
        label={selectedOption?.label || 'Select an option'}
        dismissOnClick={true}
        disabled={disabled}
        style={{
          width: '100%',
          backgroundColor: 'white',
          color: 'black',
          border: '1px solid #d1d5db',
        }}
      >
        <div className='p-2 border-b border-gray-200 bg-gray-800' onClick={(e) => e.stopPropagation()}>
          <TextInput
            type='text'
            placeholder='Search...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sizing='sm'
            style={{
              width: '100%',
              backgroundColor: 'white',
              color: 'black',
              border: '1px solid #d1d5db',
            }}
            autoFocus
            onKeyDown={(e) => e.stopPropagation()}
          />
        </div>
        <div className='max-h-60 overflow-y-auto bg-gray-800'>
          {filteredOptions.length > 0 ? (
            filteredOptions.map((option) => (
              <DropdownItem
                key={option.value}
                style={{
                  backgroundColor: 'white',
                  color: 'black',
                  border: '1px solid #d1d5db',
                }}
                onClick={() => {
                  if (!option.disabled) {
                    onChange(option.value);
                    setSearchTerm('');
                  }
                }}
                className={`text-white hover:bg-gray-700 ${option.disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                disabled={option.disabled}
              >
                {option.label}
              </DropdownItem>
            ))
          ) : (
            <div className='px-4 py-2 text-sm text-gray-400 bg-gray-800'>No results found</div>
          )}
        </div>
      </Dropdown>
    </div>
  );
};
