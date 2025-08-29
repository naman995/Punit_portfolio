import ProjectCard from "../ProjectCards/index";
import Sidebar from "../Sidebar/index";
import Profile from "../Profile/index";
import Brands from "../Brands";
import mainbanner from "/images/banner.jpg";
import mobilebanner from "/images/mobile.jpg";
import Footer from "../Footer/index";
import UIUXProjectCard from "../uiux/index";

const imageSections = [
  {
    title: "Digital Ads",
    images: [
      "/5elements/digitalAds/1.jpg",
      "/5elements/digitalAds/2.jpg",
      "/5elements/digitalAds/3.jpg",
      "/5elements/digitalAds/4.jpg",
      "/5elements/digitalAds/5.jpg",
      "/5elements/digitalAds/6.jpg",
      "/5elements/digitalAds/7.jpg",
      "/5elements/digitalAds/8.jpg",
      "/5elements/digitalAds/9.jpg",
      "/5elements/digitalAds/10.jpg",
      "/5elements/digitalAds/11.jpg",
      "/5elements/digitalAds/12.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2 lg:grid-cols-5",
  },
  {
    title: "Banners",
    images: [
      "/5elements/banner/1.jpg",
      "/5elements/banner/2.jpg",
      "/5elements/banner/3.jpg",
      "/5elements/banner/4.jpg",
      "/5elements/banner/5.jpg",
      "/5elements/banner/6.jpg",
      "/5elements/banner/7.jpg",
      "/5elements/banner/8.jpg",
      "/5elements/banner/9.jpg",
      "/5elements/banner/10.jpg",
      "/5elements/banner/11.jpg",
      "/5elements/banner/12.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2",
  },
  {
    title: "Newsletters",
    images: [
      "/5elements/newsletter/1.jpg",
      "/5elements/newsletter/2.jpg",
      "/5elements/newsletter/3.jpg",
      "/5elements/newsletter/4.jpg",
      "/5elements/newsletter/5.jpg",
      "/5elements/newsletter/6.jpg",
      "/5elements/newsletter/7.jpg",
      "/5elements/newsletter/8.jpg",
      "/5elements/newsletter/9.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2 h-[40%]",
  },
];
const imageSections2 = [
  {
    title: "Digital Ads",
    images: [
      "/9Clouds/digitalAds/1.jpg",
      "/9Clouds/digitalAds/2.png",
      "/9Clouds/digitalAds/3.jpg",
      "/9Clouds/digitalAds/4.jpg",
      "/9Clouds/digitalAds/5.png",
      "/9Clouds/digitalAds/6.jpg",
      "/9Clouds/digitalAds/7.jpg",
      "/9Clouds/digitalAds/8.png",
      "/9Clouds/digitalAds/9.png",
      "/9Clouds/digitalAds/10.jpg",
      "/9Clouds/digitalAds/11.jpg",
      "/9Clouds/digitalAds/12.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2 lg:grid-cols-5",
  },
  {
    title: "Banners",
    images: [
      "/9Clouds/banner/1.jpg",
      "/9Clouds/banner/2.png",
      "/9Clouds/banner/3.jpg",
      "/9Clouds/banner/4.jpg",
      "/9Clouds/banner/5.jpg",
      "/9Clouds/banner/6.jpg",
      "/9Clouds/banner/7.jpg",
      "/9Clouds/banner/8.jpg",
      "/9Clouds/banner/9.jpg",
      "/9Clouds/banner/10.jpg",
      // "/9Clouds/banner/11.jpg",
      // "/9Clouds/banner/12.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2",
  },
  {
    title: "Newsletters",
    images: [
      "/9Clouds/newsletter/1.jpg",
      "/9Clouds/newsletter/2.jpg",
      "/9Clouds/newsletter/3.jpg",
      "/9Clouds/newsletter/4.jpg",
      "/9Clouds/newsletter/5.jpg",
      "/9Clouds/newsletter/6.jpg",
      "/9Clouds/newsletter/7.jpg",
      "/9Clouds/newsletter/8.jpg",
      "/9Clouds/newsletter/9.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2 h-[40%]",
  },
];
const imageSections3 = [
  {
    title: "Digital Ads",
    images: [
      "/rubato/digitalAds/1.jpg",
      "/rubato/digitalAds/2.jpg",
      "/rubato/digitalAds/3.jpg",
      "/rubato/digitalAds/4.jpg",
      "/rubato/digitalAds/5.jpg",
      "/rubato/digitalAds/6.jpg",
      "/rubato/digitalAds/7.jpg",
      "/rubato/digitalAds/8.jpg",
      "/rubato/digitalAds/9.jpg",
      "/rubato/digitalAds/10.jpg",
      "/rubato/digitalAds/11.jpg",
      "/rubato/digitalAds/12.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2 lg:grid-cols-5",
  },
  {
    title: "Banners",
    images: [
      "/rubato/banner/1.jpg",
      "/rubato/banner/2.jpg",
      "/rubato/banner/3.jpg",
      "/rubato/banner/4.jpg",
      "/rubato/banner/5.jpg",
      "/rubato/banner/6.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2",
  },
  // {
  //   title: "Newsletters",
  //   rubato
  //     "/5elements/newsletter/1.jpg",
  //     "/5elements/newsletter/2.jpg",
  //     "/5elements/newsletter/3.jpg",
  //     "/5elements/newsletter/4.jpg",
  //   ],
  //   columns: "grid-cols-1 md:grid-cols-2 h-[40%]",
  // },
];
// For BKK
const imageSections4 = [
  {
    title: "Digital Ads",
    images: [
      // "/BKK/digitalAds/1.jpg",
      // "/BKK/digitalAds/2.jpg",
      "/BKK/digitalAds/3.jpg",
      "/BKK/digitalAds/4.jpg",
      "/BKK/digitalAds/5.jpg",
      "/BKK/digitalAds/6.jpg",
      "/BKK/digitalAds/7.jpg",
      "/BKK/digitalAds/8.jpg",
      "/BKK/digitalAds/9.jpg",
      // "/BKK/digitalAds/10.jpg",
      "/BKK/digitalAds/11.jpg",
      // "/BKK/digitalAds/12.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2 lg:grid-cols-5",
  },
  {
    title: "",
    images: [
      // "/BKK/banner/1.jpg",
      // "/BKK/banner/2.png",
      // "/BKK/banner/3.jpg",
      // "/BKK/banner/4.jpg",
      // "/BKK/banner/5.jpg",
      // "/BKK/banner/6.jpg",
      // "/BKK/banner/7.jpg",
      // "/BKK/banner/8.jpg",
      // "/BKK/banner/9.jpg",
      // "/BKK/banner/10.jpg",
      // "/9Clouds/banner/11.jpg",
      // "/9Clouds/banner/12.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2",
  },
  {
    title: "Newsletters",
    images: [
      "/BKK/newsletter/1.jpg",
      "/BKK/newsletter/2.jpg",
      // "/BKK/newsletter/3.jpg",
      // "/BKK/newsletter/4.jpg",
      // "/BKK/newsletter/5.jpg",
      // "/BKK/newsletter/6.jpg",
      // "/BKK/newsletter/7.jpg",
      // "/BKK/newsletter/8.jpg",
      // "/BKK/newsletter/9.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2 h-[40%]",
  },
];

// For Extras
const imageSections5 = [
  {
    title: "Digital Ads",
    images: [
      "/extras/digitalAds/1.jpg",
      "/extras/digitalAds/2.jpg",
      "/extras/digitalAds/3.jpg",
      "/extras/digitalAds/4.jpg",
      "/extras/digitalAds/5.jpg",
      // "/extras/digitalAds/6.jpg",
      "/extras/digitalAds/7.jpg",
      "/extras/digitalAds/8.jpg",
      "/extras/digitalAds/9.jpg",
      "/extras/digitalAds/10.jpg",
      "/extras/digitalAds/11.jpg",
      // "/extras/digitalAds/12.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2 lg:grid-cols-5",
  },
  {
    title: "",
    images: [
      // "/extra/banner/1.jpg",
      // "/extra/banner/2.jpg",
      // "/5elements/banner/3.jpg",
      // "/5elements/banner/4.jpg",
      // "/5elements/banner/5.jpg",
      // "/5elements/banner/6.jpg",
      // "/5elements/banner/7.jpg",
      // "/5elements/banner/8.jpg",
      // "/5elements/banner/9.jpg",
      // "/5elements/banner/10.jpg",
      // "/5elements/banner/11.jpg",
      // "/5elements/banner/12.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2",
  },
  {
    title: "Newsletters",
    images: [
      "/extras/newsletter/1.png",
      "/extras/newsletter/2.jpg",
      "/extras/newsletter/3.jpg",
      "/extras/newsletter/4.jpg",
      "/extras/newsletter/5.jpg",
      "/extras/newsletter/6.jpg",
      "/extras/newsletter/7.jpg",
      "/extras/newsletter/8.jpg",
      // "/extras/newsletter/9.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2 h-[40%]",
  },
];
// octavirus
const imageSections6 = [
  {
    title: "Digital Ads",
    images: [
      "/octavius/digitalAds/1.jpg",
      "/octavius/digitalAds/2.jpg",
      "/octavius/digitalAds/3.jpg",
      "/octavius/digitalAds/4.jpg",
      "/octavius/digitalAds/5.jpg",
      "/octavius/digitalAds/6.jpg",
      "/octavius/digitalAds/7.jpg",
      "/octavius/digitalAds/8.jpg",
      "/octavius/digitalAds/9.jpg",
      "/octavius/digitalAds/10.jpg",
      // "/octavius/digitalAds/11.jpg",
      // "/octavius/digitalAds/12.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2 lg:grid-cols-5",
  },
  {
    title: " ",
    images: [
      // "/octavius/banner/1.jpg",
      // "/octavius/banner/2.jpg",
      // "/octavius/banner/3.jpg",
      // "/octavius/banner/4.jpg",
      // "/octavius/banner/5.jpg",
      // "/octavius/banner/6.jpg",
      // "/octavius/banner/7.jpg",
      // "/octavius/banner/8.jpg",
      // "/octavius/banner/9.jpg",
      // "/octavius/banner/10.jpg",
      // "/octavius/banner/11.jpg",
      // "/octavius/banner/12.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2",
  },
  {
    title: "Newsletters",
    images: [
      "/octavius/newsletter/1.jpg",
      "/octavius/newsletter/2.jpg",
      "/octavius/newsletter/3.jpg",
      "/octavius/newsletter/4.jpg",
      "/octavius/newsletter/5.jpg",
      "/octavius/newsletter/6.jpg",
      "/octavius/newsletter/7.jpg",
      "/octavius/newsletter/8.jpg",
      "/octavius/newsletter/9.jpg",
      "/octavius/newsletter/10.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2 h-[40%]",
  },
];
// Asrumo
const imageSections7 = [
  {
    title: "Digital Ads",
    images: [
      "/Asrumo/digitalAds/1.jpg",
      "/Asrumo/digitalAds/2.jpg",
      "/Asrumo/digitalAds/3.jpg",
      "/Asrumo/digitalAds/4.jpg",
      "/Asrumo/digitalAds/5.jpg",
      "/Asrumo/digitalAds/6.jpg",
      "/Asrumo/digitalAds/7.jpg",
      "/Asrumo/digitalAds/8.jpg",
      "/Asrumo/digitalAds/9.jpg",
      "/Asrumo/digitalAds/10.jpg",
      //Asrumonts/digitalAds/11.jpg",
      //Asrumonts/digitalAds/12.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2 lg:grid-cols-5",
  },
  {
    title: "Banners",
    images: [
      "/Asrumo/banner/1.jpg",
      "/Asrumo/banner/2.jpg",
      "/Asrumo/banner/3.jpg",
      "/Asrumo/banner/4.jpg",
      "/Asrumo/banner/5.jpg",
      "/Asrumo/banner/6.jpg",
      "/Asrumo/banner/7.jpg",
      "/Asrumo/banner/8.jpg",
      "/Asrumo/banner/9.jpg",
      "/Asrumo/banner/10.jpg",
      //Asrumonts/banner/11.jpg",
      //Asrumonts/banner/12.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2",
  },
  {
    title: "Newsletters",
    images: [
      "/Asrumo/newsletter/1.jpg",
      "/Asrumo/newsletter/2.jpg",
      "/Asrumo/newsletter/3.jpg",
      "/Asrumo/newsletter/4.jpg",
      "/Asrumo/newsletter/5.jpg",
      "/Asrumo/newsletter/6.jpg",
      "/Asrumo/newsletter/7.jpg",
      "/Asrumo/newsletter/8.jpg",
      "/Asrumo/newsletter/9.jpg",
      "/Asrumo/newsletter/10.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2 h-[40%]",
  },
];

// Amaara
const imageSections8 = [
  {
    title: "Digital Ads",
    images: [
      "/Amaara/digitalAds/1.jpg",
      "/Amaara/digitalAds/2.jpg",
      "/Amaara/digitalAds/3.jpg",
      "/Amaara/digitalAds/4.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2 lg:grid-cols-5",
  },
  {
    title: "Banners",
    images: [
      "/Amaara/banner/1.jpg",
      "/Amaara/banner/2.jpg",
      "/Amaara/banner/3.jpg",
      "/Amaara/banner/4.jpg",
      "/Amaara/banner/5.jpg",
      "/Amaara/banner/6.jpg",
      "/Amaara/banner/7.jpg",
      "/Amaara/banner/8.jpg",
      "/Amaara/banner/9.jpg",
      "/Amaara/banner/10.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2",
  },
  {
    title: "Newsletters",
    images: [
      "/Amaara/newsletter/1.jpg",
      "/Amaara/newsletter/2.jpg",
      "/Amaara/newsletter/3.jpg",
      "/Amaara/newsletter/4.jpg",
      "/Amaara/newsletter/5.jpg",
      "/Amaara/newsletter/6.jpg",
      "/Amaara/newsletter/7.jpg",
      "/Amaara/newsletter/8.jpg",
      "/Amaara/newsletter/9.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2 h-[40%]",
  },
];
// Frountier Raas
const imageSections9 = [
  {
    title: "Digital Ads",
    images: [
      "/fr/digitalAds/1.jpg",
      "/fr/digitalAds/2.jpg",
      "/fr/digitalAds/3.jpg",
      "/fr/digitalAds/4.jpg",
      "/fr/digitalAds/5.jpg",
      "/fr/digitalAds/6.jpg",
      "/fr/digitalAds/7.jpg",
      "/fr/digitalAds/8.jpg",
      "/fr/digitalAds/9.jpg",
      "/fr/digitalAds/10.jpg",
      "/fr/digitalAds/11.jpg",
      "/fr/digitalAds/12.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2 lg:grid-cols-5",
  },
  {
    title: "Banners",
    images: [
      "/fr/banner/1.jpg",
      "/fr/banner/2.jpg",
      "/fr/banner/3.jpg",
      "/fr/banner/4.jpg",
      "/fr/banner/5.jpg",
      "/fr/banner/6.jpg",
      "/fr/banner/7.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2",
  },
  {
    title: "Newsletters",
    images: [
      "/fr/newsletter/1.jpg",
      "/fr/newsletter/2.jpg",
      "/fr/newsletter/3.jpg",
      "/fr/newsletter/4.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2 h-[40%]",
  },
];

const imageSections10 = [
  {
    title: "Digital Ads",
    images: [
      "/fr/digitalAds/1.jpg",
      "/fr/digitalAds/2.jpg",
      "/fr/digitalAds/3.jpg",
      "/fr/digitalAds/4.jpg",
      "/fr/digitalAds/5.jpg",
      "/fr/digitalAds/6.jpg",
      "/fr/digitalAds/7.jpg",
      "/fr/digitalAds/8.jpg",
      "/fr/digitalAds/9.jpg",
      "/fr/digitalAds/10.jpg",
      "/fr/digitalAds/11.jpg",
      "/fr/digitalAds/12.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2 lg:grid-cols-5",
  },
  {
    title: "Banners",
    images: [
      "/fr/banner/1.jpg",
      "/fr/banner/2.jpg",
      "/fr/banner/3.jpg",
      "/fr/banner/4.jpg",
      "/fr/banner/5.jpg",
      "/fr/banner/6.jpg",
      "/fr/banner/7.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2",
  },
  {
    title: "Newsletters",
    images: [
      "/fr/newsletter/1.jpg",
      "/fr/newsletter/2.jpg",
      "/fr/newsletter/3.jpg",
      "/fr/newsletter/4.jpg",
    ],
    columns: "grid-cols-1 md:grid-cols-2 h-[40%]",
  },
];

const Home = () => {
  return (
    <div className="">
      {/* Banner Section */}
      {/* Desktop Banner */}
      <img
        className="hidden md:block w-full h-auto object-cover"
        src={mainbanner}
        alt="Desktop Banner"
      />

      {/* Mobile Banner */}
      <img
        className="block md:hidden w-full h-60 object-cover"
        src={mobilebanner}
        alt="Mobile Banner"
      />

      <div className="flex flex-col lg:flex-row px-4 gap-6">
        {/* Sidebar */}
        <div className="w-full lg:w-1/4">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="w-full lg:w-3/4 mt-6">
          <div className="px-2 md:px-6">
            <Profile />
            <Brands />
            <h2 className="text-xl md:text-2xl font-bold text-center mb-6 mt-10">
              Portfolio
            </h2>
            {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <ProjectCard
                projectName="5 Elements"
                author="Punit Bhadana"
                // like="1.2k"
                // views="5.8k"
                imageSections={imageSections}
                overlayLogo="/overlayLogos/5elements.png"
                site_url="https://5-elements.co.in/"
              />
              <ProjectCard
                projectName="On9Clouds"
                author="Punit Bhadana"
                // like="4.2k"
                // views="10.8k"
                imageSections={imageSections2}
                overlayLogo="/overlayLogos/cloud9design.png"
                site_url="https://oncloud9.com/"
              />
              <ProjectCard
                projectName="rubato"
                author="Punit Bhadana"
                // like="10.2k"
                // views="20.8k"
                imageSections={imageSections3}
                overlayLogo="/rubato1.png"
              />
              <ProjectCard
                projectName="BKK"
                author="Punit Bhadana"
                // like="10.2k"
                // views="20.8k"
                imageSections={imageSections4}
                overlayLogo="/bkk1.png"
              />

              <ProjectCard
                projectName="octavious"
                author="Punit Bhadana"
                // like="10.2k"
                // views="20.8k"
                imageSections={imageSections6}
                overlayLogo="/octa.png"
              />
              <ProjectCard
                projectName="Asrumo"
                author="Punit Bhadana"
                // like="10.2k"
                // views="20.8k"
                imageSections={imageSections7}
                overlayLogo="/overlayLogos/asrumo.png"
                site_url="https://asrumo.com/"
              />
              <ProjectCard
                projectName="Amaara"
                author="Punit Bhadana"
                // like="10.2k"
                // views="20.8k"
                imageSections={imageSections8}
                overlayLogo="/Amaara-logo.png"
              />
              <ProjectCard
                projectName="Frountier Rass"
                author="Punit Bhadana"
                // like="10.2k"
                // views="20.8k"
                imageSections={imageSections9}
                overlayLogo="/overlayLogos/Frontier raas.png"
                site_url="https://www.frontierraas.com/"
              />
              <ProjectCard
                projectName="extras"
                author="Punit Bhadana"
                // like="10.2k"
                // views="20.8k"
                imageSections={imageSections5}
                overlayLogo="/extras.png"
              />
              <UIUXProjectCard
                projectName="UI UX"
                author="Punit Bhadana"
                imageSections={imageSections10}
                overlayLogo="/extras.png"
              />
              {/* Add more ProjectCards as needed */}
            {/* </div> */} 
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Home;
