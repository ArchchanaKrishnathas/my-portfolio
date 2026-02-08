import React from 'react';
import { Home, User, BrainCircuit, GraduationCap, LayoutDashboard, Mail } from 'lucide-react';

type Section = 'home' | 'about' | 'skills' | 'education' | 'projects' | 'contact';

interface SideNavigationProps {
  onSelectSection: (section: Section) => void;
}

const SideNavigation: React.FC<SideNavigationProps> = ({ onSelectSection }) => {
  const navItems: { key: Section; icon: any; label: string }[] = [
    { key: 'home', icon: Home, label: 'Home' },
    { key: 'about', icon: User, label: 'About' },
    { key: 'skills', icon: BrainCircuit, label: 'Skills' },
    { key: 'education', icon: GraduationCap, label: 'Education' },
    { key: 'projects', icon: LayoutDashboard, label: 'Projects' },
    { key: 'contact', icon: Mail, label: 'Contact' },
  ];

  return (
    <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-40 hidden lg:block">
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200 p-3">
        <div className="flex flex-col space-y-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                onClick={() => onSelectSection(item.key)}
                className="group relative p-4 rounded-full text-gray-700 hover:text-white transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600"
                title={item.label}
              >
                <Icon size={28} className="transition-transform duration-300 group-hover:scale-110" />

                {/* Tooltip */}
                <div className="absolute right-full mr-0 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300 pointer-events-none">
                  <div className="bg-blue-700 text-white text-2xl group-hover:text-2xl px-4 py-1 rounded-full shadow-lg whitespace-nowrap font-medium">
                    {item.label}
                  </div>
                  <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-blue-700"></div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SideNavigation;


// import { Bars3Icon } from '@heroicons/react/24/solid';
// import { useState, FC } from 'react';

// const Header: FC = () => {
//   const [toggleMenu, setToggleMenu] = useState<boolean>(false);

//   return (
//    <header className="fixed top-0 left-0 right-0 z-50 bg-[#097376] shadow-md">
//       <div className="flex justify-between items-center px-6 py-4">
//         <a className="text-2xl font-bold text-white" href="/">Portfolio</a>

//         {/* Desktop Navigation */}
//         <nav className="hidden md:flex gap-10 text-white font-semibold text-lg">
//           <a href="/" className="hover:text-secondary transition-all">Home</a>
//           <a href="/#about" className="hover:text-secondary transition-all">About</a>
//           <a href="/#skills" className="hover:text-secondary transition-all">Skills</a>
//           <a href="/#education" className="hover:text-secondary transition-all">Education</a>
//           <a href="/#projects" className="hover:text-secondary transition-all">Projects</a>
//           <a href="/#contact" className="hover:text-secondary transition-all">Contact</a>
//         </nav>

//         {/* Hamburger Icon for Mobile */}
//         <button
//           onClick={() => setToggleMenu(!toggleMenu)}
//           className="block md:hidden text-white"
//           aria-label={toggleMenu ? 'Close menu' : 'Open menu'}
//           aria-expanded={toggleMenu}
//         >
//           <Bars3Icon className="h-7 w-7" />
//         </button>
//       </div>

//       {/* Mobile Navigation */}
//       {toggleMenu && (
//         <nav className="md:hidden bg-primary px-6 pb-4">
//           <ul className="flex flex-col gap-4 text-white font-semibold text-xl">
//             <li><a href="/" onClick={() => setToggleMenu(false)}>Home</a></li>
//             <li><a href="#about" onClick={() => setToggleMenu(false)}>About</a></li>
//             <li><a href="#projects" onClick={() => setToggleMenu(false)}>Projects</a></li>
//             <li><a href="#resume" onClick={() => setToggleMenu(false)}>Resume</a></li>
//             <li><a href="#contact" onClick={() => setToggleMenu(false)}>Contact</a></li>
//           </ul>
//         </nav>
//       )}
//     </header>
//   );
// };

// export default Header;
