import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Search, 
  Moon, 
  Sun, 
  Printer, 
  Copy, 
  Check, 
  ChevronRight, 
  Compass, 
  ShieldAlert, 
  Zap, 
  FileText, 
  ChevronDown
} from 'lucide-react';

import { CHEAT_SHEET_DATA } from './data';
import SessionPlayground from './components/SessionPlayground';
import HashPlayground from './components/HashPlayground';
import JwtPlayground from './components/JwtPlayground';
import OAuthPlayground from './components/OAuthPlayground';
import SsoPlayground from './components/SsoPlayground';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('session-cookie');
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedSectionId, setCopiedSectionId] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [codeLang, setCodeLang] = useState<'nodejs' | 'java'>('nodejs');

  // Load saved theme
  useEffect(() => {
    const saved = localStorage.getItem('theme') as 'dark' | 'light' | null;
    if (saved) {
      setTheme(saved);
      document.documentElement.setAttribute('data-theme', saved);
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  };

  // Generate full markdown document
  const handleCopyFullMarkdown = () => {
    let md = `# SỔ TAY BACKEND AUTHENTICATION TOÀN DIỆN CHO DEVELOPERS\n`;
    md += `> Thời gian xuất bản: ${new Date().toLocaleDateString('vi-VN')} | Được biên soạn tự động\n\n`;
    md += `Tài liệu tóm tắt lý thuyết, ẩn dụ rạp phim thực tế, rủi ro bảo mật và cẩm nang code mẫu (Cheat Sheet) cho cả NodeJS và Java (Spring Boot) cho các cơ chế Cookies, Password Hashing, JWT, OAuth 2.0 và SSO.\n\n`;
    md += `========================================================================\n\n`;

    CHEAT_SHEET_DATA.forEach((section) => {
      md += `## ${section.title}\n\n`;
      md += `### 💡 Ẩn dụ thực tế: ${section.analogy.story}\n\n`;
      md += `| Đối tượng ẩn dụ | Khái niệm kỹ thuật thực tế |\n`;
      md += `| :--- | :--- |\n`;
      section.analogy.elements.forEach((item) => {
        md += `| **${item.name}** | ${item.description} |\n`;
      });
      md += `\n\n### 📖 Khái niệm cốt lõi:\n`;
      section.keyConcepts.forEach((concept) => {
        md += `#### ➜ ${concept.term}\n* *Định nghĩa*: ${concept.definition}\n`;
        md += `* *Ưu điểm*:\n  - ${concept.pros.join('\n  - ')}\n`;
        md += `* *Nhược điểm*:\n  - ${concept.cons.join('\n  - ')}\n\n`;
      });
      md += `### 🔒 Rủi ro bảo mật & Biện pháp bảo vệ:\n`;
      md += `| Tấn công rủi ro | Giải pháp Khắc phục (Mitigation) |\n`;
      md += `| :--- | :--- |\n`;
      section.securityRisks.forEach((sr) => {
        md += `| **${sr.risk}** | ${sr.mitigation} |\n`;
      });
      md += `\n\n### [1] NODEJS IMPLEMENTATION\n${section.cheatSheetMd}\n\n`;
      md += `### [2] JAVA IMPLEMENTATION\n${section.cheatSheetJavaMd}\n\n`;
      md += `------------------------------------------------------------------------\n\n`;
    });

    navigator.clipboard.writeText(md);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2500);
  };

  const handleCopySectionMarkdown = (sectionId: string, mdContent: string) => {
    navigator.clipboard.writeText(mdContent);
    setCopiedSectionId(sectionId);
    setTimeout(() => setCopiedSectionId(null), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  // Filter sections by search query
  const filteredSections = CHEAT_SHEET_DATA.filter((section) => {
    const query = searchQuery.toLowerCase();
    const matchesTitle = section.title.toLowerCase().includes(query);
    const matchesAnalogy = section.analogy.story.toLowerCase().includes(query);
    const matchesConcepts = section.keyConcepts.some(
      (c) => c.term.toLowerCase().includes(query) || c.definition.toLowerCase().includes(query)
    );
    return matchesTitle || matchesAnalogy || matchesConcepts;
  });

  return (
    <div className="min-h-screen bg-[var(--bg-app)] text-[var(--text-main)] transition-colors duration-300 pb-16">
      
      {/* HEADER SECTION (Sticky & Glowing) */}
      <header className="sticky top-0 z-55 bg-[var(--bg-app)]/85 backdrop-blur-md border-b border-[var(--border-card)] px-4 sm:px-6 py-3.5 no-print">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Logo Title */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/30 text-cyan-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-mono tracking-widest bg-cyan-950 text-cyan-300 px-2 py-0.5 rounded border border-cyan-500/20">PREMIUM SHEET</span>
                <span className="text-[10px] uppercase font-mono tracking-widest bg-violet-950 text-violet-300 px-2 py-0.5 rounded border border-violet-500/20">PRINT READY v1.2</span>
              </div>
              <h1 className="text-xl font-display font-extrabold tracking-tight bg-gradient-to-r from-slate-100 via-cyan-200 to-indigo-200 bg-clip-text text-transparent">
                Sổ Tay Đăng Nhập & Bảo Mật Backend
              </h1>
            </div>
          </div>

          {/* Action Buttons & Navigation */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Search Bar */}
            <div className="relative">
              <input
                type="text"
                placeholder="Tìm khái niệm, rạp phim..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-56 px-3 py-1.5 pl-8 text-xs bg-slate-900/60 border border-[var(--border-card)] rounded-lg text-slate-100 focus:outline-none focus:border-cyan-500"
              />
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            </div>

            {/* Print/PDF */}
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 hover:text-white text-slate-200 text-xs rounded-lg border border-slate-700 transition"
              title="Xuất file PDF đẹp cực chuẩn"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>In PDF (Ctrl+P)</span>
            </button>

            {/* Copy Full MD */}
            <button
              onClick={handleCopyFullMarkdown}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:brightness-110 text-white text-xs rounded-lg font-semibold transition shadow shadow-cyan-950/40"
            >
              {copiedAll ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedAll ? 'Đã copy full sổ tay!' : 'Copy Sổ Tay Markdown'}</span>
            </button>

            {/* Light/Dark Toggle */}
            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 hover:text-white text-slate-300 border border-slate-700 transition"
              title="Chuyển chế độ sáng/tối"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

        </div>
      </header>

      {/* FLOATING SUCCESS TOAST */}
      <AnimatePresence>
        {copiedAll && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-60 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold text-xs px-4 py-3 rounded-lg shadow-xl shadow-slate-950/40 border border-emerald-500/20 flex items-center gap-2"
          >
            <Check className="w-4.5 h-4.5" />
            <span>Đã sao chép toàn bộ mã nguồn Markdown Sổ Tay của bạn! Giờ bạn có thể dán trực tiếp vào Notion hoặc Obsidian.</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CORE FRAMEWORK (Sidebar + Main panel) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT COLUMN: NAVIGATION SIDEBAR (Desktop) */}
          <aside className="lg:col-span-3 sticky top-24 no-print hidden lg:block space-y-4">
            <div className="bg-[var(--bg-card)] border border-[var(--border-card)] rounded-xl p-4 space-y-4">
              <div>
                <h3 className="font-display font-medium text-xs text-slate-400 uppercase tracking-widest mb-2">Bảng Mục Lục</h3>
                <p className="text-[11px] text-slate-500">Chuyển đổi nhanh giữa các chặng bảo mật của rạp chiếu phim để học qua simulator</p>
              </div>

              <nav className="space-y-1">
                {CHEAT_SHEET_DATA.map((section, idx) => {
                  const isActive = activeTab === section.id;
                  const colors = [
                    'hover:text-cyan-400 border-l-cyan-500', 
                    'hover:text-violet-400 border-l-violet-500', 
                    'hover:text-pink-400 border-l-pink-500', 
                    'hover:text-emerald-400 border-l-emerald-500', 
                    'hover:text-sky-400 border-l-sky-500'
                  ];
                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveTab(section.id)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left text-xs transition duration-200 border-l-2 ${
                        isActive 
                          ? 'bg-slate-800/60 font-semibold text-white ' + colors[idx % 5]
                          : 'text-slate-400 hover:bg-slate-900/40 ' + colors[idx % 5] + ' border-l-transparent'
                      }`}
                    >
                      <span className="truncate">{section.shortTitle}</span>
                      <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isActive ? 'translate-x-1' : 'opacity-40'}`} />
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Quick Tips panel */}
            <div className="bg-slate-900/30 border border-[var(--border-card)] rounded-xl p-4">
              <span className="text-[10px] text-cyan-400 font-mono flex items-center gap-1 uppercase font-bold mb-1.5">
                <Zap className="w-3.5 h-3.5" /> Mẹo In Ấn PDF Đẹp Nhất:
              </span>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Nhấn <strong>Ctrl + P</strong>. Tại cửa sổ cài đặt in, hãy chọn <strong>In màu</strong>, bật tuỳ chọn <strong>"Background graphics" (Đồ họa nền)</strong> và tắt <strong>Headers and Footers</strong> để nhận trang in có màu sắc và văn bản sắc nét tinh xảo nhất.
              </p>
            </div>
          </aside>

          {/* MOBILE NAVIGATION ACCORDION / TABS */}
          <div className="no-print lg:hidden relative">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-full flex items-center justify-between p-3.5 bg-[#141b27]/80 rounded-lg border border-[var(--border-card)] text-xs font-semibold text-white"
            >
              <span className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-cyan-400" />
                <span>Xem Chặng: {CHEAT_SHEET_DATA.find(s => s.id === activeTab)?.shortTitle}</span>
              </span>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>

            {isMobileMenuOpen && (
              <div className="absolute top-12 left-0 right-0 z-50 bg-[#141b27] border border-[var(--border-card)] rounded-lg mt-1 p-2 shadow-lg space-y-1">
                {CHEAT_SHEET_DATA.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => {
                      setActiveTab(section.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full text-left p-2.5 rounded text-xs transition ${
                      activeTab === section.id 
                        ? 'bg-cyan-950 text-cyan-200 font-semibold' 
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {section.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: MAIN CONTENT CHAPTERS */}
          <main className="lg:col-span-9 space-y-8 print-full-width">
            
            {/* NO MATCH FROM SEARCH FILTER */}
            {filteredSections.length === 0 && (
              <div className="text-center py-16 bg-[var(--bg-card)] rounded-xl border border-[var(--border-card)]">
                <p className="text-sm text-slate-400 italic">Không tìm thấy khái niệm hay chặng nào khớp với từ khoá "{searchQuery}". Hùng vĩ, hãy thử từ khoá khác!</p>
              </div>
            )}

            {/* RENDER ACTIVE SECTION (Interactive Web-view mode) */}
            {filteredSections.map((section, sectionIdx) => {
              // In standard view, only render selected tab. For Print, we show ALL!
              const isSelected = activeTab === section.id;
              
              return (
                <div 
                  key={section.id} 
                  id={section.id}
                  className={`transition duration-300 ${
                    isSelected ? 'block' : 'hidden md:hidden lg:hidden'
                  } print-expand print-page-break`}
                >
                  
                  {/* Master Card Frame container */}
                  <div className="bg-[var(--bg-card)] border border-[var(--border-card)] rounded-xl overflow-hidden shadow-xl print-card-border">
                    
                    {/* Chapter Header Badge */}
                    <div className="p-4 sm:p-5 border-b border-[var(--border-card)] bg-slate-900/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-400 bg-cyan-950/70 border border-cyan-500/20 px-2 py-0.5 rounded-full uppercase">CHẬNG 0{sectionIdx + 1}</span>
                          <span className="text-slate-400">| Sổ tay học nhanh</span>
                        </div>
                        <h2 className="text-lg sm:text-xl font-display font-bold text-white mt-1">
                          {section.title}
                        </h2>
                      </div>
                      
                      {/* Copy Specific Section MD */}
                      <button
                        onClick={() => handleCopySectionMarkdown(section.id, codeLang === 'nodejs' ? section.cheatSheetMd : section.cheatSheetJavaMd)}
                        className="no-print self-start sm:self-center flex items-center gap-1 px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 hover:text-white border border-slate-700 text-slate-300 text-xs rounded transition"
                        title="Sao chép nội dung Cheat Sheet"
                      >
                        {copiedSectionId === section.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedSectionId === section.id ? 'Đã sao chép!' : 'Chỉ copy chặng này'}</span>
                      </button>
                    </div>

                    <div className="p-4 sm:p-6 space-y-6">
                      
                      {/* Sub-section 1: REAL WORLD ANALOGY CARD */}
                      <div className="p-4 bg-gradient-to-br from-indigo-950/20 to-slate-950/40 border border-[var(--border-card)] rounded-lg">
                        <h3 className="text-xs font-bold text-indigo-400 tracking-wider flex items-center gap-1.5 uppercase font-display mb-2.5">
                          <Compass className="w-4 h-4 text-indigo-400" />
                          🏡 Ẩn dụ thực tế: Rạp Chiếu Phim & Du lịch
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic border-l-2 border-indigo-500/30 pl-3">
                          "{section.analogy.story}"
                        </p>

                        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-slate-800/40">
                          {section.analogy.elements.map((item, idx) => (
                            <div key={idx} className="bg-black/20 p-2 border border-slate-900 rounded flex gap-2 items-start text-xs text-slate-400 font-sans">
                              <span className="px-1.5 py-0.5 bg-indigo-950/80 text-indigo-300 font-mono text-[9px] rounded font-bold uppercase mt-0.5">{item.name}</span>
                              <span className="leading-normal">{item.description}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Sub-section 2: KEY TECH CONCEPTS */}
                      <div className="space-y-4">
                        <h3 className="text-xs font-bold text-cyan-400 tracking-wider uppercase font-display">
                          📖 Các khái niệm cốt lõi:
                        </h3>

                        {section.keyConcepts.map((concept, cIdx) => (
                          <div key={cIdx} className="border border-slate-800/60 rounded-lg p-4 bg-slate-950/20">
                            <h4 className="font-display font-semibold text-sm text-slate-100 flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                              {concept.term}
                            </h4>
                            <p className="text-xs text-slate-400 mt-1 leading-relaxed pl-4 border-l border-slate-800">
                              {concept.definition}
                            </p>

                            <div className="mt-3.5 grid grid-cols-1 md:grid-cols-2 gap-4">
                              
                              {/* Pros box */}
                              <div className="p-3 bg-emerald-950/5 border border-emerald-500/10 rounded">
                                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest font-mono">Ưu điểm:</span>
                                <ul className="mt-1.5 list-disc pl-4 space-y-1.5 text-slate-300 text-xs">
                                  {concept.pros.map((p, pIdx) => (
                                    <li key={pIdx}>{p}</li>
                                  ))}
                                </ul>
                              </div>

                              {/* Cons box */}
                              <div className="p-3 bg-red-950/5 border border-red-500/10 rounded">
                                <span className="text-[10px] font-bold text-red-400 uppercase tracking-widest font-mono">Chết điểm / Nhược điểm:</span>
                                <ul className="mt-1.5 list-disc pl-4 space-y-1.5 text-slate-300 text-xs">
                                  {concept.cons.map((c, cIdx) => (
                                    <li key={cIdx}>{c}</li>
                                  ))}
                                </ul>
                              </div>

                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Sub-section 3: INTERACTIVE SIMULATOR (Hidden on print) */}
                      <div className="no-print py-4 border-t border-[var(--border-card)]">
                        <h3 className="text-xs font-bold text-violet-400 tracking-wider uppercase font-display mb-3">
                          🎮 Sandbox Thử Nghiệm Tương Tác Trực Tiếp:
                        </h3>
                        {section.id === 'session-cookie' && <SessionPlayground />}
                        {section.id === 'password-hashing' && <HashPlayground />}
                        {section.id === 'jwt' && <JwtPlayground />}
                        {section.id === 'oauth2' && <OAuthPlayground />}
                        {section.id === 'sso' && <SsoPlayground />}
                      </div>

                      {/* Sub-section 4: SECURITY AUDIT CHECKLIST */}
                      <div className="border border-red-500/15 rounded-lg p-4 bg-red-955 bg-red-950/5">
                        <h4 className="text-xs font-bold text-red-400 tracking-wider uppercase font-display mb-3 flex items-center gap-1.5">
                          <ShieldAlert className="w-4 h-4" />
                          🔒 Bảo mật thực tế: Các mối đe dọa & Biện pháp chống đỡ
                        </h4>
                        
                        <div className="divide-y divide-slate-800/50">
                          {section.securityRisks.map((risk, rIdx) => (
                            <div key={rIdx} className="py-2.5 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-2 text-xs">
                              <div className="md:col-span-4 font-semibold text-red-300 flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                                {risk.risk}
                              </div>
                              <div className="md:col-span-8 text-slate-400">
                                <strong className="text-slate-300">Khắc phục:</strong> {risk.mitigation}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Sub-section 5: DEVELOPER CHEAT SHEET MD (Code view) */}
                      <div className="border border-slate-800 rounded-lg overflow-hidden">
                        <div className="px-4 py-2 bg-slate-900 text-slate-400 text-xs font-mono flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 no-print">
                          <span className="flex items-center gap-1 font-sans text-xs">
                            <FileText className="w-3.5 h-3.5 text-cyan-400" />
                            <span className="font-semibold text-slate-200">Cẩm nang Code mẫu (Cheat Sheet)</span>
                          </span>
                          
                          {/* Choose Language Selector Tabs */}
                          <div className="flex bg-slate-950 rounded-lg p-0.5 border border-slate-800 font-sans self-start sm:self-auto">
                            <button
                              onClick={() => setCodeLang('nodejs')}
                              className={`px-3 py-1 text-[11px] rounded-md font-medium transition ${
                                codeLang === 'nodejs'
                                  ? 'bg-slate-800 text-white font-semibold'
                                  : 'text-slate-400 hover:text-white'
                              }`}
                            >
                              NodeJS (Express)
                            </button>
                            <button
                              onClick={() => setCodeLang('java')}
                              className={`px-3 py-1 text-[11px] rounded-md font-medium transition ${
                                codeLang === 'java'
                                  ? 'bg-slate-800 text-white font-semibold'
                                  : 'text-slate-400 hover:text-white'
                              }`}
                            >
                              Java (Spring Boot)
                            </button>
                          </div>
                        </div>

                        {/* Title inside print view since buttons are hidden when printing */}
                        <div className="hidden print:block px-4 py-2 bg-slate-900 border-b border-slate-800 text-xs font-semibold text-white">
                          Cẩm nang Code mẫu - {codeLang === 'nodejs' ? 'NodeJS (Express)' : 'Java (Spring Boot)'}
                        </div>

                        <div className="p-4 bg-slate-950/60 font-mono text-[11px] overflow-x-auto whitespace-pre-wrap select-text leading-relaxed text-slate-300 select-all">
                          {codeLang === 'nodejs' ? section.cheatSheetMd : section.cheatSheetJavaMd}
                        </div>
                      </div>

                    </div>
                  </div>

                </div>
              );
            })}

          </main>

        </div>
      </div>

    </div>
  );
}
