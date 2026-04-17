/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Home, Search, Plus, MessageSquare, User, 
  Heart, Bookmark, Share2, Info, Phone, 
  Music, Armchair, ChevronLeft, Filter, 
  MapPin, ShieldCheck, Crown
} from 'lucide-react';

// --- MOCK DATA ---
const MOCK_FEED = [
  {
    id: 1,
    type: 'video',
    thumbnail: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: 'Sống Thượng Lưu Tại Biệt Thự Biển',
    tags: ['#BietThu', '#Luxury', '#Vinhomes'],
    owner: { name: 'MarsolHomes', logo: 'https://i.imgur.com/3YQ5X0X.png' }, 
    stats: { likes: '15K', saves: 'Lưu', shares: 'Chia sẻ' },
    audio: 'Diginal Homes',
    furnitureTag: 'Nội thất gợi ý (B&B, VitrA)',
    contactPhone: '0275 322 699'
  },
  {
    id: 2,
    type: 'image',
    thumbnail: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: 'Căn hộ Studio Vinhomes Central Park view landmark',
    tags: ['#CanHo', '#ViewDep', '#CaoCap'],
    owner: { name: 'MarsolHomes', logo: 'https://i.imgur.com/3YQ5X0X.png' },
    stats: { likes: '5.2K', saves: 'Lưu', shares: 'Chia sẻ' },
    audio: 'Nhạc nền - Marsol',
    furnitureTag: 'Full nội thất',
    contactPhone: '0275 322 699'
  }
];

