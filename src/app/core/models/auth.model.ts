export interface TokenPair {
  accessToken: string;
  refreshToken: string;
  expiresAtUtc: string;
  tokenId: string;
}

export interface AuthResult {
  userId: number;
  email: string;
  username: string;
  tokens: TokenPair;
}
