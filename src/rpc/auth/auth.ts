import { bool_t } from "../utils/types";
import { XDR } from "../xdr/xdr";

export const _null_auth: opaque_auth = {
  flavor: 0,
  base: null,
  length: 0,
};

export interface AUTH {
  cred: opaque_auth;
  verf: opaque_auth;
  key: des_block;
  ops: {
    nextverf: (auth: AUTH) => void;
    marshall: (auth: AUTH, xdrs: XDR) => bool_t;
    validate: (auth: AUTH, rverf: opaque_auth) => bool_t;
    refresh: (auth: AUTH) => bool_t;
    destroy: (auth: AUTH) => void;
  };
  private: any;
}

export const AUTH_NULL: AUTH = {
  cred: _null_auth,
  verf: _null_auth,
  key: {
    high: 0,
    low: 0,
  },
  ops: {
    nextverf: (auth: AUTH) => {},
    marshall: (auth: AUTH, xdrs: XDR) => {
      return bool_t.TRUE;
    },
    validate: (auth: AUTH, rverf: opaque_auth) => bool_t.TRUE,
    refresh: (auth: AUTH) => bool_t.FALSE,
    destroy: (auth: AUTH) => {},
  },
  private: null,
};

export interface opaque_auth {
  /** Flavor of authentication */
  flavor: number;
  /** Authentication data (opaque) */
  base: any;
  /** Length of auth data (not to exceed MAX_AUTH_BYTES) */
  length: number;
}

type des_block = { high: number; low: number } | string;

const MAX_AUTH_BYTE = 400;
const MAXNETNAMELEN = 255;

export enum auth_stat {
  /** Authentication succeeded */
  AUTH_OK = 0,

  // Failed at remote end
  /** Bogus credentials (seal broken) */
  AUTH_BADCRED = 1,
  /** Client should begin new session */
  AUTH_REJECTEDCRED = 2,
  /** Bogus verifier (seal broken) */
  AUTH_BADVERF = 3,
  /** Verifier expired or was replayed */
  AUTH_REJECTEDVERF = 4,
  /** Rejected due to security reasons */
  AUTH_TOOWEAK = 5,

  // Failed locally
  /** Bogus response verifier */
  AUTH_INVALIDRESP = 6,
  /** Unknown reason */
  AUTH_FAILED = 7,
}
