import Link from "next/link";

const plans = [
  {
    name: "Starter",
    price: "Miễn phí",
    period: "",
    description: "Dành cho cá nhân và startup muốn thử nghiệm AI chatbot.",
    highlight: false,
    features: [
      { text: "1 AI Chatbot", included: true },
      { text: "500 tin nhắn/tháng", included: true },
      { text: "1 kênh tích hợp", included: true },
      { text: "Dashboard cơ bản", included: true },
      { text: "Hỗ trợ email", included: true },
      { text: "Lead scoring", included: false },
      { text: "API access", included: false },
      { text: "Tùy chỉnh branding", included: false },
    ],
    cta: "Bắt đầu miễn phí",
    ctaStyle:
      "rounded-2xl border border-primary-200 bg-white px-8 py-4 text-base font-bold text-primary-600 transition hover:border-primary-400 hover:bg-primary-50",
  },
  {
    name: "Growth",
    price: "1,490,000₫",
    period: "/tháng",
    description: "Dành cho doanh nghiệp vừa và nhỏ muốn tối ưu bán hàng.",
    highlight: true,
    badge: "Phổ biến nhất",
    features: [
      { text: "5 AI Chatbot", included: true },
      { text: "10,000 tin nhắn/tháng", included: true },
      { text: "Đa kênh (Web, FB, Zalo)", included: true },
      { text: "Analytics chi tiết", included: true },
      { text: "Lead scoring & CRM", included: true },
      { text: "API access", included: true },
      { text: "Tùy chỉnh branding", included: true },
      { text: "Hỗ trợ ưu tiên 24/7", included: true },
    ],
    cta: "Chọn gói Growth",
    ctaStyle:
      "rounded-2xl bg-gradient-to-r from-primary-600 to-accent-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-primary-500/30 transition hover:scale-[1.03]",
  },
  {
    name: "Enterprise",
    price: "Liên hệ",
    period: "",
    description: "Giải pháp tùy chỉnh cho tổ chức lớn và tập đoàn.",
    highlight: false,
    features: [
      { text: "Không giới hạn Chatbot", included: true },
      { text: "Không giới hạn tin nhắn", included: true },
      { text: "Tất cả kênh tích hợp", included: true },
      { text: "AI học theo doanh nghiệp", included: true },
      { text: "Lead scoring nâng cao", included: true },
      { text: "API & Webhook đầy đủ", included: true },
      { text: "Triển khai on-premise", included: true },
      { text: "Account Manager riêng", included: true },
    ],
    cta: "Liên hệ tư vấn",
    ctaStyle:
      "rounded-2xl border border-primary-200 bg-white px-8 py-4 text-base font-bold text-primary-600 transition hover:border-primary-400 hover:bg-primary-50",
  },
];

