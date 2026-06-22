import Link from "next/link";

const solutions = [
  {
    icon: "🛍️",
    color: "blue",
    title: "Web Bán Hàng (E-Commerce)",
    subtitle: "Bán lẻ & Thương mại điện tử",
    description:
      "Trợ lý AI tự động hóa việc chốt sale, tư vấn sản phẩm và cứu vãn giỏ hàng (Exit-Intent). Xử lý hàng ngàn tin nhắn khách hàng 24/7.",
    features: [
      "Tư vấn & chốt sale tự động",
      "Cross-sell / Up-sell thông minh",
      "Pop-up cứu vãn giỏ hàng",
      "Tự động giải đáp chính sách",
    ],
    stat: "+300%",
    statLabel: "Tỷ lệ chuyển đổi mua hàng",
  },
  {
    icon: "🎓",
    color: "indigo",
    title: "Giáo Dục & Du Học",
    subtitle: "Trung tâm Ngoại ngữ, Du học",
    description:
      "Chuyên viên tuyển sinh AI am hiểu tường tận lộ trình học, thủ tục xin Visa từ tài liệu nội bộ. Thu thập thông tin học viên tự động để Telesale gọi lại.",
    features: [
      "Học tài liệu nội bộ (PDF/Word)",
      "Tư vấn lộ trình học tập, Visa",
      "Chatbot định hướng lấy SĐT",
      "Chuyển giao cho Quản lý kịp thời",
    ],
    stat: "5x",
    statLabel: "Số lượng Lead tuyển sinh",
  },
];

const colorMap: Record<string, { bg: string; text: string; border: string; light: string }> = {
  blue: { bg: "bg-primary-100", text: "text-primary-700", border: "border-primary-200", light: "bg-primary-50" },
  cyan: { bg: "bg-accent-100", text: "text-cyan-700", border: "border-cyan-200", light: "bg-cyan-50" },
  green: { bg: "bg-green-100", text: "text-green-700", border: "border-green-200", light: "bg-green-50" },
  indigo: { bg: "bg-indigo-100", text: "text-indigo-700", border: "border-indigo-200", light: "bg-indigo-50" },
  purple: { bg: "bg-purple-100", text: "text-purple-700", border: "border-purple-200", light: "bg-purple-50" },
  rose: { bg: "bg-rose-100", text: "text-rose-700", border: "border-rose-200", light: "bg-rose-50" },
};

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 via-white to-cyan-50 text-surface-900">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-primary-200/30 blur-3xl"></div>

        <div className="relative mx-auto max-w-7xl px-6 py-20 text-center">
          <div className="inline-flex items-center rounded-full bg-primary-100 px-4 py-2 text-sm font-semibold text-primary-700">
            🎯 Giải pháp chuyên biệt
          </div>

          <h1 className="mt-6 text-5xl font-black tracking-tight md:text-6xl">
            Tối ưu hóa doanh thu cho{" "}
            <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
              Bán Hàng & Giáo Dục
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-surface-600">
            CoerVora AI được thiết kế tinh gọn và chuyên sâu để giải quyết đúng "nỗi đau" (pain points) lớn nhất của 2 ngành kinh doanh: Tăng tỷ lệ chốt đơn bán lẻ và Thu thập lượng lớn Lead tuyển sinh.
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="mx-auto max-w-5xl px-6 pb-24">
        <div className="grid gap-12 md:grid-cols-2">
          {solutions.map((sol) => {
            const c = colorMap[sol.color];
            return (
              <div
                key={sol.title}
                className="group rounded-3xl border border-primary-100 bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                {/* Icon */}
                <div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${c.bg} text-3xl shadow-sm`}
                >
                  {sol.icon}
                </div>

                {/* Title */}
                <div className="mb-1">
                  <span
                    className={`inline-block rounded-full ${c.light} px-3 py-1 text-xs font-semibold ${c.text}`}
                  >
                    {sol.subtitle}
                  </span>
                </div>

                <h3 className="mt-3 text-2xl font-bold text-surface-900">
                  {sol.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-surface-600">
                  {sol.description}
                </p>

                {/* Features */}
                <ul className="mt-6 space-y-2">
                  {sol.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm text-surface-600"
                    >
                      <span className="mt-0.5 text-primary-500">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                {/* Stat */}
                <div
                  className={`mt-6 rounded-2xl ${c.light} px-4 py-3 ${c.border} border`}
                >
                  <span className={`text-2xl font-black ${c.text}`}>
                    {sol.stat}
                  </span>
                  <span className="ml-2 text-sm text-surface-600">
                    {sol.statLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-surface-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-16 text-center">
            <div className="inline-flex rounded-full bg-accent-100 px-4 py-2 text-sm font-semibold text-cyan-700">
              🚀 Quy trình triển khai
            </div>
            <h2 className="mt-6 text-4xl font-black text-surface-900">
              Triển khai chỉ trong 3 bước
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Phân tích nhu cầu",
                desc: "Chúng tôi tìm hiểu ngành nghề, quy trình bán hàng và pain point của doanh nghiệp bạn.",
              },
              {
                step: "02",
                title: "Huấn luyện AI",
                desc: "Tùy chỉnh và huấn luyện AI với dữ liệu doanh nghiệp, sản phẩm và kịch bản tư vấn.",
              },
              {
                step: "03",
                title: "Go Live & Tối ưu",
                desc: "Triển khai AI vào website, theo dõi hiệu suất và liên tục tối ưu dựa trên dữ liệu thực.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary-600 to-accent-500 text-2xl font-black text-white shadow-lg shadow-primary-500/20">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-surface-900">
                  {item.title}
                </h3>
                <p className="mt-4 text-surface-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl rounded-[40px] bg-gradient-to-r from-primary-600 to-accent-500 px-10 py-20 text-center text-white shadow-2xl shadow-primary-500/30">
          <h2 className="text-4xl font-black">
            Bứt phá doanh thu ngay hôm nay
          </h2>
          <p className="mt-6 text-lg text-primary-100">
            Dù bạn đang bán lẻ hay tuyển sinh, CoerVora AI luôn sẵn sàng tối ưu 200% công suất cho đội ngũ của bạn.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/register"
              className="rounded-2xl bg-white px-8 py-4 text-base font-bold text-primary-600 transition hover:scale-[1.03]"
            >
              Dùng thử miễn phí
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
