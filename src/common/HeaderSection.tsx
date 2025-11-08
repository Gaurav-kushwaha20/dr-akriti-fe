import { cn } from '@/lib/utils';
import { Link, useLocation } from 'react-router-dom';

interface IHeaderItem {
  id: string;
  icon: React.ComponentType<{ size?: number }>;
  label: string;
  active: boolean;
  link: string;
}

interface IUserHeaderProps {
  items?: IHeaderItem[];
  classname?: string;
}

const HeaderSection = ({ items, classname }: IUserHeaderProps) => {
  const { pathname } = useLocation();

  return (
    <section className={cn('w-full px-4 border-b-2 border-b-[#EDEFF2] bg-white', classname)}>
      <div className="no-scrollbar flex gap-2 overflow-x-auto py-3 lg:gap-4">
        {items?.map((item) => {
          const isActive = pathname === item.link;
          const Icon = item.icon;

          return (
            <Link
              key={item.link}
              to={item.link}
              className={cn(
                'flex items-center gap-2 px-4 py-3 border-b-2 transition duration-200 flex-shrink-0',
                isActive
                  ? 'text-secondary-500 border-b-secondary-500 font-semibold'
                  : 'text-black-300 border-b-transparent hover:text-secondary-500 hover:border-b-secondary-500'
              )}
            >
              {Icon && <Icon size={20} />}
              <p className="whitespace-nowrap">{item.label}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default HeaderSection;
