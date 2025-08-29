import React from "react";
// import Image from "next/image";
import Elements from "/Element.png";
import Basanti from "/basanti.png";
import Cloud9 from "/cloud9.png";
import Cord from "/cord.png";
import DeltaITNetwork from "/deltaitnetwork.png";
import IyengarYogaLogo from "/iyengaryoga.png";
import Kalista from "/kalista.png";
import KritikaDamax from "/kritika_damax.png";
import Logo from "/logo.png";
import Manan from "/Manan.png";
import Moh from "/Moh.png";
import Nama5 from "/Nama.png";
import Octavius from "/Octavius.png";
import OnCloud9Logo from "/OnCloud.png";
import OptimizeNutrition from "/OptimizeNutition.png";
import Pepr from "/pepr.png";
import Rubato from "/rubato.png";
import Sisa from "/sisa.png";
import Speako24 from "/speako24.png";
import Three from "/three.png";
import TransportIQ from "/transportIQ.png";
import logo1 from "/brands/1.png"
import logo2 from "/brands/2.png"
import logo3 from "/brands/3.png"
import logo4 from "/brands/4.png"
// import logo5 from "/brands/5.png"
import logo6 from "/brands/6.png"
// import logo8 from "/brands/8.png"

const Brands = () => {

  // logo1 = "/1.jpg"

  const images = [
    { src: Elements, alt: "5 Element" },
    { src: Basanti, alt: "Basanti" },
    { src: Cloud9, alt: "Cloud9" },
    { src: Cord, alt: "Cord" },
    { src: DeltaITNetwork, alt: "Delta IT Network" },
    { src: IyengarYogaLogo, alt: "Iyengar Yoga Logo" },
    { src: Kalista, alt: "Kalista" },
    { src: KritikaDamax, alt: "Kritika Damax" },
    { src: Manan, alt: "Manan" },
    { src: Moh, alt: "Moh" },
    { src: Nama5, alt: "NAMA 5" },
    { src: Octavius, alt: "Octavius" },
    { src: OnCloud9Logo, alt: "On Cloud9 Logo" },
    { src: OptimizeNutrition, alt: "Optimize Nutrition" },
    { src: Pepr, alt: "Pepr" },
    { src: Rubato, alt: "Rubato" },
    { src: Sisa, alt: "Sisa" },
    { src: Speako24, alt: "Speako24" },
    { src: Three, alt: "Three" },
    { src: TransportIQ, alt: "Transport IQ" },
    { src: logo1, alt: "Transport IQ" },
    { src: logo2, alt: "Transport IQ" },
    { src: logo3, alt: "Transport IQ" },
    { src: logo4, alt: "Transport IQ" },
    // { src: logo5, alt: "Transport IQ" },
    { src: logo6, alt: "Transport IQ" },
    // { src: logo7, alt: "Transport IQ" },
  ];

  return (
    <div className="flex mt-10 flex-col items-center justify-center">
      <p className="mx-auto text-[32px] font-semibold">Brands Work For</p>
      <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mt-10">
        {images.map((image, index) => (
          <div
            key={index}
            className="flex items-center justify-center w-full max-w-[150px] mx-auto"
          >
            <img
              src={image.src}
              alt={image.alt}
              width={100} // Adjust width as needed
              height={100} // Adjust height as needed
              layout="intrinsic" // Use intrinsic for better scaling
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Brands;
