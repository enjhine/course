import { createContext, useContext, useState, type ImgHTMLAttributes, type HTMLAttributes, type ReactNode } from "react";

const AvatarContext = createContext<(loaded: boolean) => void>(() => {});

export function Avatar({ className = "", children, ...props }: HTMLAttributes<HTMLSpanElement>) {
  const [loaded, setLoaded] = useState(false);
  return (
    <AvatarContext.Provider value={setLoaded}>
      <span className={`relative flex shrink-0 overflow-hidden rounded-full ${className}`} {...props}>
        {children}
        {!loaded && props["aria-label"] && <span className="sr-only">{props["aria-label"]}</span>}
      </span>
    </AvatarContext.Provider>
  );
}

export function AvatarImage(props: ImgHTMLAttributes<HTMLImageElement>) {
  const setLoaded = useContext(AvatarContext);
  return <img {...props} onLoad={() => setLoaded(true)} className={`aspect-square h-full w-full object-cover ${props.className ?? ""}`} />;
}

export function AvatarFallback({ children, className = "", ...props }: HTMLAttributes<HTMLSpanElement> & { children?: ReactNode }) {
  return <span className={`flex h-full w-full items-center justify-center rounded-full bg-muted ${className}`} {...props}>{children}</span>;
}
