import { InputHTMLAttributes } from 'react';

interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  placeholder?: string;
  onSearchChange?: (value: string) => void;
}

export default function SearchInput({
  placeholder = "Search...",
  onSearchChange,
  className = '',
  ...props
}: SearchInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    onSearchChange?.(value);
    props.onChange?.(e);
  };

  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <svg className="h-5 w-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <input
        type="text"
        placeholder={placeholder}
        className={`pl-10 pr-4 py-2 border outline-none border-border bg-background text-foreground rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent w-full ${className}`}
        onChange={handleChange}
        {...props}
      />
    </div>
  );
}