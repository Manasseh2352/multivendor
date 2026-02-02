interface LoadingProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  className?: string;
}

export default function Loading({
  size = 'md',
  text = 'Loading...',
  className = ''
}: LoadingProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <div className={`flex flex-col items-center justify-center p-8 ${className}`}>
      <div className={`${sizeClasses[size]} border-4 border-muted border-t-primary rounded-full animate-spin mb-4`}></div>
      {text && <p className="text-muted-foreground text-center">{text}</p>}
    </div>
  );
}