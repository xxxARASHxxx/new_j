import React from 'react';
import { cn } from '../lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'white' | 'primary' | 'success' | 'warning' | 'danger' | 'purple' | 'orange';
}

export const Card: React.FC<CardProps> = ({ children, className, variant = 'white' }) => {
  const variants = {
    white: 'bg-white dark:bg-dark-card',
    primary: 'bg-primary',
    success: 'bg-success',
    warning: 'bg-warning',
    danger: 'bg-danger',
    purple: 'bg-purple text-white',
    orange: 'bg-orange text-white',
  };

  return (
    <div className={cn(
      'neo-border-3 neo-shadow p-6 rounded-none',
      variants[variant],
      className
    )}>
      {children}
    </div>
  );
};
