import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen pb-24 pt-12">
      {/* Header Section */}
      <section className="relative overflow-hidden px-6 text-center">
        {/* Glow Effects */}
        <div className="absolute left-1/2 top-0 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-primary-400/20 blur-[100px]"></div>

        <div className="mx-auto max-w-4xl pt-16">
          <div className="mb-6 inline-flex rounded-full bg-primary-100 px-4 py-2 text-sm font-semibold text-primary-700">
            Giới thiệu về chúng tôi
          </div>
          <h1 className="text-4xl font-black leading-tight tracking-tight text-surface-900 md:text-5xl lg:text-6xl">
            Tương lai của{" "}
            <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
              Chăm sóc Khách hàng
            </span>
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-surface-600">
            CoerVora AI ra đời với sứ mệnh giúp mọi doanh nghiệp, từ nhỏ đến lớn, 
            sở hữu một trợ lý ảo thông minh hoạt động 24/7. Chúng tôi giúp bạn tự động hóa quy trình tư vấn, thu thập dữ liệu khách hàng tiềm năng và gia tăng doanh số.
          </p>
        </div>
      </section>

      {/* Intro Grid */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl font-black text-surface-900">
              CoerVora AI là gì?
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-surface-600">
              CoerVora AI không chỉ là một chatbot thông thường. Nó là một <strong>AI Assistant</strong> được thiết kế riêng để hiểu rõ sản phẩm của bạn. Nhờ tích hợp công nghệ trí tuệ nhân tạo tạo sinh tiên tiến, AI có khả năng:
            </p>
            <ul className="mt-8 space-y-4">
              <li className="flex items-start gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-600">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-surface-700"><strong className="text-surface-900">Trả lời tức thì:</strong> Xử lý hàng ngàn đoạn chat cùng lúc, không để khách hàng phải chờ đợi.</p>
              </li>
              <li className="flex items-start gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-100 text-accent-600">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-surface-700"><strong className="text-surface-900">Học hỏi thông minh:</strong> Nạp dữ liệu từ file PDF, Website hoặc text để hiểu chính xác về nghiệp vụ công ty bạn.</p>
              </li>
              <li className="flex items-start gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-surface-700"><strong className="text-surface-900">Thu thập Lead tự động:</strong> Khéo léo xin số điện thoại, email của khách hàng để chuyển về CRM hoặc Dashboard cho đội ngũ sales.</p>
              </li>
            </ul>
          </div>
          <div className="relative">
            <div className="absolute inset-0 -translate-x-4 translate-y-4 rounded-[2rem] bg-gradient-to-br from-primary-100 to-cyan-50"></div>
            <div className="relative rounded-[2rem] border border-white bg-white/60 p-8 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center gap-4 border-b border-surface-100 pb-4">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center text-white font-bold text-xl">C</div>
                <div>
                  <h4 className="font-bold text-surface-900">CoerVora Assistant</h4>
                  <p className="text-sm text-green-600">Đang hoạt động</p>
                </div>
              </div>
              <div className="mt-6 space-y-4">
                <div className="flex justify-end">
                  <div className="max-w-[80%] rounded-2xl rounded-br-none bg-primary-600 px-4 py-3 text-sm text-white">
                    Cho mình hỏi phần mềm bên bạn hỗ trợ nền tảng nào?
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="max-w-[80%] rounded-2xl rounded-bl-none bg-surface-100 px-4 py-3 text-sm text-surface-700">
                    Chào bạn! Phần mềm hoạt động tốt trên cả Web, iOS và Android. Bạn có muốn mình gửi bảng báo giá chi tiết qua email không ạ?
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white py-24 border-y border-surface-200">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-surface-900 md:text-4xl">
              Hướng dẫn thao tác sử dụng
            </h2>
            <p className="mt-4 text-lg text-surface-600">
              Chỉ với 4 bước đơn giản, bạn có thể triển khai AI lên website của mình.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-4">
            {/* Step 1 */}
            <div className="relative text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary-50 text-2xl font-black text-primary-600 shadow-inner">
                1
              </div>
              <h3 className="mt-6 text-xl font-bold text-surface-900">Khởi tạo</h3>
              <p className="mt-3 text-sm leading-relaxed text-surface-600">
                Đăng ký tài khoản và thiết lập hồ sơ công ty. Đặt tên, chọn tính cách và ảnh đại diện cho Bot.
              </p>
              {/* Connector line */}
              <div className="absolute top-10 right-0 hidden w-full translate-x-1/2 border-t-2 border-dashed border-primary-100 md:block"></div>
            </div>

            {/* Step 2 */}
            <div className="relative text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-cyan-50 text-2xl font-black text-accent-600 shadow-inner z-10 relative">
                2
              </div>
              <h3 className="mt-6 text-xl font-bold text-surface-900">Huấn luyện</h3>
              <p className="mt-3 text-sm leading-relaxed text-surface-600">
                Tải lên tài liệu PDF, nhập link website hoặc văn bản để AI tự động trích xuất thông tin học hỏi.
              </p>
              {/* Connector line */}
              <div className="absolute top-10 right-0 hidden w-full translate-x-1/2 border-t-2 border-dashed border-primary-100 md:block"></div>
            </div>

            {/* Step 3 */}
            <div className="relative text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary-50 text-2xl font-black text-primary-600 shadow-inner z-10 relative">
                3
              </div>
              <h3 className="mt-6 text-xl font-bold text-surface-900">Tích hợp</h3>
              <p className="mt-3 text-sm leading-relaxed text-surface-600">
                Lấy đoạn mã nhúng (Embed code) và dán vào website của bạn. Chatbot sẽ lập tức hiển thị.
              </p>
              {/* Connector line */}
              <div className="absolute top-10 right-0 hidden w-full translate-x-1/2 border-t-2 border-dashed border-primary-100 md:block"></div>
            </div>

            {/* Step 4 */}
            <div className="relative text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-cyan-50 text-2xl font-black text-accent-600 shadow-inner z-10 relative">
                4
              </div>
              <h3 className="mt-6 text-xl font-bold text-surface-900">Theo dõi</h3>
              <p className="mt-3 text-sm leading-relaxed text-surface-600">
                Truy cập Dashboard để xem lượng khách nhắn tin, thông tin Lead thu về và các chỉ số Analytics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <div className="rounded-[3rem] bg-gradient-to-r from-primary-600 to-accent-500 px-8 py-16 text-center text-white shadow-2xl shadow-primary-500/20 md:px-16">
          <h2 className="text-3xl font-black md:text-4xl">
            Bắt đầu số hóa doanh nghiệp của bạn
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-primary-100">
            Dùng thử 14 ngày miễn phí. Không cần thẻ tín dụng, hủy bất cứ lúc nào.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Link
              href="/register"
              className="rounded-xl bg-white px-8 py-4 font-bold text-primary-600 shadow-lg transition hover:scale-105"
            >
              Dùng thử ngay
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
