"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";

// --- Mock Data for Dashboard ---
const stats = [
  { label: "Tổng hội thoại", value: "12,847", change: "+12.5%", changeType: "up", icon: "💬" },
  { label: "Lead thu thập", value: "3,284", change: "+18.2%", changeType: "up", icon: "📈" },
  { label: "Tỷ lệ chuyển đổi", value: "24.8%", change: "+3.1%", changeType: "up", icon: "🎯" },
  { label: "Thời gian phản hồi TB", value: "1.2s", change: "-0.3s", changeType: "down", icon: "⚡" },
];

const recentConversations = [
  { customer: "Nguyễn Văn An", message: "Tôi muốn tìm hiểu gói Growth...", time: "2 phút trước", status: "active", channel: "Website" },
  { customer: "Trần Thị Mai", message: "Làm sao để tích hợp với Zalo?", time: "15 phút trước", status: "resolved", channel: "Facebook" },
  { customer: "Lê Hoàng Nam", message: "Gói Enterprise có hỗ trợ on-premise?", time: "1 giờ trước", status: "resolved", channel: "Website" },
];

const topQuestions = [
  { question: "Giá gói dịch vụ?", count: 342, pct: 85 },
  { question: "Cách tích hợp website?", count: 256, pct: 64 },
  { question: "Hỗ trợ đa ngôn ngữ?", count: 198, pct: 50 },
];

const channelData = [
  { name: "Website", value: 45, color: "bg-primary-500" },
  { name: "Facebook", value: 28, color: "bg-indigo-500" },
  { name: "Zalo", value: 18, color: "bg-accent-500" },
  { name: "WhatsApp", value: 9, color: "bg-green-500" },
];

const statusColor: Record<string, string> = {
  active: "bg-green-100 text-green-700",
  resolved: "bg-primary-100 text-primary-700",
  pending: "bg-yellow-100 text-yellow-700",
};

const statusLabel: Record<string, string> = {
  active: "Đang chat",
  resolved: "Đã xong",
  pending: "Chờ xử lý",
};

