import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from '@/components/ui/tooltip';

interface ExtendedTooltipProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  side?: 'top' | 'right' | 'bottom' | 'left';
}

const ExtendedTooltip = ({ title, children, side = 'right' }: ExtendedTooltipProps) => {
  return (
    <TooltipProvider>
      <Tooltip delayDuration={100}>
        <TooltipTrigger asChild>{children}</TooltipTrigger>
        <TooltipContent
          side={side}
          sideOffset={10}
          className={`bg-secondary-50 text-secondary-800 text-[13px] font-medium px-3 py-2 rounded-md shadow-md`}
        >
          {title}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default ExtendedTooltip;