// --- MAIN ENTRANCE ---
export default function App() {
  const [view, setView] = useState<'table' | 'demo'>('table');

  return (
    <div className="min-h-screen bg-slate-100 font-sans flex flex-col">
      {/* HEADER TOGGLE */}
      <div className="bg-white shadow-md border-b border-slate-200 sticky top-0 z-50 p-4 flex flex-col md:flex-row items-center justify-between px-8 gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-800">
            Dự án: App Bất Động Sản Video/Hình
          </h1>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-full shadow-inner border border-slate-200">
          <button 
            onClick={() => setView('table')}
            className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${view === 'table' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Bảng Tính Năng
          </button>
          <button 
            onClick={() => setView('demo')}
            className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 flex border border-transparent items-center gap-2 ${view === 'demo' ? 'bg-slate-900 text-[#d4af37] shadow-md border-[#d4af37]/30' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Demo App
          </button>
        </div>
      </div>

      {/* CONTENT AREA */}
      <div className="flex-1 w-full overflow-y-auto">
         {view === 'table' ? <FeatureTable /> : <AppDemo />}
      </div>
    </div>
  );
}

// ==========================================
// 1. FEATURE TABLE VIEW (THEO ĐÚNG Ý USER)
// ==========================================
function FeatureTable() {
  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
          {/* Header */}
          <div className="bg-blue-600 text-white p-6 md:p-8">
              <h1 className="text-2xl md:text-3xl font-bold uppercase tracking-wide">Tài Liệu Đặc Tả Tính Năng</h1>
              <p className="text-blue-100 mt-2 text-lg">Ứng Dụng Bất Động Sản Dạng Đăng Video & Hình Ảnh</p>
              <p className="text-sm mt-4 italic text-blue-200">* Các nội dung chữ xanh in nghiêng là chi tiết được bổ sung từ ghi chú viết tay.</p>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8 space-y-12">

              {/* 1. NGƯỜI XEM (USER) */}
              <section>
                  <h2 className="text-2xl font-bold border-l-4 border-blue-600 pl-3 mb-6 text-slate-800">1. NGƯỜI XEM (USER)</h2>
                  <div className="overflow-x-auto rounded-lg border border-slate-200 shadow-sm">
                      <table className="w-full text-left border-collapse">
                          <thead>
                              <tr className="bg-slate-100 text-slate-700">
                                  <th className="p-4 border-b border-slate-200 font-semibold w-1/4">Phân Hệ</th>
                                  <th className="p-4 border-b border-slate-200 font-semibold w-1/4">Tính Năng</th>
                                  <th className="p-4 border-b border-slate-200 font-semibold w-1/2">Mô Tả Chi Tiết</th>
                              </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200">
                              {/* 1.1 */}
                              <tr className="hover:bg-slate-50 transition">
                                  <td className="p-4 font-medium align-top border-r border-slate-100" rowSpan={3}>1.1 Tài khoản</td>
                                  <td className="p-4 align-top border-r border-slate-100">Đăng ký / Đăng nhập</td>
                                  <td className="p-4 align-top">
                                      Hỗ trợ đa nền tảng: SĐT, Email, Google, Facebook.<br/>
                                      Yêu cầu: Có mã OTP xác thực.
                                  </td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition">
                                  <td className="p-4 align-top border-r border-slate-100">Quản lý mật khẩu</td>
                                  <td className="p-4 align-top">Tính năng quên mật khẩu và đổi mật khẩu mới.</td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition">
                                  <td className="p-4 align-top border-r border-slate-100">Cập nhật thông tin</td>
                                  <td className="p-4 align-top">
                                      Cập nhật: Số điện thoại, Họ tên, Avatar.<br/>
                                      <span className="text-blue-600 italic font-medium">+ Chọn nhu cầu hiện tại: Mua, Thuê, Cần Bán hay Cho Thuê.</span>
                                  </td>
                              </tr>
                              
                              {/* 1.2 */}
                              <tr className="hover:bg-slate-50 transition bg-slate-50/50 border-t border-slate-300">
                                  <td className="p-4 font-medium align-top border-r border-slate-100" rowSpan={5}>1.2 Xem nội dung</td>
                                  <td className="p-4 align-top border-r border-slate-100">Tìm kiếm BĐS</td>
                                  <td className="p-4 align-top">
                                      Tìm kiếm theo dự án / loại hình bất động sản.<br/>
                                      <span className="text-blue-600 italic font-medium">+ Bộ lọc: Xem theo Quận, Tuyến đường, Mức giá tiền.</span>
                                  </td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition bg-slate-50/50">
                                  <td className="p-4 align-top border-r border-slate-100">Lướt Feed</td>
                                  <td className="p-4 align-top">Giao diện lướt xem ảnh/video (tương tự các mxh video ngắn).</td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition bg-slate-50/50">
                                  <td className="p-4 align-top border-r border-slate-100">Trải nghiệm Video</td>
                                  <td className="p-4 align-top">Video tự động phát (Auto-play) khi cuộn đến.</td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition bg-slate-50/50">
                                  <td className="p-4 align-top border-r border-slate-100">Xem chi tiết bài</td>
                                  <td className="p-4 align-top">
                                      Hiển thị nội dung chi tiết của bài đăng.<br/>
                                      <span className="text-blue-600 italic font-medium">+ Xem thông tin chi tiết qua video/chữ: Diện tích, Thông tin vị trí, Số phòng.</span><br/>
                                      <span className="text-blue-600 italic font-medium">+ Xem đánh giá (rating) 5 sao, các tiện ích/vị trí xung quanh.</span>
                                  </td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition bg-slate-50/50">
                                  <td className="p-4 align-top border-r border-slate-100">Xem trang cá nhân</td>
                                  <td className="p-4 align-top">Xem profile của người đăng bài (thông tin, danh sách bài đã đăng).</td>
                              </tr>

                              {/* 1.3 */}
                              <tr className="hover:bg-slate-50 transition border-t border-slate-300">
                                  <td className="p-4 font-medium align-top border-r border-slate-100" rowSpan={5}>1.3 Tương tác</td>
                                  <td className="p-4 align-top border-r border-slate-100">Theo dõi (Follow)</td>
                                  <td className="p-4 align-top">Follow hoặc Unfollow người đăng.</td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition">
                                  <td className="p-4 align-top border-r border-slate-100">Yêu thích</td>
                                  <td className="p-4 align-top">Thả Like cho bài đăng video/ảnh.</td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition">
                                  <td className="p-4 align-top border-r border-slate-100">Bình luận</td>
                                  <td className="p-4 align-top">Comment vào bài đăng.</td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition">
                                  <td className="p-4 align-top border-r border-slate-100">Lưu trữ</td>
                                  <td className="p-4 align-top">Lưu bài viết vào danh sách cá nhân để xem lại.</td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition">
                                  <td className="p-4 align-top border-r border-slate-100">Chia sẻ</td>
                                  <td className="p-4 align-top">Chia sẻ bài viết qua việc copy Link hoặc gửi trực tiếp lên các Mạng xã hội khác.</td>
                              </tr>

                              {/* 1.4 */}
                              <tr className="hover:bg-slate-50 transition bg-slate-50/50 border-t border-slate-300">
                                  <td className="p-4 font-medium align-top border-r border-slate-100" rowSpan={3}>1.4 Chat & Thông báo</td>
                                  <td className="p-4 align-top border-r border-slate-100">Nhắn tin trực tiếp</td>
                                  <td className="p-4 align-top">Chat trực tiếp với người đăng bài ngay trên app.</td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition bg-slate-50/50">
                                  <td className="p-4 align-top border-r border-slate-100">Gửi Media trong Chat</td>
                                  <td className="p-4 align-top">Hỗ trợ gửi đính kèm hình ảnh và video trong khung chat.</td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition bg-slate-50/50">
                                  <td className="p-4 align-top border-r border-slate-100">Hệ thống Thông báo (Noti)</td>
                                  <td className="p-4 align-top">Nhận thông báo khi: Có tin nhắn mới, Người bạn Follow đăng bài mới, Có người trả lời comment của bạn.</td>
                              </tr>
                          </tbody>
                      </table>
                  </div>
              </section>

              {/* 2. NGƯỜI ĐĂNG (SELLER) */}
              <section>
                  <h2 className="text-2xl font-bold border-l-4 border-green-600 pl-3 mb-6 text-slate-800">2. NGƯỜI ĐĂNG (SELLER)</h2>
                  
                  <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg shadow-sm">
                      <p className="font-medium text-green-800">Phân loại tệp Người Đăng (User Roles):</p>
                      <ul className="list-disc list-inside mt-2 text-green-700">
                          <li><span className="text-blue-600 italic font-medium">Môi giới</span></li>
                          <li><span className="text-blue-600 italic font-medium">Chủ đầu tư</span></li>
                          <li><span className="text-blue-600 italic font-medium">Chính chủ</span></li>
                      </ul>
                  </div>

                  <div className="overflow-x-auto rounded-lg border border-slate-200 shadow-sm">
                      <table className="w-full text-left border-collapse">
                          <thead>
                              <tr className="bg-slate-100 text-slate-700">
                                  <th className="p-4 border-b border-slate-200 font-semibold w-1/4">Phân Hệ</th>
                                  <th className="p-4 border-b border-slate-200 font-semibold w-1/4">Tính Năng</th>
                                  <th className="p-4 border-b border-slate-200 font-semibold w-1/2">Mô Tả Chi Tiết</th>
                              </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200">
                              {/* 2.1 */}
                              <tr className="hover:bg-slate-50 transition">
                                  <td className="p-4 font-medium align-top border-r border-slate-100" rowSpan={3}>2.1 Tài khoản</td>
                                  <td className="p-4 align-top border-r border-slate-100">Đăng ký / Đăng nhập</td>
                                  <td className="p-4 align-top">Email, SĐT, Google, Apple.</td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition">
                                  <td className="p-4 align-top border-r border-slate-100">Bảo mật</td>
                                  <td className="p-4 align-top">Quên mật khẩu / Xác thực qua OTP.</td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition">
                                  <td className="p-4 align-top border-r border-slate-100">Cập nhật hồ sơ</td>
                                  <td className="p-4 align-top">Cập nhật Tên, Email, SĐT, và <span className="text-blue-600 italic font-medium">các thông tin Khác...</span></td>
                              </tr>

                              {/* 2.2 */}
                              <tr className="hover:bg-slate-50 transition bg-slate-50/50 border-t border-slate-300">
                                  <td className="p-4 font-medium align-top border-r border-slate-100" rowSpan={4}>2.2 Đăng nội dung</td>
                                  <td className="p-4 align-top border-r border-slate-100">Upload Media</td>
                                  <td className="p-4 align-top">Tải lên Ảnh và Video. Chọn ảnh đại diện (Thumbnail) cho video.</td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition bg-slate-50/50">
                                  <td className="p-4 align-top border-r border-slate-100">Viết Mô tả chi tiết</td>
                                  <td className="p-4 align-top">
                                      Thêm Caption (Tiêu đề/Nội dung), Hashtag.<br/>
                                      <span className="text-blue-600 italic font-medium">Trường thông tin nhập bắt buộc/tùy chọn: Địa chỉ, Tuyến đường, Phân loại BĐS, Giá, Hồ sơ pháp lý, Quy hoạch, Dài, Rộng, Chính sách cho vay.</span>
                                  </td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition bg-slate-50/50">
                                  <td className="p-4 align-top border-r border-slate-100">Quản lý bài đăng</td>
                                  <td className="p-4 align-top">
                                      Xem danh sách bài. Thực hiện thao tác Sửa / Xóa bài đăng.<br/>
                                      <span className="text-blue-600 italic font-medium">+ Phân loại/Lọc bài đăng theo: Khu vực, Địa điểm, Giá thành, Vốn đầu tư, Thời gian đăng gần nhất.</span>
                                  </td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition bg-slate-50/50">
                                  <td className="p-4 align-top border-r border-slate-100">Xem trạng thái bài</td>
                                  <td className="p-4 align-top">Trạng thái: Đang duyệt, Đã duyệt, Bị từ chối.</td>
                              </tr>

                              {/* 2.4 & 2.5 */}
                              <tr className="hover:bg-slate-50 transition border-t border-slate-300">
                                  <td className="p-4 font-medium align-top border-r border-slate-100" rowSpan={2}>2.4 - 2.5 Tương tác & Cá nhân</td>
                                  <td className="p-4 align-top border-r border-slate-100">Tương tác khách hàng</td>
                                  <td className="p-4 align-top">Nhận & Trả lời comment. Chat trực tiếp với người quan tâm. Nhận thông báo (Like, Follow, Tin nhắn).</td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition">
                                  <td className="p-4 align-top border-r border-slate-100">Trang cá nhân (Profile)</td>
                                  <td className="p-4 align-top">Thiết lập Avatar, Ảnh bìa. Hiển thị danh sách bài đăng. Hiển thị thống kê tổng quan: Số Follower, Tổng lượt Like, Tổng lượt Xem.</td>
                              </tr>

                              {/* 2.6 */}
                              <tr className="hover:bg-slate-50 transition bg-slate-50/50 border-t border-slate-300">
                                  <td className="p-4 font-medium align-top border-r border-slate-100">2.6 Thống kê hiệu quả</td>
                                  <td className="p-4 align-top border-r border-slate-100">Báo cáo bài viết</td>
                                  <td className="p-4 align-top">Xem thống kê lượt xem, lượt like/comment của từng bài viết cụ thể.</td>
                              </tr>

                              {/* 2.7 & 2.8 */}
                              <tr className="hover:bg-slate-50 transition border-t border-slate-300">
                                  <td className="p-4 font-medium align-top border-r border-slate-100" rowSpan={2}>2.7 - 2.8 Trả phí & Thanh toán</td>
                                  <td className="p-4 align-top border-r border-slate-100">Đăng bài trả phí</td>
                                  <td className="p-4 align-top">
                                      <strong>Hình thức:</strong> Trả phí theo từng bài HOẶC Mua gói (Tuần/Tháng/Năm).<br/>
                                      <strong>Quyền lợi gói:</strong> Đẩy bài, Gắn nhãn nổi bật, Đăng bài ưu tiên lên Newfeed, Tăng số lượt đăng, Thời hạn.<br/>
                                      Xem lịch sử mua hàng.
                                  </td>
                              </tr>
                              <tr className="hover:bg-slate-50 transition">
                                  <td className="p-4 align-top border-r border-slate-100">Thanh toán</td>
                                  <td className="p-4 align-top">Phương thức thanh toán online qua Quét mã QR Code.</td>
                              </tr>
                          </tbody>
                      </table>
                  </div>
              </section>

              {/* 3. TÍNH NĂNG NÂNG CAO */}
              <section>
                  <h2 className="text-2xl font-bold border-l-4 border-amber-500 pl-3 mb-6 text-slate-800">3. GÓI DỊCH VỤ NÂNG CAO (COMBO)</h2>
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 shadow-sm">
                      <h3 className="text-xl font-bold text-amber-800 mb-3 text-blue-600 italic font-medium">Thêm mục: Nguồn Chính Chủ</h3>
                      <p className="text-slate-700 mb-4 font-medium">Đây là gói dịch vụ đặc biệt thiết kế riêng dành cho <span className="font-bold cursor-help hover:text-amber-700 transition">Đầu Tư Kinh Doanh</span>.</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                              <h4 className="font-bold text-amber-700 mb-2">Cơ chế hoạt động:</h4>
                              <ul className="list-disc list-inside text-slate-700 space-y-1">
                                  <li>Hệ thống sẽ tập hợp danh sách các nhà "Chính Chủ".</li>
                                  <li>Phân phối/Gửi thông tin này cho nhóm người dùng "Đầu tư kinh doanh" có đăng ký mua gói Combo này.</li>
                              </ul>
                          </div>
                          <div>
                              <h4 className="font-bold text-amber-700 mb-2">Các tùy chọn gói Combo:</h4>
                              <div className="flex gap-3 flex-wrap">
                                  <span className="bg-amber-200 text-amber-800 px-4 py-2 rounded-full font-semibold text-sm shadow-sm">Gói 1 Tháng</span>
                                  <span className="bg-amber-200 text-amber-800 px-4 py-2 rounded-full font-semibold text-sm shadow-sm">Gói 3 Tháng</span>
                                  <span className="bg-amber-200 text-amber-800 px-4 py-2 rounded-full font-semibold text-sm shadow-sm">Gói 6 Tháng</span>
                                  <span className="bg-amber-200 text-amber-800 px-4 py-2 rounded-full font-semibold text-sm shadow-sm">Gói 1 Năm</span>
                              </div>
                          </div>
                      </div>
                  </div>
              </section>

          </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. DEMO APP VIEW (MOBILE SIMULATOR)
// ==========================================
function AppDemo() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="w-full h-full flex justify-center items-center py-8">
      {/* KHUNG MOBILE (Simulator) */}
      <div className="w-full max-w-[400px] h-[850px] max-h-[85vh] bg-white relative rounded-[40px] border-[8px] border-slate-800 shadow-2xl overflow-hidden flex flex-col mx-4 ring-4 ring-slate-900/10">
        
        {/* Tai thỏ (Dynamic Island Mockup) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-slate-800 rounded-b-3xl z-50"></div>

        {/* --- MAIN CONTENT AREA --- */}
        <div className="flex-1 overflow-hidden relative bg-slate-50">
          {activeTab === 'home' && <HomeFeed />}
          {activeTab === 'search' && <SearchView />}
          {activeTab === 'upload' && <UploadView />}
          {activeTab === 'message' && <MessageView />}
          {activeTab === 'profile' && <ProfileView />}
        </div>

        {/* --- BOTTOM NAVIGATION (Đúng chuẩn Tiktok/hình ảnh) --- */}
        <div className="h-[80px] bg-white text-slate-800 flex justify-around items-center px-2 pb-5 z-50 border-t border-slate-200 pb-safe">
          <NavIcon icon={<Home />} active={activeTab === 'home'} onClick={() => setActiveTab('home')} />
          <NavIcon icon={<Search />} active={activeTab === 'search'} onClick={() => setActiveTab('search')} />
          
          {/* Nút Đăng (Plus) phong cách Tiktok */}
          <div 
            onClick={() => setActiveTab('upload')}
            className="relative w-12 h-8 flex justify-center items-center cursor-pointer active:scale-95 transition-transform mt-0.5"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-slate-300 to-pink-500 rounded-xl opacity-80"></div>
            <div className="absolute inset-[2px] bg-slate-900 rounded-[10px] flex items-center justify-center">
               <Plus className="w-5 h-5 text-white font-bold" />
            </div>
          </div>
          
          <NavIcon icon={<MessageSquare />} active={activeTab === 'message'} onClick={() => setActiveTab('message')} />
          <NavIcon icon={<User />} active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
        </div>

      </div>
    </div>
  );
}

// --- SUB-VIEWS FOR DEMO APP ---

// 1. HOME FEED
function HomeFeed() {
  return (
    <div className="h-full w-full overflow-y-scroll snap-y snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      {MOCK_FEED.map((item) => (
        <FeedItem key={item.id} data={item} />
      ))}
    </div>
  );
}

