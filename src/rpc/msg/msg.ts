import { _null_auth, auth_stat, opaque_auth } from "../auth/auth";
import { xdr_void, xdrproc_t } from "../xdr/xdr";

export const _RPC_MSG_H = 1;
export const RPC_MSG_VERSION = 2;
export const RPC_SERVICE_PORT = 2048;

export enum msg_type {
  CALL = 0,
  REPLY = 1,
}

export enum reply_stat {
  MSG_ACCEPTED = 0,
  MSG_DENIED = 1,
}

export enum accept_stat {
  SUCCESS = 0,
  PROG_UNAVAIL = 1,
  PROG_MISMATCH = 2,
  PROC_UNAVAIL = 3,
  GARBAGE_ARGS = 4,
  SYSTEM_ERR = 5,
}

export enum reject_stat {
  RPC_MISMATCH = 0,
  AUTH_ERROR = 1,
}
/**
 * Reply part of an rpc exchange
 */
/**
 * Reply to an rpc request that was accepted by the server.
 * Note: there could be an error even though the request was
 * accepted.
 */
export interface accepted_reply {
  verf: opaque_auth;
  stat: accept_stat;
  versions?: {
    low: number;
    high: number;
  };
  results?: {
    where: any;
    proc: xdrproc_t;
  };
}
/**
 * Reply to an rpc request that was rejected by the server.
 */
export interface rejected_reply {
  stat: reject_stat;
  versions?: {
    low: number;
    high: number;
  };
  why?: auth_stat;
}
/**
 * Body of a reply to an rpc request.
 */
export interface reply_body {
  stat: reply_stat;
  reply: accepted_reply | rejected_reply;
}

export interface reply_body_a extends reply_body {
  stat: reply_stat;
  reply: accepted_reply;
}

export interface reply_body_r extends reply_body {
  stat: reply_stat;
  reply: rejected_reply;
}
/**
 * Body of an rpc request call.
 */
export interface call_body {
  /** must be equal to two */
  rpcvers: number;
  prog: number;
  vers: number;
  proc: number;
  cred: opaque_auth;
  /** protocol specific - provided by client */
  verf: opaque_auth;
}
/**
 * The rpc message
 */
export interface rpc_msg {
  xid: number;
  direction: msg_type;
  body: call_body | reply_body_a | reply_body_r;
}

export interface rpc_cmsg extends rpc_msg {
  body: call_body;
}

export interface rpc_rmsg_a extends rpc_msg {
  body: reply_body_a;
}
export interface rpc_rmsg_r extends rpc_msg {
  body: reply_body_r;
}

export class RPC_MSG {
  static CreateCallMSG(): rpc_cmsg {
    return {
      xid: 0,
      direction: msg_type.CALL,
      body: {
        rpcvers: RPC_MSG_VERSION,
        prog: 0,
        vers: 0,
        proc: 0,
        cred: _null_auth,
        verf: _null_auth,
      },
    };
  }
  static CreateReplyMSGacccepted(): rpc_rmsg_a {
    return {
      xid: 0,
      direction: msg_type.REPLY,
      body: {
        stat: reply_stat.MSG_ACCEPTED,
        reply: {
          verf: _null_auth,
          stat: accept_stat.SUCCESS,
          results: { where: null, proc: xdr_void },
        },
      },
    };
  }
  static CreateReplyMSGdenied(): rpc_rmsg_r {
    return {
      xid: 0,
      direction: msg_type.CALL,
      body: {
        stat: reply_stat.MSG_DENIED,
        reply: {
          stat: reject_stat.AUTH_ERROR,
        },
      },
    };
  }
}

/**
 * XDR routine to handle a rpc message.
 * xdr_callmsg(xdrs, cmsg)
 * 	XDR *xdrs;
 * 	struct rpc_msg *cmsg;
 */
function xdr_callmsg() {}

/**
 * XDR routine to pre-serialize the static part of a rpc message.
 * xdr_callhdr(xdrs, cmsg)
 * 	XDR *xdrs;
 * 	struct rpc_msg *cmsg;
 */
function xdr_callhdr() {}

/**
 * XDR routine to handle a rpc reply.
 * xdr_replymsg(xdrs, rmsg)
 * 	XDR *xdrs;
 * 	struct rpc_msg *rmsg;
 */
function xdr_replymsg() {}

/**
 * Fills in the error part of a reply message.
 * _seterr_reply(msg, error)
 * 	struct rpc_msg *msg;
 * 	struct rpc_err *error;
 */
function _seterr_reply() {}
