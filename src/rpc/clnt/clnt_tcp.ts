import { _null_auth, AUTH, AUTH_NULL, auth_stat } from "../auth/auth";
import { authnone_create } from "../auth/auth_none";
import {
  accepted_reply,
  msg_type,
  reply_body,
  reply_stat,
  rpc_cmsg,
  RPC_MSG,
  rpc_msg,
  RPC_MSG_VERSION,
  rpc_rmsg_a,
} from "../msg/msg";
import { pmap_getport } from "../pmap/pm_getport";
import {
  _seterr_reply,
  xdr_callhdr,
  xdr_opaque_auth,
  xdr_relplymsg,
} from "../rpc/rpc_prot";
import {
  bool_t,
  IPPROTO,
  rpc_err,
  rpc_err_null,
  sockaddr_in,
  sockaddr_in_null,
  timeval,
  tv_null,
} from "../utils/types";
import { _create_xid } from "../utils/utils";
import {
  BYTES_PER_XDR_UNIT,
  XDR,
  XDR_NULL,
  xdr_op,
  xdr_void,
  xdrproc_t,
} from "../xdr/xdr";
import { xdrmem_create } from "../xdr/xdr_mem";
import {
  xdrrec_create,
  xdrrec_endofrecord,
  xdrrec_skiprecord,
} from "../xdr/xdr_rec";
import { cl_ops, CLIENT, clnt_control, clnt_stat } from "./clnt";
import { Socket, SocketConnectOpts } from "net";
export class ClientTCP implements CLIENT {
  auth!: AUTH;
  ops: cl_ops = clntcp_ops;
  private!: ct_data;
  constructor() {}

  static async create(
    raddr: sockaddr_in,
    prog: number,
    vers: number,
    sockp: Socket | null,
    sendsz: number,
    recvsz: number
  ): Promise<CLIENT | null> {
    console.log("Construction of TCP Client", arguments);
    const h: CLIENT = {
      auth: AUTH_NULL,
      ops: clntcp_ops,
      private: null,
    };
    const ct: ct_data = {
      sock: null,
      closeit: bool_t.FALSE,
      wait: tv_null,
      waitset: bool_t.FALSE,
      addr: sockaddr_in_null,
      error: rpc_err_null,
      mcall: new MCALL(),
      mpos: 0,
      xdrs: XDR_NULL,
    };
    let call_msg: rpc_cmsg = RPC_MSG.CreateCallMSG();
    /** If no port number given ask the pmap for one  */
    if (raddr.port === 0) {
      const port = await pmap_getport(raddr, prog, vers, IPPROTO.TCP);
      if (port === 0) {
        return null;
      }
      raddr.port = port;
    }
    /** If no socket given, open one  */
    if (sockp === null) {
      sockp = new Socket();
      const connectionResult = await __connect(sockp, raddr);
      if (sockp === null || connectionResult < 0) {
        if (sockp !== null) {
          sockp.destroy();
          return null;
        }
      }
      ct.closeit = bool_t.TRUE;
    } else {
      ct.closeit = bool_t.FALSE;
    }
    /** Set up private data struct  */
    ct.sock = sockp;
    ct.wait.sec = 0;
    ct.wait.usec = 0;
    ct.waitset = bool_t.FALSE;
    /** Initialize call message  */

    call_msg.xid = _create_xid();
    call_msg.direction = msg_type.CALL;
    call_msg.body.rpcvers = RPC_MSG_VERSION;
    call_msg.body.prog = prog;
    call_msg.body.vers = vers;
    /** pre-serialize the static part of the call msg and stash it away */
    xdrmem_create(ct.xdrs, ct.mcall, MCALL_MSG_SIZE, xdr_op.XDR_ENCODE);
    if (xdr_callhdr(ct.xdrs, call_msg) === bool_t.FALSE) {
      if (ct.closeit === bool_t.TRUE) {
        if (ct.sock !== null) {
          ct.sock.destroy();
          return null;
        }
      }
    }
    ct.mpos = ct.xdrs.ops.getpostn(ct.xdrs);
    ct.xdrs.ops.destroy(ct.xdrs); // xdrmem.destroy() makes nothing xdrs leaves the same
    /**
     * Create a client handle which uses xdrrec for serialization
     * and authnone for authentication.
     */
    xdrrec_create(ct.xdrs, sendsz, recvsz, ct.sock, readtcp, writetcp);
    h.ops = clntcp_ops;
    h.private = ct;
    h.auth = authnone_create();
    return h;
  }
}

