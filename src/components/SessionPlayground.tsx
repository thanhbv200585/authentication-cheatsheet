import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Server, Smartphone, Cookie, ArrowRight, RotateCcw, Check, Terminal } from 'lucide-react';

export default function SessionPlayground() {
  const [username, setUsername] = useState('NguyenVanA');
  const [step, setStep] = useState(0);
  const [serverSessions, setServerSessions] = useState<Array<{ id: string; user: string; createdAt: string }>>([]);
  const [clientCookie, setClientCookie] = useState<string>('');
  const [apiResponse, setApiResponse] = useState<any>(null);
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (message: string) => {
    setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${message}`]);
  };

  const handleReset = () => {
    setStep(0);
    setServerSessions([]);
    setClientCookie('');
    setApiResponse(null);
    setLogs([]);
    addLog('Hệ thống khởi động lại. Bộ nhớ trống.');
  };

  useEffect(() => {
    addLog('Hãy bắt đầu bằng cách nhập Tên Đăng Nhập và nhấn "Gửi Yêu Cầu Đăng Nhập"');
  }, []);

  const handleLogin = () => {
    if (!username.trim()) return;
    setStep(1);
    addLog(`POST /api/login { username: "${username}" } được gửi lên Server.`);
    
    setTimeout(() => {
      const mockSessionId = 'sess_' + Math.random().toString(36).substring(2, 10);
      const newSession = {
        id: mockSessionId,
        user: username,
        createdAt: new Date().toLocaleTimeString(),
      };
      
      setServerSessions([newSession]);
      setClientCookie(`connect.sid=${mockSessionId}`);
      setStep(2);
      addLog(`Server xác thực thành công! Đã ghi nhớ Session ID: ${mockSessionId} vào Server Memory.`);
      addLog(`Server phản hồi HTTP 200 OK kèm Header "Set-Cookie: connect.sid=${mockSessionId}; HttpOnly; Secure"`);
    }, 1000);
  };

  const handleSaveCookie = () => {
    setStep(3);
    addLog(`Trình duyệt tự động nhận diện và lưu trữ Cookie rạp phim: connect.sid vào bộ nhớ cookie.`);
    addLog(`Đồng thời khoá cờ "HttpOnly" không cho JavaScript phía Client truy xuất.`);
  };

  const handleProtectedRequest = () => {
    setStep(4);
    addLog(`Client gửi request GET /api/dashboard ...`);
    addLog(`Trình duyệt TỰ ĐỘNG đính kèm Header: Cookie: ${clientCookie}`);
    
    setTimeout(() => {
      // Find matching session on server
      const match = clientCookie ? serverSessions.find(s => clientCookie.includes(s.id)) : null;
      if (match) {
        setApiResponse({
          status: 'Thành công 200 OK',
          user: match.user,
          secretCode: 'VIP_AUTHENTICATION_MASTER_ACCESS_GRANTED',
          message: `Chào mừng ${match.user}, đây là dữ liệu bảo mật rạp phim dành cho bạn!`,
        });
        setStep(5);
        addLog(`Server tìm thấy Session ID trùng khớp trong RAM! Cho phép truy cập dữ liệu quản lý rạp phim.`);
      } else {
        setApiResponse({
          status: 'Lỗi 401 Unauthorized',
          message: 'Không tìm thấy Session hợp lệ trong Server RAM.',
        });
        setStep(5);
        addLog(`Lỗi! Server không tìm thấy Session ID hợp lệ. Khước từ truy cập HTTP 401.`);
      }
    }, 1000);
  };

  const handleClearCookies = () => {
    setClientCookie('');
    setApiResponse(null);
    if (step >= 3) {
      setStep(3);
    }
    addLog(`Người dùng xoá Cookie ở trình duyệt (hoặc Cookie hết hạn).`);
  };

  return (
    <div className="bg-[#0f172a] rounded-xl p-5 border border-cyan-500/20 shadow-lg shadow-cyan-900/10 no-print">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div>
          <h4 className="font-display font-semibold text-lg text-cyan-400">
            Trình Giả Lập: Session & Cookie Auth
          </h4>
          <p className="text-xs text-slate-400">Trực quan hóa luồng đi của dữ liệu State giữa Client & Server RAM</p>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md border border-slate-700 transition"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Khởi tạo lại
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left column: Visual workflow diagram */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4 relative">
            
            {/* Client Visual block */}
            <div className="bg-[#1e293b]/50 rounded-lg p-4 border border-slate-700 flex flex-col items-center">
              <div className="flex items-center gap-2 mb-3">
                <Smartphone className="w-5 h-5 text-cyan-400 animate-pulse" />
                <span className="font-display font-medium text-xs tracking-wider uppercase text-cyan-400">Client (Trình duyệt)</span>
              </div>

              {step === 0 && (
                <div className="w-full space-y-3">
                  <div className="text-xs text-slate-300">Nhập thông tin người dùng:</div>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-900 border border-slate-700 rounded text-slate-100 focus:outline-none focus:border-cyan-500"
                    placeholder="Nhập tên đăng nhập..."
                  />
                  <button
                    onClick={handleLogin}
                    className="w-full text-center py-2 bg-gradient-to-r from-cyan-500 to-indigo-500 text-white font-medium text-xs rounded shadow shadow-cyan-900/40 hover:brightness-110 active:scale-[0.98] transition"
                  >
                    1. Gửi Đăng Nhập
                  </button>
                </div>
              )}

              {step > 0 && (
                <div className="w-full space-y-2 mt-2">
                  <div className="p-2 border border-slate-800 rounded bg-slate-900/50 text-xs">
                    <span className="text-slate-400 text-[10px] block font-mono">User đang nhập:</span>
                    <strong className="text-cyan-300">{username}</strong>
                  </div>

                  <div className={`p-2 border rounded text-xs transition ${clientCookie ? 'border-amber-500/30 bg-amber-500/5' : 'border-slate-800 bg-slate-900/30'}`}>
                    <span className="text-slate-400 text-[10px] flex items-center justify-between font-mono">
                      <span>Cookie trong Browser RAM:</span>
                      {clientCookie && <span className="text-amber-500 text-[9px] font-bold">HttpOnly</span>}
                    </span>
                    {clientCookie ? (
                      <div className="flex items-center justify-between gap-1 mt-1">
                        <code className="text-amber-400 font-mono text-[10px] truncate max-w-[120px]">{clientCookie}</code>
                        <button
                          onClick={handleClearCookies}
                          className="px-1 text-[9px] bg-red-950/50 hover:bg-red-900/50 text-red-300 hover:text-red-200 rounded transition border border-red-500/10"
                        >
                          Xoá
                        </button>
                      </div>
                    ) : (
                      <span className="text-slate-500 italic block mt-1 text-[11px]">(Trống) Không có Cookie rạp phim</span>
                    )}
                  </div>

                  {step === 2 && (
                    <button
                      onClick={handleSaveCookie}
                      className="w-full text-center py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded transition flex items-center justify-center gap-1.5"
                    >
                      <Cookie className="w-3.5 h-3.5" /> 2. Trình duyệt Lưu Cookie
                    </button>
                  )}

                  {step >= 3 && (
                    <button
                      onClick={handleProtectedRequest}
                      className="w-full text-center py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs rounded transition shadow hover:brightness-110"
                    >
                      3. Gửi Yêu Cầu Lấy Dữ Liệu VIP
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Absolute connection bridge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden sm:flex items-center justify-center pointer-events-none">
              <div className="py-1 px-2.5 bg-[#0f172a] border border-slate-700 rounded-full text-[10px] font-mono text-slate-400 flex items-center gap-1">
                <span>Mạng Intranet</span>
                <ArrowRight className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              </div>
            </div>

            {/* Server Visual block */}
            <div className="bg-[#1e293b]/50 rounded-lg p-4 border border-slate-700 flex flex-col items-center">
              <div className="flex items-center gap-2 mb-3">
                <Server className="w-5 h-5 text-indigo-400 animate-pulse" />
                <span className="font-display font-medium text-xs tracking-wider uppercase text-indigo-400">Server (Bộ Nhớ RAM)</span>
              </div>

              <div className="w-full space-y-2 text-xs">
                <div className="p-2.5 bg-slate-950 border border-slate-800 rounded">
                  <div className="flex items-center justify-between mb-1.5 border-b border-slate-800 pb-1">
                    <span className="text-indigo-300 font-mono text-[10px] font-bold uppercase">Active Sessions Database</span>
                    <span className="px-1 bg-indigo-950 text-indigo-300 text-[10px] rounded border border-indigo-500/10">RAM</span>
                  </div>
                  {serverSessions.length > 0 ? (
                    <div className="space-y-1.5">
                      {serverSessions.map((sess) => (
                        <div key={sess.id} className="text-[10px] bg-indigo-500/5 p-1.5 border border-indigo-500/20 rounded font-mono">
                          <div className="text-indigo-300 flex justify-between">
                            <span>SESS_ID:</span>
                            <span className="font-semibold text-white">{sess.id}</span>
                          </div>
                          <div className="text-slate-400 flex justify-between">
                            <span>USER:</span>
                            <span className="text-cyan-300">{sess.user}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-slate-600 italic py-3 text-center text-[10px]">(Rỗng - Chưa có ai có thẻ)</div>
                  )}
                </div>

                {step === 1 && (
                  <div className="p-2 border border-cyan-500/30 bg-cyan-500/5 rounded text-center animate-pulse">
                    <span className="text-cyan-300 text-[11px] font-bold block">Đăng xác minh tài khoản...</span>
                  </div>
                )}

                {step >= 4 && (
                  <div className="p-2 border border-indigo-500/20 bg-indigo-500/5 rounded text-[10px] font-mono space-y-1">
                    <span className="text-indigo-300 block text-[9px] uppercase font-bold">Server Lookup:</span>
                    <div className="flex justify-between">
                      <span>Cookie nhận được:</span>
                      <span className="text-amber-400 truncate max-w-[80px]">{clientCookie || 'MẤT'}</span>
                    </div>
                    {clientCookie && serverSessions.some(s => clientCookie.includes(s.id)) ? (
                      <div className="text-emerald-400 font-bold flex items-center gap-1 text-[9px]">
                        <Check className="w-3 h-3" /> MATCHED SESSION IN RAM!
                      </div>
                    ) : (
                      <div className="text-red-400 font-bold flex items-center gap-1 text-[9px]">
                        ❌ NO SESSION MATCH FOUND!
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Dynamic explanation response text */}
          <AnimatePresence mode="wait">
            {apiResponse && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`p-3.5 border rounded-lg ${
                  apiResponse.status.includes('Thành công')
                    ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-100'
                    : 'bg-red-950/40 border-red-500/30 text-red-100'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold font-mono tracking-wider">MÃ PHẢN HỒI HTTP:</span>
                  <span className={`text-[11px] px-2 py-0.5 rounded font-mono font-bold ${
                    apiResponse.status.includes('Thành công') ? 'bg-emerald-900 border border-emerald-500' : 'bg-red-955 bg-red-900 border border-red-500'
                  }`}>
                    {apiResponse.status}
                  </span>
                </div>
                <p className="text-xs mt-1 text-slate-300">{apiResponse.message}</p>
                {apiResponse.secretCode && (
                  <div className="mt-2 bg-slate-950 p-2 rounded border border-emerald-500/10 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 font-mono">Dữ liệu bảo mật JWT/Token nhận được:</span>
                    <span className="text-xs font-bold text-emerald-400 font-mono tracking-wide">{apiResponse.secretCode}</span>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Guide walkthrough helper */}
          <div className="bg-[#1e293b]/30 p-3 rounded-lg border border-slate-800 text-xs text-slate-300">
            <span className="font-bold text-cyan-400 block mb-1">💡 Các thử nghiệm khuyên đọc:</span>
            <ul className="list-disc pl-4 space-y-1 text-slate-400 text-[11px]">
              <li>Nhập tài khoản mới, bấm <strong className="text-slate-200">Gửi Đăng Nhập</strong> để thấy Server sinh Session ID và ghi nhớ nó trong RAM.</li>
              <li>Bấm <strong className="text-slate-200">Trình duyệt Lưu Cookie</strong> để giả lập việc trình duyệt tự động ghi nhận Header Set-Cookie.</li>
              <li>Nhấp <strong className="text-slate-200">Gửi Yêu Cầu Lấy Dữ Liệu VIP</strong>, trình duyệt tự gửi Cookie lên Server.</li>
              <li>Thử bấm nút <strong className="text-red-400 font-medium">Xoá</strong> cookie rồi gửi lại dữ liệu VIP, bạn sẽ bị Server <strong className="text-red-400">từ chối 401</strong> lập tức vì thẻ rạp phim đã biến mất khỏi ví của bạn!</li>
            </ul>
          </div>
        </div>

        {/* Right column: Server terminal log console */}
        <div className="lg:col-span-4 flex flex-col">
          <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-900 border border-slate-800 rounded-t-lg text-xs font-mono text-slate-300">
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span>Server Log Console</span>
          </div>
          <div className="flex-grow bg-black/80 font-mono p-3 text-[10px] text-emerald-400 border-x border-b border-slate-800 rounded-b-lg min-h-[220px] max-h-[340px] overflow-y-auto space-y-1.5 scrollbar-thin">
            {logs.length > 0 ? (
              logs.map((log, idx) => (
                <div key={idx} className="leading-relaxed border-l-2 border-slate-800 pl-1.5">
                  {log}
                </div>
              ))
            ) : (
              <div className="text-slate-600 italic">Logs are empty. Click action buttons to record events...</div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
