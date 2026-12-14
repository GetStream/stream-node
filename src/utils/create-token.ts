import type { Secret, SignOptions } from 'jsonwebtoken';
import jwt from 'jsonwebtoken';

export function JWTUserToken(
  apiSecret: Secret,
  payload: {
    user_id: string;
    exp?: number;
    iat: number;
    call_cids?: string[];
  } & Record<string, any>,
) {
  // make sure we return a clear error when jwt is shimmed (ie. browser build)
  if (jwt?.sign == null) {
    throw Error(
      `Unable to find jwt crypto, if you are getting this error is probably because you are trying to generate tokens on browser or React Native (or other environment where crypto functions are not available). Please Note: token should only be generated server-side.`,
    );
  }

  // The backend treats a token without a user_id as a server token, so an
  // empty user_id would mint a token with full API access.
  if (typeof payload.user_id !== 'string' || payload.user_id === '') {
    throw new Error('user_id is required and must be a non-empty string');
  }
  if (Object.prototype.hasOwnProperty.call(payload, 'server')) {
    throw new Error(
      'The "server" claim is reserved and cannot be set on a user token',
    );
  }

  const opts: SignOptions = {
    algorithm: 'HS256',
    noTimestamp: true,
  };

  if (payload.iat) {
    opts.noTimestamp = false;
  }

  // Custom claims first and user_id last, so no custom claim can override it.
  const { user_id, iat, exp, ...customClaims } = payload;
  const claims: Record<string, unknown> = { ...customClaims };
  if (iat !== undefined) {
    claims.iat = iat;
  }
  if (exp !== undefined) {
    claims.exp = exp;
  }
  claims.user_id = user_id;

  return jwt.sign(claims, apiSecret, opts);
}

export function JWTServerToken(
  apiSecret: Secret,
  jwtOptions: SignOptions = {},
) {
  const payload = {
    server: true,
  };

  const opts: SignOptions = Object.assign(
    { algorithm: 'HS256', noTimestamp: true },
    jwtOptions,
  );
  return jwt.sign(payload, apiSecret, opts);
}
