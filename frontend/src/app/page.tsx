import Link from "next/link";

export default function Page() {
  return (
    <div className="min-h-screen overflow-hidden bg-gradient-to-b from-primary-50 via-white to-cyan-50 text-surface-900">
      {/* ========================= */}
      {/* Hero */}
      {/* ========================= */}
      <section className="relative overflow-hidden">
        {/* Glow */}
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-primary-300/20 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-300/20 blur-3xl"></div>

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-20 px-6 py-24 lg:grid-cols-2 lg:items-center">
          {/* Left */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-4 py-2 text-sm font-semibold text-primary-700 shadow-sm">
              ✨ AI Chatbot &amp; Lead Generation
            </div>

            <h1 className="max-w-3xl text-5xl font-black leading-tight tracking-tight text-surface-900 md:text-6xl">
              Trợ Lý AI Chốt Sale Cho{" "}
              <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
                Bán Hàng & Giáo Dục
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-surface-600">
              Biến website thành "Sát thủ chốt đơn" và "Chuyên viên tuyển sinh". CoerVora AI giúp tư vấn chéo, bắt Lead tự động và xoa dịu khách hàng 24/7.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/demo"
                className="rounded-2xl bg-gradient-to-r from-primary-600 to-accent-500 px-7 py-4 text-base font-semibold text-white shadow-xl shadow-primary-500/30 transition hover:scale-[1.03]"
              >
                Bắt đầu miễn phí
              </Link>

              <Link
                href="/demo"
                className="rounded-2xl border border-primary-200 bg-white px-7 py-4 text-base font-semibold text-surface-700 transition hover:border-primary-300 hover:bg-primary-50"
              >
                Xem Demo
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-14 flex flex-wrap gap-10">
              <div>
                <h3 className="text-3xl font-black text-surface-900">
                  24/7
                </h3>
                <p className="mt-2 text-sm text-surface-500">
                  Hỗ trợ khách hàng tự động
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-black text-surface-900">
                  +240%
                </h3>
                <p className="mt-2 text-sm text-surface-500">
                  Tăng chuyển đổi khách hàng
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-black text-surface-900">
                  100+
                </h3>
                <p className="mt-2 text-sm text-surface-500">
                  Doanh nghiệp đang sử dụng
                </p>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="relative">
            {/* Main Card */}
            <div className="rounded-[32px] border border-primary-100 bg-white p-6 shadow-2xl shadow-primary-100">
              {/* Header */}
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-surface-900">
                    CoerVora Assistant
                  </h3>
                  <p className="text-sm text-surface-500">
                    AI tư vấn &amp; chăm sóc khách hàng
                  </p>
                </div>
                <div className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                  Online
                </div>
              </div>

              {/* Chat */}
              <div className="space-y-4">
                <div className="flex justify-end">
                  <div className="max-w-xs rounded-2xl rounded-br-sm bg-primary-600 px-4 py-3 text-sm text-white">
                    Chào bạn, bé nhà mình lớp 9 muốn tư vấn du học Úc.
                  </div>
                </div>

                <div className="flex justify-start">
                  <div className="max-w-xs rounded-2xl rounded-bl-sm bg-surface-100 px-4 py-3 text-sm text-surface-700">
                    Dạ chào anh/chị. Với lộ trình lớp 9 đi Úc, bé có thể học thẳng lớp 10 hoặc học dự bị. 
                    Anh chị có thể cho em xin số điện thoại để tư vấn viên gọi lại và gửi Cẩm nang chi tiết nhé?
                  </div>
                </div>

                <div className="flex justify-end">
                  <div className="max-w-xs rounded-2xl rounded-br-sm bg-primary-600 px-4 py-3 text-sm text-white">
                    0901234567 nhé em.
                  </div>
                </div>

                <div className="flex justify-start">
                  <div className="max-w-xs rounded-2xl rounded-bl-sm bg-surface-100 px-4 py-3 text-sm text-surface-700">
                    Dạ em đã ghi nhận số điện thoại. Chuyên viên trung tâm sẽ liên hệ gia đình ngay trong sáng nay ạ 🎉
                  </div>
                </div>
              </div>

              {/* Input */}
              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-surface-200 bg-surface-50 px-4 py-3">
                <input
                  type="text"
                  placeholder="Nhập nội dung..."
                  className="w-full bg-transparent text-sm outline-none"
                />
                <button className="rounded-xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white">
                  Gửi
                </button>
              </div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -left-10 top-10 hidden rounded-2xl border border-primary-100 bg-white p-4 shadow-xl lg:block">
              <p className="text-xs font-medium text-surface-500">
                Lead thu thập
              </p>
              <h3 className="mt-1 text-2xl font-black text-surface-900">
                1,284
              </h3>
              <p className="mt-1 text-xs font-semibold text-green-600">
                +18% tuần này
              </p>
            </div>

            <div className="absolute -bottom-8 right-0 hidden rounded-2xl border border-primary-100 bg-white p-4 shadow-xl lg:block">
              <p className="text-xs font-medium text-surface-500">
                Tỷ lệ phản hồi AI
              </p>
              <h3 className="mt-1 text-2xl font-black text-surface-900">
                98.9%
              </h3>
              <p className="mt-1 text-xs font-semibold text-primary-600">
                Hoạt động 24/7
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================= */}
      {/* Feature Showcase */}
      {/* ========================= */}
      <section className="border-y border-surface-200 bg-white">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {/* Item 1 */}
          <div className="border-r border-surface-200 px-8 py-16 text-center">
            <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-green-100 text-4xl shadow-lg">
              🛍️
            </div>
            <h3 className="text-3xl font-black uppercase text-surface-900">
              Cho Web Bán Hàng
            </h3>
            <p className="mx-auto mt-6 max-w-md text-lg leading-8 text-surface-600">
              Tự động gợi ý sản phẩm, bán chéo (Cross-sell) và mở Pop-up níu chân khách hàng (Exit-Intent) để cứu vãn giỏ hàng bị bỏ rơi.
            </p>
          </div>

          {/* Item 2 */}
          <div className="border-r border-surface-200 px-8 py-16 text-center">
            <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-blue-100 text-4xl shadow-lg">
              🎓
            </div>
            <h3 className="text-3xl font-black uppercase text-surface-900">
              Cho Web Giáo Dục
            </h3>
            <p className="mx-auto mt-6 max-w-md text-lg leading-8 text-surface-600">
              Thu thập Lead tuyển sinh hiệu quả. AI tư vấn lộ trình học, thủ tục Visa chuẩn xác dựa trên file PDF/Word nội bộ bạn cung cấp.
            </p>
          </div>

          {/* Item 3 */}
          <div className="px-8 py-16 text-center">
            <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-purple-100 text-4xl shadow-lg">
              🤝
            </div>
            <h3 className="text-3xl font-black uppercase text-surface-900">
              Chuyển Giao Trợ Lý
            </h3>
            <p className="mx-auto mt-6 max-w-md text-lg leading-8 text-surface-600">
              Tự động nhận diện khách hàng khó tính. Tóm tắt ngữ cảnh và gọi quản lý (Human Handoff) nhảy vào hỗ trợ kịp thời.
            </p>
          </div>
        </div>
      </section>

      {/* ========================= */}
      {/* Features */}
      {/* ========================= */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-16 text-center">
          <div className="inline-flex rounded-full bg-primary-100 px-4 py-2 text-sm font-semibold text-primary-700">
            Tính năng nổi bật
          </div>

          <h2 className="mt-6 text-4xl font-black text-surface-900">
            Mọi thứ bạn cần để tăng trưởng với AI
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-surface-600">
            Hệ thống AI giúp doanh nghiệp tự động hóa hội thoại, chăm sóc
            khách hàng và tối ưu chuyển đổi bán hàng.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {/* Card */}
          <div className="rounded-3xl border border-primary-100 bg-white p-8 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-100 text-2xl">
              🧠
            </div>
            <h3 className="text-2xl font-bold text-surface-900">
              Tự Vá Lỗ Hổng Kiến Thức
            </h3>
            <p className="mt-4 leading-7 text-surface-600">
              Khi gặp câu hỏi khó, AI xin lỗi khách, gửi câu hỏi cho Quản lý và tự động cập nhật kiến thức vào não bộ khi được hướng dẫn.
            </p>
          </div>

          {/* Card */}
          <div className="rounded-3xl border border-primary-100 bg-white p-8 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-100 text-2xl">
              🎯
            </div>
            <h3 className="text-2xl font-bold text-surface-900">
              Chatbot Định Hướng
            </h3>
            <p className="mt-4 leading-7 text-surface-600">
              Giao KPI cho Bot (ví dụ: xin số điện thoại, đặt lịch). AI sẽ khéo léo chèn câu hỏi dẫn dắt vào giữa cuộc trò chuyện để chốt Lead.
            </p>
          </div>

          {/* Card */}
          <div className="rounded-3xl border border-primary-100 bg-white p-8 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-2xl">
              📄
            </div>
            <h3 className="text-2xl font-bold text-surface-900">
              Học Từ Nhiều Nguồn
            </h3>
            <p className="mt-4 leading-7 text-surface-600">
              Không chỉ quét Link Web, AI có thể đọc hàng ngàn trang Catalogue PDF, Word, File báo giá để tư vấn chuẩn xác 100%.
            </p>
          </div>
        </div>
      </section>

      {/* ========================= */}
      {/* CTA */}
      {/* ========================= */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-6xl rounded-[40px] bg-gradient-to-r from-primary-600 to-accent-500 px-10 py-20 text-center text-white shadow-2xl shadow-primary-500/30">
          <h2 className="text-4xl font-black md:text-5xl">
            Sẵn sàng tăng trưởng cùng AI?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-100">
            Triển khai CoerVora AI để tự động hóa chăm sóc khách hàng,
            tăng chuyển đổi và tối ưu vận hành doanh nghiệp.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/demo"
              className="rounded-2xl bg-white px-8 py-4 text-base font-bold text-primary-600 transition hover:scale-[1.03]"
            >
              Bắt đầu miễn phí
            </Link>

            <Link
              href="/contact"
              className="rounded-2xl border border-white/30 px-8 py-4 text-base font-bold text-white transition hover:bg-white/10"
            >
              Liên hệ tư vấn
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
