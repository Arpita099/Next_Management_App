import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  onClick,
  hoverable = false,
}) => {
  const hoverStyles = hoverable
    ? 'cursor-pointer transition-all duration-200 hover:shadow-xl hover:-translate-y-1'
    : '';

  return (
    <div
      className={`bg-white rounded-lg shadow-md border border-gray-200 p-6 ${hoverStyles} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};
