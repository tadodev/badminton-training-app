import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export const Card = ({ children, className = '', hover = false }: CardProps) => {
    return (
        <div className={`bg-white rounded-xl border-2 border-gray-200 p-4 transition ${hover ? 'hover:border-indigo-300' : ''} ${className}`}>
            {children}
        </div>
    );
};