const clntcp_ops: cl_ops = {
  call: (
    cl: ClientTCP,
    proc: number,
    xdr_args: xdrproc_t,
    args_ptr: any,
    xdr_results: xdrproc_t,
    results_ptr: any,
    timeout: timeval
  ): clnt_stat => {
    const ct = cl.private;
    const xdrs = ct.xdrs;
    const reply_msg = RPC_MSG.CreateReplyMSGacccepted();
    let xid: number;
    let shipnow: bool_t;
    const refreshes = 2;

    if (ct.waitset === bool_t.FALSE) {
      ct.wait = timeout;
    }
    shipnow =
      xdr_results != null || ct.wait.sec !== 0 || ct.wait.usec !== 0
        ? bool_t.TRUE
        : bool_t.FALSE;
    // call_again
    xdrs.op = xdr_op.XDR_ENCODE;
    ct.error.status = clnt_stat.RPC_SUCCESS;
    ct.mcall.xid = ct.mcall.xid - 1;
    xid = ct.mcall.xid;
    // making header and encoding args
    if (
      xdrs.ops.putbytes(xdrs, ct.mcall.buffer, ct.mpos) === bool_t.FALSE ||
      xdrs.ops.putlong(xdrs, proc) === bool_t.FALSE ||
      cl.auth.ops.marshall(cl.auth, xdrs) === bool_t.FALSE ||
      xdr_args(xdrs, args_ptr) === bool_t.FALSE
    ) {
      if (ct.error.status === clnt_stat.RPC_SUCCESS) {
        ct.error.status = clnt_stat.RPC_CANTENCODEARGS;
        xdrrec_endofrecord(xdrs, bool_t.TRUE);
        return ct.error.status;
      }
    }
    // call endofrecord
    if (xdrrec_endofrecord(xdrs, shipnow) === bool_t.FALSE) {
      ct.error.status = clnt_stat.RPC_CANTSEND;
      return ct.error.status;
    }
    if (shipnow === bool_t.FALSE) return clnt_stat.RPC_SUCCESS;

    /** Hack to provide rpc-based message passing */
    if (ct.wait.sec === 0 && ct.wait.usec === 0) {
      ct.error.status = clnt_stat.RPC_TIMEDOUT;
      return ct.error.status;
    }
    /** Keep receiving until we get a valid transaction id   */
    xdrs.op = xdr_op.XDR_DECODE;
    while (true) {
      reply_msg.body.reply.verf = _null_auth;
      if (reply_msg.body.reply.results) {
        reply_msg.body.reply.results.where = null;
        reply_msg.body.reply.results.proc = xdr_void;
      }

      if (xdrrec_skiprecord(xdrs) === bool_t.FALSE) {
        return ct.error.status;
      }
      /** now decode and validate the response header */
      if (xdr_relplymsg(xdrs, reply_msg) === bool_t.FALSE) {
        if (ct.error.status !== clnt_stat.RPC_SUCCESS) continue;
        return ct.error.status;
      }

      if (reply_msg.xid === xid) break;
    }
    /** process header  */
    _seterr_reply(reply_msg, ct.error);
    if (ct.error.status === clnt_stat.RPC_SUCCESS) {
      if (cl.auth.ops.validate(cl.auth, reply_msg.body.reply.verf)) {
        ct.error.status = clnt_stat.RPC_AUTHERROR;
        ct.error.why = auth_stat.AUTH_INVALIDRESP;
      } else if (xdr_results(xdrs, results_ptr) === bool_t.FALSE) {
        if ((ct.error.status = clnt_stat.RPC_SUCCESS)) {
          ct.error.status = clnt_stat.RPC_CANTDECODERES;
        }
        /** free verifier ... */
        if (reply_msg.body.reply.verf.base !== null) {
          xdrs.op = xdr_op.XDR_FREE;
          xdr_opaque_auth(xdrs, reply_msg.body.reply.verf);
        }
      }
    }
    /** end of unsuccessful completion */
    return ct.error.status;
  },
  abort: () => {},
  geterr: (cl: ClientTCP) => {
    return cl.private.error;
  },
  freeres: (cl: ClientTCP, xdr_res: xdrproc_t, res_ptr: any) => {
    const xdrs = cl.private.xdrs;
    xdrs.op = xdr_op.XDR_FREE;
    return xdr_res(xdrs, res_ptr);
  },
  destroy: (cl: ClientTCP): void => {
    const ct = cl.private;
    if (ct.closeit === bool_t.TRUE) {
      if (ct.sock !== null) {
        ct.sock.destroy();
      }
    }
    ct.xdrs.ops.destroy(ct.xdrs);
    // TODO: delete instance of CLIENT
  },
  control: (cl: ClientTCP, request: clnt_control, data: { value: any }) => {
    const ct = cl.private;

    switch (request) {
      case clnt_control.CLSET_FD_CLOSE:
        ct.closeit = bool_t.TRUE;
        break;
      case clnt_control.CLSET_FD_NCLOSE:
        ct.closeit = bool_t.FALSE;
        break;
      case clnt_control.CLSET_TIMEOUT:
        ct.wait = data.value as timeval;
        ct.waitset = bool_t.TRUE;
        break;
      case clnt_control.CLGET_TIMEOUT:
        const timeout: timeval = data.value as timeval;
        timeout.sec = ct.wait.sec;
        timeout.usec = ct.wait.usec;
        break;
      case clnt_control.CLGET_SERVER_ADDR:
        const addr: sockaddr_in = data.value as sockaddr_in;
        addr.addr = ct.addr.addr;
        addr.family = ct.addr.family;
        addr.port = ct.addr.port;
        break;
      case clnt_control.CLGET_FD:
        data.value = ct.sock;
        break;
      case clnt_control.CLGET_XID: /**
       * use the knowledge that xid is the
       * first element in the call structure *.
       * This will get the xid of the PREVIOUS call
       */ {
        data.value = ct.mcall.xid;
        break;
      }

      case clnt_control.CLSET_XID:
        /** This will set the xid of the NEXT call */
        {
          ct.mcall.xid = data.value - 1;
          break;
        }
        /** decrement by 1 as clnttcp_call() increments once */
        break;
      case clnt_control.CLGET_VERS: /**
       * This RELIES on the information that, in the call body,
       * the version number field is the fifth field from the
       * beginning of the RPC header. MUST be changed if the
       * call_struct is changed
       */ {
        break;
      }
      case clnt_control.CLSET_VERS: {
        ct.mcall.vers = data.value;
        break;
      }

      case clnt_control.CLGET_PROG: /**
       * This RELIES on the information that, in the call body,
       * the program number field is the  field from the
       * beginning of the RPC header. MUST be changed if the
       * call_struct is changed
       */ {
        data.value = ct.mcall.prog;
        break;
      }

      case clnt_control.CLSET_PROG: {
        ct.mcall.prog = data.value;
        break;
      }

      default:
        return bool_t.FALSE;
    }
    return bool_t.TRUE;
  },
};

