import EventEmitter from "events";
import { AUTH } from "../auth/auth";
import { rpc_err, timeval } from "../utils/types";
import { xdrproc_t } from "../xdr/xdr";

export interface CLIENT {
  /** Authenticator */
  auth: AUTH;
  ops: cl_ops;
  /** Private stuff */
  private: any;
}

export interface cl_ops {
  /** Call remote procedure */
  call: (
    rh: CLIENT,
    proc: number,
    xdr_args: xdrproc_t,
    args_ptr: any,
    xdr_results: xdrproc_t,
    results_ptr: any,
    timeout: timeval
  ) => clnt_stat;
  /** Abort a call */
  abort: (rh: CLIENT) => void;
  /** Get specific error code */
  geterr: (rh: CLIENT) => rpc_err;
  /** Frees results */
  freeres: (rh: CLIENT, xres: xdrproc_t, resp: any) => void;
  /** Destroy this structure */
  destroy: (rh: CLIENT) => void;
  /** The ioctl() of rpc, data - is object to SET/GET */
  control: (rh: CLIENT, rq: number, data: { value: any }) => void;
}
export enum clnt_stat {
  /** Call succeeded */
  RPC_SUCCESS = 0,

  // Local errors
  /** Can't encode arguments */
  RPC_CANTENCODEARGS = 1,
  /** Can't decode results */
  RPC_CANTDECODERES = 2,
  /** Failure in sending call */
  RPC_CANTSEND = 3,
  /** Failure in receiving result */
  RPC_CANTRECV = 4,
  /** Call timed out */
  RPC_TIMEDOUT = 5,

  // Remote errors
  /** RPC versions not compatible */
  RPC_VERSMISMATCH = 6,
  /** Authentication error */
  RPC_AUTHERROR = 7,
  /** Program not available */
  RPC_PROGUNAVAIL = 8,
  /** Program version mismatched */
  RPC_PROGVERSMISMATCH = 9,
  /** Procedure unavailable */
  RPC_PROCUNAVAIL = 10,
  /** Decode arguments error */
  RPC_CANTDECODEARGS = 11,
  /** Generic "other problem" */
  RPC_SYSTEMERROR = 12,

  // callrpc & clnt_create errors
  /** Unknown host name */
  RPC_UNKNOWNHOST = 13,
  /** Portmapper failed in its call */
  RPC_RPCBFAILURE = 14,
  /** Remote program is not registered */
  RPC_PROGNOTREGISTERED = 15,
  /** Unspecified error */
  RPC_FAILED = 16,
  /** Unknown protocol */
  RPC_UNKNOWNPROTO = 17,
  /** Interrupted */
  RPC_INTR = 18,
  /** Remote address unknown */
  RPC_UNKNOWNADDR = 19,
  /** TLI error */
  RPC_TLIERROR = 20,
  /** Broadcasting not supported */
  RPC_NOBROADCAST = 21,
  /** Name to address translation failed */
  RPC_N2AXLATEFAILURE = 22,
  /** UDP error */
  RPC_UDERROR = 23,

  // Asynchronous errors
  /** Call in progress */
  RPC_INPROGRESS = 24,
  /** Stale reach handle */
  RPC_STALERACHANDLE = 25,
}

/**
 * Control operations that apply to all transports.
 *
 * Note: options marked XXX are no-ops in this implementation of RPC.
 * They exist in TI-RPC but can't be implemented here since they
 * depend on STREAMS/TLI, which we don't have.
 */
export enum clnt_control {
  /** Set timeout (timeval) */
  CLSET_TIMEOUT = 1,
  /** Get timeout (timeval) */
  CLGET_TIMEOUT = 2,
  /** Get server's address (sockaddr) */
  CLGET_SERVER_ADDR = 3,

  // Connectionless only control operations
  /** set retry timeout (timeval) */
  CLSET_RETRY_TIMEOUT = 4,
  /** get retry timeout (timeval) */
  CLGET_RETRY_TIMEOUT = 5,

  /** Get connection's file descriptor */
  CLGET_FD = 6,
  /** Get server's address (netbuf) — XXX no-op */
  CLGET_SVC_ADDR = 7,
  /** Close fd while clnt_destroy */
  CLSET_FD_CLOSE = 8,
  /** Do not close fd while clnt_destroy */
  CLSET_FD_NCLOSE = 9,

  /** Get XID */
  CLGET_XID = 10,

  /** Set XID */
  CLSET_XID = 11,

  /** Get version number */
  CLGET_VERS = 12,

  /** Set version number */
  CLSET_VERS = 13,

  /** Get program number */
  CLGET_PROG = 14,

  /** Set program number */
  CLSET_PROG = 15,

  /** Get server's address (netbuf) — XXX no-op */
  CLSET_SVC_ADDR = 16,

  /** Push timod if not already present — XXX no-op */
  CLSET_PUSH_TIMOD = 17,

  /** Pop timod — XXX no-op */
  CLSET_POP_TIMOD = 18,
}
