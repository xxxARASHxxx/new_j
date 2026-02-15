import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'purple' | 'orange' | 'outline';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  ...props
}) => {
  const variants = {
    primary: 'bg-primary text-neo-text',
    success: 'bg-success text-neo-text',
    warning: 'bg-warning text-neo-text',
    danger: 'bg-danger text-neo-text',
    purple: 'bg-purple text-white',
    orange: 'bg-orange text-white',
    outline: 'bg-white text-neo-text',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    xl: 'px-10 py-5 text-xl',
  };

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      whileHover={{ translateX: -2, translateY: -2, boxShadow: '8px 8px 0px 0px #1A1A1A' }}
      className={cn(
        'neo-border-3 neo-shadow neo-interactive font-black uppercase tracking-tight flex items-center justify-center gap-2',
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className
      )}
      {...props as any}
    >
      {children}
    </motion.button>
  );
};
