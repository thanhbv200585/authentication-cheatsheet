import { useState } from 'react';
import { KeyRound, Ticket, Compass, Droplet, LogOut, CheckCircle2, HelpCircle } from 'lucide-react';

export default function SsoPlayground() {
  const [hasCentralTicket, setHasCentralTicket] = useState(false);
  const [subAppsState, setSubAppsState] = useState({
    safari: 'locked', // locked, checking, unlocked
    waterpark: 'locked', // locked, checking, unlocked
  });
  const [logs, setLogs] = useState<string[]>(['Chào mừng bạn đến Vinpearl Resort!']);

  const addLog = (msg: string) => {
    setLogs((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev]);
  };

  const handleBuyTicket = () => {
    setHasCentralTicket(true);
    addLog('Bạn mua Thẻ VIP Trọn Gói tại Cổng Trung Tâm (Central SSO auth0.vinpearl.com). Nhận thẻ QR tổng.');
  };

  const handleEnterSubApp = (app: 'safari' | 'waterpark') => {
    if (!hasCentralTicket) {
      addLog(`❌ Lỗi! Bạn cố vào ${app === 'safari' ? 'VinWonders Safari' : 'Công Viên Nước'} nhưng không có Thẻ VIP. Cổng tự động đá bạn về Cổng Central SSO để mua thẻ.`);
      return;
    }

    setSubAppsState(prev => ({ ...prev, [app]: 'checking' }));
    addLog(`Đang quét Thẻ VIP Trung Tâm tại cổng kiểm soát của ${app === 'safari' ? 'Safari App' : 'WaterPark App'}...`);

    setTimeout(() => {
      setSubAppsState(prev => ({ ...prev, [app]: 'unlocked' }));
      addLog(`✅ Thành công! Cổng kiểm soát liên hệ máy chủ Central xác minh Token hợp lệ. ${app === 'safari' ? 'Safari' : 'Công Viên Nước'} mở cửa đón bạn vào!`);
    }, 1200);
  };

  const handleSingleLogout = () => {
    setHasCentralTicket(false);
    setSubAppsState({ safari: 'locked', waterpark: 'locked' });
    setLogs([]);
    addLog('Bạn trả Thẻ VIP rạp rốn tại Cổng Central (Single Logout). Tất cả khu vui chơi Safari & Water Park tự động KHOÁ lại lập tức!');
  };

  return (
    <div className="bg-[#0f172a] rounded-xl p-5 border border-cyan-500/20 shadow-lg shadow-cyan-900/10 no-print">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div>
          <h4 className="font-display font-semibold text-lg text-cyan-400">
            Trình Giả Lập SSO qua Ví Dụ: "Thẻ Định Danh Vinpearl" (Single Sign-On)
          </h4>
          <p className="text-xs text-slate-400">Mua vé 1 lần duy nhất tại Cổng Trung Tâm, tự do ra vào mọi trò chơi con không cần mua lại vé</p>
        </div>
        {hasCentralTicket && (
          <button
            onClick={handleSingleLogout}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs bg-red-950/40 hover:bg-red-900/40 text-red-300 border border-red-500/20 rounded transition"
          >
            <LogOut className="w-3.5 h-3.5" /> Single Log-Out (Huỷ thẻ tổng)
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Analog Ticket Gate (SSO Identity Provider) */}
        <div className="md:col-span-4 flex flex-col justify-between bg-slate-950/40 border border-slate-800 rounded-lg p-4">
          <div className="text-center space-y-4">
            <span className="text-[10px] bg-cyan-950 text-cyan-300 border border-cyan-500/20 px-2 py-0.5 rounded font-mono font-bold uppercase">1. CỔNG TRUNG TÂM (Identity Provider)</span>
            
            <div className="flex justify-center p-2">
              <KeyRound className={`w-14 h-14 ${hasCentralTicket ? 'text-cyan-400 animate-pulse' : 'text-slate-600'}`} />
            </div>

            <div className="space-y-1.5">
              <h5 className="text-sm font-bold text-slate-200">sso.vinpearl-resort.com</h5>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Nơi xác minh hộ chiếu, phát hành Token Ticket chung duy nhất. Đạt chuẩn kỹ thuật OIDC hoặc SAML.
              </p>
            </div>

            <div className="pt-2">
              {!hasCentralTicket ? (
                <button
                  onClick={handleBuyTicket}
                  className="w-full flex items-center justify-center gap-1 py-2 bg-gradient-to-r from-cyan-500 to-indigo-500 text-white font-bold text-xs rounded transition shadow shadow-cyan-900 hover:brightness-110 active:scale-[0.98]"
                >
                  <Ticket className="w-4 h-4" /> Đăng nhập & Mua vé VIP Trọn gói
                </button>
              ) : (
                <div className="p-2 bg-cyan-950/40 border border-cyan-500/20 text-cyan-300 text-xs rounded font-mono font-bold flex items-center justify-center gap-1.5 animate-bounce">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" /> VÉ TỔNG (SSO Token: Active)
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 bg-[#111827] p-2.5 rounded border border-slate-900 border-t-2 border-t-cyan-500">
            <span className="text-[10px] text-slate-500 block font-mono">Giải thích kỹ thuật:</span>
            <p className="text-[10px] text-slate-400 leading-normal mt-1">
              Khi đăng nhập sso thành công, trình duyệt của bạn sẽ lưu Session Cookie tại Domain của Nhà Cung Cấp Định Danh (Identity Provider).
            </p>
          </div>
        </div>

        {/* Sub apps (Service Providers) */}
        <div className="md:col-span-8 space-y-4">
          <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-cyan-400" />
            2. KHU TRÒ CHƠI CON (Service Providers - Web Apps con của rạp phim)
          </h5>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Sub App 1: Safari */}
            <div className={`p-4 rounded-lg border transition ${
              subAppsState.safari === 'unlocked' ? 'border-emerald-500/30 bg-emerald-950/10' : 'border-slate-800 bg-[#0e1726]'
            }`}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1">
                  <Compass className="w-4 h-4 text-emerald-400" /> Safari App
                </span>
                <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-bold uppercase ${
                  subAppsState.safari === 'unlocked' ? 'bg-emerald-900/60 text-emerald-300' : 'bg-red-950/60 text-red-300'
                }`}>
                  {subAppsState.safari === 'unlocked' ? 'UNLOCKED' : 'LOCKED'}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mb-4 h-12">
                Trang web xem động vật hoang dã rạp phim. Cần có thông tin đăng nhập rạp phim VIP để thưởng ngoạn.
              </p>
              
              <button
                onClick={() => handleEnterSubApp('safari')}
                className={`w-full py-1.5 text-xs font-bold rounded transition ${
                  subAppsState.safari === 'checking'
                    ? 'bg-amber-600 text-white animate-pulse'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white'
                }`}
                disabled={subAppsState.safari === 'checking'}
              >
                {subAppsState.safari === 'unlocked' ? 'Vào Safari Lần Nữa' : '1. Vào Safari'}
              </button>
            </div>

            {/* Sub App 2: Water Park */}
            <div className={`p-4 rounded-lg border transition ${
              subAppsState.waterpark === 'unlocked' ? 'border-emerald-500/30 bg-emerald-950/10' : 'border-slate-800 bg-[#0e1726]'
            }`}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1">
                  <Droplet className="w-4 h-4 text-blue-400" /> WaterPark App
                </span>
                <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-bold uppercase ${
                  subAppsState.waterpark === 'unlocked' ? 'bg-emerald-900/60 text-emerald-300' : 'bg-red-950/60 text-red-300'
                }`}>
                  {subAppsState.waterpark === 'unlocked' ? 'UNLOCKED' : 'LOCKED'}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mb-4 h-12">
                Khu trò chơi trượt ống nước tốc độ cao. Cần thông tin định danh VIP để bơi lội miễn phí.
              </p>
              
              <button
                onClick={() => handleEnterSubApp('waterpark')}
                className={`w-full py-1.5 text-xs font-bold rounded transition ${
                  subAppsState.waterpark === 'checking'
                    ? 'bg-amber-600 text-white animate-pulse'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white'
                }`}
                disabled={subAppsState.waterpark === 'checking'}
              >
                {subAppsState.waterpark === 'unlocked' ? 'Vào WaterPark Lần Nữa' : '2. Vào WaterPark'}
              </button>
            </div>

          </div>

          {/* Logging for Sso */}
          <div className="bg-black/90 p-3 rounded-lg border border-slate-800 text-[10.5px] font-mono text-emerald-400 space-y-1 max-h-[140px] overflow-y-auto">
            <span className="text-slate-500 font-bold block border-b border-slate-900 pb-1 flex items-center gap-1 uppercase text-[9px] tracking-wider">
              <HelpCircle className="w-3 h-3 text-slate-500" /> Log Giao dịch Cửa Kiểm Soát (SSO Logs)
            </span>
            {logs.map((log, idx) => (
              <div key={idx} className="leading-tight truncate">{log}</div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}
