import { sockaddr_in, timeval } from "../utils/types";
import { CLIENT } from "./clnt";
import { Socket } from "net";
export class ClientUDP {
  static create(
    raddr: sockaddr_in,
    prog: number,
    vers: number,
    wait: timeval,
    sockp: Socket | null,
    sendsz: number,
    recvsz: number
  ): CLIENT | null {
    console.log("Construction of UDP Client", arguments);
    return this.bufCreate(raddr, prog, vers, wait, sockp, sendsz, recvsz, 0);
  }
  private static bufCreate(
    raddr: sockaddr_in,
    prog: number,
    vers: number,
    wait: timeval,
    sockp: Socket | null,
    sendsz: number,
    recvsz: number,
    flags: number
  ): CLIENT | null {
    if (raddr) {
    }

    return null;
  }
  constructor() {}
}
