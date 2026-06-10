import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Globe, Shield, Database, ArrowRight, CheckCircle2, RotateCcw, Play } from 'lucide-react';

export default function OAuthPlayground() {
  const [step, setStep] = useState(0);
  const [authCode, setAuthCode] = useState('');
  const [accessToken, setAccessToken] = useState('');
  const [profile, setProfile] = useState<{ name: string; email: string; picture: string } | null>(null);

  const stepsDescriptions = [
    {
      title: 'Bước 1: Khởi động Đăng nhập',
      description: 'Người dùng nhấn nút "Đăng nhập bằng Google". Rạp phim chuyển hướng trình duyệt của người dùng đến trang xác thực của Google kèm Scope yêu cầu (email, profile).',
      actor: 'User ➜ Google',
    },
    {
      title: 'Bước 2: Người dùng Đồng ý cấp quyền',
      description: 'Cổng Google hiển thị Form xác nhận cấp quyền: "Cho phép rạp phim đọc Email và họ tên của bạn?". Người dùng xác nhận "Đồng ý".',
      actor: 'User ➜ Google',
    },
    {
      title: 'Bước 3: Google trả về Authorization Code',
      description: 'Google redirect trình duyệt quay về Website rạp phim kèm 1 mã tạm thời gọi là Authorization Code (?code=XYZ123) trên thanh URL.',
      actor: 'Google ➜ Website Rạp Phim',
    },
    {
      title: 'Bước 4: Tráo đổi Code lấy Access Token',
      description: 'Server rạp phim (Back-end) bí mật gửi Authorization Code kèm "Client Secret" lên Google Auth Server để đổi lấy Access Token.',
      actor: 'Website Rạp Phim ➜ Google Auth Server',
    },
    {
      title: 'Bước 5: Lấy thông tin & Hoàn tất',
      description: 'Server rạp phim dùng Access Token vừa nhận được gửi lên Google API Server để đọc Avatar + Email và lưu vào DB rạp phim. Xác thực thành công!',
      actor: 'Website Rạp Phim ➜ Google API Resource',
    },
  ];

  const handleNext = () => {
    if (step === 0) {
      setStep(1);
    } else if (step === 1) {
      setStep(2);
      setAuthCode('auth_code_g_982hfkd73e');
    } else if (step === 2) {
      setStep(3);
    } else if (step === 3) {
      setStep(4);
      setAccessToken('ya29.a0ARddaEFK-vjkshd8734hjsf-98fWldksf87_ya_token_vip');
    } else if (step === 4) {
      setStep(5);
      setProfile({
        name: 'Nguyễn Văn A (Google Account)',
        email: 'nguyenvana@gmail.com',
        picture: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&h=80&q=80',
      });
    }
  };

  const handleReset = () => {
    setStep(0);
    setAuthCode('');
    setAccessToken('');
    setProfile(null);
  };

  return (
    <div className="bg-[#0f172a] rounded-xl p-5 border border-emerald-500/20 shadow-lg shadow-emerald-900/10 no-print">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div>
          <h4 className="font-display font-semibold text-lg text-emerald-400">
            Trình Giả Lập Luồng Đi: OAuth 2.0 (Authorization Code Flow)
          </h4>
          <p className="text-xs text-slate-400">Trực quan vũ điệu 4 bên giữa User, Web App rạp phim, Cổng Google & Hệ thống Google API</p>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md border border-slate-700 transition"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Chơi lại từ đầu
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Step progress tracker & interactive guide */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tiến trình các bước thực tế:</h5>
            <div className="space-y-2">
              {stepsDescriptions.map((sd, index) => {
                const isActive = step === index + 1;
                const isCompleted = step > index + 1;
                return (
                  <div
                    key={index}
                    className={`p-3 rounded-lg border text-xs transition ${
                      isActive
                        ? 'bg-emerald-950/40 border-emerald-500 text-emerald-200 shadow-md shadow-emerald-950/50'
                        : isCompleted
                        ? 'bg-slate-900/40 border-slate-800 text-slate-400 line-through'
                        : 'bg-slate-950/20 border-slate-900 text-slate-500'
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold mb-1">
                      <span>{sd.title}</span>
                      <span className="text-[10px] font-mono opacity-80">{sd.actor}</span>
                    </div>
                    {isActive && <p className="text-slate-300 mt-1 leading-relaxed">{sd.description}</p>}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-2">
            {step === 0 ? (
              <button
                onClick={handleNext}
                className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-sm rounded-lg shadow shadow-emerald-950 hover:brightness-110 active:scale-[0.99] transition"
              >
                <Play className="w-4.5 h-4.5 fill-current" /> Bắt đầu giả lập OAuth 2.0
              </button>
            ) : step < 5 ? (
              <button
                onClick={handleNext}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-lg transition shadow group"
              >
                <span>Bước tiếp theo</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            ) : (
              <div className="p-3 bg-emerald-950/50 border border-emerald-500/30 rounded-lg text-emerald-300 text-xs flex items-center gap-2 font-display">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span>
                  <strong>Đăng Nhập Thành Công!</strong> Server rạp phim đã lưu trữ thông tin User bí mật từ Google Resource!
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Visual Map showing live messages and assets moving between elements */}
        <div className="lg:col-span-7 bg-slate-950/70 border border-slate-800 rounded-xl p-4 flex flex-col justify-between relative min-h-[360px] overflow-hidden">
          
          {/* Visual Grid representing participants */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-12 my-auto relative">
            
            {/* Actor 1: Browser/User */}
            <div className={`p-3 rounded-lg border text-center transition flex flex-col items-center justify-center ${
              step === 1 || step === 2 ? 'border-emerald-500 bg-emerald-950/20' : 'border-slate-800 bg-slate-900/40'
            }`}>
              <User className="w-8 h-8 text-cyan-400 mb-1" />
              <span className="font-bold text-xs text-slate-200">1. Người Dùng</span>
              <span className="text-[10px] text-slate-500">Trình duyệt Chrome / Safari</span>
              
              {step === 2 && (
                <span className="mt-1 text-[9px] px-1.5 py-0.5 bg-emerald-900 text-emerald-300 rounded font-bold animate-bounce">Đã đồng ý cấp quyền</span>
              )}
            </div>

            {/* Actor 2: Google Auth Server */}
            <div className={`p-3 rounded-lg border text-center transition flex flex-col items-center justify-center ${
              step === 1 || step === 2 || step === 3 || step === 4 ? 'border-emerald-500 bg-emerald-950/20' : 'border-slate-800 bg-[#0c1624]'
            }`}>
              <Shield className="w-8 h-8 text-red-500 mb-1" />
              <span className="font-bold text-xs text-slate-200">2. Google Auth Server</span>
              <span className="text-[10px] text-slate-500">accounts.google.com</span>
              
              {step === 3 && (
                <span className="mt-1 text-[9px] px-1.5 py-0.5 bg-indigo-900 text-indigo-200 rounded font-mono font-bold">Tạo Code: {authCode.substring(0, 8)}</span>
              )}
            </div>

            {/* Actor 3: App Back-end (Server) */}
            <div className={`p-3 rounded-lg border text-center transition flex flex-col items-center justify-center ${
              step === 3 || step === 4 || step === 5 ? 'border-emerald-500 bg-emerald-950/20' : 'border-slate-800 bg-[#151c2c]'
            }`}>
              <Globe className="w-8 h-8 text-indigo-400 mb-1" />
              <span className="font-bold text-xs text-slate-200">3. Backend Rạp Phim</span>
              <span className="text-[10px] text-slate-500">Server Nodejs/Java của App</span>
              
              {accessToken && (
                <span className="mt-1 text-[9px] px-1.5 py-0.5 bg-emerald-900 text-emerald-300 rounded font-mono font-bold truncate max-w-[120px]">Token: Có</span>
              )}
            </div>

            {/* Actor 4: Google Resource API Server */}
            <div className={`p-3 rounded-lg border text-center transition flex flex-col items-center justify-center ${
              step === 5 ? 'border-emerald-500 bg-emerald-950/20' : 'border-slate-800 bg-slate-900/40'
            }`}>
              <Database className="w-8 h-8 text-amber-500 mb-1" />
              <span className="font-bold text-xs text-slate-200">4. Google API Server</span>
              <span className="text-[10px] text-slate-500">googleapis.com/oauth2</span>
            </div>

            {/* Live Message lines linking actors depending on the step */}
            <AnimatePresence>
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 pointer-events-none flex items-center justify-center"
                >
                  <div className="bg-red-500 text-white font-mono text-[9px] px-2 py-1 rounded shadow animate-pulse border border-red-400">
                    ➜ API REDIRECT: Gửi Yêu Cầu Scope Profile
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 pointer-events-none flex items-center justify-center"
                >
                  <div className="bg-amber-500 text-[#000] font-bold text-[9px] px-2 py-1 rounded shadow animate-bounce">
                    CLICK: Approve ("Tôi cấp quyền profile")
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 pointer-events-none flex items-center justify-center"
                >
                  <div className="bg-blue-600 text-white font-mono text-[9px] px-2.5 py-1 rounded shadow-lg border border-blue-400">
                    REDIRECT TRỞ VỀ ➜ CODE = auth_code_XYZ
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 pointer-events-none flex items-center justify-center"
                >
                  <div className="bg-indigo-600 text-white font-mono text-[9px] p-2 rounded shadow-lg border border-indigo-400 text-center leading-normal">
                    POST EXCHANGE CODE ⟷ GET ACCESS_TOKEN<br />
                    <span className="text-amber-300 font-bold">Client Secret Verified!</span>
                  </div>
                </motion.div>
              )}

              {step === 5 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 pointer-events-none flex items-center justify-center"
                >
                  <div className="bg-emerald-600 text-white font-mono text-[9px] p-2 rounded shadow-lg border border-emerald-400 text-center leading-normal">
                    GET /userinfo {`{ AccessToken }`}<br />
                    <span className="font-bold text-white text-[10px] break-all">Google API Trả Về Profile!</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile showing Area when fully logged in */}
          {profile && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-3 bg-emerald-950/20 border border-emerald-500/20 rounded-lg flex items-center gap-3"
            >
              <img src={profile.picture} alt="Profile" className="w-10 h-10 rounded-full border-2 border-emerald-500 referrerPolicy='no-referrer'" referrerPolicy="no-referrer" />
              <div>
                <span className="text-[10px] text-emerald-400 block font-bold font-mono">ĐỒNG BỘ TÀI KHOẢN THÀNH CÔNG</span>
                <h6 className="text-xs font-bold font-display text-white">{profile.name}</h6>
                <p className="text-[10px] text-slate-400 font-mono">{profile.email}</p>
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
}
