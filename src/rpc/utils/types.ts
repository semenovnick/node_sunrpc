import { clnt_stat } from "../clnt/clnt";
import { auth_stat } from "../auth/auth";
import { AddressInfo } from "net";

export const sockaddr_in_null: sockaddr_in = {
  family: 0,
  port: 0,
  addr: "",
};
/** aka AddressInfo from ::net */
export interface sockaddr_in {
  family: number;
  port: number;
  addr: string;
}
export const rpc_err_null: rpc_err = {
  status: clnt_stat.RPC_SUCCESS,
};

export interface rpc_err<T extends Error = Error> {
  status: clnt_stat;
  /** Related system error */
  errno?: number;
  /** Why the auth error occurred */
  why?: auth_stat;
  vers?: {
    /** Lowest version supported */
    low: number;
    /** Highest version supported */
    high: number;
  };
  /** Life boot & debugging only */
  lb?: {
    s1: number;
    s2: number;
  };
  error?: T;
}

export const tv_null: timeval = {
  sec: 0,
  usec: 0,
};

export type timeval = {
  sec: number;
  usec: number;
};

export enum bool_t {
  FALSE = 0,
  TRUE = 1,
}

/** IP protocol numbers (from Linux headers). */
export enum IPPROTO {
  /** Dummy protocol for TCP */
  IP = 0, // 0x00
  /** IPv6 Hop-by-Hop options */
  HOPOPTS = 0, // 0x00
  /** Internet Control Message Protocol */
  ICMP = 1, // 0x01
  /** Internet Group Management Protocol */
  IGMP = 2, // 0x02
  /** IPIP tunnels (older KA9Q tunnels use 94) */
  IPIP = 4, // 0x04
  /** Transmission Control Protocol */
  TCP = 6, // 0x06
  /** Exterior Gateway Protocol */
  EGP = 8, // 0x08
  /** PUP protocol */
  PUP = 12, // 0x0C
  /** User Datagram Protocol */
  UDP = 17, // 0x11
  /** XNS IDP protocol */
  IDP = 22, // 0x16
  /** SO Transport Protocol Class 4 */
  TP = 29, // 0x1D
  /** Datagram Congestion Control Protocol */
  DCCP = 33, // 0x21
  /** IPv6 header */
  IPV6 = 41, // 0x29
  /** IPv6 routing header */
  ROUTING = 43, // 0x2B
  /** IPv6 fragmentation header */
  FRAGMENT = 44, // 0x2C
  /** Reservation Protocol */
  RSVP = 46, // 0x2E
  /** General Routing Encapsulation */
  GRE = 47, // 0x2F
  /** Encapsulating security payload */
  ESP = 50, // 0x32
  /** Authentication header */
  AH = 51, // 0x33
  /** ICMPv6 */
  ICMPV6 = 58, // 0x3A
  /** IPv6 no next header */
  NONE = 59, // 0x3B
  /** IPv6 destination options */
  DSTOPTS = 60, // 0x3C
  /** Multicast Transport Protocol */
  MTP = 92, // 0x5C
  /** IP option pseudo header for BEET */
  BEETPH = 94, // 0x5E
  /** Encapsulation Header */
  ENCAP = 98, // 0x62
  /** Protocol Independent Multicast */
  PIM = 103, // 0x67
  /** Compression Header Protocol */
  COMP = 108, // 0x6C
  /** Layer 2 Tunnelling Protocol */
  L2TP = 115, // 0x73
  /** Stream Control Transmission Protocol */
  SCTP = 132, // 0x84
  /** IPv6 mobility header */
  MH = 135, // 0x87
  /** UDP-Lite protocol */
  UDPLITE = 136, // 0x88
  /** MPLS in IP */
  MPLS = 137, // 0x89
  /** Ethernet-within-IPv6 Encapsulation */
  ETHERNET = 143, // 0x8F
  /** Raw IP packets */
  RAW = 255, // 0xFF
  /** Multipath TCP connection */
  MPTCP = 262, // 0x106
}

