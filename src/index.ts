import EventEmitter from "events";
import * as Utils from "./rpc/utils/utils";
import { CLIENT } from "./rpc/clnt/clnt";

import { ClientTCP } from "./rpc/clnt/clnt_tcp";
import { SVCXPRT } from "./rpc/svc/svc";
import { sockaddr_in, timeval } from "./rpc/utils/types";
import { ClientUDP } from "./rpc/clnt/clnt_udp";
export class SunRPCClient {
  client: CLIENT | null = null;
  constructor(hostname: string, prog: number, vers: number, proto: Protocol) {
    let sin: sockaddr_in | null = null;
    const timeout: timeval = {
      sec: 0,
      usec: 0,
    };
    console.log(arguments);
    this.client = null;
    switch (proto) {
      case Protocol.TCP:
        sin = Utils.rpc_getHostByName(hostname); /// can be done inside Socket from ::net
        if (sin === null) break;
        this.client = ClientTCP.create(sin, prog, vers, null, 0, 0);
        break;
      case Protocol.UDP:
        timeout.sec = 5;
        timeout.usec = 0;
        // this.client = ClientUDP.create()
        break;
      case Protocol.UNIX:
        break;
      default:
        break;
    }
  }
}

export class SunPRCServer extends EventEmitter {
  server: SVCXPRT | null;
  constructor(proto: Protocol) {
    super();
    this.server = null;
  }
}

enum Protocol {
  TCP = "tcp",
  UDP = "udp",
  UNIX = "unix",
}

const clnt = new SunRPCClient("mt-pb-01", 0x60985, 0xf, Protocol.TCP);
