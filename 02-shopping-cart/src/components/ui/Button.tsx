import type { ComponentProps } from 'react';
import type React from 'react';

type ButtonProps = {
  children: React.ReactNode;
  className?: string;
} & ComponentProps<'button'>;

export const Button = ({ children, className, ...rest }: ButtonProps) => {
  return (
    <button
      className={`flex items-center justify-center bg-amber-300 text-gray-800 hover:bg-amber-400 cursor-pointer font-medium disabled:bg-gray-200  disabled:hover:bg-gray-200 disabled:cursor-not-allowed ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};
