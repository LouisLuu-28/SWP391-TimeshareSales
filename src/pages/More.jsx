import { Icon } from "@iconify/react";
import dining from "../assets/images/dining.png";
import moreImg from "../assets/images/moreIMG.png";

export const More = () => (
  <div className="bg-gradient-to-b from-white to-gray-50 min-h-screen">
    {/* Hero Section */}
    <div className="relative h-[600px] overflow-hidden">
      <img 
        src={dining} 
        className="w-full h-full object-cover transform scale-105 animate-slow-zoom" 
        alt="Dining Experience"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60"></div>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-wide animate-fade-in">
          Trải Nghiệm Ẩm Thực
        </h1>
        <p className="text-xl md:text-2xl text-gray-200 max-w-3xl text-center leading-relaxed px-4 animate-fade-in">
          Khám phá hương vị tinh tế và không gian sang trọng
        </p>
        <div className="w-32 h-1 bg-blue-500 mx-auto mt-6 animate-width"></div>
      </div>
    </div>

    {/* Features Section */}
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {[
          {
            icon: "mdi:food-variant",
            title: "Ẩm Thực Đa Dạng",
            description: "Thực đơn phong phú từ các món Á đến Âu"
          },
          {
            icon: "mdi:glass-wine",
            title: "Không Gian Sang Trọng",
            description: "Thiết kế hiện đại kết hợp view tuyệt đẹp"
          },
          {
            icon: "mdi:star-circle",
            title: "Dịch Vụ 5 Sao",
            description: "Đội ngũ nhân viên chuyên nghiệp, tận tâm"
          }
        ].map((feature, index) => (
          <div 
            key={index}
            className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300"
          >
            <Icon 
              icon={feature.icon} 
              className="text-5xl text-blue-500 mb-4"
            />
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              {feature.title}
            </h3>
            <p className="text-gray-600">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      {/* Gallery Section */}
      <div className="relative group rounded-2xl overflow-hidden shadow-2xl">
        <img 
          src={moreImg} 
          className="w-full h-[600px] object-cover transform transition-transform duration-700 group-hover:scale-105" 
          alt="Gallery"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white transform translate-y-6 group-hover:translate-y-0 transition-transform duration-300">
            <h3 className="text-3xl font-bold mb-4">
              Khám Phá Không Gian
            </h3>
            <p className="text-gray-200 mb-4">
              Nơi hội tụ của ẩm thực và nghệ thuật
            </p>
            <button className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200 flex items-center gap-2">
              <Icon icon="mdi:arrow-right" />
              Xem Thêm
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
);