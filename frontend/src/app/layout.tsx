import "./globals.css";
import Link from "next/link";
import Header from "@/components/Header";
import ChatWidget from "@/components/ChatWidget";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { AuthProvider } from "@/providers/AuthProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <html lang="vi">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="text-surface-900 transition-colors duration-500" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
        <AuthProvider>
        <ThemeProvider>
          {/* HEADER */}
        <Header />

        {/* CONTENT */}
        <main className="pt-[73px]">{children}</main>

        {/* FOOTER */}
        <footer className="border-t border-primary-100 bg-white">
          <div className="mx-auto max-w-7xl px-6 py-12">
            <div className="grid gap-10 md:grid-cols-4">
              {/* Brand */}
              <div className="md:col-span-1">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-accent-500 text-base font-black text-white">
                    C
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-surface-900">
                      CoerVora AI
                    </h3>
                    <p className="text-xs text-surface-500">
                      AI Assistant Platform
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-surface-500">
                  Nền tảng AI giúp doanh nghiệp tự động hóa chăm sóc khách
                  hàng và tối ưu chuyển đổi.
                </p>
              </div>

              {/* Links */}
              <div>
                <h4 className="mb-4 text-sm font-bold text-surface-900">
                  Sản phẩm
                </h4>
                <div className="flex flex-col gap-3">
                  <Link
                    href="/features"
                    className="text-sm text-surface-500 hover:text-primary-600"
                  >
                    Tính năng
                  </Link>
                  <Link
                    href="/solutions"
                    className="text-sm text-surface-500 hover:text-primary-600"
                  >
                    Giải pháp
                  </Link>
                  <Link
                    href="/pricing"
                    className="text-sm text-surface-500 hover:text-primary-600"
                  >
                    Bảng giá
                  </Link>
                  <Link
                    href="/dashboard"
                    className="text-sm text-surface-500 hover:text-primary-600"
                  >
                    Dashboard
                  </Link>
                  <Link
                    href="/about"
                    className="text-sm text-surface-500 hover:text-primary-600"
                  >
                    Giới thiệu
                  </Link>
                </div>
              </div>

              <div>
                <h4 className="mb-4 text-sm font-bold text-surface-900">
                  Hỗ trợ
                </h4>
                <div className="flex flex-col gap-3">
                  <Link
                    href="/contact"
                    className="text-sm text-surface-500 hover:text-primary-600"
                  >
                    Liên hệ
                  </Link>
                  <Link
                    href="/privacy"
                    className="text-sm text-surface-500 hover:text-primary-600"
                  >
                    Chính sách bảo mật
                  </Link>
                  <Link
                    href="/terms"
                    className="text-sm text-surface-500 hover:text-primary-600"
                  >
                    Điều khoản sử dụng
                  </Link>
                </div>
              </div>

              <div>
                <h4 className="mb-4 text-sm font-bold text-surface-900">
                  Liên hệ
                </h4>
                <div className="flex flex-col gap-3 text-sm text-surface-500">
                  <p>📧 hello@coervora.ai</p>
                  <p>📞 +84 28 1234 5678</p>
                  <p>📍 TP. Hồ Chí Minh, Việt Nam</p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-surface-100 pt-8 md:flex-row">
              <p className="text-sm text-surface-400">
                © 2026 CoerVora AI. All rights reserved.
              </p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface-50 text-surface-400 transition hover:bg-primary-50 hover:text-primary-600"
                >
                  <svg
                    width="16"
                    height="16"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface-50 text-surface-400 transition hover:bg-primary-50 hover:text-primary-600"
                >
                  <svg
                    width="16"
                    height="16"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </footer>
        
        {/* GLOBAL CHAT WIDGET */}
        <ChatWidget />
        </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}