/** Protocol families (PF_*) */
export enum PF {
  /** Unspecified. */
  UNSPEC = 0, // 0x00
  /** Local to host (pipes and file-domain). */
  LOCAL = 1, // 0x01
  /** POSIX name for PF_LOCAL.  */
  UNIX = 1, // 0x01
  /** Another non-standard name for PF_LOCAL.  */
  FILE = 1, // 0x01
  /** IP protocol family. */
  INET = 2, // 0x02
  /** Amateur Radio AX.25. */
  AX25 = 3, // 0x03
  /** Novell Internet Protocol. */
  IPX = 4, // 0x04
  /** Appletalk DDP. */
  APPLETALK = 5, // 0x05
  /** Amateur radio NetROM. */
  NETROM = 6, // 0x06
  /** Multiprotocol bridge. */
  BRIDGE = 7, // 0x07
  /** ATM PVCs. */
  ATMPVC = 8, // 0x08
  /** Reserved for X.25 project. */
  X25 = 9, // 0x09
  /** IP version 6. */
  INET6 = 10, // 0x0A
  /** Amateur Radio X.25 PLP. */
  ROSE = 11, // 0x0B
  /** Reserved for DECnet project. */
  DECnet = 12, // 0x0C
  /** Reserved for 802.2LLC project. */
  NETBEUI = 13, // 0x0D
  /** Security callback pseudo AF. */
  SECURITY = 14, // 0x0E
  /** PF_KEY key management API. */
  KEY = 15, // 0x0F
  /** Netlink sockets. */
  NETLINK = 16, // 0x10
  /** Packet family. */
  PACKET = 17, // 0x11
  /** Ash. */
  ASH = 18, // 0x12
  /** Acorn Econet. */
  ECONET = 19, // 0x13
  /** ATM SVCs. */
  ATMSVC = 20, // 0x14
  /** RDS sockets. */
  RDS = 21, // 0x15
  /** Linux SNA Project. */
  SNA = 22, // 0x16
  /** IRDA sockets. */
  IRDA = 23, // 0x17
  /** PPPoX sockets. */
  PPPOX = 24, // 0x18
  /** Wanpipe API sockets. */
  WANPIPE = 25, // 0x19
  /** Linux LLC. */
  LLC = 26, // 0x1A
  /** Native InfiniBand address. */
  IB = 27, // 0x1B
  /** MPLS. */
  MPLS = 28, // 0x1C
  /** Controller Area Network. */
  CAN = 29, // 0x1D
  /** TIPC sockets. */
  TIPC = 30, // 0x1E
  /** Bluetooth sockets. */
  BLUETOOTH = 31, // 0x1F
  /** IUCV sockets. */
  IUCV = 32, // 0x20
  /** RxRPC sockets. */
  RXRPC = 33, // 0x21
  /** mISDN sockets. */
  ISDN = 34, // 0x22
  /** Phonet sockets. */
  PHONET = 35, // 0x23
  /** IEEE 802.15.4 sockets. */
  IEEE802154 = 36, // 0x24
  /** CAIF sockets. */
  CAIF = 37, // 0x25
  /** Algorithm sockets. */
  ALG = 38, // 0x26
  /** NFC sockets. */
  NFC = 39, // 0x27
  /** vSockets. */
  VSOCK = 40, // 0x28
  /** Kernel Connection Multiplexor. */
  KCM = 41, // 0x29
  /** Qualcomm IPC Router. */
  QIPCRTR = 42, // 0x2A
  /** SMC sockets. */
  SMC = 43, // 0x2B
  /** XDP sockets. */
  XDP = 44, // 0x2C
  /** Management component transport protocol. */
  MCTP = 45, // 0x2D
  /** For now... */
  MAX = 46, // 0x2E
}

