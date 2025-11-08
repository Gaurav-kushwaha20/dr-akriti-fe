import { Switch } from '../ui/switch';
import { cn } from '@/lib/utils';

const ExtendedSwitch = ({
  className,
  isChecked = false,
}: {
  className?: string;
  isChecked: boolean;
}) => {
  return (
    <Switch className={cn('data-[state=checked]:bg-[#01A601]', className)} checked={isChecked} />
  );
};

export default ExtendedSwitch;
