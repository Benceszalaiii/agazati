"use client";

import { useId, useState } from "react";
import { IconArrowRight } from "@tabler/icons-react";
import { calculateIpv4Subnet } from "@/lib/ipv4";

const defaultAddress = "10.0.0.1";
const defaultPrefix = "24";
const octet = "([0-9]{1,2}|[01][0-9]{2}|2[0-4][0-9]|25[0-5])";
const ipv4Pattern = octet + "(\\." + octet + "){3}";

const copy = {
  en: {
    address: "IPv4 address", prefix: "Prefix length", calculate: "Calculate",
    results: "Subnet results", network: "Network address", mask: "Subnet mask",
    range: "Usable range", broadcast: "Broadcast address", length: "Total addresses",
    hosts: "Usable addresses", public: "Public address", private: "Private address",
    yes: "Yes", no: "No",
    invalid: "Enter four numbers between 0 and 255, separated by dots.",
  },
  hu: {
    address: "IPv4-cím", prefix: "Előtag (0–32 bit)", calculate: "Számolás",
    results: "Az alhálózat adatai", network: "Hálózati cím", mask: "Alhálózati maszk",
    range: "Első és utolsó kiosztható cím", broadcast: "Szórási cím", length: "Összes cím",
    hosts: "Kiosztható címek száma", public: "Publikus cím", private: "Privát cím",
    yes: "Igen", no: "Nem",
    invalid: "Adj meg négy 0 és 255 közötti számot ponttal elválasztva.",
  },
};

export default function IpCalculator({ lang = "en" }) {
  const id = useId();
  const labels = copy[lang] ?? copy.en;
  const [ipv4, setIpv4] = useState(defaultAddress);
  const [prefix, setPrefix] = useState(defaultPrefix);
  const [subnet, setSubnet] = useState(() => calculateIpv4Subnet(defaultAddress, defaultPrefix));

  function handleSubmit(event) {
    event.preventDefault();
    const result = calculateIpv4Subnet(ipv4, prefix);
    if (result) setSubnet(result);
  }

  const results = [
    [labels.network, subnet.networkAddress],
    [labels.mask, subnet.subnetMask],
    [labels.range, <>{subnet.firstAddress} <span aria-hidden="true">–</span> {subnet.lastAddress}</>],
    [labels.broadcast, subnet.broadcastAddress],
    [labels.length, subnet.length],
    [labels.hosts, subnet.numHosts],
    [labels.public, subnet.isPublic ? labels.yes : labels.no],
    [labels.private, subnet.isPrivate ? labels.yes : labels.no],
  ];

  return (
    <div className="subnet-calculator">
      <form className="subnet-form" onSubmit={handleSubmit}>
        <label htmlFor={id + "-address"}>
          {labels.address}
          <input
            id={id + "-address"}
            name="ipv4"
            type="text"
            autoComplete="off"
            spellCheck={false}
            maxLength={15}
            pattern={ipv4Pattern}
            title={labels.invalid}
            value={ipv4}
            onChange={(event) => setIpv4(event.target.value)}
            required
          />
        </label>
        <label htmlFor={id + "-prefix"}>
          {labels.prefix}
          <input
            id={id + "-prefix"}
            name="prefix"
            type="number"
            min={0}
            max={32}
            value={prefix}
            onChange={(event) => setPrefix(event.target.value)}
            required
          />
        </label>
        <button className="study-button" type="submit">
          {labels.calculate} <IconArrowRight size={19} aria-hidden="true" />
        </button>
      </form>
      <section className="subnet-results" aria-labelledby={id + "-results"} aria-live="polite">
        <h2 id={id + "-results"}>{labels.results}</h2>
        <dl>
          {results.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
