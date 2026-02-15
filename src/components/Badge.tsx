import React from 'react';
import { cn } from '../lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'purple' | 'orange' | 'gray';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'gray', className }) => {
  const variants = {
    primary: 'bg-primary text-neo-text',
    success: 'bg-success text-neo-text',
    warning: 'bg-warning text-neo-text',
    danger: 'bg-danger text-neo-text',
    purple: 'bg-purple text-white',
    orange: 'bg-orange text-white',
    gray: 'bg-gray-200 text-neo-text dark:bg-gray-700 dark:text-white',
  };

  return (
    <span className={cn(
      'neo-border-2 px-3 py-1 text-xs font-black uppercase tracking-tight',
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
};
