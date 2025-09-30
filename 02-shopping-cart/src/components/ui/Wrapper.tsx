import React from 'react';

type WrapperProps = {
  children: React.ReactNode;
};
export default function Wrapper({ children }: WrapperProps) {
  return (
    <main className="lg:w-5xl 2xl:w-6xl 2xl:max-w-7xl mx-auto pb-30">
      {children}
    </main>
  );
}
