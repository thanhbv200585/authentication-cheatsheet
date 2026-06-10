import { TopicSection } from './types';

export const CHEAT_SHEET_DATA: TopicSection[] = [
  {
    id: 'session-cookie',
    title: 'Chặng 1: Session & Cookie Authentication',
    shortTitle: 'Session & Cookie',
    analogy: {
      story: 'Giống như bạn đi rạp chiếu phim truyền thống và làm THẺ THÀNH VIÊN CỨNG bằng bìa giấy. Mỗi lần bạn muốn mua bắp nước hay soát vé vào phòng chiếu, bạn phải trình thẻ cứng này ra. Nhân viên sẽ mang thẻ đi, so khớp mã số thẻ trên máy tính trung tâm của rạp xem có đúng tên bạn và thẻ còn hạn sử dụng hay không.',
      elements: [
        { name: 'Thẻ cứng rạp phim', description: 'Session ID chứa mã số ngẫu nhiên.' },
        { name: 'Số ghi trong Sổ cái rạp', description: 'Session lưu trữ trong bộ nhớ RAM hoặc Redis phía Server.' },
        { name: 'Ví của khách hàng', description: 'Bộ nhớ Cookie trong trình duyệt của bạn.' },
        { name: 'Hành động nhân viên thu ngân trả vé kèm thẻ', description: 'HTTP Response chứa header Set-Cookie.' }
      ]
    },
    keyConcepts: [
      {
        term: 'Session (Phiên làm việc)',
        definition: 'Trạng thái đăng nhập của người dùng được lưu trữ trực tiếp phía Máy chủ (RAM hoặc cơ sở dữ liệu Redis). Server sẽ cấp lại cho Client một định danh ngẫu nhiên gọi là Session ID.',
        pros: [
          'Dễ dàng thu hồi (Revoke) quyền truy cập ngay lập tức bằng cách xóa Session khỏi RAM/Redis.',
          'Dữ liệu payload lưu trữ an toàn tuyệt đối trên Server, trình duyệt chỉ giữ chuỗi Session ID trống rỗng.',
          'Kiểm soát thời gian hết hạn cực tốt.'
        ],
        cons: [
          'Khó mở rộng (Scalability): Khi có hàng triệu người dùng online đồng thời, Server sẽ tốn rất nhiều RAM/Redis.',
          'Khó chạy Multi-server (Load Balancer): Phải dùng Redis tập trung để đồng bộ bộ nhớ, nếu không server này sẽ không biết session của server kia.',
          'Dễ bị tấn công CSRF (Cross-Site Request Forgery) do cơ chế tự động gửi cookie của trình duyệt.'
        ]
      }
    ],
    securityRisks: [
      { risk: 'CSRF (Tấn công giả mạo yêu cầu chéo trang)', mitigation: 'Sử dụng Cookie SameSite=Lax hoặc Strict. Sử dụng mã thông báo CSRF Token trong các form POST/PUT.' },
      { risk: 'XSS (Đọc cắp Session ID qua JavaScript)', mitigation: 'Luôn đánh dấu cờ HttpOnly cho Cookie chứa Session ID để JavaScript Client không thể thao túng.' },
      { risk: 'Session Hijacking (Bị bắt gói tin lấy Session)', mitigation: 'Luôn kèm cờ Secure trên Cookie để chỉ truyền tải qua giao thức mã hoá HTTPS.' }
    ],
    cheatSheetMd: `### 🚀 SESSION & COOKIE QUICK SHEET

#### 1. Luồng hoạt động tiêu chuẩn:
1. Client **POST /login** gửi Username/Password.
2. Server kiểm tra DB thành công ➜ Tạo bản ghi **Session** trong RAM/Redis ➜ Trả về **Header**: \`Set-Cookie: connect.sid=RANDOM_ID; HttpOnly; Secure; SameSite=Lax\`.
3. Trình duyệt tự nhận diện, tự lưu vào tab Cookies.
4. Lần tiếp theo Client gửi bất kỳ API request nào, trình duyệt **TỰ ĐỘNG** đính kèm Header: \`Cookie: connect.sid=RANDOM_ID\`.
5. Server nhận Cookie ➜ Tra cứu trong RAM/Redis ➜ Cho phép truy cập dữ liệu.

#### 2. Cấu hình Express Sessions mẫu (NodeJS):
\`\`\`javascript
const session = require('express-session');
const RedisStore = require('connect-redis').default;
const { createClient } = require('redis');

// Cấu hình Redis tập trung phòng load balancer
let redisClient = createClient({ url: 'redis://localhost:6379' });
redisClient.connect().catch(console.error);

app.use(session({
  store: new RedisStore({ client: redisClient }),
  secret: process.env.SESSION_SECRET_KEY, // Key mã hóa session
  name: 'cinema_sid', // Đổi tên cookie mặc định chặn hacker dò quét khoa học
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,  // Chặn XSS đánh cắp cookie lấy quyền đăng nhập
    secure: true,    // Chỉ truyền qua HTTPS mã hóa
    sameSite: 'lax', // Ngăn chặn tấn công CSRF phổ thông
    maxAge: 1000 * 60 * 60 * 24 // Thời hạn cookie 1 ngày
  }
}));
\`\`\``,
    cheatSheetJavaMd: `### ☕ JAVA SESSION & COOKIE QUICK SHEET

#### 1. Luồng hoạt động tiêu chuẩn (Java Servlet & Spring Boot):
1. Client gửi **POST /api/login** kèm Body/Form chứa Username/Password.
2. Spring Boot kiểm tra thành công ➜ Gọi \`request.getSession()\` tự động sinh Session mới ➜ Ghi trạng thái người dùng vào Session.
3. Server trả về Response chứa Header \`Set-Cookie: JSESSIONID=RANDOM_ID; HttpOnly; Secure\`.
4. Trình duyệt tự nhận và lưu trữ Cookie này cho các request tiếp theo.

#### 2. Triển khai Spring Boot Servlet Session mẫu (Java):
\`\`\`java
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class SessionAuthController {

    @PostMapping("/login")
    public String login(@RequestParam String username, HttpServletRequest request) {
        // 1. Tạo mới session hoặc sử dụng lại session sẵn có
        HttpSession session = request.getSession(true);
        
        // 2. Lưu trữ thông tin người dùng vào Session lưu trên RAM Server
        session.setAttribute("USER_SESSION", username);
        
        return "Đăng nhập thành công! JSESSIONID đã được sinh và gửi về qua Cookie.";
    }

    @GetMapping("/profile")
    public String getProfile(HttpSession session) {
        // 3. Đọc dữ liệu ra từ Session bằng Session ID trình duyệt đính kèm tự động
        String username = (String) session.getAttribute("USER_SESSION");
        if (username == null) {
            return "Lỗi: Bạn chưa đăng nhập hoặc Session đã hết hạn!";
        }
        return "Xin chào: " + username + " (Truy cập được bảo mật bằng Session Cookie)";
    }

    @PostMapping("/logout")
    public String logout(HttpSession session) {
        // 4. Giải phóng Session (Invalidate) ngay lập tức
        session.invalidate();
        return "Đăng xuất thành công! Session đã bị vô hiệu hóa trên máy chủ.";
    }
}
\`\`\`

#### 3. Cấu hình Spring Session lưu trữ tập trung qua Redis:
Để dễ mở rộng ngang (Horizontal Scaling), thêm dependency \`spring-session-data-redis\` và cấu hình đơn giản trong \`application.properties\`:
\`\`\`properties
# Định hướng lưu trữ Spring Session tập trung thay vì RAM cục bộ
spring.session.store-type=redis
spring.data.redis.host=localhost
spring.data.redis.port=6379

# Cấu hình bảo mật Cookie cookie tên JSESSIONID
server.servlet.session.cookie.name=CINEMA_JSID
server.servlet.session.cookie.http-only=true
server.servlet.session.cookie.secure=true
server.servlet.session.cookie.same-site=lax
\`\`\``
  },
  {
    id: 'password-hashing',
    title: 'Chặng 2: Password Hashing, Salt & Pepper',
    shortTitle: 'Password Hashing',
    analogy: {
      story: 'Giống như việc bạn vào khu biệt viện của rạp phim và làm thủ tục bảo mật bằng một CHIẾC MÁY NGHIỀN nguyên liệu bí mật. Bạn bỏ mật khẩu của bạn vào máy nghiền, máy băm vụn nó thành bụi cám vàng nhạt rồi mới đổ vào sổ lưu trữ. Nhưng vì sợ hacker giả dạng lấy khuôn đúc từ bụi cám, rạp phim tự động rải thêm một nhúm MUỐI (Salt) sinh ngẫu nhiên cho mỗi người, và rắc thêm ít TIÊU BỘT (Pepper) bí mật giấu ở vương quốc của rạp. Dẫu mật khẩu giống hệt nhau, bát bụi cám băm thu được cũng khác hẳn nhau.',
      elements: [
        { name: 'Mật khẩu trần (Plaintext)', description: 'Mật khẩu gốc nguy hiểm dễ lộ diện.' },
        { name: 'Salt (Muối)', description: 'Chuỗi ngẫu nhiên lưu cùng Database chống đòn băm sẵn từ bảng Rainbow Tables.' },
        { name: 'Pepper (Tiêu)', description: 'Chuỗi cố định giấu mật trong biến môi trường (.env), bảo vệ dữ liệu dẫu cơ sở dữ liệu có bị đánh cắp rò rỉ.' },
        { name: 'Mã hoá 1 chiều', description: 'Không thể giải mật mã ngược lại từ chuỗi băm ra mật khẩu gốc.' }
      ]
    },
    keyConcepts: [
      {
        term: 'Hashing (Băm một chiều)',
        definition: 'Thuật toán biến đổi toán học biến một chuỗi đầu vào bất kỳ thành một chuỗi đại diện có độ dài cố định. Không có cách nào khôi phục chuỗi gốc từ chuỗi băm (One-way). Ví dụ thuật toán: SHA-256, Bcrypt, Argon2id.',
        pros: [
          'Dẫu cơ sở dữ liệu có bị lộ, Hacker cũng cực kỳ khó khăn hoặc vô vọng trong việc tìm ra mật khẩu gốc của người dùng.',
          'Đáp ứng các tiêu chuẩn khắt khe về ATTT (ISO 27001, PCI-DSS).'
        ],
        cons: [
          'Hacker có thể đoán mật khẩu bằng Brute Force (Thử mọi trường hợp) hoặc tra cứu danh sách mật khẩu băm sẵn (Rainbow Tables) nếu không cài Salt.'
        ]
      },
      {
        term: 'Bcrypt & Argon2id',
        definition: 'Các thuật toán băm chậm răn đe được thiết kế tinh vi để chống lại máy đào coin ASIC/GPU. Nó có cấu hình độ phức tạp (work factor / cost/ memory cost), khiến việc thử hàng tỷ mật khẩu mỗi giây của hacker bị ghìm lùi lại đáng kể vì tốn quá nhiều CPU/RAM.',
        pros: [
          'Rất hiệu quả chống lại Brute force thế hệ mới sử dụng siêu máy tính.'
        ],
        cons: [
          'Tốn thời gian tính toán ở Server (Ví dụ: băm bcrypt tốn khoảng 100-200ms mỗi lần đăng nhập, nếu gánh chịu dồn dập có thể bị tấn công DOS).'
        ]
      }
    ],
    securityRisks: [
      { risk: 'Rainbow Table Attacks (Giải băm bằng bảng băm sẵn giá trị thông dụng)', mitigation: 'Luôn sử dụng ngẫu nhiên Salt cho mỗi người dùng.' },
      { risk: 'Database Leakage (Rò rỉ DB vật lý)', mitigation: 'Luôn kết hợp thêm chuỗi Pepper giấu ngoài database.' },
      { risk: 'ASIC/GPU Brute Force (Tấn công dò mật khẩu tốc độ cao)', mitigation: 'Ưu tiên sử dụng Bcrypt (với round >= 10) hoặc Argon2id thay cho SHA-1, MD5.' }
    ],
    cheatSheetMd: `### 🔐 PASSWORD HASHING QUICK SHEET

#### 1. Quy tắc tối thượng:
* **KHÔNG BAO GIỜ** lưu mật khẩu thuần túy (Plaintext) vào Cơ sở dữ liệu!
* **KHÔNG BAO GIỜ** sử dụng MD5, SHA-1 hoặc SHA-256 trần trụi để băm mật khẩu trực tiếp, vì tốc độ băm của chúng quá nhanh, sắm máy GPU đào coin là quét được hàng tỉ phương án trong vài giây.
* **Mật khẩu chuẩn bảo mật cao** = Bcrypt (với costFactor tối thiểu = 10) hoặc Argon2id (Mạnh nhất hiện nay).

#### 2. Triển khai Bcrypt an toàn trên Backend (NodeJS):
\`\`\`javascript
const bcrypt = require('bcrypt');

// Đăng ký người dùng mới:
async function registerUser(plainPassword) {
  const saltRounds = 12; // cost factor lớn ngăn chặn máy đào dò quét dồn dập
  
  // Bcrypt tự động sinh Salt ngẫu nhiên và nhúng nó vào trong chuỗi Hash kết quả!
  const passwordHash = await bcrypt.hash(plainPassword, saltRounds);
  
  // Lưu passwordHash này vào DB cột password
  return passwordHash;
}

// Kiểm tra đăng nhập:
async function loginUser(plainPassword, storedHash) {
  // Đối chiếu mật khẩu trần với chuỗi hash lấy từ DB lên, cực kỳ an toàn
  const isMatch = await bcrypt.compare(plainPassword, storedHash);
  return isMatch; // Trả về true hoặc false
}
\`\`\``,
    cheatSheetJavaMd: `### ☕ JAVA PASSWORD HASHING QUICK SHEET

#### 1. Nguyên lý bảo mật mật khẩu trong Java:
* Tránh sử dụng thuật toán băm nhanh như \`MessageDigest.getInstance("MD5")\` hay \`SHA-256\` để băm mật khẩu trực tiếp.
* Sử dụng \`BCryptPasswordEncoder\` trong Spring Security làm công cụ chuẩn mặc định để chống Brute-Force tốc độ cao.
* BCrypt tự động sinh Salt ngẫu nhiên cho mỗi bản ghi mật khẩu và nhúng trực tiếp Salt vào kết quả băm thu được.

#### 2. Triển khai mật khẩu băm BCrypt với Spring Security:
\`\`\`java
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class PasswordService {

    // Khởi tạo BCrypt với độ mạnh (work factor / strength) là 12
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder(12);

    /**
     * Mã hóa mật khẩu trần trước khi lưu xuống Cơ sở dữ liệu
     */
    public String hashPassword(String plainPassword) {
        // BCrypt tự động sinh Salt ngẫu nhiên và muối mật khẩu cực kỳ an toàn
        return passwordEncoder.encode(plainPassword);
    }

    /**
     * Đối chiếu kiểm tra mật khẩu trần người dùng gửi lên với chuỗi băm trong DB
     */
    public boolean verifyPassword(String plainPassword, String storedHash) {
        // Đối sánh chính xác dựa trên salt đã nhúng sẵn ở trong chuỗi băm
        return passwordEncoder.matches(plainPassword, storedHash);
    }
}
\`\`\`

#### 3. Cách sinh Salt bằng Java tiêu chuẩn (Nếu không dùng Spring Security):
Nếu không kéo toàn bộ thư viện Spring, bạn có thể tải thư viện \`org.mindrot:jbcrypt\` thuần:
\`\`\`java
import org.mindrot.jbcrypt.BCrypt;

public class CustomBCryptDemo {
    public static void main(String[] args) {
        String password = "mySuperSecretPassword123";
        
        // 1. Sinh salt ngẫu nhiên với vòng băm mặc định (log_rounds = 12)
        String salt = BCrypt.gensalt(12);
        
        // 2. Băm mật khẩu
        String hashed = BCrypt.hashpw(password, salt);
        System.out.println("Hashed: " + hashed);
        
        // 3. Xác thực so sánh
        boolean matches = BCrypt.checkpw(password, hashed);
        System.out.println("Kiểm tra khớp? " + matches);
    }
}
\`\`\``
  },
  {
    id: 'jwt',
    title: 'Chặng 3: JSON Web Token (Stateless Token Authentication)',
    shortTitle: 'JWT',
    analogy: {
      story: 'Giống như vé xem phim VIP ĐIỆN TỬ có mã vạch chứa đủ toàn bộ thông tin của bạn được ký số bằng CHỨNG CHỈ BẢO MẬT của rạp. Trên vé ghi sẵn: Số ghế VIP 5, Họ tên, và Thời hạn sử dụng là tối nay. Khi bạn xuất trình vé điện tử này, nhân viên soát vé không cần mở máy tính rạp để tra ví của bạn nữa. Họ chỉ cần quét mã vạch bằng máy đọc đặc chủng cầm tay, hệ thống giải mã chữ ký trùng khớp thì có thể lập tức mời bạn vào phòng chiếu nhanh chóng.',
      elements: [
        { name: 'Vé điện tử mã vạch tự chứa', description: 'Trạng thái State lưu ngay trong Token (Stateless).' },
        { name: 'Chữ ký mã số', description: 'Chữ ký mật tự sinh HMACSHA256 phòng việc người dùng giả danh, chỉnh sửa dữ liệu ghế rạp chiếu.' },
        { name: 'Không cần gọi DB liên tục', description: 'Rạp phim tiết kiệm năng lượng, giải phóng máy tính trung tâm.' }
      ]
    },
    keyConcepts: [
      {
        term: 'JSON Web Token (JWT)',
        definition: 'Chuỗi ký tự nén biểu thị cấu trúc JSON, gồm 3 phần phân cách bởi dấu chấm: Header.Payload.Signature. Mã hóa theo định dạng Base64Url để mang đi an toàn trong các HTTP Header.',
        pros: [
          'Stateless (Không lưu trạng thái ở Server): Server không tốn RAM lưu session, không cần kết nối DB tra cứu liên tục.',
          'Cực kỳ phù hợp cho cơ chế microservices (Hệ thống phân tán nhiều server con gọi chéo nhau).'
        ],
        cons: [
          'Khó thu hồi quyền (Revocation): Khi Token đã phát ra, nó sẽ có hiệu lực tuyệt đối cho đến khi tự hết hạn (exp). Nếu user bị chặn, đổi pass, vẫn không thể vô hiệu hóa token lập tức trừ phi dùng thêm cơ chế blacklist lưu ở Redis.',
          'Kích thước lớn hơn Cookie Session nhiều lần, làm lãng phí băng thông mạng truyền tải.',
          'Không được chứa dữ liệu nhạy cảm ở Payload vì ai cũng decode đọc trộm được dễ dàng.'
        ]
      }
    ],
    securityRisks: [
      { risk: 'Token Leakage (Bị đánh cắp token lưu ở localStorage)', mitigation: 'Thiết kế thời hạn Token cực ngắn (ví dụ: Access Token chỉ sống 15 phút, Refresh token sống 7 ngày lưu ở HttpOnly Cookie).' },
      { risk: 'Algorithm None exploit (Hacker giả mạo thuật toán None để Server bỏ xác thực chữ ký)', mitigation: 'Phía Server luôn ghi đè thuật toán cố định khi verify: compile verify(["HS256"]), không đón nhận tự động từ header.' },
      { risk: 'Signature Alteration (Hacker tự sửa đổi payload)', mitigation: 'Mã khoá Server Secret Key dùng để ký chữ ký phải có cấu hình cực dài, bảo mật nghiêm ngặt.' }
    ],
    cheatSheetMd: `### 🎫 JSON WEB TOKEN QUICK SHEET

#### 1. Nguyên lý 3 phần cấu tạo nên JWT:
* \`Header\` (Màu Cyan): Định nghĩa thuật toán băm (\`HS256\`), loại token (\`JWT\`).
* \`Payload\` (Màu Orange): Chứa tuyên bố thông tin (\`sub\`: user_id, \`role\`, \`exp\`: ngày hết hạn).
* \`Signature\` (Màu Pink): Đoạn băm của hai phần trên kèm Khóa bí mật (*Secret Key*) giấu ở Server.

#### 2. Triển khai JWT an toàn trong NodeJS (Sử dụng jsonwebtoken):
\`\`\`javascript
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET_KEY; // Chìa khóa vàng bí mật ở máy chủ

// 1. Tạo Token khi đăng nhập thành công
function generateAccessToken(user) {
  return jwt.sign(
    { sub: user.id, name: user.name, role: user.role }, // Payload claims
    JWT_SECRET,                                        // Khóa Server bí mật
    { expiresIn: '15m' }                               // Thời hạn sống ngắn hạn phòng ngừa lộ lọt
  );
}

// 2. Middleware chặn cổng soát vé ở các API bảo mật:
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  // Định dạng gửi lên: "Bearer <Chuỗi Token>"
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.sendStatus(401); // Không mang vé

  jwt.verify(token, JWT_SECRET, (err, decodedUser) => {
    if (err) return res.sendStatus(403); // Vé giả mạo hoặc hết hạn
    
    req.user = decodedUser; // Lưu thông tin người dùng vào luồng request tiếp tục xử lý
    next();
  });
}
\`\`\``,
    cheatSheetJavaMd: `### ☕ JAVA JSON WEB TOKEN QUICK SHEET

#### 1. Thư viện sử dụng phổ biến trong Java:
* **JJWT (io.jsonwebtoken)**: Thư viện JWT gọn nhẹ và đầy đủ, được yêu thích nhất trong Java.
* **Auth0 Java-JWT (com.auth0:java-jwt)**: Thư viện JWT chính chủ từ Auth0 dễ cấu hình.

#### 2. Triển khai JWT Helper bằng Java (Sử dụng JJWT):
\`\`\`java
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

public class JwtTokenUtil {

    // Chìa khóa bí mật dùng để mã hóa (phải giấu kín và đủ độ phức tạp)
    private static final String SECRET_KEY = "Moi_Nguoi_Nen_Dung_Key_Dai_De_Tranh_Doc_Kich_BruteForce_Sieu_May_Tinh";
    
    // Thời hạn token là 15 phút
    private static final long EXPIRATION_TIME = 15 * 60 * 1000;

    /**
     * 1. Sinh Access Token khi đăng nhập thành công
     */
    public static String generateAccessToken(String userId, String username, String role) {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + EXPIRATION_TIME);

        Map<String, Object> claims = new HashMap<>();
        claims.put("role", role);
        claims.put("name", username);

        return Jwts.builder()
                .setClaims(claims)
                .setSubject(userId)
                .setIssuedAt(now)
                .setExpiration(expiryDate)
                .signWith(SignatureAlgorithm.HS256, SECRET_KEY.getBytes())
                .compact();
    }

    /**
     * 2. Giải mã và lấy thông tin người dùng từ chuỗi Token
     */
    public static Claims extractClaims(String token) {
        return Jwts.parser()
                .setSigningKey(SECRET_KEY.getBytes())
                .parseClaimsJws(token)
                .getBody();
    }

    /**
     * 3. Xác thực độ hợp lệ của Token
     */
    public static boolean validateToken(String token) {
        try {
            Claims claims = extractClaims(token);
            // Kiểm tra xem token đã hết hạn (exp) chưa
            return !claims.getExpiration().before(new Date());
        } catch (Exception e) {
            // Sẽ quăng lỗi signature bấp bênh hoặc hết hạn token
            return false;
        }
    }
}
\`\`\`

#### 3. Chặn cổng soát vé với Spring Filter (Middleware phong cách Spring REST API):
\`\`\`java
import jakarta.servlet.FilterChain;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.filter.OncePerRequestFilter;

public class JwtAuthenticationFilter extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(HttpServletRequest request, 
                                    HttpServletResponse response, 
                                    FilterChain filterChain) throws java.io.IOException, jakarta.servlet.ServletException {
        
        String authHeader = request.getHeader("Authorization");

        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            if (JwtTokenUtil.validateToken(token)) {
                Claims claims = JwtTokenUtil.extractClaims(token);
                // Lưu user info vào request context để luồng tiếp theo sử dụng
                request.setAttribute("userClaims", claims);
            } else {
                response.sendError(HttpServletResponse.SC_FORBIDDEN, "Token hết hạn hoặc không hợp lệ!");
                return;
            }
        }
        filterChain.doFilter(request, response);
    }
}
\`\`\``
  },
  {
    id: 'oauth2',
    title: 'Chặng 4: OAuth 2.0 (Social Sign-In - Đăng nhập Mạng xã hội)',
    shortTitle: 'OAuth 2.0',
    analogy: {
      story: 'Giống như việc bạn đến khách sạn rạp phim và làm thủ tục Check-in bằng cách quét qua CỔNG LIÊN KẾT của ngân hàng. Bạn không đưa chìa khóa két sắt hay mật khẩu ngân hàng của bạn cho rạp phim. Ngân hàng mở một ô cửa sổ nhỏ, hỏi bạn có cho rạp phim quyền coi hình đại diện và email không, bạn bấm đồng ý. Ngân hàng cấp một CHIẾC CHÌA KHOÁ PHÒNG TẠM THỜI (Access Token) cho rạp phim, chỉ mở được ngăn kéo tủ chứa hình đại diện của bạn.',
      elements: [
        { name: 'Khách hàng', description: 'Resource Owner (Chủ tài khoản).' },
        { name: 'Rạp phim của chúng ta', description: 'Client Application (Ứng dụng yêu cầu).' },
        { name: 'Cổng đăng nhập Google', description: 'Authorization Server (Máy chủ cấp phép).' },
        { name: 'Kho dữ liệu Email/Ảnh đại diện', description: 'Resource Server (Máy chủ chứa tài nguyên).' }
      ]
    },
    keyConcepts: [
      {
        term: 'OAuth 2.0',
        definition: 'Giao thức ủy quyền (Authorization) tiêu chuẩn công nghiệp cho phép các ứng dụng bên thứ ba truy cập có giới hạn vào tài nguyên người dùng trên máy chủ khác mà không bị lộ mật khẩu mật của người dùng.',
        pros: [
          'Trải nghiệm người dùng tuyệt vời: Đăng nhập bằng 1 chạm, không cần tạo tài khoản, không cần nhớ mật khẩu rạp phim riêng lẻ.',
          'Bảo mật tối đa cho người dùng vì không bao giờ đưa mật khẩu Google/Facebook cho ứng dụng phụ.'
        ],
        cons: [
          'Phụ thuộc tuyệt đối vào bên thứ ba (Nếu Google, Facebook nâng cấp lỗi hoặc sập, hệ thống đăng nhập rạp phim cũng tê liệt).'
        ]
      }
    ],
    securityRisks: [
      { risk: 'Authorization Code Interception (Hacker tóm mã Auth Code lưu URL)', mitigation: 'Sử dụng dòng chảy an toàn Authorization Code Flow bắt buộc kết hợp thêm PKCE (Proof Key for Code Exchange) cho các ứng dụng Frontend/Mobile.' },
      { risk: 'Open Redirector (Bị lợi dụng redirect URL giả mạo)', mitigation: 'Luôn khai báo cứng Redirect URIs chính xác trong bảng cấu hình Google Console, máy chủ từ chối chuyển tiếp bất kỳ URL lạ nào.' }
    ],
    cheatSheetMd: `### 🛡️ OAUTH 2.0 & OIDC QUICK SHEET

#### 1. Luồng chạy chuẩn của dòng Authorization Code Flow:
1. Người dùng bấm **Login with Google**.
2. Client redirect người dùng đến URL của Google kèm theo \`client_id\`, \`redirect_uri\` và \`scope=profile email\`.
3. Người dùng đăng nhập tài khoản Google và bấm **Ủy Quyền (Approve)**.
4. Google chuyển hướng trình duyệt của người dùng quay lại Website chúng ta kèm tham số \`?code=AUTHORIZATION_CODE\`.
5. Server rạp phim của chúng ta âm thầm gửi POST request lên Google Token Endpoint gửi kèm: \`code\`, \`client_id\`, \`client_secret\`.
6. Google kiểm tra, trả về \`access_token\` rạp phim.
7. Server dùng \`access_token\` đó gửi lên \`/userinfo\` Google để xem thông tin Avatar, Nickname người dùng đăng nhập.

#### 2. Ví dụ Code đổi Token bằng Axios phía Server:
\`\`\`javascript
const axios = require('axios');

app.get('/auth/google/callback', async (req, res) => {
  const { code } = req.query; // Nhận mã tạm thời Google gửi về URL

  try {
    // Gọi API của Google đổi Authorization Code lấy Access Token
    const tokenResponse = await axios.post('https://oauth2.googleapis.com/token', {
      code: code,
      client_id: process.env.GOOGLE_CLIENT_ID,
      client_secret: process.env.GOOGLE_CLIENT_SECRET,
      redirect_uri: process.env.GOOGLE_REDIRECT_URI,
      grant_type: 'authorization_code'
    });

    const { access_token, id_token } = tokenResponse.data;

    // Dùng access_token đọc thông tin cá nhân người dùng
    const userProfileResponse = await axios.get('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: { Authorization: \`Bearer \${access_token}\` }
    });

    const googleUser = userProfileResponse.data;
    // googleUser chứa { id, email, name, picture }
    // Khởi tạo session / JWT nội bộ cho rạp phim của bạn dựa trên user Google này!
    res.redirect('/dashboard');

  } catch (error) {
    console.error('Đăng nhập Google thất bại:', error.response?.data || error.message);
    res.status(500).send('Xác thực OAuth 2.0 thất bại.');
  }
});
\`\`\``,
    cheatSheetJavaMd: `### ☕ JAVA OAUTH 2.0 & OIDC QUICK SHEET

#### 1. Mô hình Spring Boot Security OAuth2 Client:
* Spring Security hỗ trợ cực kỳ mạnh cho các luồng OAuth 2.0 và OpenID Connect (OIDC).
* Không cần tự viết code gửi HTTP request đổi code thủ công, Spring tự động quản lý luồng trung chuyển giữa ứng dụng ➜ Authorization Server (Google) ➜ Callback xử lý.

#### 2. Cấu hình \`application.yml\` (Spring Boot 3.x):
\`\`\`yaml
spring:
  security:
    oauth2:
      client:
        registration:
          google:
            client-id: "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com"
            client-secret: "YOUR_GOOGLE_CLIENT_SECRET"
            scope:
              - openid
              - profile
              - email
            redirect-uri: "{baseUrl}/login/oauth2/code/{registrationId}"
\`\`\`

#### 3. Controller xử lý nhận dữ liệu Profile người dùng đăng nhập:
\`\`\`java
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.Map;

@RestController
public class OAuthSecureController {

    @GetMapping("/api/login-user")
    public Map<String, Object> getOAuthUserProfile(@AuthenticationPrincipal OAuth2User oauth2User) {
        if (oauth2User == null) {
            return Map.of("error", "Chưa xác thực thông qua OAuth2!");
        }

        // Đọc các thuộc tính người dùng đã được Google phê duyệt và Spring tự phân tích
        String email = oauth2User.getAttribute("email");
        String name = oauth2User.getAttribute("name");
        String picture = oauth2User.getAttribute("picture");

        return Map.of(
            "status", "Thành công",
            "email", email,
            "fullName", name,
            "avatarUrl", picture,
            "rawData", oauth2User.getAttributes()
        );
    }
}
\`\`\`

#### 4. Class cấu hình SecurityFilterChain (Spring Security):
\`\`\`java
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SimpleSecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .authorizeHttpRequests(authorize -> authorize
                .requestMatchers("/api/public/**").permitAll()
                .anyRequest().authenticated()
            )
            // Kích hoạt tính năng OAuth2 Login
            .oauth2Login(oauth2 -> oauth2
                .defaultSuccessUrl("/api/login-user", true)
            );
        return http.build();
    }
}
\`\`\``
  },
  {
    id: 'sso',
    title: 'Chặng 5: Single Sign-On (SSO - Đăng nhập một lần cho đặc khu rạp phim)',
    shortTitle: 'Single Sign-On',
    analogy: {
      story: 'Giống như việc du khách đặt chân tới Đảo ngọc Vinpearl. Bạn mua một chiếc THẺ TỔNG Định Danh (QR Code hoặc nhận diện khuôn mặt) ở cổng chào của hòn đảo. Sau đó, khi bạn tiến tới Vinpearl Safari, Công viên nước VinWonders, hay Khu liên hợp Thể thao Golf, bạn không cần dừng lại lấy ví mua thêm vé của từng khu con nữa. Nhân viên soát vé chỉ quét chiếc vé QR tổng của hòn đảo rồi liên lạc xác thực máy chủ và cho phép bạn đi qua liền tay.',
      elements: [
        { name: 'Hòn đảo Vinpearl', description: 'Hệ sinh thái Enterprise (Nhiều ứng dụng con thuộc cùng mạng lưới).' },
        { name: 'Cổng chào đảo', description: 'SSO Identity Provider (Cổng Central SSO, Keycloak, Auth0 v.v.).' },
        { name: 'Khu Safari, Công viên nước', description: 'Service Providers (Các Web App độc lập).' },
        { name: 'Thẻ QR Tổng', description: 'Trạng thái SSO Session, ID Token dùng để ra vào xuyên suốt.' }
      ]
    },
    keyConcepts: [
      {
        term: 'Single Sign-On (SSO)',
        definition: 'Giải pháp đăng nhập một lần, cho phép người dùng chỉ cần nhập một tài khoản và mật khẩu duy nhất là có thể truy cập vào nhiều ứng dụng hay dịch vụ web độc lập thuộc cùng một mạng lưới công ty liên hiệp.',
        pros: [
          'Trải nghiệm tuyệt diệu: Không cần rườm rà gõ tài khoản ở nhiều phần mềm nội bộ công ty (HR, Jira, Mail, Chat).',
          'Quản lý nhân sự tập trung cao độ: Khi nhân viên nghỉ việc, Admin chỉ cần khoá 1 tài khoản SSO tổng là tự động ngắt quyền truy cập ở tất cả phần mềm con (Single Logout).'
        ],
        cons: [
          'Single Point of Failure (Điểm yếu chí tử): Nếu hệ thống đăng nhập SSO tổng bị hacker khai thác hoặc lỗi mạng, nhân viên toàn bộ tập đoàn sẽ không thể đăng nhập vào bất kỳ phần mềm nào khác hỗ trợ.'
        ]
      }
    ],
    securityRisks: [
      { risk: 'Phạm vi ảnh hưởng cực rộng (Blast Radius)', mitigation: 'Bắt buộc áp dụng bảo vệ 2 lớp (MFA/2FA) tại Cổng SSO Trung tâm.' },
      { risk: 'Session Hijacking tại IDP', mitigation: 'Đặt thời hạn Session cookie an toàn ngắn hạn, kết hợp giám sát IP và hành vi truy cập kì lạ.' }
    ],
    cheatSheetMd: `### 🏢 SINGLE SIGN-ON (SSO) DEVELOPMENT SHEET

#### 1. Các tiêu chuẩn SSO phổ biến hiện đại:
* **OIDC (OpenID Connect)**: Xây dựng trên nền tảng OAuth 2.0, chuyên dùng dạng JSON/Mobile/Web hiện đại.
* **SAML 2.0 (Security Assertion Markup Language)**: Tiêu chuẩn truyền tải XML chuyên sâu dành cho hệ thống tài chính, giáo dục, doanh nghiệp siêu lớn.

#### 2. Kịch bản hoạt động của SSO (OIDC) cho Website thương mại:
1. Nhân viên gõ địa chỉ rạp phim \`safari.vinpearl.com\`.
2. Safari nhận thấy chưa đăng nhập ➜ Chuyển hướng trình duyệt về Cổng Đăng Nhập Tổng: \`sso.vinpearl.com/auth\`.
3. Nhân viên nhập mật khẩu mật của tổng công ty tại đây.
4. Cổng đăng nhập tổng xác thực thành công, ghi nhận Session trên Cookie của cổng tổng.
5. Cổng tổng chuyển hướng người dùng trở lại \`safari.vinpearl.com\` kèm một mã định danh.
6. Khi nhân viên tiếp tục truy cập sang \`waterpark.vinpearl.com\`, Waterpark App lại redirect về \`sso.vinpearl.com/auth\`.
7. Vì cổng tổng đã có cookie Session, nó ngay lập tức nhận ra người dùng đã đăng nhập xong ➜ Redirect ngược về kèm Token cho Waterpark App mà **KHÔNG** bắt người dùng gõ mật khẩu lại lần 2!

#### 3. Mô hình triển khai SSO sử dụng Keycloak (Open Source):
* Keycloak đóng vai trò làm Identity Provider trung tâm.
* Tất cả ứng dụng con cấu hình thư viện OIDC client để ủy quyền Keycloak làm máy chủ kiểm duyệt:
\`\`\`javascript
const { auth } = require('express-openid-connect');

// Gắn cấu hình SSO OIDC ở tất cả ứng dụng con:
app.use(auth({
  issuerBaseURL: 'https://sso.vinpearl.com/realms/enterprise',
  baseURL: 'https://safari.vinpearl.com',
  clientID: 'safari-app-client',
  secret: process.env.OIDC_CLIENT_SECRET,
  idpLogout: true // Bật tắt SLO (Single Logout - đăng xuất con thoát tổng)
}));
\`\`\``,
    cheatSheetJavaMd: `### ☕ JAVA SINGLE SIGN-ON (SSO) DEVELOPMENT SHEET

#### 1. Mô hình SSO phổ biến trong Java:
* Doanh nghiệp lớn thường chọn **Keycloak** làm Identity Provider (IdP) trung tâm mã nguồn mở mạnh mẽ nhất.
* Các ứng dụng con (Service Providers) được cấu hình Spring Security OAuth2 / OIDC Client để uỷ thác hoàn toàn phần xác thực cho Keycloak.

#### 2. Cấu hình ứng dụng Spring Boot con liên kết SSO Keycloak:
\`\`\`yaml
spring:
  security:
    oauth2:
      client:
        registration:
          keycloak:
            client-id: "safari-app-client"
            client-secret: "keycloak_client_secret_xyz"
            scope:
              - openid
              - profile
            redirect-uri: "{baseUrl}/login/oauth2/code/{registrationId}"
        provider:
          keycloak:
            # URL cổng trung tâm SSO Keycloak
            issuer-uri: "https://sso.vinpearl.com/realms/enterprise"
\`\`\`

#### 3. Cấu hình Bộ lọc bảo mật Java Spring Boot (SecurityFilterChain):
\`\`\`java
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SsoSecurityConfig {

    @Bean
    public SecurityFilterChain ssoFilterChain(HttpSecurity http) throws Exception {
        http
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/public/**").permitAll()
                .anyRequest().authenticated() // Mọi endpoint còn lại cần login qua SSO
            )
            .oauth2Login(oauth2 -> oauth2
                // Hỗ trợ đăng nhập Single Sign-On và lưu phiên làm việc
                .defaultSuccessUrl("/home", true)
            )
            .logout(logout -> logout
                // Cấu hình Single Logout (SLO) để đăng xuất đồng loạt
                .logoutSuccessUrl("https://sso.vinpearl.com/realms/enterprise/protocol/openid-connect/logout")
            );
        return http.build();
    }
}
\`\`\``
  }
];
