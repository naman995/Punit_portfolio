
const ProjectDetail = () => {
  // Array of Digital Ads
 const digitalAds = [
   "/5elements/digitalAds/1 (2).jpg",
   "/5elements/digitalAds/1 (3).jpg",
   "/5elements/digitalAds/1 (4).jpg",
   "/5elements/digitalAds/1 (5).jpg",
   "/5elements/digitalAds/1 (6).jpg",
   "/5elements/digitalAds/1 (7).jpg",
   "/5elements/digitalAds/1 (8).jpg",
   "/5elements/digitalAds/1 (10).jpg",
 ];

 const banners = [
   "/banner/2 (13).jpg",
   "/banner/2 (14).jpg",
   "/banner/2 (15).jpg",
   "/banner/2 (16).jpg",
 ];

 const newsletters = [
   "/newsletter/3 (1).jpg",
   "/newsletter/3 (2).jpg",
   "/newsletter/3 (3).jpg",
   "/newsletter/3 (4).jpg",
 ];


  return (
    <div className="min-h-screen bg-white flex flex-col items-center py-8 px-4 space-y-20">
      {/* Digital Ads Section */}
      <section className="w-full max-w-7xl px-4 py-12 mx-auto">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">
          Digital Ads
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {digitalAds.map((img, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition duration-300"
            >
              <img
                src={img}
                alt={`Digital Ad ${index + 1}`}
                className=" object-cover transition-transform duration-300 hover:scale-105"
              />
              <div className="p-4">
                <h2 className="text-lg font-semibold text-gray-700">
                  Ad #{index + 1}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Promote your brand with style.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Banners Section */}
      <section className="w-full max-w-7xl">
        <h1 className="text-4xl font-semibold text-center mb-10">Banners</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {banners.map((img, index) => (
            <div key={index} className="w-full">
              <img
                src={img}
                alt={`Banner ${index + 1}`}
                className="rounded-lg w-full h-auto object-cover shadow-lg transition-transform duration-300 transform hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Newsletters Section */}
      <section className="w-full max-w-7xl">
        <h1 className="text-4xl font-semibold text-center mb-10">
          Newsletters
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {newsletters.map((img, index) => (
            <div key={index} className="w-full">
              <img
                src={img}
                alt={`Newsletter ${index + 1}`}
                className="rounded-lg w-full h-auto object-cover shadow-lg transition-transform duration-300 transform hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
