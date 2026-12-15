import { createContext, useContext, type HTMLAttributes, type InputHTMLAttributes } from "react";

const RadioContext = createContext<{ value?: string; onChange?: (value: string) => void }>({});

export function RadioGroup({
  value,
  onValueChange,
  ...props
}: HTMLAttributes<HTMLDivElement> & { value?: string; onValueChange?: (value: string) => void }) {
  return (
    <RadioContext.Provider value={{ value, onChange: onValueChange }}>
      <div role="radiogroup" {...props} />
    </RadioContext.Provider>
  );
}

export function RadioGroupItem({ value, ...props }: InputHTMLAttributes<HTMLInputElement> & { value: string }) {
  const group = useContext(RadioContext);
  return (
    <input
      type="radio"
      value={value}
      checked={group.value === value}
      onChange={() => group.onChange?.(value)}
      {...props}
    />
  );
}
