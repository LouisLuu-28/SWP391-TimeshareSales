import city from "../assets/images/city.png";
import img1 from "../assets/images/image 1.png";
import { data1 } from "../data/data";
export const Home = () => (
  <>
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <div className="relative h-[600px] overflow-hidden">
        <img src={city} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
          <h1 className="text-5xl font-bold mb-4 tracking-wide animate-fade-in">
            Timeshare Sales
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl text-center leading-relaxed">
            Khám phá những kỳ nghỉ tuyệt vời cùng gia đình tại những địa điểm nghỉ dưỡng sang trọng
          </p>
        </div>
      </div>
      
      {/* Features Section */}
      <div className="container mx-auto px-4 md:px-8 lg:px-20 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {data1.map((data, index) => (
            <div key={index} className="group hover:-translate-y-2 transition-all duration-500 ease-out">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:shadow-2xl">
                <div className="overflow-hidden">
                  <img 
                    src={data.image} 
                    className="w-full h-72 object-cover transform transition-transform duration-700 group-hover:scale-110" 
                    alt={data.title}
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-2xl mb-3 text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                    {data.title}
                  </h3>
                  <button className="bg-blue-500 text-white text-lg font-medium px-6 py-2.5 rounded-lg 
                    transition-all duration-300 hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/30
                    active:transform active:scale-95">
                    Tìm hiểu thêm
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Customer Experience Section */}
      <div className="bg-gradient-to-br from-blue-50 via-gray-50 to-blue-50 py-20">
        <div className="container mx-auto px-4 md:px-8 lg:px-20">
          <h2 className="text-4xl font-bold text-gray-800 text-center mb-16">
            Trải Nghiệm Của Khách Hàng
            <div className="w-20 h-1 bg-blue-500 mx-auto mt-4"></div>
          </h2>
          <div className="bg-white rounded-3xl p-8 shadow-xl transform transition-all duration-500 
            hover:shadow-2xl hover:-translate-y-1">
            <img 
              src={img1} 
              className="w-full rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300" 
              alt="Customer Experience"
            />
          </div>
        </div>
      </div>
    </div>
  </>
);
