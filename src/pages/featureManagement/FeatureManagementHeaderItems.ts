import { PATH } from '@/constant/path';
import { LayoutDashboard, Users } from 'lucide-react';

export const FMHeader = [
  {
    id: 'dashboard',
    icon: LayoutDashboard,
    label: 'Dashboard',
    active: false,
    link: PATH.dashboard.dashboard,
  },
  {
    id: 'content-management',
    icon: Users,
    label: 'Content Management',
    active: false,
    link: PATH.featureManagement.contentManagement,
  },
  {
    id: 'app-data',
    icon: Users,
    label: 'App Data',
    active: false,
    link: PATH.featureManagement.appData,
  },
];

// const FeatureManagementHeader = () => {
//   const { pathname } = useLocation();
//   return (
//     <section className="w-full px-4 border-b-2 border-b-gray-200 bg-white">
//       <div className="scrollbar-hide flex gap-2 overflow-x-auto py-3 lg:gap-4">
//         {CMHeader.map((item) => {
//           const isActive = pathname === item.link;
//           const Icon = item.icon;

//           return (
//             <Link
//               key={item.link}
//               to={item.link}
//               className={cn(
//                 'flex items-center gap-2 px-4 py-3 border-b-2 transition duration-200 flex-shrink-0',
//                 isActive
//                   ? 'text-secondary-500 border-b-secondary-500 font-semibold'
//                   : 'text-black-300 border-b-transparent hover:text-secondary-500 hover:border-b-secondary-500'
//               )}
//             >
//               {Icon && <Icon size={20} />}
//               <p className="whitespace-nowrap">{item.label}</p>
//             </Link>
//           );
//         })}
//       </div>
//     </section>
//   );
// };

// export default FeatureManagementHeader;
