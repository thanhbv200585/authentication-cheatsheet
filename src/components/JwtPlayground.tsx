import { useState, useEffect } from 'react';
import { FileCode, CheckCircle, AlertTriangle } from 'lucide-react';

export default function JwtPlayground() {
  const [sub, setSub] = useState('usr_9k3F8s1');
  const [name, setName] = useState('Nguyen Van A');
  const [role, setRole] = useState('VIP_CUSTOMER');
  const [secret, setSecret] = useState('SUPER_SECRET_KEY_FOR_JWT_123');
  const [expMinutes, setExpMinutes] = useState(60);

  const [encodedHeader, setEncodedHeader] = useState('');
  const [encodedPayload, setEncodedPayload] = useState('');
  const [encodedSignature, setEncodedSignature] = useState('');

  const header = {
    alg: 'HS256',
    typ: 'JWT',
  };

  const expTime = Math.floor(Date.now() / 1000) + expMinutes * 60;

  const payload = {
    sub: sub,
    name: name,
    role: role,
    exp: expTime,
    iss: 'vinpearl-auth-server',
  };

  const base64UrlEncode = (str: string): string => {
    try {
      const b64 = btoa(unescape(encodeURIComponent(str)));
      return b64.replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
    } catch (e) {
      return '';
    }
  };

  useEffect(() => {
    const headB64 = base64UrlEncode(JSON.stringify(header));
    const payB64 = base64UrlEncode(JSON.stringify(payload));
    setEncodedHeader(headB64);
    setEncodedPayload(payB64);

    // Generate real-looking signature based on HMAC-SHA256 simulation in JS
    const tokenPart = `${headB64}.${payB64}`;
    let hash = 0;
    const mix = tokenPart + secret;
    for (let i = 0; i < mix.length; i++) {
      hash = (hash << 5) - hash + mix.charCodeAt(i);
      hash |= 0;
    }
    // Generate a beautiful 43 character Base64Url-like signature
    let mockSig = Math.abs(hash).toString(36).repeat(5);
    mockSig = btoa(mockSig).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_').substring(0, 43);
    setEncodedSignature(mockSig);
  }, [sub, name, role, secret, expMinutes]);

  return (
    <div className="bg-[#0f172a] rounded-xl p-5 border border-pink-500/20 shadow-lg shadow-pink-900/10 no-print">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div>
          <h4 className="font-display font-semibold text-lg text-pink-400">
            Trình Giả Lập: JWT Debugger & Signer (JSON Web Token)
          </h4>
          <p className="text-xs text-slate-400">Không lưu trạng thái ở Server (Stateless) - Toàn bộ thông tin mang đi trong Token</p>
        </div>
        <div className="flex items-center gap-1 text-[11px] bg-pink-950/40 text-pink-300 border border-pink-500/20 px-2 py-1 rounded">
          <FileCode className="w-3.5 h-3.5" /> Chuẩn mã hóa HS256
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Left column: Decoded Editing Panel */}
        <div className="md:col-span-7 flex flex-col gap-4">
          
          {/* Header Editor (Cyan) */}
          <div className="bg-[#080d1a] border border-cyan-500/30 rounded-lg p-3.5 relative overflow-hidden">
            <span className="absolute top-0 right-0 px-2 py-0.5 bg-cyan-950 text-cyan-400 font-mono text-[9px] uppercase border-l border-b border-cyan-500/30">Header (Phần Đầu)</span>
            <span className="text-[11px] font-semibold text-cyan-300 block mb-2 font-mono">HEADER: ALGORITHM & TOKEN TYPE</span>
            <pre className="text-cyan-400 bg-cyan-950/20 text-xs border border-cyan-500/10 font-mono p-2 rounded">
              {JSON.stringify(header, null, 2)}
            </pre>
          </div>

          {/* Payload Editor (Orange/Amber) */}
          <div className="bg-[#080d1a] border border-amber-500/30 rounded-lg p-3.5 relative overflow-hidden">
            <span className="absolute top-0 right-0 px-2 py-0.5 bg-amber-950 text-amber-400 font-mono text-[9px] uppercase border-l border-b border-amber-500/30">Payload (Dữ liệu)</span>
            <span className="text-[11px] font-semibold text-amber-300 block mb-2 font-mono">PAYLOAD: DATA / CLAIMS (CHỈNH SỬA ĐƯỢC)</span>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-2.5">
              <div>
                <label className="text-[10px] text-slate-400 block mb-1">User ID (sub):</label>
                <input
                  type="text"
                  value={sub}
                  onChange={(e) => setSub(e.target.value)}
                  className="w-full px-2 py-1 bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded font-mono focus:border-amber-500"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-400 block mb-1">Họ Tên (name):</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-2 py-1 bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded font-mono focus:border-amber-500"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-400 block mb-1">Vai Trò (role):</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-2 py-1 bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded font-mono focus:border-amber-500"
                >
                  <option value="VIP_CUSTOMER">VIP_CUSTOMER</option>
                  <option value="REGULAR_CUSTOMER">REGULAR_CUSTOMER</option>
                  <option value="TICKET_MANAGER">TICKET_MANAGER</option>
                  <option value="ADMINISTRATOR">ADMINISTRATOR</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] text-slate-400 block mb-1">Hết Hạn Sau (exp):</label>
                <select
                  value={expMinutes}
                  onChange={(e) => setExpMinutes(Number(e.target.value))}
                  className="w-full px-2 py-1 bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded font-mono focus:border-amber-500"
                >
                  <option value={1}>1 phút (Thử nghiệm nhanh)</option>
                  <option value={60}>60 phút (Tiêu chuẩn)</option>
                  <option value={1440}>24 giờ (Dài hạn)</option>
                </select>
              </div>
            </div>

            <pre className="text-amber-400 bg-amber-950/20 text-xs border border-amber-500/10 font-mono p-2 rounded">
              {JSON.stringify({ ...payload, exp: `[Epoch Timestamp: ${payload.exp} - Hết hạn lúc: ${new Date(expTime * 1000).toLocaleTimeString()}]` }, null, 2)}
            </pre>
          </div>

          {/* Signature/Secret Section (Pink/Violet) */}
          <div className="bg-[#080d1a] border border-pink-500/30 rounded-lg p-3.5 relative overflow-hidden">
            <span className="absolute top-0 right-0 px-2 py-0.5 bg-pink-950 text-pink-400 font-mono text-[9px] uppercase border-l border-b border-pink-500/30 font-bold">Chữ Ký (Verify Signature)</span>
            <span className="text-[11px] font-semibold text-pink-300 block mb-1 font-mono">HMACSHA256 SIGNATURE CREATOR</span>
            
            <div className="space-y-2 mt-1.5">
              <div className="text-[10px] text-slate-400">Nhập Server Secret Key (Chìa khoá bí mật giấu ở Server phân phối):</div>
              <input
                type="text"
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
                className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 text-pink-300 text-xs rounded font-mono focus:border-pink-500"
                placeholder="Nhập secret key..."
              />
              <pre className="p-1.5 bg-slate-950 rounded text-[9.5px] text-slate-500 font-mono border border-slate-900 leading-normal">
                HMACSHA256(<br />
                &nbsp;&nbsp;base64UrlEncode(header) + "." +<br />
                &nbsp;&nbsp;base64UrlEncode(payload),<br />
                &nbsp;&nbsp;<span className="text-pink-300">"{secret}"</span><br />
                )
              </pre>
            </div>
          </div>

        </div>

        {/* Right column: Encoded Token Area */}
        <div className="md:col-span-5 flex flex-col justify-between">
          <div className="bg-[#080d1a] border border-slate-800 rounded-lg p-4 flex-grow flex flex-col justify-between">
            <div>
              <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-800 pb-2 mb-3">
                Token Đã Mã Hoá (JWT Token)
              </h5>
              
              <div className="bg-slate-950 p-3 rounded border border-slate-900 font-mono text-xs break-all leading-relaxed select-all">
                <span className="text-cyan-400 font-bold">{encodedHeader}</span>
                <span className="text-slate-500 font-bold">.</span>
                <span className="text-amber-400 font-bold">{encodedPayload}</span>
                <span className="text-slate-500 font-bold">.</span>
                <span className="text-pink-400 font-bold">{encodedSignature}</span>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              <div className="bg-cyan-950/15 border border-cyan-500/10 p-2 rounded text-[10px] text-cyan-300 flex items-start gap-2">
                <CheckCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Header:</strong> Chứa thông tin giải thuật băm. Bất kỳ ai cũng có thể đọc bằng Base64 Decode.
                </span>
              </div>

              <div className="bg-amber-950/15 border border-amber-500/10 p-2 rounded text-[10px] text-amber-300 flex items-start gap-2">
                <CheckCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Payload:</strong> Chứa data người dùng (Claims). Bất kỳ ai cũng giải mã được, do đó <strong>KHÔNG</strong> được chứa pass hoặc tài khoản nhạy cảm ở đây!
                </span>
              </div>

              <div className="bg-pink-950/15 border border-pink-500/10 p-2 rounded text-[10px] text-pink-300 flex items-start gap-2">
                <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Chữ ký:</strong> Được ký bằng secret key. Nếu user cố sửa Payload (ví dụ: sửa Role thành ADMIN), chữ ký tạo ra sẽ lập tức thay đổi hoàn toàn, làm Token vô hiệu lực khi gửi về Server!
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
