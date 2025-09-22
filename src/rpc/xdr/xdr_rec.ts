import { Socket } from "net";
import { bool_t } from "../utils/types";
import { BYTES_PER_XDR_UNIT, XDR } from "./xdr";
import { Recoverable } from "repl";
import { rmdir } from "fs";
import { CLIENT } from "../clnt/clnt";
/**
 * Create an xdr handle for xdrrec
 * xdrrec_create fills in xdrs.  Sendsize and recvsize are
 * send and recv buffer sizes (0 => use default).
 * tcp_handle is an opaque handle that is passed as the first parameter to
 * the procedures readit and writeit.  Readit and writeit are read and
 * write respectively.   They are like the system
 * calls expect that they take an opaque handle rather than an fd.
 */
export function xdrrec_create(
  xdrs: XDR,
  sendsize: number,
  recvsize: number,
  tcp_handle: Socket | CLIENT,
  readit: (ctprt: any, buf: ArrayBuffer, len: number) => number,
  writeit: (ctprt: any, buf: ArrayBuffer, len: number) => number
): void {}

export function xdrrec_endofrecord(xdrs: XDR, sendnow: bool_t): bool_t {
  return bool_t.FALSE;
}

export function xdrrec_skiprecord(xdrs: XDR): bool_t {
  return bool_t.TRUE;
}

function skip_input_bytes(rstrm: RECSTREAM, cnt: number) {}

function fill_input_buf(rstrm: RECSTREAM) {}

export interface RECSTREAM {
  tcp_handle: Socket | CLIENT;
  buffer: ArrayBuffer;
  // out-going bits
  writeit: () => number;
  /** output buffer (points to frag header) */
  out_base: any;
  /** next output position */
  out_finger: any;
  /** data cannot up to this address */
  out_boundry: any;
  /**  beginning of current fragment */
  frag_header: any;
  /** true if buffer sent in middle of record */
  frag_sent: bool_t;
  // in-coming bits
  readit: () => number;
  /** fixed size of the input buffer */
  in_size: any;
  /** input buffer (points to frag header) */
  in_base: any;
  /**  location of next byte to be had */
  in_finger: any;
  /** can read up to this location (aka in_base size - same as in_size)*/
  in_boundry: number;
  /** fragment bytes to be consumed */
  fbtbc: number;
  last_frag: bool_t;
  sendsize: number;
  recvsize: number;
}
