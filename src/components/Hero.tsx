import HeroImg from '../assets/archchana.jpg';
import { AiOutlineGithub, AiOutlineTwitter, AiOutlineFacebook, AiOutlineLinkedin } from 'react-icons/ai';
import React, { FC } from 'react';

interface SocialLinks {
  twitter: string;
  facebook: string;
  linkedin: string;
  github: string;
}

interface Config {
  subtitle: string;
  social: SocialLinks;
}

interface HeroProps {
  onMoreClick: () => void;
}

const Hero: FC<HeroProps> = ({ onMoreClick }) => {
  const config: Config = {
    subtitle: 'I am a Full Stack Developer',
    social: {
      twitter: '',
      facebook: '',
      linkedin: 'https://www.linkedin.com/in/archchana-krishnathas-2720a52a6/',
      github: 'https://github.com/ArchchanaKrishnathas',
    },
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-screen bg-white dark:bg-[#0f172a] text-black dark:text-white px-2 py-5 flex items-center justify-center overflow-hidden transition-colors duration-500"
    >
      {/* Background Shape */}
      <div className="absolute top-0 left-0 w-[25%] h-full bg-[#1e293b] dark:bg-[#1e293b] rounded-br-[10rem] z-0 transition-colors duration-500" />

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between max-w-7xl w-full gap-1">
        {/* Image Section */}
        <div className="flex-1 flex justify-center md:justify-start">
          <div className="rounded-full overflow-hidden border-4 border-cyan-300 shadow-[0_0_30px_#00FFFF55] w-[280px] h-[280px] md:w-[380px] md:h-[380px] flex items-center justify-center bg-white dark:bg-[#0f172a] transition-colors duration-500">
            <img
              src={HeroImg}
              alt="Archchana"
              className="object-cover w-full h-full rounded-full"
            />
          </div>
        </div>

        {/* Text Content */}
        <div className="flex-1 text-center md:text-left space-y-10 ">
          <h1 className=" md:text-5xl font-extrabold leading-tight text-cyan-950 dark:text-white ">
            I'm Miss. Archchana Krishnathas
            <br />
            <span className="text-[#1e293b] dark:text-cyan-400 text-teal-600">Fullstack Developer</span>
          </h1>
          <p className="text-gray-700 dark:text-gray-300 text-lg md:text-2xl max-w-xl mx-auto md:mx-0 text-justify leading-relaxed">
  Passionate about creating innovative solutions and building exceptional digital experiences using modern front-end technologies.
  I focus on responsive, accessible design with strong attention to detail and performance.
  Always eager to learn, collaborate, and turn ideas into beautiful, functional user interfaces.
</p>


          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center md:justify-start">
            <button
              onClick={onMoreClick}
              className="px-6 py-2 border border-cyan-950 dark:border-cyan-400 text-cyan-950 dark:text-cyan-400 rounded-full hover:bg-cyan-950 hover:dark:bg-cyan-400 hover:text-white hover:dark:text-[#0f172a] transition text-2xl"
            >
              More About Me 
            </button>
            <a
            href="./public/ARCHCHANA KRISHNATHAS- CV.pdf"
            download
            className="px-6 py-2 bg-cyan-950 text-white rounded-full hover:bg-cyan-800 transition text-2xl border border-cyan-950"
          >
            Download CV
          </a>

          </div>

          {/* Social Icons */}
          <div className="flex gap-6 justify-center md:justify-start mt-6">
            <a href={config.social.github} className="text-cyan-950 dark:text-white hover:text-cyan-500 dark:hover:text-cyan-400 transition" target="_blank" rel="noopener noreferrer">
              <AiOutlineGithub size={35} />
            </a>
            <a href={config.social.twitter} className="text-cyan-950 dark:text-white hover:text-cyan-500 dark:hover:text-cyan-400 transition" target="_blank" rel="noopener noreferrer">
              <AiOutlineTwitter size={35} />
            </a>
            <a href={config.social.facebook} className="text-cyan-950 dark:text-white hover:text-cyan-500 dark:hover:text-cyan-400 transition" target="_blank" rel="noopener noreferrer">
              <AiOutlineFacebook size={35} />
            </a>
            <a href={config.social.linkedin} className="text-cyan-950 dark:text-white hover:text-cyan-500 dark:hover:text-cyan-400 transition" target="_blank" rel="noopener noreferrer">
              <AiOutlineLinkedin size={35} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;


// import HeroImg from '../assets/hero.png';
// //import { AiOutlineLinkedin, AiOutlineTwitter, AiOutlineFacebook } from 'react-icons/ai';
// import { AiOutlineTwitter } from 'react-icons/ai';
// import { AiOutlineFacebook } from 'react-icons/ai';
// import { AiOutlineLinkedin } from 'react-icons/ai';

// import React, { FC } from 'react';

// interface SocialLinks {
//     twitter: string;
//     facebook: string;
//     linkedin: string;
// }

// interface Config {
//     subtitle: string;
//     social: SocialLinks;
// }

// const Hero: FC = () => {
//     const config: Config = {
//         subtitle: 'I am a Full Stack Developer',
//         social: {
//             twitter: '',
//             facebook: '',
//             linkedin: 'https://www.linkedin.com/in/archchana-krishnathas-2720a52a6/'
//         }
//     }

//     return (
//         <section
//             className="flex flex-col md:flex-row items-center justify-center px-5 py-10 bg-gradient-to-r from-[#045d5d] via-[#0aa39d] to-[#e0f7f5]
//  min-h-screen"
//             id="home"
//             >
//             <div className="md:w-1/2 flex flex-col justify-center h-full text-center md:text-left">
//                 <h1 className="text-white text-5xl md:text-6xl font-hero-font leading-tight">
//                 Hi,<br />
//                 I'm <span className="text-lime-200">Archchana</span> Krishnathas
//                 </h1>
//                 <p className="text-4xl mt-4" >{config.subtitle}</p>
//                 <div className="flex justify-center md:justify-start py-8">
//                 <a href={config.social.twitter} className="pr-5 hover:text-white">
//                     <AiOutlineTwitter size={40} />
//                 </a>
//                 <a href={config.social.facebook} className="pr-5 hover:text-white">
//                     <AiOutlineFacebook size={40} />
//                 </a>
//                 <a href={config.social.linkedin} className="hover:text-white">
//                     <AiOutlineLinkedin size={40} />
//                 </a>
//                 </div>
//             </div>

//             <img className="md:w-1/3 mt-10 md:mt-0" src={HeroImg} alt="Hero" />
//         </section>

//     );
// }

// export default Hero;