const faqs = [
  {
    q: "Tôi có thể dùng thử trước khi mua không?",
    a: "Có! Gói Starter hoàn toàn miễn phí và không cần thẻ tín dụng. Bạn có thể nâng cấp bất kỳ lúc nào.",
  },
  {
    q: "Tôi có thể thay đổi gói dịch vụ không?",
    a: "Bạn có thể nâng cấp hoặc hạ cấp bất kỳ lúc nào. Hệ thống sẽ tự động tính toán phí chênh lệch.",
  },
  {
    q: "Dữ liệu của tôi có an toàn không?",
    a: "Tuyệt đối. Chúng tôi mã hóa toàn bộ dữ liệu với AES-256 và tuân thủ các tiêu chuẩn bảo mật quốc tế.",
  },
  {
    q: "CoerVora AI hỗ trợ những kênh nào?",
    a: "Website, Facebook Messenger, Zalo OA, WhatsApp, Telegram và API tùy chỉnh cho bất kỳ nền tảng nào.",
  },
  {
    q: "Mất bao lâu để triển khai?",
    a: "Gói Starter và Growth có thể triển khai trong 5 phút. Enterprise thường từ 1-2 tuần tùy độ phức tạp.",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 via-white to-cyan-50 text-surface-900">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-cyan-200/20 blur-3xl"></div>
        <div className="absolute left-0 bottom-0 h-[400px] w-[400px] rounded-full bg-primary-200/20 blur-3xl"></div>

        <div className="relative mx-auto max-w-7xl px-6 py-20 text-center">
          <div className="inline-flex items-center rounded-full bg-primary-100 px-4 py-2 text-sm font-semibold text-primary-700">
            💎 Bảng giá minh bạch
          </div>

          <h1 className="mt-6 text-5xl font-black tracking-tight md:text-6xl">
            Chọn gói phù hợp cho{" "}
            <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
              doanh nghiệp bạn
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-surface-600">
            Bắt đầu miễn phí, nâng cấp khi cần. Không phí ẩn, không ràng
            buộc hợp đồng dài hạn.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid items-start gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl border p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                plan.highlight
                  ? "border-primary-300 bg-white ring-2 ring-primary-500/20"
                  : "border-primary-100 bg-white"
              }`}
            >
              {/* Badge */}
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-gradient-to-r from-primary-600 to-accent-500 px-5 py-2 text-xs font-bold text-white shadow-lg">
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan Info */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-surface-900">
                  {plan.name}
                </h3>
                <p className="mt-2 text-sm text-surface-500">
                  {plan.description}
                </p>

                <div className="mt-6">
                  <span className="text-4xl font-black text-surface-900">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="ml-1 text-base text-surface-500">
                      {plan.period}
                    </span>
                  )}
                </div>
              </div>

              {/* Features */}
              <ul className="mb-8 space-y-3">
                {plan.features.map((f) => (
                  <li key={f.text} className="flex items-start gap-3 text-sm">
                    <span
                      className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-xs ${
                        f.included
                          ? "bg-green-100 text-green-600"
                          : "bg-surface-100 text-surface-400"
                      }`}
                    >
                      {f.included ? "✓" : "—"}
                    </span>
                    <span
                      className={
                        f.included ? "text-surface-700" : "text-surface-400"
                      }
                    >
                      {f.text}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                href="/register"
                className={`block w-full text-center ${plan.ctaStyle}`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Compare */}
      <section className="border-y border-surface-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-24">
          <h2 className="mb-12 text-center text-3xl font-black text-surface-900">
            So sánh chi tiết các gói
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-surface-200">
                  <th className="py-4 pr-4 text-left font-semibold text-surface-500">
                    Tính năng
                  </th>
                  <th className="px-4 py-4 text-center font-bold text-surface-900">
                    Starter
                  </th>
                  <th className="px-4 py-4 text-center font-bold text-primary-600">
                    Growth
                  </th>
                  <th className="px-4 py-4 text-center font-bold text-surface-900">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100">
                {[
                  ["Số lượng chatbot", "1", "5", "Không giới hạn"],
                  ["Tin nhắn/tháng", "500", "10,000", "Không giới hạn"],
                  ["Kênh tích hợp", "1", "Đa kênh", "Tất cả"],
                  ["Lead scoring", "—", "✓", "Nâng cao"],
                  ["Analytics", "Cơ bản", "Chi tiết", "Nâng cao"],
                  ["API access", "—", "✓", "Đầy đủ"],
                  ["Branding", "CoerVora", "Tùy chỉnh", "White-label"],
                  ["Hỗ trợ", "Email", "24/7", "Dedicated"],
                  ["SLA", "—", "99.5%", "99.9%"],
                  ["On-premise", "—", "—", "✓"],
                ].map(([feature, starter, growth, enterprise]) => (
                  <tr key={feature}>
                    <td className="py-3 pr-4 font-medium text-surface-700">
                      {feature}
                    </td>
                    <td className="px-4 py-3 text-center text-surface-500">
                      {starter}
                    </td>
                    <td className="px-4 py-3 text-center font-medium text-primary-600">
                      {growth}
                    </td>
                    <td className="px-4 py-3 text-center text-surface-500">
                      {enterprise}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-6 py-24">
        <div className="mb-12 text-center">
          <div className="inline-flex rounded-full bg-primary-100 px-4 py-2 text-sm font-semibold text-primary-700">
            ❓ Câu hỏi thường gặp
          </div>
          <h2 className="mt-6 text-3xl font-black text-surface-900">FAQ</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.q}
              className="rounded-2xl border border-primary-100 bg-white p-6 shadow-sm"
            >
              <h3 className="text-base font-bold text-surface-900">{faq.q}</h3>
              <p className="mt-3 text-sm leading-6 text-surface-600">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-5xl rounded-[40px] bg-gradient-to-r from-primary-600 to-accent-500 px-10 py-20 text-center text-white shadow-2xl shadow-primary-500/30">
          <h2 className="text-4xl font-black">
            Bắt đầu miễn phí ngay hôm nay
          </h2>
          <p className="mt-6 text-lg text-primary-100">
            Không cần thẻ tín dụng. Thiết lập trong 5 phút. Hủy bất kỳ lúc nào.
          </p>
          <div className="mt-10">
            <Link
              href="/register"
              className="rounded-2xl bg-white px-8 py-4 text-base font-bold text-primary-600 transition hover:scale-[1.03]"
            >
              Dùng thử miễn phí
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
