export interface TopicSection {
  id: string; // e.g. "session-cookie"
  title: string; // e.g. "Chặng 1: Session & Cookie Auth"
  shortTitle: string; // e.g. "Session & Cookie"
  analogy: {
    story: string; // Real life story (Thẻ thành viên rạp phim cố định)
    elements: Array<{ name: string; description: string }>;
  };
  keyConcepts: Array<{
    term: string;
    definition: string;
    pros: string[];
    cons: string[];
  }>;
  cheatSheetMd: string; // Markdown code for this section's developer quick sheet
  cheatSheetJavaMd: string; // Markdown code for this section's Java developer quick sheet
  securityRisks: Array<{
    risk: string;
    mitigation: string;
  }>;
}

export interface SessionState {
  step: number;
  serverSessions: Array<{ id: string; user: string; createdAt: string }>;
  clientCookies: string;
  isLoggedIn: boolean;
  username: string;
  apiResponse: string | null;
  serverLogs: string[];
}

export interface HashState {
  password: string;
  salt: string;
  pepper: string;
  hashedResult: string;
  isCustomSalt: boolean;
}

export interface JwtState {
  header: { alg: string; typ: string };
  payload: { sub: string; name: string; role: string; exp: number };
  signature: string;
}

export interface OAuthState {
  step: number;
  code: string;
  accessToken: string;
  userProfile: { name: string; email: string; avatar: string } | null;
}

export interface SsoState {
  step: number;
  vinpearlToken: string;
  checkedInSubApp: string | null;
}
