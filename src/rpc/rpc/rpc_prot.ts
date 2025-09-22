import { opaque_auth } from "../auth/auth";
import { rpc_cmsg, rpc_msg } from "../msg/msg";
import { bool_t, rpc_err } from "../utils/types";
import { XDR } from "../xdr/xdr";

export function xdr_relplymsg(xdrs: XDR, rmsg: rpc_msg): bool_t {
  return bool_t.TRUE;
}
/**
 * Serializes the "static part" of a call message header.
 * The fields include: rm_xid, rm_direction, rpcvers, prog, and vers.
 * The rm_xid is not really static, but the user can easily munge on the fly.
 */
export function xdr_callhdr(xdrs: XDR, cmsg: rpc_cmsg): bool_t {
  return bool_t.TRUE;
}

export function _seterr_reply(msg: rpc_msg, error: rpc_err): void {}

export function xdr_opaque_auth(xdrs: XDR, ap: opaque_auth): bool_t {
  return bool_t.TRUE;
}