function ChatDemo() {
  const [bots, setBots] = useState<{id: string, name: string}[]>([]);
  const [selectedBotId, setSelectedBotId] = useState<string>("test_bot_123");
  
  useEffect(() => {
    const savedBots = JSON.parse(localStorage.getItem('coervora_bots') || '[]');
    setBots(savedBots);
    if (savedBots.length > 0) {
      setSelectedBotId(savedBots[savedBots.length - 1].id);
    }
  }, []);

  const [messages, setMessages] = useState<{role: 'user' | 'bot', content: string}[]>([
    { role: 'bot', content: 'Xin chào! Tôi là trợ lý AI ảo. Tôi có thể giúp gì cho bạn?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([{ role: 'bot', content: 'Xin chào! Tôi là trợ lý AI ảo. Tôi có thể giúp gì cho bạn?' }]);
  }, [selectedBotId]);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      const apiBase = process.env.NEXT_PUBLIC_AI_ENGINE_URL || (window.location.hostname === 'localhost' ? 'http://localhost:8001' : `http://${window.location.hostname}:8001`);
      
      const currentBotName = bots.find(b => b.id === selectedBotId)?.name || "doanh nghiệp";
      
      const res = await fetch(`${apiBase}/api/v1/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chatbot_id: selectedBotId,
          message: userMsg,
          history: messages.slice(1),
          bot_name: currentBotName
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setMessages(prev => [...prev, { role: 'bot', content: data.response }]);
      } else {
        setMessages(prev => [...prev, { role: 'bot', content: 'Lỗi: Không thể nhận phản hồi từ máy chủ.' }]);
      }
    } catch (err) {
      setMessages(prev => [...prev, { role: 'bot', content: 'Lỗi: Không thể kết nối tới AI Engine.' }]);
    } finally {
      setLoading(false);
    }
  };

  const currentBotName = bots.find(b => b.id === selectedBotId)?.name || "CoerVora AI";

  return (
    <div className="mx-auto max-w-5xl mt-4 grid grid-cols-1 md:grid-cols-4 gap-6">
      {/* Sidebar for Bot Selection */}
      <div className="md:col-span-1 bg-white rounded-2xl shadow-xl shadow-primary-900/5 p-4 border border-surface-200 flex flex-col h-[calc(100vh-250px)] min-h-[500px]">
        <h4 className="font-bold text-surface-900 mb-4 px-1">Danh sách Bot</h4>
        <div className="space-y-2 overflow-y-auto flex-1 pr-2">
          {bots.length === 0 && (
            <p className="text-sm text-surface-500 italic px-1">
              Chưa có bot nào. Hãy tải tài liệu ở mục Demo để tạo bot.
            </p>
          )}
          {bots.map(bot => (
            <button
              key={bot.id}
              onClick={() => setSelectedBotId(bot.id)}
              className={`w-full text-left px-3 py-3 rounded-xl text-sm transition-all ${selectedBotId === bot.id ? 'bg-primary-50 text-primary-700 border border-primary-200 shadow-sm' : 'text-surface-600 hover:bg-surface-50 border border-transparent'}`}
            >
              <div className="font-bold truncate">{bot.name}</div>
              <div className="text-[10px] opacity-70 mt-1 truncate font-mono">{bot.id}</div>
            </button>
          ))}
          {bots.length === 0 && (
            <button
              onClick={() => setSelectedBotId("test_bot_123")}
              className={`w-full text-left px-3 py-3 rounded-xl text-sm transition-all ${selectedBotId === "test_bot_123" ? 'bg-primary-50 text-primary-700 border border-primary-200 shadow-sm' : 'text-surface-600 hover:bg-surface-50 border border-transparent'}`}
            >
              <div className="font-bold truncate">Default Bot</div>
              <div className="text-[10px] opacity-70 mt-1 truncate font-mono">test_bot_123</div>
            </button>
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="md:col-span-3 rounded-2xl border border-surface-200 bg-white overflow-hidden shadow-xl shadow-primary-900/5 flex flex-col h-[calc(100vh-250px)] min-h-[500px]">
        <div className="bg-gradient-to-r from-primary-600 to-accent-500 p-4 text-white flex items-center gap-3 shrink-0 shadow-md relative z-10">
          <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-xl backdrop-blur-sm shadow-inner">
            🤖
          </div>
          <div>
            <h3 className="font-bold text-lg leading-tight">{currentBotName}</h3>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]"></div>
              <p className="text-primary-50 font-medium text-xs">Đang hoạt động</p>
            </div>
          </div>
        </div>
        
        <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-6 bg-surface-50/50 space-y-5">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl px-5 py-3.5 shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-gradient-to-br from-primary-600 to-primary-700 text-white rounded-tr-sm' 
                  : 'bg-white border border-surface-200 text-surface-800 rounded-tl-sm'
              }`}>
                <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-white border border-surface-200 text-surface-800 rounded-2xl rounded-tl-sm px-5 py-4 shadow-sm flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-surface-300 animate-bounce"></div>
                <div className="w-2 h-2 rounded-full bg-surface-300 animate-bounce delay-75"></div>
                <div className="w-2 h-2 rounded-full bg-surface-300 animate-bounce delay-150"></div>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-white border-t border-surface-100 shrink-0">
          <div className="flex gap-2 relative">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Nhắn tin với AI..." 
              className="flex-1 rounded-xl border border-surface-200 bg-surface-50 pl-5 pr-14 py-3.5 text-[15px] focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-500/10 transition-all shadow-inner"
            />
            <button 
              onClick={handleSend}
              disabled={!input.trim() || loading}
              className="absolute right-2 top-2 bottom-2 w-10 flex items-center justify-center rounded-lg bg-primary-600 text-white shadow-md shadow-primary-500/30 hover:bg-primary-700 disabled:opacity-50 transition-all"
            >
              <svg className="w-5 h-5 translate-x-px translate-y-px" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
          <div className="text-center mt-2">
             <span className="text-[10px] font-medium text-surface-400">Bot có thể mắc lỗi, vui lòng kiểm tra lại thông tin quan trọng.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function WidgetConfig() {
  const [bots, setBots] = useState<{id: string, name: string}[]>([]);
  const [selectedBotId, setSelectedBotId] = useState<string>("test_bot_123");
  const [themeColor, setThemeColor] = useState('#0ea5e9'); // Default primary
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const savedBots = JSON.parse(localStorage.getItem('coervora_bots') || '[]');
    setBots(savedBots);
    if (savedBots.length > 0) {
      setSelectedBotId(savedBots[savedBots.length - 1].id);
    }
  }, []);

  const copyToClipboard = () => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://coervora.ai';
    const scriptText = `<script\n  src="${origin}/widget.js"\n  data-bot-id="${selectedBotId}"\n  data-color="${themeColor}"\n></script>`;
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(scriptText);
    } else {
      const textArea = document.createElement("textarea");
      textArea.value = scriptText;
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try { document.execCommand('copy'); } catch (err) { console.error('Copy failed', err); }
      textArea.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const presetColors = [
    { name: 'Xanh CoerVora', value: '#0ea5e9' },
    { name: 'Xanh lá', value: '#10b981' },
    { name: 'Tím', value: '#8b5cf6' },
    { name: 'Cam', value: '#f97316' },
    { name: 'Hồng', value: '#ec4899' },
    { name: 'Đen nhám', value: '#1f2937' },
  ];

  return (
    <div className="mx-auto max-w-5xl mt-4 grid grid-cols-1 md:grid-cols-4 gap-6">
      {/* Sidebar for Bot Selection */}
      <div className="md:col-span-1 bg-white rounded-2xl shadow-xl shadow-primary-900/5 p-4 border border-surface-200 flex flex-col h-[calc(100vh-250px)] min-h-[500px]">
        <h4 className="font-bold text-surface-900 mb-4 px-1">Danh sách Bot</h4>
        <div className="space-y-2 overflow-y-auto flex-1 pr-2">
          {bots.length === 0 && (
            <p className="text-sm text-surface-500 italic px-1">
              Chưa có bot nào. Hãy tải tài liệu ở mục Demo để tạo bot.
            </p>
          )}
          {bots.map(bot => (
            <button
              key={bot.id}
              onClick={() => setSelectedBotId(bot.id)}
              className={`w-full text-left px-3 py-3 rounded-xl text-sm transition-all ${selectedBotId === bot.id ? 'bg-primary-50 text-primary-700 border border-primary-200 shadow-sm' : 'text-surface-600 hover:bg-surface-50 border border-transparent'}`}
            >
              <div className="font-bold truncate">{bot.name}</div>
              <div className="text-[10px] opacity-70 mt-1 truncate font-mono">{bot.id}</div>
            </button>
          ))}
          {bots.length === 0 && (
            <button
              onClick={() => setSelectedBotId("test_bot_123")}
              className={`w-full text-left px-3 py-3 rounded-xl text-sm transition-all ${selectedBotId === "test_bot_123" ? 'bg-primary-50 text-primary-700 border border-primary-200 shadow-sm' : 'text-surface-600 hover:bg-surface-50 border border-transparent'}`}
            >
              <div className="font-bold truncate">Default Bot</div>
              <div className="text-[10px] opacity-70 mt-1 truncate font-mono">test_bot_123</div>
            </button>
          )}
        </div>
      </div>

      <div className="md:col-span-3 bg-white rounded-2xl shadow-xl shadow-primary-900/5 p-8 border border-surface-200 h-[calc(100vh-250px)] min-h-[500px] overflow-y-auto">
        <div className="flex items-center gap-4 mb-8 border-b border-surface-100 pb-6">
          <div className="h-12 w-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center text-2xl">
            ⚙️
          </div>
          <div>
            <h2 className="text-xl font-bold text-surface-900">Tùy chỉnh & Tích hợp Widget</h2>
            <p className="text-sm text-surface-500 mt-1">Lấy mã nhúng cho bot <strong className="text-primary-600">{bots.find(b => b.id === selectedBotId)?.name || 'Default Bot'}</strong></p>
          </div>
        </div>

        <div className="space-y-8">

          <div>
            <label className="block text-sm font-bold text-surface-900 mb-2">1. Chọn màu chủ đạo</label>
            <div className="flex flex-wrap gap-3 mb-4">
              {presetColors.map(c => (
                <button
                  key={c.value}
                  onClick={() => setThemeColor(c.value)}
                  className={`w-10 h-10 rounded-full border-2 transition-all hover:scale-110 flex items-center justify-center ${themeColor === c.value ? 'border-surface-900 shadow-md scale-110' : 'border-transparent shadow-sm'}`}
                  style={{ backgroundColor: c.value }}
                  title={c.name}
                >
                  {themeColor === c.value && <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>}
                </button>
              ))}
              <div className="relative">
                <input 
                  type="color" 
                  value={themeColor}
                  onChange={(e) => setThemeColor(e.target.value)}
                  className="w-10 h-10 rounded-full cursor-pointer opacity-0 absolute inset-0 z-10"
                  title="Màu tuỳ chỉnh"
                />
                <div className={`w-10 h-10 rounded-full border-2 transition-all flex items-center justify-center bg-gradient-to-br from-red-500 via-yellow-500 to-blue-500 ${!presetColors.find(p => p.value === themeColor) ? 'border-surface-900 shadow-md scale-110' : 'border-transparent shadow-sm'}`}>
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                    <div className="w-6 h-6 rounded-full" style={{backgroundColor: themeColor}}></div>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-xs text-surface-500">Màu này sẽ được áp dụng cho khung chat và nút bấm trên website của bạn.</p>
          </div>
        <div>
          <label className="block text-sm font-bold text-surface-900 mb-2">2. Copy Mã nhúng (Embed Script)</label>
          <div className="rounded-xl border border-surface-200 overflow-hidden shadow-sm">
            <div className="bg-surface-50 px-4 py-3 border-b border-surface-200 flex justify-between items-center">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <button 
                onClick={copyToClipboard}
                className="flex items-center gap-1.5 text-xs font-bold text-primary-600 hover:text-primary-800 transition bg-primary-50 px-3 py-1.5 rounded-lg"
              >
                {copied ? '✅ Đã Copy' : '📋 Copy Code'}
              </button>
            </div>
            <div className="p-4 bg-surface-900 overflow-x-auto h-40">
              <code className="text-sm text-green-400 whitespace-pre font-mono">
                {`<script\n  src="${typeof window !== 'undefined' ? window.location.origin : 'https://coervora.ai'}/widget.js"\n  data-bot-id="${selectedBotId}"\n  data-color="${themeColor}"\n></script>`}
              </code>
            </div>
          </div>
          <div className="mt-4 p-4 rounded-xl bg-blue-50 border border-blue-100 flex gap-3 text-blue-800">
            <div>ℹ️</div>
            <p className="text-sm leading-relaxed">
              Hãy sao chép đoạn mã này và dán vào bên trong thẻ <strong>&lt;head&gt;</strong> hoặc ngay trước thẻ đóng <strong>&lt;/body&gt;</strong> trên mã nguồn website của bạn.
            </p>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-primary-50/30 text-surface-900 pb-12">
      {/* Top Bar with glassy effect */}
      <div className="sticky top-[73px] z-40 border-b border-primary-100/60 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-black text-surface-900">Dashboard</h1>
            <p className="text-sm text-surface-500">
              Tổng quan hiệu suất <strong className="text-primary-600">CoerVora Bot</strong>
            </p>
          </div>

           <div className="flex items-center gap-3">
             <div className="flex rounded-xl bg-surface-100 p-1">
                <button 
                  onClick={() => setActiveTab('overview')}
                  className={`rounded-lg px-4 py-2 text-sm font-bold transition-all ${activeTab === 'overview' ? 'bg-white text-primary-600 shadow-sm' : 'text-surface-500 hover:text-surface-700'}`}
                >Tổng quan</button>
                <button 
                  onClick={() => setActiveTab('demo')}
                  className={`rounded-lg px-4 py-2 text-sm font-bold transition-all ${activeTab === 'demo' ? 'bg-white text-primary-600 shadow-sm' : 'text-surface-500 hover:text-surface-700'}`}
                >Demo Chat</button>
                <button 
                  onClick={() => setActiveTab('widget')}
                  className={`rounded-lg px-4 py-2 text-sm font-bold transition-all ${activeTab === 'widget' ? 'bg-white text-primary-600 shadow-sm' : 'text-surface-500 hover:text-surface-700'}`}
                >Tích hợp Widget</button>
             </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8">
        {activeTab === 'overview' ? (
          <>
        {/* Stats */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-white bg-white/60 p-6 shadow-xl shadow-primary-900/5 backdrop-blur-md transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary-900/10"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-2xl shadow-inner">
                  {s.icon}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-bold ${s.changeType === "up"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                    }`}
                >
                  {s.change}
                </span>
              </div>
              <h3 className="mt-4 text-3xl font-black text-surface-900">
                {s.value}
              </h3>
              <p className="mt-1 font-medium text-sm text-surface-500">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {/* Performance Chart Placeholder */}
          <div className="rounded-2xl border border-white bg-white/60 p-6 shadow-xl shadow-primary-900/5 backdrop-blur-md lg:col-span-2">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-bold text-surface-900">
                Hiệu suất hội thoại
              </h3>
              <div className="flex gap-2 rounded-xl bg-surface-100/50 p-1">
                {["7D", "30D", "90D"].map((period) => (
                  <button
                    key={period}
                    className={`rounded-lg px-4 py-1.5 text-xs font-bold transition-all ${period === "7D"
                        ? "bg-white text-primary-600 shadow-sm"
                        : "text-surface-500 hover:text-surface-700"
                      }`}
                  >
                    {period}
                  </button>
                ))}
              </div>
            </div>

            {/* Simple bar chart */}
            <div className="flex items-end gap-3" style={{ height: 200 }}>
              {[65, 78, 52, 89, 95, 72, 88].map((val, i) => (
                <div key={i} className="group flex flex-1 flex-col items-center gap-2 cursor-pointer">
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-primary-600 to-accent-400 opacity-80 transition-all duration-500 group-hover:opacity-100 group-hover:shadow-[0_0_15px_rgba(56,189,248,0.5)]"
                    style={{ height: `${val * 2}px` }}
                  ></div>
                  <span className="text-xs font-medium text-surface-400 group-hover:text-primary-600 transition-colors">
                    {["T2", "T3", "T4", "T5", "T6", "T7", "CN"][i]}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-6 border-t border-surface-100 pt-4">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-primary-600 shadow-[0_0_8px_rgba(37,99,235,0.5)]"></div>
                <span className="text-xs font-semibold text-surface-600">
                  Hội thoại: 4,521
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-accent-400 shadow-[0_0_8px_rgba(34,211,238,0.5)]"></div>
                <span className="text-xs font-semibold text-surface-600">
                  Lead: 892
                </span>
              </div>
            </div>
          </div>

          {/* Channel Distribution */}
          <div className="rounded-2xl border border-white bg-white/60 p-6 shadow-xl shadow-primary-900/5 backdrop-blur-md flex flex-col">
            <h3 className="mb-6 text-lg font-bold text-surface-900">
              Phân bổ theo kênh
            </h3>

            {/* Visual circle */}
            <div className="mx-auto mb-8 flex h-40 w-40 items-center justify-center rounded-full border-[14px] border-primary-500 bg-white shadow-inner">
              <div className="text-center">
                <p className="text-2xl font-black text-surface-900">12.8K</p>
                <p className="text-xs font-semibold text-surface-500">Tổng cộng</p>
              </div>
            </div>

            <div className="space-y-4 flex-1 justify-end flex flex-col">
              {channelData.map((ch) => (
                <div key={ch.name}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="font-medium text-surface-600">{ch.name}</span>
                    <span className="font-bold text-surface-900">
                      {ch.value}%
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-surface-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${ch.color} transition-all duration-1000`}
                      style={{ width: `${ch.value}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Recent Conversations */}
          <div className="rounded-2xl border border-white bg-white/60 p-6 shadow-xl shadow-primary-900/5 backdrop-blur-md">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-bold text-surface-900">
                Hội thoại gần đây
              </h3>
              <button className="text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors">
                Xem tất cả →
              </button>
            </div>

            <div className="space-y-3">
              {recentConversations.map((conv) => (
                <div
                  key={conv.customer}
                  className="group flex items-center gap-4 rounded-xl border border-white/40 bg-white/40 p-4 transition-all hover:bg-white hover:shadow-md cursor-pointer"
                >
                  {/* Avatar */}
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-accent-400 text-sm font-bold text-white shadow-sm">
                    {conv.customer.charAt(0)}
                  </div>

                  {/* Info */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="truncate text-sm font-bold text-surface-900 group-hover:text-primary-600 transition-colors">
                        {conv.customer}
                      </p>
                      <span className="flex-shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-[10px] font-bold text-primary-600 border border-primary-100">
                        {conv.channel}
                      </span>
                    </div>
                    <p className="truncate text-xs font-medium text-surface-500">
                      {conv.message}
                    </p>
                  </div>

                  {/* Status & Time */}
                  <div className="flex flex-col items-end gap-1.5">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold shadow-sm ${statusColor[conv.status]
                        }`}
                    >
                      {statusLabel[conv.status]}
                    </span>
                    <span className="text-[10px] font-medium text-surface-400">
                      {conv.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Questions */}
          <div className="rounded-2xl border border-white bg-white/60 p-6 shadow-xl shadow-primary-900/5 backdrop-blur-md flex flex-col">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-bold text-surface-900">
                Câu hỏi phổ biến
              </h3>
              <button className="text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors">
                Chi tiết →
              </button>
            </div>

            <div className="space-y-5 flex-1">
              {topQuestions.map((tq, i) => (
                <div key={tq.question}>
                  <div className="mb-2.5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-700 shadow-sm">
                        {i + 1}
                      </span>
                      <span className="text-sm font-bold text-surface-700">
                        {tq.question}
                      </span>
                    </div>
                    <span className="text-sm font-black text-surface-900 bg-surface-100 px-2 py-0.5 rounded-md">
                      {tq.count}
                    </span>
                  </div>
                  <div className="ml-10 h-2 rounded-full bg-surface-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-400"
                      style={{ width: `${tq.pct}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            {/* AI Accuracy */}
            <div className="mt-6 rounded-2xl bg-gradient-to-r from-primary-600 to-accent-500 p-6 text-white shadow-lg shadow-primary-500/20 relative overflow-hidden">
              <div className="absolute right-0 top-0 -translate-y-1/2 translate-x-1/4 opacity-10">
                <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
              </div>
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-white/90">
                    Độ chính xác AI
                  </p>
                  <p className="text-xs font-medium text-primary-100 mt-1">
                    Trung bình 7 ngày gần nhất
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-black text-white">96.7%</p>
                  <p className="text-xs font-bold text-green-300 mt-1 flex items-center justify-end gap-1">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/></svg>
                    1.2% so với tuần trước
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        </>
        ) : activeTab === 'demo' ? (
          <ChatDemo />
        ) : (
          <WidgetConfig />
        )}
      </div>
    </div>
  );
}