function FeedItem({ data }: { data: any }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <div className="h-full w-full snap-start relative bg-slate-900 text-white">
      {/* Background Media */}
      <img src={data.thumbnail} alt={data.title} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80 pointer-events-none"></div>

      {/* Top Header - Marsol Homes */}
      <div className="absolute top-12 left-0 w-full flex flex-col items-center justify-center z-20 pointer-events-none">
        <h1 className="text-xl font-bold tracking-widest text-white drop-shadow-md">MARSOL HOMES</h1>
        <p className="text-[10px] text-white/90 tracking-wider uppercase drop-shadow-md">Nơi ánh dương chạm vào tổ ấm</p>
      </div>

      {/* Right Action Menu */}
      <div className="absolute right-3 bottom-[120px] flex flex-col items-center gap-6 z-20">
        <div className="w-12 h-12 bg-white rounded-full p-1 border-2 border-[#d4af37] shadow-lg flex items-center justify-center mb-2 overflow-hidden">
           <img src="https://i.pravatar.cc/150?img=33" alt="logo" className="w-full h-full rounded-full object-cover" />
        </div>
        
        <ActionButton icon={<Heart className={liked ? "fill-[#d4af37] text-[#d4af37]" : "text-white"} />} label={liked ? "15K" : "Thích"} onClick={() => setLiked(!liked)} />
        <ActionButton icon={<Bookmark className={saved ? "fill-[#d4af37] text-[#d4af37]" : "text-white"} />} label={saved ? "Đã lưu" : "Lưu"} onClick={() => setSaved(!saved)} />
        <ActionButton icon={<Share2 className="text-white"/>} label="Chia sẻ" onClick={() => {}} />
        <ActionButton icon={<Info className="text-white"/>} label="THÔNG TIN" onClick={() => {}} />
      </div>

      {/* Bottom Left Info */}
      <div className="absolute left-4 bottom-[100px] w-[70%] z-20 flex flex-col items-start gap-2">
        {/* Sofa Tag */}
        <div className="bg-[#0c1831]/80 backdrop-blur-sm border border-[#d4af37]/50 text-white px-3 py-1.5 rounded-full text-[11px] flex items-center gap-2">
          <Armchair className="w-4 h-4 text-[#d4af37]" />
          {data.furnitureTag}
        </div>
        
        {/* Caption */}
        <div className="mt-1">
          <h3 className="font-bold text-sm text-white drop-shadow-md">@{data.owner.name}</h3>
          <p className="text-sm text-white drop-shadow-md">{data.title}</p>
          <div className="flex gap-1 mt-1 flex-wrap">
            {data.tags.map((tag: string) => (
              <span key={tag} className="text-sm font-semibold text-white drop-shadow-md">{tag}</span>
            ))}
          </div>
        </div>

        {/* Audio */}
        <div className="flex items-center gap-2 text-sm mt-1 animate-pulse text-white drop-shadow-md">
          <Music className="w-4 h-4" />
          <span>{data.audio}</span>
        </div>
      </div>

      {/* Bottom Right Floating Contact Button */}
      <div className="absolute right-3 bottom-[60px] z-30">
        <button className="bg-gradient-to-r from-[#d4af37] to-[#f4e087] text-slate-900 px-4 py-2.5 rounded-full font-extrabold flex items-center gap-2 shadow-[0_4px_15px_rgba(212,175,55,0.4)] hover:scale-105 transition-transform border border-white/20">
           <Phone className="w-5 h-5 fill-slate-900" />
           <div className="flex flex-col items-start text-left leading-tight">
             <span className="text-[10px] uppercase font-bold">LIÊN HỆ</span>
             <span className="text-[12px]">GỌI NGAY: {data.contactPhone}</span>
           </div>
        </button>
      </div>
    </div>
  );
}

