import type { ReactNode, ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  isLoading?: boolean;
}

export const Button = ({ 
  children, 
  variant = 'primary', 
  isLoading, 
  className = "", 
  ...props 
}: ButtonProps) => {
  const baseStyles = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-all hover:scale-[1.02] disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-dashboard-primary text-white shadow-lg hover:bg-dashboard-primary/90",
    secondary: "bg-dashboard-secondary text-white shadow-md hover:bg-dashboard-secondary/90",
    outline: "border border-dashboard-primary text-dashboard-primary hover:bg-dashboard-primary hover:text-white",
    ghost: "text-dashboard-text-main/70 hover:bg-dashboard-outline/20 hover:text-dashboard-text-main",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`} 
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : children}
    </button>
  );
};
