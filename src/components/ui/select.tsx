import {
  createContext,
  useContext,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from "react";

type Option = { value: string; label: string };
const SelectContext = createContext<{
  value?: string;
  onValueChange?: (value: string) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  options: Option[];
}>({ open: false, setOpen: () => {}, options: [] });

export function Select({
  value,
  onValueChange,
  children,
}: {
  value?: string;
  onValueChange?: (value: string) => void;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const options: Option[] = [];
  const collect = (child: ReactNode) => {
    if (Array.isArray(child)) child.forEach(collect);
    else if (child && typeof child === "object" && "props" in child) {
      const element = child as React.ReactElement<{ value?: string; children?: ReactNode }>;
      if (element.type === SelectItem && element.props.value) {
        options.push({ value: element.props.value, label: String(element.props.children ?? "") });
      } else {
        collect(element.props.children);
      }
    }
  };
  collect(children);
  return (
    <SelectContext.Provider value={{ value, onValueChange, open, setOpen, options }}>
      <div className="relative">{children}</div>
    </SelectContext.Provider>
  );
}

export function SelectTrigger({
  children,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  const { open, setOpen } = useContext(SelectContext);
  return (
    <button
      type="button"
      aria-haspopup="listbox"
      aria-expanded={open}
      onClick={() => setOpen(!open)}
      className={`flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function SelectValue({ placeholder }: { placeholder?: string }) {
  const { value, options } = useContext(SelectContext);
  return <span className="truncate">{options.find((option) => option.value === value)?.label ?? placeholder ?? value}</span>;
}

export function SelectContent({ children, className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  const { open } = useContext(SelectContext);
  if (!open) return null;
  return (
    <div
      role="listbox"
      className={`absolute left-0 top-full z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border bg-popover p-1 text-popover-foreground shadow-md ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function SelectItem({
  value,
  children,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { value: string }) {
  const context = useContext(SelectContext);
  return (
    <button
      type="button"
      role="option"
      aria-selected={context.value === value}
      onClick={() => {
        context.onValueChange?.(value);
        context.setOpen(false);
      }}
      className={`block w-full rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent focus:bg-accent focus:outline-none ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
