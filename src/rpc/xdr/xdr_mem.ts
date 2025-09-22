import { bool_t } from "../utils/types";
import { XDR, xdr_op } from "./xdr";

export function xdrmem_create(
  xdrs: XDR,
  addr: any,
  size: number,
  op: xdr_op
): void {
  xdrs.op = op;
  xdrs.ops = xdrmem_ops;
  xdrs.private = addr;
  xdrs.base = addr; // maybe it should be zero as we have object in private
  xdrs.handy = size;
}

const xdrmem_ops = {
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
};
