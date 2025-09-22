import { bool_t } from "../utils/types";

export interface XDR {
  op: xdr_op;
  ops: {
    /** get a long from underlying stream */
    getlong: (xdrs: XDR, longp: number) => bool_t;
    /** put a long to from underlying stream */
    putlong: (xdrs: XDR, longp: number) => bool_t;
    /** get some bytes from underlying stream */
    getbytes: (xdrs: XDR, bytes: ArrayBuffer, len: number) => bool_t;
    /** put some bytes to underlying stream */
    putbytes: (xdrs: XDR, bytes: ArrayBuffer, len: number) => bool_t;
    /** returns bytes off from beginning */
    getpostn: (xdrs: XDR) => number;
    /** lets you reposition the stream */
    setpostn: (xdrs: XDR, pos: number) => bool_t;
    /** buf quick ptr to buffered data */
    inline: (xdrs: XDR, len: number) => number;
    /** free privates of this xdr_stream */
    destroy: (xdrs: XDR) => void;
    /** get a int from underlying stream */
    getint32: (xdrs: XDR, int32p: number) => bool_t;
    /** put a int to from underlying stream */
    putint32: (xdrs: XDR, int32p: number) => bool_t;
  };
  /** users' data */
  public: any;
  /** pointer to private data */
  private: any;
  /** private used for position info */
  base: any;
  /** extra private word */
  handy: any;
}

export type xdrproc_t = (xdrs: XDR, ...params: any) => bool_t;

/**
 * Xdr operations.  XDR_ENCODE causes the type to be encoded into the
 * stream.  XDR_DECODE causes the type to be extracted from the stream.
 * XDR_FREE can be used to release the space allocated by an XDR_DECODE
 * request.
 */
export enum xdr_op {
  XDR_ENCODE = 0,
  XDR_DECODE = 1,
  XDR_FREE = 2,
}

export const BYTES_PER_XDR_UNIT = 4;

export function xdr_void(): bool_t {
  return bool_t.TRUE;
}

export const XDR_NULL: XDR = {
  op: xdr_op.XDR_DECODE,
  ops: {
    getlong: (xdrs: XDR, longp: number) => bool_t.TRUE,
    putlong: (xdrs: XDR, longp: number) => bool_t.TRUE,
    getbytes: (xdrs: XDR, bytes: ArrayBuffer, len: number) => bool_t.TRUE,
    putbytes: (xdrs: XDR, bytes: ArrayBuffer, len: number) => bool_t.TRUE,
    getpostn: (xdrs: XDR) => 0,
    setpostn: (xdrs: XDR, pos: number) => bool_t.TRUE,
    inline: (xdrs: XDR, len: number) => 0,
    destroy: (xdrs: XDR) => {},
    getint32: (xdrs: XDR, int32p: number) => bool_t.TRUE,
    putint32: (xdrs: XDR, int32p: number) => bool_t.TRUE,
  },
  public: null,
  private: null,
  base: null,
  handy: null,
};
