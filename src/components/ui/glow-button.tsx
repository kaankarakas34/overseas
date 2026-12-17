import { forwardRef, useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface GlowButtonProps {
  label?: string;
  onClick?(): void;
  className?: string;
}

// A primary button with a slowly turning brand-blue halo. Styles: .glow-btn in index.css.
export const GlowButton = forwardRef<HTMLButtonElement, GlowButtonProps>(
  ({ label = 'Generate', onClick, className }, ref) => {
    const [isClicked, setIsClicked] = useState(false);
    const timer = useRef<number>(undefined);
    useEffect(() => () => window.clearTimeout(timer.current), []);

    const handleClick = () => {
      setIsClicked(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setIsClicked(false), 200);
      onClick?.();
    };

    return (
      <button
        ref={ref}
        type="button"
        className={cn('glow-btn', className)}
        onClick={handleClick}
        data-state={isClicked ? 'clicked' : undefined}
      >
        <span className="relative z-10 flex items-center justify-center gap-1.5">
          {label}
          <Sparkles aria-hidden="true" size={16} className="ml-0.5" />
        </span>
      </button>
    );
  },
);

GlowButton.displayName = 'GlowButton';

export { GlowButton as Component };
