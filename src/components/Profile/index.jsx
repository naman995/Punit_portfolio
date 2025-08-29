import { Mail, Phone } from "lucide-react";

export default function ProfileComponent() {
  return (
    <div className="bg-[#fdf5ef] text-[#1c1c1c] p-6 md:p-12 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Left 2/3 Section */}
        <div className="lg:col-span-2 space-y-12">
          {/* Top Row: About Me & Education */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section>
              <h2 className="text-xl font-semibold">ABOUT ME</h2>
              <p className="mt-4 text-sm text-gray-700 leading-relaxed">
                I am a classically trained singer dedicated to the art of Indian
                classical music. With a passion for both performance and
                teaching, I strive to bring the rich traditions of our musical
                heritage to audiences and students.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">PERFORMANCE</h2>
              <div className="mt-4 text-sm text-gray-700 space-y-4">
                <div>
                  <p className="">
                    I have performed at numerous classical music concerts and
                    cultural festivals, sharing the stage with esteemed artists
                    and introducing diverse audiences to the beauty of Indian
                    classical music.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Creative Fields & Softwares */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section>
              <h2 className="text-xl font-semibold">VOCAL TRAINING</h2>
              <div className="mt-4 text-sm text-gray-800">
                <p>
                  I have received rigorous training under renowned gurus, honing
                  my craft and deepening my understanding of the tradition.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold">EXPERIENCE</h2>
              <div className="  mt-4 text-sm text-gray-800">
                <p>
                  I perform live singing at cafes and on-demand functions,
                  bringing classical music to intimate and diverse audiences,
                  enhancing the cultural experience at various events. Offer
                  personalized vocal instruction in Indian classical music to
                  students of all ages. 
                </p>
              </div>
            </section>
          </div>

          {/* Contact Info */}
          <section className="flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-gray-800 pt-4 border-t border-gray-300">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>arpit.bansal8167@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span> +91 98110 45564</span>
            </div>
            <div className="flex items-center gap-2">
              <img src="/linkedin.png" alt="LinkedIn" className="w-5 h-5 " />
              <a
                href="https://www.linkedin.com/in/arpit-bansal-516681183"
                className="hover:underline"
                target="_blank"
              >
                linkedin.com/in/arpit-bansal
              </a>
            </div>
          </section>
        </div>

        {/* Right Section: Image */}
        <div className="flex flex-col items-center justify-start text-center mt-8 lg:mt-0">
          <div className="relative w-64 h-64">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#ffe6cc] to-[#f3d9ca] blur-3xl"></div>
            <img
              src="/arpit.png"
              alt="Punit Bhadana"
              className="relative w-[] h-[] object-fit rounded-full border-4 border-white shadow-xl"
            />
          </div>
          <h2 className="mt-[40%] text-xl font-bold text-gray-900">
            Punit Bhadana
          </h2>
          <p className="text-sm text-gray-700">Singer</p>
        </div>
      </div>
    </div>
  );
}
