import ipaddr, { type IPv4 } from "ipaddr.js";

function offsetLastOctet(address: IPv4, offset: number) {
  const [first, second, third, last] = address.toByteArray();
  return [first, second, third, last + offset].join(".");
}

export function calculateIpv4Subnet(address: string, prefix: string | number) {
  if (!/^\d{1,3}(\.\d{1,3}){3}$/.test(address) || prefix === "") {
    return;
  }

  const decimalAddress = address.split(".").map(Number).join(".");
  const prefixLength = Number(prefix);
  if (
    !ipaddr.IPv4.isValidFourPartDecimal(decimalAddress) ||
    !Number.isInteger(prefixLength) || prefixLength < 0 || prefixLength > 32
  ) {
    return;
  }

  const cidr = `${decimalAddress}/${prefixLength}`;
  const network = ipaddr.IPv4.networkAddressFromCIDR(cidr);
  const broadcast = ipaddr.IPv4.broadcastAddressFromCIDR(cidr);
  const range = network.range();
  const length = 2 ** (32 - prefixLength);

  return {
    networkAddress: network.toString(),
    subnetMask: ipaddr.IPv4.subnetMaskFromPrefixLength(prefixLength).toString(),
    firstAddress: length > 2 ? offsetLastOctet(network, 1) : network.toString(),
    lastAddress: length > 2 ? offsetLastOctet(broadcast, -1) : broadcast.toString(),
    broadcastAddress: broadcast.toString(),
    length,
    numHosts: length > 2 ? length - 2 : length,
    isPublic: range === "unicast",
    isPrivate: range === "private" || range === "loopback" || range === "linkLocal",
  };
}