interface ct_data {
  sock: Socket | null;
  closeit: bool_t;
  wait: timeval;
  /** Wait set by clnt_control? */
  waitset: bool_t;
  addr: sockaddr_in;
  error: rpc_err;
  /** marshalled callmsg size of MCALL_MSG_SIZE  */
  mcall: MCALL;
  /** Pos after marshal */
  mpos: number;
  xdrs: XDR;
}

const MCALL_MSG_SIZE = 24;

class MCALL {
  buffer: ArrayBuffer;
  private view: DataView;

  constructor() {
    this.buffer = new ArrayBuffer(MCALL_MSG_SIZE);
    this.view = new DataView(this.buffer);
  }

  get xid(): number {
    return this.view.getUint32(0 * BYTES_PER_XDR_UNIT, false);
  }
  set xid(value: number) {
    this.view.setUint32(0 * BYTES_PER_XDR_UNIT, value, false);
  }

  get direction(): number {
    return this.view.getUint32(1 * BYTES_PER_XDR_UNIT, false);
  }
  set direction(value: number) {
    this.view.setUint32(1 * BYTES_PER_XDR_UNIT, value, false);
  }

  get rpcvers(): number {
    return this.view.getUint32(2 * BYTES_PER_XDR_UNIT, false);
  }
  set rpcvers(value: number) {
    this.view.setUint32(2 * BYTES_PER_XDR_UNIT, value, false);
  }

  get prog(): number {
    return this.view.getUint32(3 * BYTES_PER_XDR_UNIT, false);
  }
  set prog(value: number) {
    this.view.setUint32(3 * BYTES_PER_XDR_UNIT, value, false);
  }

  get vers(): number {
    return this.view.getUint32(4 * BYTES_PER_XDR_UNIT, false);
  }
  set vers(value: number) {
    this.view.setUint32(4 * BYTES_PER_XDR_UNIT, value, false);
  }
}
/** async version of __connect */
function __connect(sockp: Socket, raddr: sockaddr_in): Promise<number> {
  return new Promise((resolve) => {
    if (!sockp) return resolve(-1);

    sockp.once("connect", () => resolve(0));
    sockp.once("error", (err) => resolve(-1));
    sockp.connect({
      port: raddr.port,
      family: raddr.family,
      host: raddr.addr,
    });
  });
}

function readtcp(ctptr: ct_data, buf: ArrayBuffer, len: number): number {
  console.log(`Let's read tcp stream`);
  return 0;
}

function writetcp(ctptr: ct_data, buf: ArrayBuffer, len: number): number {
  console.log(`Let's read tcp stream`);
  return 0;
}
