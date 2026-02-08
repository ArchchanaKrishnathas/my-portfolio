import './App.css';
import SideNavigation from './components/SideNav';
import About from './components/About';
import Contact from './components/Contact';
import Hero from './components/Hero';
import Projects from './components/Projects';
import { Skills } from './components/Skills';
import Education from './components/Education';
import ThemeToggle from './components/ThemeToggle';

import React, { FC, useState } from 'react';

type Section = 'home' | 'about' | 'skills' | 'education' | 'projects' | 'contact';

const App: FC = () => {
  const [activeSection, setActiveSection] = useState<Section>('home');

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <Hero onMoreClick={() => setActiveSection('about')} />;
      case 'about':
        return <About />;
      case 'skills':
        return <Skills />;
      case 'education':
        return <Education />;
      case 'projects':
        return <Projects />;
      case 'contact':
        return <Contact />;
      default:
        return null;
    }
  };

  return (
    <div className="App bg-white dark:bg-[#0f172a] text-black dark:text-white transition-colors duration-500">
      {/* 🌙 Theme Toggle Button */}
      <ThemeToggle />

      {/* 🎨 Sidebar Navigation */}
      <SideNavigation onSelectSection={setActiveSection} />

      {/* 👇 Dynamic Section Rendering */}
      {renderSection()}
    </div>
  );
};

export default App;


// import './App.css';
// import Header from './components/Header';
// import About from './components/About';
// import Contact from './components/Contact';
// import Footer from './components/Footer'
// import Hero from './components/Hero';
// import Projects from './components/Projects';
// import { Skills } from './components/Skills';
// import Education from './components/Education'
// // import  SideNav  from './components/SideNav';

// import React, { FC } from 'react';

// const App: FC = () => {
//   return (
//     <div className="App">
        
//         <Header/>
//         <Hero />
//         <About/>
//         <Skills />
//         <Education/>
//         <Projects/>
//         <Contact/>
//         <Footer/>
//     </div>
//   );
// }

// export default App;