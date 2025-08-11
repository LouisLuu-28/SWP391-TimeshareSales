import { Icon } from "@iconify/react";
import bg from "../assets/images/bg.png";
import room from "../assets/images/room.png";
import resoure from "../assets/images/resoure.png";
import resoure2 from "../assets/images/resoure2.png";
import resoure3 from "../assets/images/resoure3.png";
import CSVC from "../assets/images/CSVC.jpg"

export const Intro = () => (
  <>
    <div className="bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <div className="relative h-[600px] overflow-hidden">
        <img 
          src={bg} 
          className="w-full h-full object-cover transform scale-105 animate-slow-zoom" 
          alt="ALMA Resort Hero" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
          <h1 className="text-6xl font-bold mb-4 tracking-wide animate-fade-in">
            Giới Thiệu
          </h1>
          <div className="w-32 h-1 bg-blue-500 mx-auto mt-4 animate-width"></div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg mx-auto text-center space-y-8 mb-16">
          <div className="p-8 bg-white rounded-2xl shadow-lg transform hover:scale-[1.02] transition-all duration-300">
            <Icon icon="mdi:heart-multiple" className="text-4xl text-blue-500 mb-4 mx-auto" />
            <p className="text-gray-700 leading-relaxed">
              Với sứ mệnh kết nối yêu thương và lan toả những giá trị gia đình
              hạnh phúc, ALMA là khu nghỉ dưỡng đầu tiên tại Việt Nam được xây
              dựng và vận hành theo mô hình Sở hữu kỳ nghỉ được ưa chuộng tại
              nhiều quốc gia trên thế giới.
            </p>
          </div>

          <div className="p-8 bg-white rounded-2xl shadow-lg transform hover:scale-[1.02] transition-all duration-300">
            <Icon icon="mdi:star-circle" className="text-4xl text-blue-500 mb-4 mx-auto" />
            <p className="text-gray-700 leading-relaxed">
              Tại ALMA, các gia đình được tận hưởng đầy đủ các tiện ích của một
              khu nghỉ dưỡng 5* hướng biển bao gồm hệ thống nhà hàng sang trọng,
              công viên nước thu nhỏ, rạp chiếu phim, nhà hát ngoài trời, sân
              golf, trung tâm thể thao, khu vui chơi cho trẻ em, quán bar và hơn
              thế nữa. Không chỉ dừng lại ở các tiện ích nghỉ dưỡng đa dạng và
              phong phú, ALMA còn sở hữu gần 600 căn hộ và biệt thự hướng biển bao
              trọn vẻ đẹp của Bãi Dài nên thơ.
            </p>
          </div>

          <div className="p-8 bg-white rounded-2xl shadow-lg transform hover:scale-[1.02] transition-all duration-300">
            <Icon icon="mdi:beach" className="text-4xl text-blue-500 mb-4 mx-auto" />
            <p className="text-gray-700 leading-relaxed">
              Đến với ALMA, các thành viên có thể tự do khám phá nhiều hoạt động
              thể thao hấp dẫn trên biển, xem phim, nghe nhạc kịch, thưởng thức
              bữa tối lãng mạn và tận hưởng trọn vẹn những phút giây nghỉ ngơi thư
              giãn bên gia đình.
            </p>
          </div>
        </div>
        {/* Image Gallery Section */}
        <div className="space-y-12">
          <div className="relative group overflow-hidden rounded-2xl shadow-xl">
            <img 
              src={room} 
              className="w-full h-[500px] object-cover transform transition-transform duration-700 group-hover:scale-110" 
              alt="ALMA Room"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>

          <div className="relative group overflow-hidden rounded-2xl shadow-xl">
            <img 
              src={resoure} 
              className="w-full h-[500px] object-cover transform transition-transform duration-700 group-hover:scale-110" 
              alt="ALMA Resource"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative group overflow-hidden rounded-2xl shadow-xl">
              <img 
                src={resoure2} 
                className="w-full h-[400px] object-cover transform transition-transform duration-700 group-hover:scale-110" 
                alt="ALMA Resource 2"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div className="relative group overflow-hidden rounded-2xl shadow-xl">
              <img 
                src={resoure3} 
                className="w-full h-[400px] object-cover transform transition-transform duration-700 group-hover:scale-110" 
                alt="ALMA Resource 3"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </div>
        </div>

        {/* Resort Section */}
        <div className="py-20">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">
            Khu nghỉ dưỡng Alma
            <div className="w-24 h-1 bg-blue-500 mx-auto mt-4"></div>
          </h2>
          
          <p className="text-center text-xl text-gray-600 mb-16 max-w-3xl mx-auto">
            Khu nghỉ dưỡng ALMA đã hoàn thiện quá trình xây dựng và chính thức đi
            vào vận hành từ tháng 12.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:translate-y-[-8px] transition-all duration-300">
              <div className="relative group">
                <img 
                  className="w-full h-[300px] object-cover transform transition-transform duration-700 group-hover:scale-110" 
                  src={resoure2}
                  alt="Căn hộ và biệt thự"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-semibold text-gray-800 mb-4 tracking-wide">
                  Căn hộ & biệt thự
                </h3>
                <p className="text-gray-600">
                  Các loại căn hộ và biệt thự tại khu nghỉ dưỡng
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:translate-y-[-8px] transition-all duration-300">
              <div className="relative group">
                <img 
                  className="w-full h-[300px] object-cover transform transition-transform duration-700 group-hover:scale-110" 
                  src={CSVC}
                  alt="Cơ sở vật chất"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-semibold text-gray-800 mb-4 tracking-wide">
                  Cơ sở vật chất
                </h3>
                <p className="text-gray-600">
                  Các hạng mục tiện ích tại khu nghỉ dưỡng
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>
);