function ActionButton({ icon, label, onClick }: { icon: React.ReactElement, label: string, onClick: () => void }) {
  return (
    <div className="flex flex-col items-center gap-1 cursor-pointer group" onClick={onClick}>
      <div className="w-10 h-10 flex items-center justify-center text-white drop-shadow-lg transition-transform group-active:scale-90">
        {React.cloneElement(icon, { className: `w-8 h-8 ${icon.props.className || ''}` })}
      </div>
      <span className="text-[11px] font-medium text-white drop-shadow-md text-center">{label}</span>
    </div>
  );
}

function NavIcon({ icon, active, onClick }: { icon: React.ReactElement, active: boolean, onClick: () => void }) {
  return (
    <div 
      onClick={onClick} 
      className={`p-2 cursor-pointer transition-colors ${active ? 'text-slate-900' : 'text-gray-400 hover:text-gray-600'}`}
    >
      {React.cloneElement(icon, { className: `w-6 h-6 ${active ? 'fill-current text-slate-900' : 'text-slate-400'}` })}
    </div>
  );
}

// 2. SEARCH VIEW
function SearchView() {
  return (
    <div className="h-full w-full bg-slate-50 overflow-y-auto pb-20 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      <div className="bg-white px-4 pt-14 pb-4 sticky top-0 z-10 text-slate-900 shadow-sm rounded-b-3xl">
        <h2 className="text-xl font-bold mb-4">Khám phá BĐS</h2>
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
          <input type="text" placeholder="Tìm kiếm khu vực..." className="w-full bg-slate-100 border border-slate-200 text-slate-900 placeholder-gray-500 py-3 pl-10 pr-4 rounded-xl outline-none focus:border-[#d4af37]" />
          <Filter className="w-5 h-5 absolute right-3 top-3 text-[#d4af37] cursor-pointer" />
        </div>
      </div>

      <div className="p-4 space-y-6">
        <div>
          <h3 className="font-semibold text-slate-900 mb-3">Nguồn Chính Chủ (Gói VIP)</h3>
          <div className="bg-gradient-to-r from-[#d4af37] to-[#e6cc80] rounded-xl p-4 text-slate-900 shadow-md flex justify-between items-center cursor-pointer hover:shadow-lg transition">
            <div>
              <p className="font-bold flex items-center gap-1"><Crown className="w-4 h-4"/> Dành cho Nhà đầu tư</p>
              <p className="text-xs font-medium opacity-80 mt-1">Mở khóa 1000+ tin đăng chính chủ</p>
            </div>
            <button className="bg-white text-[#d4af37] text-xs px-3 py-2 rounded-full font-bold shadow-sm">Khám phá</button>
          </div>
        </div>

        <div>
           <h3 className="font-semibold text-slate-900 mb-3">Mới đăng gần đây</h3>
           <div className="grid grid-cols-2 gap-3">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="rounded-xl overflow-hidden bg-white border border-slate-200 shadow-sm cursor-pointer group relative">
                  <div className="h-32 relative overflow-hidden">
                    <img src={`https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=400&q=80&sig=${i}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt="thumb" />
                    <div className="absolute top-2 left-2 bg-white/90 backdrop-blur text-[#d4af37] text-[10px] px-2 py-0.5 rounded-md font-bold shadow-sm flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" /> Đã duyệt
                    </div>
                  </div>
                  <div className="p-2">
                    <div className="text-slate-900 font-bold text-sm">5.5 Tỷ</div>
                    <div className="text-xs text-slate-500 mt-1 flex items-center gap-1"><MapPin className="w-3 h-3"/> Quận {i}</div>
                  </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}

// 3. UPLOAD VIEW
function UploadView() {
  return (
    <div className="h-full w-full bg-slate-50 overflow-y-auto pb-20 pt-14 px-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      <h2 className="text-xl font-bold text-slate-900 mb-6">Đăng tin mới</h2>
      <div className="w-full h-40 bg-slate-100 border-2 border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center text-slate-500 mb-6 cursor-pointer hover:bg-slate-200 transition">
        <Plus className="w-8 h-8 mb-2 text-slate-400" />
        <span className="font-medium text-sm">Tải Video/Hình ảnh lên</span>
      </div>
      <div className="space-y-4">
        <textarea className="w-full bg-white border border-slate-200 rounded-xl p-3 outline-none text-sm focus:border-slate-400 resize-none h-24" placeholder="Mô tả (Caption & Hashtag)..." />
        <div className="grid grid-cols-2 gap-3">
          <input type="text" className="w-full bg-white border border-slate-200 rounded-xl p-3 outline-none text-sm focus:border-slate-400" placeholder="Giá (Tỷ)" />
          <input type="text" className="w-full bg-white border border-slate-200 rounded-xl p-3 outline-none text-sm focus:border-slate-400" placeholder="Diện tích (m²)" />
        </div>
        <select className="w-full bg-white border border-slate-200 rounded-xl p-3 outline-none text-sm text-slate-600 focus:border-slate-400">
          <option>Loại BĐS: Bán</option>
          <option>Loại BĐS: Cho thuê</option>
          <option>Nhu cầu: Cần Mua</option>
          <option>Nhu cầu: Cần Thuê</option>
        </select>
        <button className="w-full mt-4 bg-slate-900 text-[#d4af37] font-bold py-3.5 rounded-xl shadow-md uppercase text-sm active:scale-95 transition-transform">
          Đăng bài ngay
        </button>
      </div>
    </div>
  );
}

// 4. MESSAGE VIEW
function MessageView() {
  return (
    <div className="h-full w-full bg-slate-50 overflow-y-auto pb-20 pt-14 px-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      <h2 className="text-xl font-bold text-slate-900 mb-4">Hộp thư</h2>
      <div className="space-y-3">
         {[1, 2, 3, 4, 5].map((i) => (
           <div key={i} className="flex items-center gap-3 bg-white p-3 rounded-xl border border-slate-100 shadow-sm cursor-pointer active:bg-slate-50 transition">
              <div className="w-12 h-12 bg-slate-200 rounded-full flex-shrink-0 overflow-hidden">
                <img src={`https://i.pravatar.cc/150?img=${i+10}`} alt="avatar" className="w-full h-full object-cover"/>
              </div>
              <div className="flex-1 overflow-hidden">
                 <h4 className="font-bold text-slate-900 text-sm">Khách hàng {i}</h4>
                 <p className="text-xs text-slate-500 truncate">Dạ dự án này còn không anh/chị?</p>
              </div>
              <div className="text-[10px] text-slate-400">10:4{i}</div>
           </div>
         ))}
      </div>
    </div>
  );
}

