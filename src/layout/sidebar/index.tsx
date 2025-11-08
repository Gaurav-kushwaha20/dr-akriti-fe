import React, { useState } from 'react';
import { IoChevronForward } from 'react-icons/io5';
import { Link } from 'react-router-dom';
import { mainMenuItems } from './Data/SidebarData';
import { MenuItem } from './interface/sidebar_interface';
import { SidebarProps } from '@/types';
import ExtendedTooltip from '@/components/extended-components/ExtendedTooltip';

const Sidebar: React.FC<SidebarProps> = ({ isSidebarOpen }) => {
  const defaultOpenIds = mainMenuItems.filter((item) => item.active).map((item) => item.id);

  const [openDropdowns, setOpenDropdowns] = useState<string[]>(defaultOpenIds);
  const [hoveredParentId, setHoveredParentId] = useState<string | null>(null);
  const [hoveredChildId, setHoveredChildId] = useState<string | null>(null);
  const [activeParentId, setActiveParentId] = useState<string | null>(null);

  const toggleDropdown = (id: string) => {
    setOpenDropdowns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const renderMenuItems = (items: MenuItem[], level = 0): React.JSX.Element => (
    <div className={level === 0 ? 'space-y-2' : 'space-y-1'}>
      {items.map((item, index) => {
        const hasChildren = !!item.children?.length;
        const isOpen = openDropdowns.includes(item.id);
        const isHoveredParent = hoveredParentId === item.id;
        const isActive = activeParentId === item.id;

        const handleClick = () => {
          if (hasChildren && isSidebarOpen) toggleDropdown(item.id);
          setActiveParentId(item.id);
        };

        const handleMouseEnter = () => {
          if (!isSidebarOpen && hasChildren) setHoveredParentId(item.id);
        };

        const handleMouseLeave = () => {
          if (!isSidebarOpen && hasChildren) {
            setHoveredParentId(null);
            setHoveredChildId(null);
          }
        };

        return (
          <div
            key={index}
            className="relative group"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <Link
              to={item.link ?? '#'}
              onClick={handleClick}
              style={{ paddingLeft: isSidebarOpen ? `${level * 16 + 12}px` : '0px' }}
              className={`relative flex items-center justify-between px-3 ${
                level <= 1 ? 'py-3 mb-1' : 'py-2'
              } rounded-full cursor-pointer transition-colors ${
                isActive
                  ? 'text-secondary-500 bg-gradient-to-r from-[#EBC0DB] to-[#FFD2CE]'
                  : 'text-text-200 hover:text-secondary-400 hover:bg-gradient-to-r hover:from-[#EBC0DB] hover:to-[#FFD2CE]'
              }`}
            >
              {isSidebarOpen ? (
                <div className="flex items-center">
                  {item.icon &&
                    (typeof item.icon === 'string' ? (
                      <img src={item.icon} alt={item.label} className="w-5 h-5" />
                    ) : (
                      <item.icon className="w-5 h-5" />
                    ))}
                  <span className="ml-3 text-sm font-medium text-text-main">{item.label}</span>
                </div>
              ) : (
                <ExtendedTooltip title={item.label}>
                  <div className="flex items-center justify-center w-full pl-2">
                    {item.icon &&
                      (typeof item.icon === 'string' ? (
                        <img src={item.icon} alt={item.label} className="w-5 h-5" />
                      ) : (
                        <item.icon className="w-5 h-5" />
                      ))}
                  </div>
                </ExtendedTooltip>
              )}

              {hasChildren && isSidebarOpen && (
                <IoChevronForward
                  size={16}
                  className={`text-xs transition-transform ${isOpen ? 'rotate-90' : ''}`}
                />
              )}
            </Link>

            {/*Nested Menu (Open Sidebar)*/}
            {hasChildren && isSidebarOpen && isOpen && (
              <div>{renderMenuItems(item.children!, level + 1)}</div>
            )}

            {/*Hover Dropdown (Closed Sidebar)*/}
            {!isSidebarOpen && hasChildren && isHoveredParent && (
              <div className="absolute top-0 left-full z-50 bg-white shadow-lg rounded-lg w-36 py-2">
                {item.children!.map((child, idx) => {
                  const isHoveredChild = hoveredChildId === child.id;
                  const hasNested = !!child.children?.length;

                  return (
                    <div
                      key={idx}
                      className="relative group"
                      onMouseEnter={() => hasNested && setHoveredChildId(child.id)}
                      onMouseLeave={() => hasNested && setHoveredChildId(null)}
                    >
                      <div className="flex justify-between items-center hover:bg-secondary-50 px-4 py-2 text-sm text-text-primary cursor-pointer">
                        <span>{child.label}</span>
                        {hasNested && <IoChevronForward size={14} className="opacity-70" />}
                      </div>

                      {/*Nested Hover Submenu*/}
                      {hasNested && isHoveredChild && (
                        <div className="absolute top-0 left-full z-50 bg-white shadow-lg rounded-lg w-48 py-2">
                          {child.children!.map((nested, nestedIdx) => (
                            <Link to={nested.link ?? '#'} key={nestedIdx}>
                              <div className="hover:bg-secondary-50 px-4 py-2 text-sm text-text-main cursor-pointer">
                                {nested.label}
                              </div>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <div
      className={`hidden md:block bg-white p-4 pt-6 h-full font-medium transition-all duration-300 ease-in-out ${
        isSidebarOpen ? 'w-64 overflow-y-scroll scrollbar-hidden' : 'w-20'
      }`}
    >
      <div
        className={`flex ${isSidebarOpen ? 'justify-between' : 'justify-center'} items-center pb-4`}
      />
      {renderMenuItems(mainMenuItems)}
    </div>
  );
};

export default Sidebar;
