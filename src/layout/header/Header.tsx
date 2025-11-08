import NotificationModal from '@/components/NotificationModal';
import ProfileSection from './partials/ProfileSection';
import { IoIosMenu } from 'react-icons/io';
import SearchBox from '@/components/shared/search-box';

interface HeaderProp {
  toggleSidebar: () => void;
}
const Header: React.FC<HeaderProp> = ({ toggleSidebar }) => {
  return (
    <header className="flex items-center bg-white py-[10px] w-full px-16 border-b">
      <div className="flex-1 flex justify-start items-center gap-10">
        <div className="typography-h3 text-secondary-600">Dr. Akriti</div>
        <div
          onClick={toggleSidebar}
          className="hidden md:flex justify-center items-center py-2 rounded-lg w-8 h-8 cursor-pointer"
        >
          <IoIosMenu size={24} color="#000000" />
        </div>
        <SearchBox />
      </div>
      <div className="flex items-center gap-4">
        <NotificationModal />
        <ProfileSection />
      </div>
    </header>
  );
};

export default Header;