// 5. PROFILE VIEW
function ProfileView() {
  return (
    <div className="h-full w-full bg-slate-50 overflow-y-auto pb-20 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      <div className="bg-white pt-14 pb-16 px-4 text-center rounded-b-[40px] relative shadow-sm border-b border-slate-100">
         <div className="w-20 h-20 bg-[#d4af37] rounded-full mx-auto border-4 border-white mb-2 shadow-lg overflow-hidden">
            <img src="https://i.pravatar.cc/150?img=33" alt="avatar profile" className="w-full h-full object-cover" />
         </div>
         <h2 className="text-slate-900 font-bold text-lg">Nguyễn Văn A</h2>
         <p className="text-slate-500 text-xs mt-1">Môi giới tự do</p>
         
         <div className="flex justify-center gap-6 mt-4 text-slate-800">
            <div><span className="font-bold block">15</span><span className="text-[10px] text-slate-500">Đang Follow</span></div>
            <div><span className="font-bold block">3.2K</span><span className="text-[10px] text-slate-500">Follower</span></div>
            <div><span className="font-bold block">120K</span><span className="text-[10px] text-slate-500">Lượt thích</span></div>
         </div>

         <button className="absolute bottom-[-18px] left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-2.5 rounded-full font-bold shadow-md text-sm whitespace-nowrap active:scale-95 transition-transform hover:shadow-lg">
            Chỉnh sửa hồ sơ
         </button>
      </div>
      
      <div className="mt-8 px-4">
         <div className="flex gap-4 border-b border-slate-200 pb-3 mb-4">
           <div className="flex-1 text-center font-bold text-slate-900 border-b-2 border-slate-900 pb-2 cursor-pointer">Bài đăng</div>
           <div className="flex-1 text-center font-medium text-slate-400 pb-2 cursor-pointer hover:text-slate-600 transition">Đã lưu</div>
         </div>
         
         <div className="grid grid-cols-3 gap-[2px]">
            {[1,2,3,4,5,6,7,8,9].map(i => (
               <div key={i} className="aspect-[3/4] bg-slate-200 relative group cursor-pointer overflow-hidden">
                  <img src={`https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=200&q=80&sig=${i}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt="vid" />
                  <div className="absolute bottom-1 left-1 flex items-center text-white text-[10px] drop-shadow-md z-10 font-medium">
                     <Play className="w-3 h-3 mr-0.5" /> 1.{i}K
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
}

function Play({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
    </svg>
  );
}
