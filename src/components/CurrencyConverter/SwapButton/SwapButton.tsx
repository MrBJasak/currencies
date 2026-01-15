import { Button } from 'flowbite-react';
import { IoMdSwap } from 'react-icons/io';
import type { SwapButtonProps } from './types';
export const SwapButton = ({ onSwap }: SwapButtonProps) => {
  return (
    <div className='flex items-center pt-8 shrink-0'>
      <Button onClick={onSwap} color='gray' className='rounded-full p-2' size='sm'>
        <IoMdSwap />
      </Button>
    </div>
  );
};
