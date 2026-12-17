import { forwardRef, type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { cn } from '@/lib/utils';

// Site rule (AGENTS.md): every button with a white face is a sheen pill.
// SheenPillButton for actions, SheenPillLink for router links. The pill sizes
// to its label unless width/height are given. tone="dark" is for navy grounds.
type SheenOwnProps = {
  children: ReactNode;
  width?: number;
  height?: number;
  highlight?: number;
  tone?: 'light' | 'dark';
};

const SHELL = 'group relative inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-double backdrop-blur-[5px] brightness-[1.05] no-underline transition-[transform,background-color,box-shadow,filter] duration-250 ease-linear hover:scale-[1.02] hover:brightness-110 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50';

const SHADOW = '[box-shadow:inset_2px_-2px_1px_-1px_rgba(255,255,255,0.9),inset_-2px_2px_1px_-1px_rgba(255,255,255,0.9),inset_6px_-6px_1px_-6px_rgba(255,255,255,0.55),inset_-6px_6px_1px_-6px_rgba(255,255,255,0.55),inset_0_0_2px_rgba(16,33,61,0.8),0_4px_8px_rgba(16,44,84,0.2)] hover:[box-shadow:inset_2px_-2px_1px_-1px_rgba(255,255,255,0.95),inset_-2px_2px_1px_-1px_rgba(255,255,255,0.95),inset_6px_-6px_1px_-6px_rgba(255,255,255,0.65),inset_-6px_6px_1px_-6px_rgba(255,255,255,0.65),inset_0_0_2px_rgba(16,33,61,0.65),0_6px_12px_rgba(16,44,84,0.22)]';

const TONES = {
  light: { shell: 'border-[rgba(16,33,61,0.08)] bg-[rgba(255,255,255,0.08)] hover:bg-transparent focus-visible:outline-om-blue', label: 'text-om-navy [filter:drop-shadow(0_25px_3px_rgba(16,33,61,0.15))] group-hover:text-om-blue' },
  dark: { shell: 'border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.04)] focus-visible:outline-white', label: 'text-white' },
};

function sheenClass(tone: 'light' | 'dark', sized: boolean, className?: string) {
  return cn(SHELL, SHADOW, TONES[tone].shell, !sized && 'h-[52px] px-7', className);
}

function sheenStyle(width?: number, height?: number, style?: CSSProperties): CSSProperties {
  return { width, height, ...style };
}

function SheenLayers({ children, highlight, tone }: { children: ReactNode; highlight: number; tone: 'light' | 'dark' }) {
  return <>
    <span aria-hidden="true" className="pointer-events-none absolute left-2 right-2 top-[35%] z-0 h-[calc(100%-16px)] rounded-full border border-[rgba(16,33,61,0.9)] blur-sm transition-[opacity,filter] duration-250 ease-linear group-hover:opacity-80 group-hover:blur-md motion-reduce:transition-none" />
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 rounded-full opacity-80 blur-[7px] transition-[opacity,transform,filter] duration-250 ease-linear group-hover:scale-105 group-hover:opacity-100 group-hover:blur-[9px] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      style={{ background: `linear-gradient(45deg, rgba(255,255,255,0.8) 0%, transparent ${highlight}%, transparent calc(100% - ${highlight}%), rgba(255,255,255,0.8) 100%)` }} />
    <span aria-hidden="true" className="pointer-events-none absolute inset-[4.5px] z-20 rounded-full border border-[rgba(255,255,255,0.2)] blur-[1px] transition-[border-color] duration-250 ease-linear group-hover:border-[rgba(255,255,255,0.45)] motion-reduce:transition-none" />
    <span className="relative z-30 flex h-full w-full items-center justify-center gap-2">
      <span className={cn('inline-flex items-center gap-2 whitespace-nowrap text-[16px] font-semibold leading-none transition-[color,transform] duration-250 ease-linear group-hover:-translate-y-[0.5px] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0', TONES[tone].label)}>
        {children}
      </span>
    </span>
  </>;
}

export type SheenPillButtonProps = Readonly<SheenOwnProps & ComponentPropsWithoutRef<'button'>>;

export const SheenPillButton = forwardRef<HTMLButtonElement, SheenPillButtonProps>(
  ({ children, className, width, height, highlight = 15, tone = 'light', type = 'button', style, ...props }, ref) => (
    <button ref={ref} type={type} data-slot="sheen-pill-button" className={sheenClass(tone, width !== undefined || height !== undefined, className)} style={sheenStyle(width, height, style)} {...props}>
      <SheenLayers highlight={highlight} tone={tone}>{children}</SheenLayers>
    </button>
  ),
);
SheenPillButton.displayName = 'SheenPillButton';

export type SheenPillLinkProps = Readonly<SheenOwnProps & LinkProps>;

export const SheenPillLink = forwardRef<HTMLAnchorElement, SheenPillLinkProps>(
  ({ children, className, width, height, highlight = 15, tone = 'light', style, ...props }, ref) => (
    <Link ref={ref} data-slot="sheen-pill-button" className={sheenClass(tone, width !== undefined || height !== undefined, className)} style={sheenStyle(width, height, style as CSSProperties)} {...props}>
      <SheenLayers highlight={highlight} tone={tone}>{children}</SheenLayers>
    </Link>
  ),
);
SheenPillLink.displayName = 'SheenPillLink';

export default SheenPillButton;
