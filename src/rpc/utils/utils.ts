import { AF, rpc_err, sockaddr_in } from "./types";
import dns from "dns";
export function rpc_getHostByName(hostname: string): sockaddr_in | null {
  let result = null;
  dns.lookup(
    hostname,
    { family: getNodeFamily(AF.INET), all: false },
    (err, addresses) => {
      console.log(err);
      if (err) return;

      result = {
        family: getNodeFamily(AF.INET), // AF_INET
        port: 0,
        addr: addresses[0],
      };
    }
  );
  return result;
}

export function _create_xid(): number {
  const pid = process.pid;
  const currentTime = Math.floor(Date.now() / 1000);
  const xid = (pid ^ currentTime) & 0xffffffff; // make in 4 bytes only
  return xid;
}

export function getNodeFamily(cFamily: AF): number {
  switch (cFamily) {
    case AF.INET:
      return 4;
    case AF.INET6:
      return 6;
    default:
      return 0;
  }
}