/** Address families (AF_*), mapped to PF */
export enum AF {
  /** Unspecified. */
  UNSPEC = PF.UNSPEC, // 0x00
  /** Local to host (pipes and file-domain). */
  LOCAL = PF.LOCAL, // 0x01
  /** POSIX name for LOCAL. */
  UNIX = PF.UNIX, // 0x01
  /** Another non-standard name for LOCAL. */
  FILE = PF.FILE, // 0x01
  /** IP protocol family. */
  INET = PF.INET, // 0x02
  /** Amateur Radio AX.25. */
  AX25 = PF.AX25, // 0x03
  /** Novell Internet Protocol. */
  IPX = PF.IPX, // 0x04
  /** Appletalk DDP. */
  APPLETALK = PF.APPLETALK, // 0x05
  /** Amateur radio NetROM. */
  NETROM = PF.NETROM, // 0x06
  /** Multiprotocol bridge. */
  BRIDGE = PF.BRIDGE, // 0x07
  /** ATM PVCs. */
  ATMPVC = PF.ATMPVC, // 0x08
  /** Reserved for X.25 project. */
  X25 = PF.X25, // 0x09
  /** IP version 6. */
  INET6 = PF.INET6, // 0x0A
  /** Amateur Radio X.25 PLP. */
  ROSE = PF.ROSE, // 0x0B
  /** Reserved for DECnet project. */
  DECnet = PF.DECnet, // 0x0C
  /** Reserved for 802.2LLC project. */
  NETBEUI = PF.NETBEUI, // 0x0D
  /** Security callback pseudo AF. */
  SECURITY = PF.SECURITY, // 0x0E
  /** PF_KEY key management API. */
  KEY = PF.KEY, // 0x0F
  /** Netlink sockets. */
  NETLINK = PF.NETLINK, // 0x10
  /** Alias to emulate 4.4BSD. */
  ROUTE = PF.NETLINK, // 0x10
  /** Packet family. */
  PACKET = PF.PACKET, // 0x11
  /** Ash. */
  ASH = PF.ASH, // 0x12
  /** Acorn Econet. */
  ECONET = PF.ECONET, // 0x13
  /** ATM SVCs. */
  ATMSVC = PF.ATMSVC, // 0x14
  /** RDS sockets. */
  RDS = PF.RDS, // 0x15
  /** Linux SNA Project. */
  SNA = PF.SNA, // 0x16
  /** IRDA sockets. */
  IRDA = PF.IRDA, // 0x17
  /** PPPoX sockets. */
  PPPOX = PF.PPPOX, // 0x18
  /** Wanpipe API sockets. */
  WANPIPE = PF.WANPIPE, // 0x19
  /** Linux LLC. */
  LLC = PF.LLC, // 0x1A
  /** Native InfiniBand address. */
  IB = PF.IB, // 0x1B
  /** MPLS. */
  MPLS = PF.MPLS, // 0x1C
  /** Controller Area Network. */
  CAN = PF.CAN, // 0x1D
  /** TIPC sockets. */
  TIPC = PF.TIPC, // 0x1E
  /** Bluetooth sockets. */
  BLUETOOTH = PF.BLUETOOTH, // 0x1F
  /** IUCV sockets. */
  IUCV = PF.IUCV, // 0x20
  /** RxRPC sockets. */
  RXRPC = PF.RXRPC, // 0x21
  /** mISDN sockets. */
  ISDN = PF.ISDN, // 0x22
  /** Phonet sockets. */
  PHONET = PF.PHONET, // 0x23
  /** IEEE 802.15.4 sockets. */
  IEEE802154 = PF.IEEE802154, // 0x24
  /** CAIF sockets. */
  CAIF = PF.CAIF, // 0x25
  /** Algorithm sockets. */
  ALG = PF.ALG, // 0x26
  /** NFC sockets. */
  NFC = PF.NFC, // 0x27
  /** vSockets. */
  VSOCK = PF.VSOCK, // 0x28
  /** Kernel Connection Multiplexor. */
  KCM = PF.KCM, // 0x29
  /** Qualcomm IPC Router. */
  QIPCRTR = PF.QIPCRTR, // 0x2A
  /** SMC sockets. */
  SMC = PF.SMC, // 0x2B
  /** XDP sockets. */
  XDP = PF.XDP, // 0x2C
  /** Management component transport protocol. */
  MCTP = PF.MCTP, // 0x2D
  /** For now... */
  MAX = PF.MAX, // 0x2E
}
