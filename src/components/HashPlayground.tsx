import { useState, useEffect } from 'react';
import { Shield, Key, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';

export default function HashPlayground() {
  const [password, setPassword] = useState('123456');
  const [useSalt, setUseSalt] = useState(true);
  const [salt, setSalt] = useState('x9_8F2m');
  const [pepper, setPepper] = useState('PEPPER_SECRET_KEY');
  const [finalHash, setFinalHash] = useState('');
  const [plainHash, setPlainHash] = useState('');

  // Built-in standard Crypto API to generate real SHA-256
  const getSHA256 = async (str: string): Promise<string> => {
    try {
      const msgBuffer = new TextEncoder().encode(str);
      const hashBuffer = await window.crypto.subtle.digest('SHA-256', msgBuffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    } catch (e) {
      // Fallback simple hash string in case subtle crypto is blocked (e.g. iframe secure context blocks)
      let hash = 0;
      for (let i = 0; i < str.length; i++) {
        hash = (hash << 5) - hash + str.charCodeAt(i);
        hash |= 0;
      }
      return 'fb_' + Math.abs(hash).toString(16).padStart(8, '0') + 'c90ef43a758fd4a10e82c57e' + (str.length * 9).toString(16);
    }
  };

  const generateRandomSalt = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#';
    let result = '';
    for (let i = 0; i < 8; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setSalt(result);
  };

  useEffect(() => {
    const computeHashes = async () => {
      // Calculate plain hash (no salt/pepper)
      const pHash = await getSHA256(password);
      setPlainHash(pHash);

      // Calculate seasoned hash (password + salt + pepper)
      const inputStr = password + (useSalt ? salt : '') + pepper;
      const sHash = await getSHA256(inputStr);
      setFinalHash(sHash);
    };
    computeHashes();
  }, [password, salt, pepper, useSalt]);

  return (
    <div className="bg-[#0f172a] rounded-xl p-5 border border-violet-500/20 shadow-lg shadow-violet-900/10 no-print">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div>
          <h4 className="font-display font-semibold text-lg text-violet-400">
            Trình Giả Lập: Password Hashing, Salt & Pepper
          </h4>
          <p className="text-xs text-slate-400">Tại sao dẫu đặt mật khẩu giống nhau nhưng hash lưu db lại khác biệt hoàn toàn?</p>
        </div>
        <div className="flex items-center gap-1 text-[11px] bg-violet-950/40 text-violet-300 border border-violet-500/20 px-2 py-1 rounded">
          <Shield className="w-3.5 h-3.5" /> Mức độ bảo vệ: Tối đa
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Hashing controls */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
              <Key className="w-3.5 h-3.5 text-violet-400" />
              1. Nhập Mật Khẩu (Plain Password)
            </label>
            <input
              type="text"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-900 border border-slate-700 rounded text-slate-100 focus:outline-none focus:border-violet-500 font-mono"
              placeholder="Nhập password thử nghiệm..."
            />
          </div>

          <div className="bg-slate-900/40 border border-slate-800 p-3.5 rounded-lg space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                2. Salt (Muối Gia Vị)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="enableSalt"
                  checked={useSalt}
                  onChange={(e) => setUseSalt(e.target.checked)}
                  className="rounded border-slate-700 bg-slate-900 text-violet-500 focus:ring-violet-500 h-3.5 w-3.5"
                />
                <label htmlFor="enableSalt" className="text-[10px] text-slate-400 cursor-pointer select-none">Bật Salt</label>
              </div>
            </div>

            {useSalt && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={salt}
                  onChange={(e) => setSalt(e.target.value)}
                  className="flex-grow px-2.5 py-1.5 text-xs bg-slate-950 border border-slate-800 rounded font-mono text-slate-200"
                  placeholder="Xác định muối..."
                />
                <button
                  type="button"
                  onClick={generateRandomSalt}
                  className="px-2.5 bg-violet-600 hover:bg-violet-500 text-white rounded text-xs transition flex items-center justify-center gap-1"
                  title="Randomize Salt"
                >
                  <RefreshCw className="w-3 h-3" />
                  Ngẫu Nhiên
                </button>
              </div>
            )}
            <p className="text-[10px] text-slate-500">Salt được lưu công khai dưới dạng cột trong DB cùng bản ghi User.</p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-red-400" />
              3. Pepper (Hạt Tiêu Bảo Mật - Biến Môi Trường Server)
            </label>
            <input
              type="text"
              value={pepper}
              onChange={(e) => setPepper(e.target.value)}
              className="w-full px-3 py-1.5 text-xs bg-slate-900 border border-slate-800 rounded text-amber-200 font-mono"
            />
            <p className="text-[10px] text-slate-500 mt-1">Pepper được giấu trong Environment Variables của Server, không lưu trong Database.</p>
          </div>
        </div>

        {/* Cryptographic Hash Outputs */}
        <div className="flex flex-col justify-between space-y-4">
          <div className="bg-[#1e293b]/30 p-4 border border-slate-800 rounded-lg space-y-3">
            <h5 className="text-xs font-bold text-slate-300 uppercase tracking-widest border-b border-slate-800 pb-1.5">Kết quả Mã hoá</h5>
            
            <div className="space-y-2">
              <div>
                <span className="text-[10px] font-mono text-slate-400 block">A. Chỉ Mã Hoá Thường (Plain SHA-256):</span>
                <div className="bg-slate-950 p-2 rounded border border-slate-800 font-mono text-[11px] text-red-300 break-all select-all">
                  {plainHash}
                </div>
                <span className="text-[9px] text-red-400/80 block mt-0.5">⚠️ Rủi ro: Rất dễ bị tấn công Rainbow Table! Kẻ trộm chỉ cần so khớp từ bảng băm sẵn.</span>
              </div>

              <div className="pt-2 border-t border-slate-800">
                <span className="text-[10px] font-mono text-slate-400 block">B. Công thức Salt + Pepper kết hợp:</span>
                <div className="p-1.5 bg-slate-900 border border-slate-800 rounded font-mono text-[10px] text-cyan-300 italic mb-1.5 flex flex-wrap gap-1 items-center">
                  <span className="text-violet-300">"{password}"</span>
                  <span className="text-slate-400">+</span>
                  <span className="text-amber-400">"{useSalt ? salt : ''}"</span>
                  <span className="text-slate-400">+</span>
                  <span className="text-red-300">"{pepper}"</span>
                </div>
                <div className="bg-slate-950 p-2 rounded border border-violet-500/30 font-mono text-[11px] text-emerald-400 break-all select-all">
                  {finalHash}
                </div>
                <span className="text-[9px] text-emerald-400/80 block mt-0.5">✅ Tuyệt vời: Cho dù Database bị hở, Hacker cũng không cách nào giải băm bằng Rainbow Table vì muối băm rải rác và không biết Pepper bí mật!</span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-violet-950/10 border border-violet-500/10 rounded-lg flex gap-2.5 items-start">
            <AlertCircle className="w-5 h-5 text-violet-400 flex-shrink-0" />
            <div className="text-xs text-violet-300">
              <span className="font-bold block mb-0.5">Bảo mật rạp phim răn đe:</span>
              Mỗi tài khoản lưu trong DB sẽ có một cột <code>salt</code> khác nhau. Do đó, hai khách hàng cùng đặt mật khẩu là <code>123456</code> thì chuỗi băm lưu trữ ở DB hoàn toàn khác biệt.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
