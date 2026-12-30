window.HUB_DATA = {
 "title": "Master Computer Networks 2027",
 "subtitle": "Self-Paced Web Video Series · From URL to Fiber",
 "built": "2026-12-30",
 "framing": "LAB · Free Self-Study · Synthetic Kokoro Dual-Trainer Audio (am_michael & af_bella)",
 "credit": "Topic outline inspired by @Avishekk_ (X, Dec 30, 2026). All explanations, animated flows, scripts, PDFs & quizzes are original.",
 "totalSeconds": 2429.6,
 "totalLabel": "40m 29s",
 "episodes": [
  {
   "ep": 1,
   "code": "EP01",
   "title": "OSI vs TCP/IP, Encapsulation & The URL Journey",
   "subtitle": "From browser URL bar to fiber frames: headers, MTU/MSS math, RTT budgets, and BDP",
   "module": "Module 1 · Foundations",
   "moduleNum": 1,
   "duration": 286.82,
   "durationLabel": "4:46",
   "src": "media/EP01.mp4",
   "poster": "media/EP01_poster.png",
   "pdf": "pdfs/EP01_cheatsheet.pdf",
   "vtt": "media/EP01.vtt",
   "method": "Trace every network bug bottom-up (L1-L7) or top-down (URL -> DNS -> TCP -> TLS -> HTTP) and isolate which layer's header or RTT stalled.",
   "tip": "Always calculate Bandwidth-Delay Product (BDP = Bandwidth x RTT) before blaming a 'slow pipe' — a 1 Gbps link with 100 ms RTT needs 12.5 MB of window in flight.",
   "trap": "Assuming 1500-byte Ethernet MTU means 1500 bytes of application data: subtracting 20B IPv4 + 20B TCP leaves 1460B MSS, and VPN/GRE overhead shrinks it further.",
   "cheatsheet": {
    "objective": "Map OSI 7 layers to TCP/IP 4 layers, calculate header overhead and TCP MSS from MTU, and account for every round trip in a cold HTTPS URL load.",
    "key_points": [
     "TCP/IP 4 layers (Link, Internet, Transport, Application) map cleanly to OSI 1-2, 3, 4, and 5-7.",
     "Encapsulation wraps data outward at sender (HTTP -> TCP -> IP -> Ethernet) and decapsulates inward at receiver.",
     "Switches forward at L2 using destination MAC; Routers rewrite L2 headers every hop and decrement IP TTL/Hop Limit.",
     "Standard Ethernet MTU = 1500B payload (14B header + 4B FCS untagged). TCP MSS = 1500 - 20(IPv4) - 20(TCP) = 1460B.",
     "Cold HTTPS over TCP costs DNS + 1 RTT TCP + 1 RTT TLS 1.3 + 1 RTT HTTP = 3+ RTTs before first byte.",
     "Total delay = Propagation + Transmission + Queueing + Processing. BDP = Bandwidth x RTT."
    ],
    "formulas_commands": "MSS = MTU - IP_hdr - TCP_hdr (1500 - 20 - 20 = 1460B) | BDP (bytes) = (Bandwidth_bps x RTT_s) / 8 | tracepath example.com (checks Path MTU)",
    "worked_example": "On a 100 Mbps link with 80 ms RTT, BDP = (100,000,000 x 0.08) / 8 = 1,000,000 bytes (1 MB). If TCP receive window is stuck at 64 KB, throughput caps at 64 KB / 0.08 s = 6.4 Mbps!"
   },
   "quiz": [
    {
     "q": "What is the standard TCP Maximum Segment Size (MSS) over untagged Ethernet (MTU 1500) with IPv4 and no IP/TCP options?",
     "opts": [
      "1500 bytes",
      "1480 bytes",
      "1460 bytes",
      "1440 bytes"
     ],
     "ans": 2,
     "exp": "RFC 894 sets Ethernet payload MTU to 1500 bytes. Subtracting minimum 20B IPv4 and 20B TCP headers leaves 1460 bytes of TCP payload."
    },
    {
     "q": "What happens to the Ethernet frame header when a packet crosses an L3 router?",
     "opts": [
      "It stays unchanged end-to-end",
      "The router strips the old L2 header and writes a new L2 header for the next link",
      "Only the destination IP is rewritten",
      "The TCP port is incremented"
     ],
     "ans": 1,
     "exp": "L2 MAC headers are link-local. Every router decapsulates the incoming frame, decrements TTL, looks up next hop, and builds a new L2 frame."
    },
    {
     "q": "How many round trips (RTTs) after DNS does a typical cold HTTPS request over TCP + TLS 1.3 take to receive the first HTTP response?",
     "opts": [
      "1 RTT",
      "2 RTTs",
      "3 RTTs",
      "5 RTTs"
     ],
     "ans": 2,
     "exp": "TCP 3-way handshake (1 RTT) + TLS 1.3 full handshake (1 RTT) + HTTP request/response (1 RTT) = 3 RTTs after DNS."
    },
    {
     "q": "Which delay component is determined by the speed of light in fiber divided by physical distance?",
     "opts": [
      "Transmission delay",
      "Propagation delay",
      "Queueing delay",
      "Processing delay"
     ],
     "ans": 1,
     "exp": "Propagation delay = distance / propagation speed (~200,000 km/s in fiber). Bandwidth controls transmission delay (bits / rate), not propagation."
    },
    {
     "q": "A 1 Gbps link with 40 ms RTT has what Bandwidth-Delay Product (BDP)?",
     "opts": [
      "500 KB",
      "5 MB",
      "40 MB",
      "125 KB"
     ],
     "ans": 1,
     "exp": "BDP = (1,000,000,000 bps x 0.04 s) / 8 = 5,000,000 bytes (5 MB) of data in flight needed to fill the pipe."
    },
    {
     "q": "Which layer uses port numbers to demultiplex ordered byte streams to applications?",
     "opts": [
      "Link Layer (L2)",
      "Internet Layer (L3)",
      "Transport Layer (L4)",
      "Physical Layer (L1)"
     ],
     "ans": 2,
     "exp": "Layer 4 (TCP/UDP) uses 16-bit source and destination port numbers to route segments to the right socket/process."
    }
   ],
   "qa": {
    "lufs": -16.1,
    "dbtp": -3.2,
    "cues": 65,
    "dark_frames": 0
   },
   "cues": [
    {
     "start": 1.4,
     "end": 6.6,
     "text": "Alex: Welcome to Master Computer Networks 2027, Episode One. Every network"
    },
    {
     "start": 6.62,
     "end": 12.28,
     "text": "packet you will ever debug lives inside one four-layer TCP/IP stack: Link,"
    },
    {
     "start": 12.3,
     "end": 15.121,
     "text": "Internet, Transport, and Application."
    },
    {
     "start": 15.341,
     "end": 19.84,
     "text": "Maya: People memorize the seven-layer OSI model for exams, then get confused in"
    },
    {
     "start": 19.86,
     "end": 24.421,
     "text": "production. Map them once: OSI layers one and two are Link, layer three is"
    },
    {
     "start": 24.441,
     "end": 28.816,
     "text": "Internet, layer four is Transport, and five through seven collapse into"
    },
    {
     "start": 28.836,
     "end": 29.559,
     "text": "Application."
    },
    {
     "start": 29.779,
     "end": 34.163,
     "text": "Alex: Each layer has one job and one device. Switches live at layer two,"
    },
    {
     "start": 34.183,
     "end": 39.1,
     "text": "forwarding frames by destination MAC address. Routers live at layer three,"
    },
    {
     "start": 39.12,
     "end": 42.303,
     "text": "reading destination IP and picking the next hop."
    },
    {
     "start": 42.523,
     "end": 47.623,
     "text": "Maya: And here is the number every engineer knows cold: standard untagged"
    },
    {
     "start": 47.643,
     "end": 53.278,
     "text": "Ethernet carries a 1500-byte IP packet. Subtract a 20-byte IPv4 header and"
    },
    {
     "start": 53.298,
     "end": 58.169,
     "text": "20-byte TCP header, and your Maximum Segment Size is 1460 bytes."
    },
    {
     "start": 58.609,
     "end": 63.792,
     "text": "Alex: Watch this animated stack. When your browser sends an HTTP request, each"
    },
    {
     "start": 63.812,
     "end": 68.85,
     "text": "layer wraps the payload like nesting envelopes: HTTP gets a TCP header"
    },
    {
     "start": 68.87,
     "end": 74.125,
     "text": "with port 443, then an IPv4 header with source and destination addresses,"
    },
    {
     "start": 74.145,
     "end": 75.788,
     "text": "then an Ethernet frame."
    },
    {
     "start": 76.008,
     "end": 80.387,
     "text": "Maya: Notice what changes at every router hop along the fiber: the IP source and"
    },
    {
     "start": 80.407,
     "end": 84.60900000000001,
     "text": "destination stay intact end to end, but the Ethernet header is stripped"
    },
    {
     "start": 84.629,
     "end": 88.652,
     "text": "and rebuilt for the next physical link, and the IP TTL drops by one."
    },
    {
     "start": 88.872,
     "end": 93.59899999999999,
     "text": "Alex: If TTL ever hits zero, the router drops the packet and sends an ICMP Time"
    },
    {
     "start": 93.619,
     "end": 97.956,
     "text": "Exceeded message back. That single rule prevents routing loops from"
    },
    {
     "start": 97.976,
     "end": 100.75200000000001,
     "text": "melting the internet and powers traceroute."
    },
    {
     "start": 100.97200000000001,
     "end": 106.374,
     "text": "Maya: And remember VPNs and TLS: WireGuard or IPsec tunnels add outer headers,"
    },
    {
     "start": 106.394,
     "end": 111.87100000000001,
     "text": "shrinking effective MTU below 1500. If Path MTU Discovery is blocked by a"
    },
    {
     "start": 111.89099999999999,
     "end": 114.88300000000001,
     "text": "firewall, large packets silently vanish."
    },
    {
     "start": 115.32300000000001,
     "end": 120.362,
     "text": "Alex: Now trace a cold HTTPS visit from scratch. Step one parses the scheme,"
    },
    {
     "start": 120.382,
     "end": 125.71,
     "text": "host, port, and path. Step two checks browser and OS caches. If nothing is"
    },
    {
     "start": 125.73,
     "end": 129.251,
     "text": "cached, step three resolves DNS to an IP address."
    },
    {
     "start": 129.471,
     "end": 134.944,
     "text": "Maya: Then count the round trips! Step four runs the TCP three-way handshake:"
    },
    {
     "start": 134.964,
     "end": 140.668,
     "text": "one RTT. Step five negotiates TLS 1.3 keys and verifies the certificate: a"
    },
    {
     "start": 140.688,
     "end": 146.315,
     "text": "second RTT. Steps six and seven send HTTP and fetch the response: a third"
    },
    {
     "start": 146.335,
     "end": 146.625,
     "text": "RTT."
    },
    {
     "start": 146.845,
     "end": 152.524,
     "text": "Alex: On a 100-millisecond transcontinental path, three cold round trips burn"
    },
    {
     "start": 152.54399999999998,
     "end": 158.303,
     "text": "300 milliseconds before your browser even sees byte one of HTML. That is"
    },
    {
     "start": 158.323,
     "end": 162.638,
     "text": "why HTTP keep-alive, CDNs, and HTTP/3 over QUIC exist."
    },
    {
     "start": 162.858,
     "end": 168.262,
     "text": "Maya: Reusing an open connection cuts TCP and TLS back to zero RTTs, and moving"
    },
    {
     "start": 168.28199999999998,
     "end": 173.761,
     "text": "the edge closer via a CDN shrinks each remaining RTT from 100 milliseconds"
    },
    {
     "start": 173.781,
     "end": 174.578,
     "text": "down to 10."
    },
    {
     "start": 175.018,
     "end": 179.586,
     "text": "Alex: Engineers constantly confuse bandwidth with latency. Latency is how fast"
    },
    {
     "start": 179.606,
     "end": 184.175,
     "text": "one bit travels across distance; bandwidth is how wide the highway is. A"
    },
    {
     "start": 184.195,
     "end": 188.89,
     "text": "ten-gigabit link across the ocean still obeys the speed of light in fiber."
    },
    {
     "start": 189.11,
     "end": 192.969,
     "text": "Maya: Break delay into four buckets: propagation over fiber, transmission of"
    },
    {
     "start": 192.989,
     "end": 197.013,
     "text": "bits onto the wire, queueing behind other traffic, and device processing."
    },
    {
     "start": 197.03300000000002,
     "end": 199.728,
     "text": "Faster bandwidth only shrinks transmission delay."
    },
    {
     "start": 199.948,
     "end": 204.323,
     "text": "Alex: Multiply bandwidth by round-trip time and divide by eight to get the"
    },
    {
     "start": 204.343,
     "end": 208.395,
     "text": "Bandwidth-Delay Product in bytes. On a 100-megabit link with 80"
    },
    {
     "start": 208.415,
     "end": 212.91899999999998,
     "text": "milliseconds RTT, you need one full megabyte of unacknowledged data in"
    },
    {
     "start": 212.939,
     "end": 215.11599999999999,
     "text": "flight just to keep the pipe full."
    },
    {
     "start": 215.336,
     "end": 220.612,
     "text": "Maya: If a misconfigured TCP receive window caps in-flight data at 64 kilobytes,"
    },
    {
     "start": 220.632,
     "end": 225.836,
     "text": "your 100-megabit link crawls at 6.4 megabits per second. Always check BDP"
    },
    {
     "start": 225.856,
     "end": 227.911,
     "text": "before buying more bandwidth."
    },
    {
     "start": 228.351,
     "end": 233.414,
     "text": "Alex: Here is our field method for Episode One: whenever a user says the network"
    },
    {
     "start": 233.434,
     "end": 238.36,
     "text": "is slow, separate RTT from throughput in sixty seconds. Measure RTT with"
    },
    {
     "start": 238.38,
     "end": 242.137,
     "text": "ping, check Path MTU with tracepath, and calculate BDP."
    },
    {
     "start": 242.357,
     "end": 247.525,
     "text": "Maya: And watch out for the classic firewall mistake: blanket-blocking all ICMP."
    },
    {
     "start": 247.545,
     "end": 252.643,
     "text": "That kills ICMP Type 3 Code 4 Fragmentation Needed packets, breaking Path"
    },
    {
     "start": 252.663,
     "end": 257.83,
     "text": "MTU Discovery so small pings work while large HTTPS transfers mysteriously"
    },
    {
     "start": 257.85,
     "end": 258.181,
     "text": "hang."
    },
    {
     "start": 258.621,
     "end": 265.491,
     "text": "Alex: Quick recap: four TCP/IP layers, 1460-byte TCP MSS over standard Ethernet,"
    },
    {
     "start": 265.511,
     "end": 272.008,
     "text": "three cold round trips after DNS for HTTPS, and BDP tells you how much"
    },
    {
     "start": 272.028,
     "end": 273.87,
     "text": "data fills the pipe."
    },
    {
     "start": 274.09000000000003,
     "end": 278.851,
     "text": "Maya: Grab the one-page PDF cheat sheet and take the six-question quiz in the"
    },
    {
     "start": 278.871,
     "end": 283.565,
     "text": "hub. Next up in Episode Two: IP addressing, CIDR subnetting math, ARP,"
    },
    {
     "start": 283.585,
     "end": 284.979,
     "text": "DHCP, VLANs, and NAT."
    }
   ]
  },
  {
   "ep": 2,
   "code": "EP02",
   "title": "IP Addressing, Subnetting Math, ARP, DHCP, VLANs & NAT",
   "subtitle": "Binary CIDR splits, RFC 1918, /31 & /32 rules, IPv6 NDP, and NAPT translation tables",
   "module": "Module 1 · Foundations",
   "moduleNum": 1,
   "duration": 290.12,
   "durationLabel": "4:50",
   "src": "media/EP02.mp4",
   "poster": "media/EP02_poster.png",
   "pdf": "pdfs/EP02_cheatsheet.pdf",
   "vtt": "media/EP02.vtt",
   "method": "Use the magic block-size trick (256 - mask octet = block size) to find network, usable host range, and broadcast in 5 seconds without writing 32 bits.",
   "tip": "Memorize the anchor prefixes: /24 = 256, /25 = 128, /26 = 64, /27 = 32, /28 = 16, /29 = 8, /30 = 4. Every extra prefix bit cuts the block exactly in half.",
   "trap": "Forgetting that /31 (RFC 3021) has 2 usable point-to-point addresses with no broadcast, and /32 is a single host route — the '2^(32-p) - 2' formula applies only to LAN subnets.",
   "cheatsheet": {
    "objective": "Calculate CIDR subnet boundaries rapidly, distinguish IPv4/IPv6 local discovery, and trace DHCP, 802.1Q VLANs, and NAT port translation.",
    "key_points": [
     "IPv4 is 32 bits (4 decimal octets). RFC 1918 private blocks: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.",
     "CIDR /p holds 2^(32-p) total addresses. Standard LANs reserve network (first) + broadcast (last) -> 2^(32-p)-2 hosts.",
     "Special prefixes: /31 = 2 usable hosts on router point-to-point links (RFC 3021); /32 = single host/loopback route.",
     "IPv6 is 128 bits in hex, has NO broadcast — uses multicast and ICMPv6 Neighbor Discovery (NDP) instead of ARP.",
     "ARP (RFC 826) resolves local IPv4 -> MAC; DHCP DORA (Discover, Offer, Request, Ack on UDP 67/68) leases IPs.",
     "802.1Q VLANs segment one physical switch into isolated L2 broadcast domains; NAPT/PAT maps private IP:port to one public IP."
    ],
    "formulas_commands": "Block size = 2^(32-p) | Usable LAN hosts = 2^(32-p) - 2 | ip addr / ip neigh / ip route",
    "worked_example": "Where does 192.168.1.70/27 live? /27 block size = 2^5 = 32. Multiples of 32: 0, 32, 64, 96. 70 falls in 64-95 -> Network .64, Usable .65-.94 (30 hosts), Broadcast .95."
   },
   "quiz": [
    {
     "q": "Which subnet contains 192.168.1.70/27, and what is its broadcast address?",
     "opts": [
      "192.168.1.64, broadcast .95",
      "192.168.1.64, broadcast .127",
      "192.168.1.32, broadcast .63",
      "192.168.1.0, broadcast .255"
     ],
     "ans": 0,
     "exp": "/27 has block size 2^(32-27) = 32. Multiples of 32 are 0, 32, 64, 96. So 70 is in .64-.95, making .64 network and .95 broadcast."
    },
    {
     "q": "How many usable host addresses does a /31 point-to-point router link have under RFC 3021?",
     "opts": [
      "0",
      "1",
      "2",
      "4"
     ],
     "ans": 2,
     "exp": "RFC 3021 designates /31 for point-to-point links with no network or broadcast address needed, giving 2 usable router interface IPs."
    },
    {
     "q": "How does IPv6 resolve a neighbor's link-layer MAC address?",
     "opts": [
      "ARP broadcast",
      "ICMPv6 Neighbor Discovery (NDP) over multicast",
      "DHCPv6 DORA",
      "DNS PTR query"
     ],
     "ans": 1,
     "exp": "IPv6 (RFC 8200 / RFC 4861) eliminates broadcast and ARP, using ICMPv6 Neighbor Solicitation/Advertisement over solicited-node multicast."
    },
    {
     "q": "Which of these is NOT an RFC 1918 private IPv4 address?",
     "opts": [
      "10.255.0.1",
      "172.31.4.5",
      "172.32.0.1",
      "192.168.99.1"
     ],
     "ans": 2,
     "exp": "RFC 1918 defines 172.16.0.0/12, which spans 172.16.0.0 through 172.31.255.255. 172.32.0.1 is public!"
    },
    {
     "q": "What are the four steps of a DHCPv4 lease acquisition?",
     "opts": [
      "SYN, SYN-ACK, ACK, FIN",
      "Discover, Offer, Request, Acknowledge",
      "Query, Refer, Resolve, Cache",
      "Solicit, Advertise, Bind, Renew"
     ],
     "ans": 1,
     "exp": "DHCPv4 (RFC 2131) uses DORA: Discover (broadcast), Offer, Request, Acknowledge over UDP ports 68 (client) and 67 (server)."
    },
    {
     "q": "How does NAPT (PAT) allow hundreds of private devices to share one public IPv4 address?",
     "opts": [
      "By assigning each device a unique MAC on the internet",
      "By rewriting source IP and tracking unique ephemeral source ports in a translation table",
      "By compressing IPv4 headers into IPv6",
      "By tunneling over ICMP"
     ],
     "ans": 1,
     "exp": "NAPT (RFC 3022) maps each (privateIP, privatePort) to (publicIP, translatedPort) and reverses the mapping on return packets."
    }
   ],
   "qa": {
    "lufs": -16.1,
    "dbtp": -3.3,
    "cues": 57,
    "dark_frames": 0
   },
   "cues": [
    {
     "start": 1.4,
     "end": 6.591,
     "text": "Alex: Episode Two tackles the math behind every cloud VPC and campus LAN: IP"
    },
    {
     "start": 6.611,
     "end": 10.685,
     "text": "addressing, CIDR subnetting, ARP, DHCP, VLANs, and NAT."
    },
    {
     "start": 10.905,
     "end": 19.598,
     "text": "Maya: Start with the three RFC 1918 private IPv4 ranges you must recognize on"
    },
    {
     "start": 19.618,
     "end": 28.556,
     "text": "sight: 10.0.0.0 slash 8, 172.16.0.0 slash 12 — which stops at 172.31, not"
    },
    {
     "start": 28.576,
     "end": 32.729,
     "text": "172.32 — and 192.168.0.0 slash 16."
    },
    {
     "start": 32.949,
     "end": 38.05,
     "text": "Alex: IPv6 expands from 32 bits to 128 bits written in hexadecimal, and it"
    },
    {
     "start": 38.07,
     "end": 43.323,
     "text": "deletes broadcast completely. Instead of ARP broadcasts spamming every"
    },
    {
     "start": 43.343,
     "end": 47.39,
     "text": "host on a LAN, IPv6 uses multicast Neighbor Discovery."
    },
    {
     "start": 47.61,
     "end": 52.83,
     "text": "Maya: And remember two special IPv4 prefixes: slash 31 under RFC 3021 gives two"
    },
    {
     "start": 52.85,
     "end": 57.998,
     "text": "usable addresses for router-to-router point-to-point links, and slash 32"
    },
    {
     "start": 58.018,
     "end": 61.228,
     "text": "identifies one single host route or loopback."
    },
    {
     "start": 61.668,
     "end": 68.465,
     "text": "Alex: Watch this animated CIDR split tree. Every extra prefix bit cuts a block"
    },
    {
     "start": 68.485,
     "end": 74.62,
     "text": "cleanly in half. Start with 192.168.1.0 slash 24, which holds 256"
    },
    {
     "start": 74.64,
     "end": 75.56700000000001,
     "text": "addresses."
    },
    {
     "start": 75.787,
     "end": 82.324,
     "text": "Maya: Add one bit to get slash 25: two halves of 128, dot 0 through 127 and dot"
    },
    {
     "start": 82.344,
     "end": 88.882,
     "text": "128 through 255. Add another bit for slash 26: four quarters of 64. Add a"
    },
    {
     "start": 88.902,
     "end": 92.745,
     "text": "third bit for slash 27: eight blocks of 32."
    },
    {
     "start": 92.965,
     "end": 102.443,
     "text": "Alex: Now locate 192.168.1.70 slash 27 in five seconds: count by 32s — zero, 32,"
    },
    {
     "start": 102.463,
     "end": 107.963,
     "text": "64, 96. Seventy sits right inside 64 to 95!"
    },
    {
     "start": 108.18299999999999,
     "end": 113.644,
     "text": "Maya: So dot 64 is the network ID, dot 95 is the broadcast address, and dots 65"
    },
    {
     "start": 113.664,
     "end": 118.975,
     "text": "through 94 are your 30 usable host addresses. Zero binary scratch paper"
    },
    {
     "start": 118.995,
     "end": 119.65100000000001,
     "text": "required."
    },
    {
     "start": 120.091,
     "end": 125.439,
     "text": "Alex: Once a laptop plugs in, how does it actually talk? First, DHCP runs DORA"
    },
    {
     "start": 125.459,
     "end": 130.881,
     "text": "over UDP ports 68 and 67: Discover, Offer, Request, Acknowledge — handing"
    },
    {
     "start": 130.901,
     "end": 135.056,
     "text": "out an IP, subnet mask, default gateway, and DNS server."
    },
    {
     "start": 135.276,
     "end": 139.9,
     "text": "Maya: Next, when sending a packet, the host applies its subnet mask. If the"
    },
    {
     "start": 139.92000000000002,
     "end": 144.746,
     "text": "destination is on the same subnet, it ARPs for the destination's MAC. If"
    },
    {
     "start": 144.766,
     "end": 148.246,
     "text": "it is remote, it ARPs for the default gateway's MAC."
    },
    {
     "start": 148.466,
     "end": 153.30700000000002,
     "text": "Alex: Because ARP is a layer-two broadcast, huge flat switches drown in"
    },
    {
     "start": 153.327,
     "end": 158.69,
     "text": "broadcast chatter and leak traffic across teams. That is why enterprises"
    },
    {
     "start": 158.71,
     "end": 161.607,
     "text": "carve switches using IEEE 802.1Q VLANs."
    },
    {
     "start": 161.827,
     "end": 166.628,
     "text": "Maya: Each VLAN is its own isolated broadcast domain with a 4-byte tag on trunk"
    },
    {
     "start": 166.648,
     "end": 171.184,
     "text": "links. Traffic between VLAN 10 and VLAN 20 must cross an L3 router or"
    },
    {
     "start": 171.204,
     "end": 173.628,
     "text": "firewall where policy can inspect it."
    },
    {
     "start": 174.06799999999998,
     "end": 179.156,
     "text": "Alex: Now look at the animated NAT table. Private RFC 1918 addresses cannot"
    },
    {
     "start": 179.176,
     "end": 184.635,
     "text": "route on the public internet, so your edge router runs Network Address and"
    },
    {
     "start": 184.655,
     "end": 186.93,
     "text": "Port Translation — NAPT or PAT."
    },
    {
     "start": 187.15,
     "end": 193.699,
     "text": "Maya: Watch Laptop A and Phone B: both picked local ephemeral port 51420 to"
    },
    {
     "start": 193.719,
     "end": 199.887,
     "text": "reach port 443. The NAT router rewrites their source IP to public"
    },
    {
     "start": 199.907,
     "end": 205.599,
     "text": "203.0.113.5 and assigns unique public ports 40001 and 40002."
    },
    {
     "start": 205.819,
     "end": 214.868,
     "text": "Alex: When reply packets return to 203.0.113.5 port 40002, the NAT state table"
    },
    {
     "start": 214.888,
     "end": 222.552,
     "text": "maps them cleanly back to Phone B at 192.168.1.71 port 51420."
    },
    {
     "start": 222.772,
     "end": 227.911,
     "text": "Maya: Watch out for port exhaustion on busy NAT gateways: one public IP gives"
    },
    {
     "start": 227.93099999999998,
     "end": 232.561,
     "text": "roughly 64,000 ephemeral ports per destination IP and port pair."
    },
    {
     "start": 232.58100000000002,
     "end": 236.55700000000002,
     "text": "High-traffic clusters need multiple public IPs or IPv6."
    },
    {
     "start": 236.997,
     "end": 241.928,
     "text": "Alex: Pro tip for cloud engineers: textbook LANs reserve two addresses per"
    },
    {
     "start": 241.948,
     "end": 247.024,
     "text": "subnet, network and broadcast. Cloud providers like AWS reserve five —"
    },
    {
     "start": 247.044,
     "end": 250.155,
     "text": "adding gateway, DNS, and one future-use IP."
    },
    {
     "start": 250.375,
     "end": 255.94,
     "text": "Maya: And the most painful production mistake: letting two VPCs or branch"
    },
    {
     "start": 255.96,
     "end": 261.691,
     "text": "offices pick overlapping RFC 1918 ranges like 10.0.0.0 slash 16. Plan"
    },
    {
     "start": 261.711,
     "end": 264.942,
     "text": "non-overlapping CIDR blocks on day one."
    },
    {
     "start": 265.382,
     "end": 271.496,
     "text": "Alex: Recap: memorize your block-size powers of two, know RFC 1918 and slash 31,"
    },
    {
     "start": 271.516,
     "end": 277.299,
     "text": "trace DHCP DORA and ARP, and understand how PAT state tables multiplex"
    },
    {
     "start": 277.319,
     "end": 278.459,
     "text": "private hosts."
    },
    {
     "start": 278.679,
     "end": 283.159,
     "text": "Maya: Download the Episode Two PDF cheat sheet and test your subnet math in the"
    },
    {
     "start": 283.179,
     "end": 287.413,
     "text": "quiz. Next up in Episode Three: how DNS finds an address from root to"
    },
    {
     "start": 287.433,
     "end": 288.276,
     "text": "authoritative."
    }
   ]
  },
  {
   "ep": 3,
   "code": "EP03",
   "title": "DNS Lookup Chain, Records, Caching & DNSSEC",
   "subtitle": "Recursive vs iterative queries, TTL & negative caching, record types, DoH/DoT vs DNSSEC",
   "module": "Module 1 · Foundations",
   "moduleNum": 1,
   "duration": 246.92,
   "durationLabel": "4:06",
   "src": "media/EP03.mp4",
   "poster": "media/EP03_poster.png",
   "pdf": "pdfs/EP03_cheatsheet.pdf",
   "vtt": "media/EP03.vtt",
   "method": "Debug DNS from the outside in with 'dig +trace example.com' to watch every referral from Root -> TLD -> Authoritative and check TTLs before any migration.",
   "tip": "Lower your DNS TTL to 60 seconds at least one old-TTL window BEFORE a cutover — lowering it 5 minutes before migration leaves resolvers stuck on the old cached IP.",
   "trap": "Thinking DNSSEC encrypts DNS queries: DNSSEC only signs records for authenticity and integrity. You need DoH (port 443) or DoT (port 853) to encrypt queries in transit.",
   "cheatsheet": {
    "objective": "Trace the full DNS resolution hierarchy, choose the right DNS record type, manage TTL and negative caching safely, and separate DNS privacy from authenticity.",
    "key_points": [
     "Browser sends ONE recursive query to its recursive resolver (ISP, 1.1.1.1, 8.8.8.8); the resolver does iterative lookups.",
     "Hierarchy reads right-to-left: Root (.) -> TLD (.com) -> Authoritative NS (example.com) -> Answer for www.example.com.",
     "Core records: A (IPv4), AAAA (IPv6), CNAME (alias, not allowed at zone apex), MX (mail), NS (delegation), TXT (SPF/DKIM/verify).",
     "TTL governs how long browsers, OS, and resolvers cache answers. Negative caching (RFC 2308) caches NXDOMAIN using SOA minimum.",
     "DoH (RFC 8484, HTTPS/443) & DoT (RFC 7858, TLS/853) encrypt transport; DNSSEC (RFC 4033-4035) validates cryptographic signatures.",
     "DNS normally uses UDP port 53, falling back to TCP port 53 for large responses (>512B without EDNS0) and zone transfers."
    ],
    "formulas_commands": "dig +trace www.example.com | dig @1.1.1.1 example.com MX +short | dig +dnssec example.com",
    "worked_example": "Migration plan: Old A record TTL = 86400s (24h). Step 1 (T-48h): lower TTL to 60s. Step 2 (T-0): flip IP. Step 3 (T+2h): restore TTL to 3600s once verified."
   },
   "quiz": [
    {
     "q": "Who performs the iterative queries to Root, TLD, and Authoritative servers during a normal browser lookup?",
     "opts": [
      "The browser stub resolver",
      "The recursive resolver (e.g., ISP or 1.1.1.1)",
      "The root server",
      "The local Ethernet switch"
     ],
     "ans": 1,
     "exp": "Your OS/browser sends a single recursive query to its configured recursive resolver, which follows referrals iteratively."
    },
    {
     "q": "Which statement accurately distinguishes DNSSEC from DoH/DoT?",
     "opts": [
      "DNSSEC encrypts queries; DoH signs records",
      "DNSSEC cryptographically signs records for authenticity; DoH/DoT encrypt transport to the resolver",
      "They do the exact same thing on different ports",
      "DNSSEC replaces A records with AAAA records"
     ],
     "ans": 1,
     "exp": "DNSSEC (RFC 4033-4035) prevents spoofing/tampering via RRSIG/DS chains but stays plaintext; DoH (443) and DoT (853) encrypt the query path."
    },
    {
     "q": "Why can you NOT place a standard CNAME record at the zone apex (e.g., example.com)?",
     "opts": [
      "CNAME only supports IPv6",
      "RFC 1034 forbids CNAME from coexisting with other records like NS and SOA required at the apex",
      "Browsers ignore CNAMEs",
      "CNAMEs have a fixed TTL of 0"
     ],
     "ans": 1,
     "exp": "A zone apex must hold SOA and NS records; RFC 1034 rules a CNAME cannot share a name with any other record type (use ALIAS/ANAME flattening instead)."
    },
    {
     "q": "What is negative caching in DNS (RFC 2308)?",
     "opts": [
      "Refusing to cache any records",
      "Caching NXDOMAIN (non-existent domain) responses for the SOA minimum TTL",
      "Deleting expired A records",
      "Encrypting failed lookups"
     ],
     "ans": 1,
     "exp": "Resolvers cache 'does not exist' answers too, so if you query a new subdomain before publishing its record, NXDOMAIN can stick until the SOA negative TTL expires."
    },
    {
     "q": "Your current DNS A record has a 24-hour (86400s) TTL. When must you lower the TTL to 60s before migrating servers?",
     "opts": [
      "5 minutes before cutover",
      "At least 24 hours before cutover",
      "After switching the IP",
      "TTL does not affect migrations"
     ],
     "ans": 1,
     "exp": "Resolvers that cached the old record just before you lowered the TTL will hold it for up to 24 hours."
    },
    {
     "q": "Which command traces the full iterative referral path from Root to Authoritative name servers?",
     "opts": [
      "ping -c 4",
      "dig +trace www.example.com",
      "arp -a",
      "ss -tuln"
     ],
     "ans": 1,
     "exp": "dig +trace starts at the root servers and prints every NS referral down to the authoritative answer."
    }
   ],
   "qa": {
    "lufs": -16.1,
    "dbtp": -3.2,
    "cues": 59,
    "dark_frames": 0
   },
   "cues": [
    {
     "start": 1.4,
     "end": 6.429,
     "text": "Alex: Episode Three demystifies the internet's phonebook: DNS. Every time you"
    },
    {
     "start": 6.449,
     "end": 11.619,
     "text": "type www.example.com, DNS reads that name right to left — starting at the"
    },
    {
     "start": 11.639,
     "end": 14.322,
     "text": "invisible trailing dot, the Root zone."
    },
    {
     "start": 14.542,
     "end": 19.792,
     "text": "Maya: Below Root sit Top-Level Domains like dot com, dot org, and dot edu. Below"
    },
    {
     "start": 19.812,
     "end": 24.92,
     "text": "those sit authoritative name servers for example.com, which finally know"
    },
    {
     "start": 24.94,
     "end": 26.273,
     "text": "the record for www."
    },
    {
     "start": 26.493,
     "end": 31.632,
     "text": "Alex: Master six core record types: A for IPv4, quad-A for IPv6, CNAME for"
    },
    {
     "start": 31.652,
     "end": 37.094,
     "text": "aliases — never at the zone apex because apex already holds SOA and NS —"
    },
    {
     "start": 37.114,
     "end": 42.177,
     "text": "MX for mail priority, NS for delegation, and TXT for SPF, DKIM, and"
    },
    {
     "start": 42.197,
     "end": 43.163,
     "text": "verification."
    },
    {
     "start": 43.383,
     "end": 48.872,
     "text": "Maya: DNS runs over UDP port 53 for speed, and automatically falls back to TCP"
    },
    {
     "start": 48.892,
     "end": 54.075,
     "text": "port 53 when a response exceeds the UDP payload limit or during zone"
    },
    {
     "start": 54.095,
     "end": 54.84,
     "text": "transfers."
    },
    {
     "start": 55.28,
     "end": 61.16,
     "text": "Alex: Follow the animated packet through the DNS chain. Your browser sends just"
    },
    {
     "start": 61.18,
     "end": 67.06,
     "text": "one recursive query to your recursive resolver — like Cloudflare 1.1.1.1,"
    },
    {
     "start": 67.08,
     "end": 69.322,
     "text": "Google 8.8.8.8, or your ISP."
    },
    {
     "start": 69.542,
     "end": 74.45,
     "text": "Maya: If the answer isn't cached, the recursive resolver does the heavy lifting"
    },
    {
     "start": 74.47,
     "end": 79.107,
     "text": "iteratively. First it asks a Root server, which replies: I don't know"
    },
    {
     "start": 79.127,
     "end": 82.34700000000001,
     "text": "www.example.com, go ask the dot com TLD servers."
    },
    {
     "start": 82.56700000000001,
     "end": 87.351,
     "text": "Alex: Next it asks the dot com TLD server, which refers it to example.com's"
    },
    {
     "start": 87.371,
     "end": 92.43299999999999,
     "text": "authoritative name servers. Finally, the authoritative server returns the"
    },
    {
     "start": 92.453,
     "end": 96.053,
     "text": "exact A record plus a Time To Live, say 300 seconds."
    },
    {
     "start": 96.273,
     "end": 100.58,
     "text": "Maya: The recursive resolver caches that answer for 300 seconds and hands it"
    },
    {
     "start": 100.6,
     "end": 104.72200000000001,
     "text": "back to your browser. Every subsequent user on that resolver gets a"
    },
    {
     "start": 104.74199999999999,
     "end": 108.432,
     "text": "sub-millisecond cache hit until the TTL counts down to zero."
    },
    {
     "start": 108.872,
     "end": 114.156,
     "text": "Alex: Caching lives at four layers: browser, operating system, local router, and"
    },
    {
     "start": 114.176,
     "end": 119.031,
     "text": "recursive resolver. All four obey TTL, which makes TTL math critical"
    },
    {
     "start": 119.051,
     "end": 120.823,
     "text": "during server migrations."
    },
    {
     "start": 121.043,
     "end": 125.013,
     "text": "Maya: If your production A record has a 24-hour TTL and you lower it to 60"
    },
    {
     "start": 125.033,
     "end": 129.12,
     "text": "seconds ten minutes before cutover, resolvers that just refreshed will"
    },
    {
     "start": 129.14,
     "end": 133.11,
     "text": "keep sending traffic to the dead server for 23 hours and 50 minutes."
    },
    {
     "start": 133.33,
     "end": 138.813,
     "text": "Alex: Lower the TTL at least one full old-TTL window ahead of time. And beware"
    },
    {
     "start": 138.833,
     "end": 143.858,
     "text": "RFC 2308 negative caching: if you test a brand-new hostname before"
    },
    {
     "start": 143.878,
     "end": 147.833,
     "text": "publishing its record, resolvers cache NXDOMAIN too!"
    },
    {
     "start": 148.053,
     "end": 152.141,
     "text": "Maya: That cached 'domain does not exist' response can linger for the SOA"
    },
    {
     "start": 152.161,
     "end": 156.312,
     "text": "minimum TTL, fooling engineers into thinking their new DNS record is"
    },
    {
     "start": 156.332,
     "end": 159.378,
     "text": "broken when it is actually just negatively cached."
    },
    {
     "start": 159.81799999999998,
     "end": 163.824,
     "text": "Alex: Classic DNS travels in plaintext, creating two separate threats:"
    },
    {
     "start": 163.844,
     "end": 168.48,
     "text": "eavesdropping on which sites you visit, and cache poisoning that hands you"
    },
    {
     "start": 168.5,
     "end": 169.235,
     "text": "a forged IP."
    },
    {
     "start": 169.45499999999998,
     "end": 174.688,
     "text": "Maya: DNS over HTTPS on port 443 and DNS over TLS on port 853 solve"
    },
    {
     "start": 174.708,
     "end": 180.975,
     "text": "eavesdropping by encrypting the hop between your device and the recursive"
    },
    {
     "start": 180.995,
     "end": 181.75,
     "text": "resolver."
    },
    {
     "start": 181.97,
     "end": 186.737,
     "text": "Alex: DNSSEC solves forgery. Authoritative servers sign their records with RRSIG"
    },
    {
     "start": 186.757,
     "end": 191.394,
     "text": "signatures, chained all the way up through DS records to the Root zone's"
    },
    {
     "start": 191.414,
     "end": 192.106,
     "text": "public key."
    },
    {
     "start": 192.326,
     "end": 197.048,
     "text": "Maya: Remember the rule: DoH and DoT give you privacy; DNSSEC gives you"
    },
    {
     "start": 197.068,
     "end": 201.061,
     "text": "authenticity. In 2027, production networks deploy both."
    },
    {
     "start": 201.501,
     "end": 206.378,
     "text": "Alex: When DNS looks broken, never guess. Query the authoritative name server"
    },
    {
     "start": 206.398,
     "end": 211.482,
     "text": "directly with dig at-symbol auth-ns, then compare against 1.1.1.1. In five"
    },
    {
     "start": 211.502,
     "end": 216.103,
     "text": "seconds you know whether the bug is the zone file or a stale cache."
    },
    {
     "start": 216.323,
     "end": 220.85399999999998,
     "text": "Maya: And never try to put a raw CNAME on your root domain apex. Use your DNS"
    },
    {
     "start": 220.874,
     "end": 225.148,
     "text": "provider's ALIAS or CNAME flattening so your MX and NS records keep"
    },
    {
     "start": 225.168,
     "end": 225.661,
     "text": "working."
    },
    {
     "start": 226.101,
     "end": 231.089,
     "text": "Alex: That wraps Episode Three: right-to-left hierarchy, six core record types,"
    },
    {
     "start": 231.109,
     "end": 235.20499999999998,
     "text": "TTL migration math, negative caching, and DoH versus DNSSEC."
    },
    {
     "start": 235.425,
     "end": 240.047,
     "text": "Maya: Grab the Episode Three cheat sheet and quiz in the hub. Next in Episode"
    },
    {
     "start": 240.067,
     "end": 244.69,
     "text": "Four, we open a TCP socket and trace every SYN, ACK, FIN, and TIME-WAIT"
    },
    {
     "start": 244.71,
     "end": 245.082,
     "text": "state."
    }
   ]
  },
  {
   "ep": 4,
   "code": "EP04",
   "title": "TCP Reliability, 3-Way Handshake, State Machine & Teardown",
   "subtitle": "4-tuple identity, cumulative byte ACKs, FIN 4-way close, TIME-WAIT 2xMSL, and RST vs timeout",
   "module": "Module 2 · Transport",
   "moduleNum": 2,
   "duration": 265.26,
   "durationLabel": "4:25",
   "src": "media/EP04.mp4",
   "poster": "media/EP04_poster.png",
   "pdf": "pdfs/EP04_cheatsheet.pdf",
   "vtt": "media/EP04.vtt",
   "method": "Run 'ss -tan state time-wait | wc -l' on busy servers to spot connection-churn storms before ephemeral ports run dry, and distinguish RST (refused) from silent timeout (firewall drop).",
   "tip": "Enable HTTP keep-alive and database connection pools so one ESTABLISHED TCP socket serves thousands of requests instead of burning 1 RTT + TIME-WAIT per call.",
   "trap": "Treating TCP as message-framed: TCP is a raw ordered byte stream with zero message boundaries, and disabling TIME-WAIT unsafely can let stale delayed segments corrupt new connections.",
   "cheatsheet": {
    "objective": "Trace TCP connection setup, sequence/ACK byte numbering, graceful FIN teardown vs RST abort, and explain why TIME-WAIT lasts 2xMSL.",
    "key_points": [
     "Every TCP connection is uniquely identified by its 4-tuple: (srcIP, srcPort, dstIP, dstPort).",
     "3-way handshake (1 RTT): Client SYN (ISN=x) -> Server SYN-ACK (ISN=y, ACK=x+1) -> Client ACK (ACK=y+1) -> ESTABLISHED.",
     "TCP numbers BYTES, not packets. Sending bytes 1000-1999 gets cumulative ACK 2000 ('next byte expected').",
     "Graceful close uses FIN in each direction (half-close allowed): FIN-WAIT-1 -> FIN-WAIT-2 -> TIME-WAIT -> CLOSED.",
     "Active closer waits 2 x MSL in TIME-WAIT to ensure final ACK arrives and delayed duplicate packets expire.",
     "RST = immediate abort (usually 'connection refused', closed port); Timeout = no reply arrived (packet drop or firewall)."
    ],
    "formulas_commands": "Next ACK = Received Seq + Payload Bytes | TIME-WAIT = 2 x MSL (~60s Linux) | ss -tanp",
    "worked_example": "Client sends bytes 1000-1999 (1000B), then 2000-2999 (lost!), then 3000-3999 (arrives). Receiver buffers 3000-3999 but keeps sending cumulative ACK 2000 until 2000-2999 is retransmitted."
   },
   "quiz": [
    {
     "q": "Which four fields uniquely identify a TCP connection?",
     "opts": [
      "Src MAC, Dst MAC, VLAN, Port",
      "Src IP, Src Port, Dst IP, Dst Port",
      "Hostname, URL, Port, Protocol",
      "Seq, Ack, Window, TTL"
     ],
     "ans": 1,
     "exp": "TCP demultiplexes sockets using the 4-tuple (srcIP, srcPort, dstIP, dstPort) per RFC 9293."
    },
    {
     "q": "A sender transmits TCP bytes 1000 through 1999. If received cleanly, what ACK number does the peer send back?",
     "opts": [
      "1000",
      "1999",
      "2000",
      "1001"
     ],
     "ans": 2,
     "exp": "TCP ACKs are cumulative and specify the NEXT byte sequence number the receiver expects: 1999 + 1 = 2000."
    },
    {
     "q": "Why does the side that initiates closing a TCP connection enter TIME-WAIT for 2 x MSL?",
     "opts": [
      "To double bandwidth",
      "To let the final ACK be retransmitted if lost and allow old delayed packets to die out",
      "To force DNS refresh",
      "To encrypt the socket"
     ],
     "ans": 1,
     "exp": "2xMSL guarantees delayed segments from the closed 4-tuple expire before the same ports are reused, and covers retransmission of the last ACK if the peer resends FIN."
    },
    {
     "q": "When connecting to a server, what does 'Connection refused' usually mean vs a 'Connection timed out'?",
     "opts": [
      "Refused = firewall dropped silently; Timeout = port closed",
      "Refused = peer replied with TCP RST (no listener); Timeout = no reply arrived (drop/routing)",
      "Both mean DNS failed",
      "Refused = TLS expired"
     ],
     "ans": 1,
     "exp": "An active host with no process listening on the port sends a TCP RST immediately ('refused'); a silent firewall drop or black hole yields a timeout."
    },
    {
     "q": "Which TCP flag ends only one direction of data flow while allowing the peer to finish sending remaining data?",
     "opts": [
      "RST",
      "SYN",
      "FIN",
      "URG"
     ],
     "ans": 2,
     "exp": "FIN supports TCP half-close: the sender says 'I have no more bytes to send', while still receiving until the peer sends its own FIN."
    },
    {
     "q": "What is the best engineering fix for a microservice accumulating tens of thousands of TIME-WAIT sockets?",
     "opts": [
      "Switch to ICMP",
      "Use persistent HTTP keep-alive and connection pooling",
      "Disable ACKs",
      "Shrink MTU to 512"
     ],
     "ans": 1,
     "exp": "Reusing persistent connections eliminates repeated handshakes and teardowns, preventing TIME-WAIT and ephemeral port exhaustion."
    }
   ],
   "qa": {
    "lufs": -16.1,
    "dbtp": -3.2,
    "cues": 65,
    "dark_frames": 0
   },
   "cues": [
    {
     "start": 1.4,
     "end": 7.393,
     "text": "Alex: Episode Four opens up the workhorse of reliable networking: TCP, codified"
    },
    {
     "start": 7.413,
     "end": 13.405,
     "text": "in RFC 9293. Every TCP connection is uniquely identified by a four-tuple:"
    },
    {
     "start": 13.425,
     "end": 18.429,
     "text": "source IP, source port, destination IP, and destination port."
    },
    {
     "start": 18.649,
     "end": 23.572,
     "text": "Maya: Remember one crucial mental model: TCP does not number packets — it"
    },
    {
     "start": 23.592,
     "end": 28.442,
     "text": "numbers individual bytes. If you send bytes 1000 through 1999, the"
    },
    {
     "start": 28.462,
     "end": 33.901,
     "text": "receiver replies with cumulative ACK 2000, meaning I have everything up to"
    },
    {
     "start": 33.921,
     "end": 35.819,
     "text": "1999, send byte 2000 next."
    },
    {
     "start": 36.039,
     "end": 40.373,
     "text": "Alex: If segment two goes missing while segment three arrives, the receiver can"
    },
    {
     "start": 40.393,
     "end": 44.726,
     "text": "buffer segment three out of order, but its cumulative ACK stays pinned at"
    },
    {
     "start": 44.746,
     "end": 48.005,
     "text": "the first missing byte until that gap is retransmitted."
    },
    {
     "start": 48.225,
     "end": 52.93,
     "text": "Maya: And learn the diagnostic goldmine of RST versus timeout: a TCP Reset means"
    },
    {
     "start": 52.95,
     "end": 57.271,
     "text": "you reached the host and the port was closed — connection refused. A"
    },
    {
     "start": 57.291,
     "end": 61.931,
     "text": "timeout means nothing came back — likely a firewall drop or routing black"
    },
    {
     "start": 61.951,
     "end": 62.251,
     "text": "hole."
    },
    {
     "start": 62.691,
     "end": 67.51,
     "text": "Alex: Watch this animated TCP ladder diagram. Opening a connection takes three"
    },
    {
     "start": 67.53,
     "end": 72.014,
     "text": "packets and one full round trip. The client sends SYN with a random"
    },
    {
     "start": 72.034,
     "end": 74.972,
     "text": "initial sequence number and enters SYN-SENT."
    },
    {
     "start": 75.19200000000001,
     "end": 79.775,
     "text": "Maya: The server replies with SYN-ACK, acknowledging client sequence plus one"
    },
    {
     "start": 79.795,
     "end": 84.248,
     "text": "and picking its own sequence number. The client returns ACK, and both"
    },
    {
     "start": 84.268,
     "end": 85.804,
     "text": "sides enter ESTABLISHED."
    },
    {
     "start": 86.024,
     "end": 90.731,
     "text": "Alex: Now data flows in both directions with cumulative byte ACKs. When the"
    },
    {
     "start": 90.751,
     "end": 95.251,
     "text": "client finishes, it sends FIN and moves to FIN-WAIT-1. Because TCP"
    },
    {
     "start": 95.271,
     "end": 100.04599999999999,
     "text": "supports half-close, the server can still finish sending its remaining"
    },
    {
     "start": 100.066,
     "end": 100.457,
     "text": "bytes."
    },
    {
     "start": 100.67699999999999,
     "end": 105.15299999999999,
     "text": "Maya: Once the server sends its own FIN and the client returns the final ACK,"
    },
    {
     "start": 105.173,
     "end": 109.46000000000001,
     "text": "the client enters TIME-WAIT for two times Maximum Segment Lifetime —"
    },
    {
     "start": 109.47999999999999,
     "end": 113.703,
     "text": "typically 60 seconds on Linux — before finally returning to CLOSED."
    },
    {
     "start": 114.143,
     "end": 119.922,
     "text": "Alex: Let's do the math that saves production microservices. On default Linux,"
    },
    {
     "start": 119.94200000000001,
     "end": 125.72,
     "text": "the local ephemeral port range is 32,768 to 60,999 — about 28,000 ports."
    },
    {
     "start": 125.74,
     "end": 131.278,
     "text": "Divide 28,000 by a 60-second TIME-WAIT, and one client talking to one"
    },
    {
     "start": 131.298,
     "end": 136.352,
     "text": "backend IP and port caps out at 470 new connections per second!"
    },
    {
     "start": 136.572,
     "end": 141.026,
     "text": "Maya: If an API service opens a brand-new TCP connection per request at 1,000"
    },
    {
     "start": 141.046,
     "end": 145.437,
     "text": "requests per second, it burns through every ephemeral port in under 30"
    },
    {
     "start": 145.457,
     "end": 148.336,
     "text": "seconds and starts failing with EADDRNOTAVAIL."
    },
    {
     "start": 148.556,
     "end": 152.43,
     "text": "Alex: Never blindly hack kernel settings to kill TIME-WAIT before fixing the"
    },
    {
     "start": 152.45,
     "end": 156.269,
     "text": "app. TIME-WAIT protects new connections from being corrupted by stray"
    },
    {
     "start": 156.289,
     "end": 158.495,
     "text": "delayed packets from the old four-tuple."
    },
    {
     "start": 158.715,
     "end": 163.725,
     "text": "Maya: The clean architectural fix is connection reuse: enable HTTP keep-alive,"
    },
    {
     "start": 163.745,
     "end": 168.476,
     "text": "multiplex over HTTP/2, and pool database connections so a handful of"
    },
    {
     "start": 168.496,
     "end": 173.227,
     "text": "ESTABLISHED sockets handle tens of thousands of requests per second."
    },
    {
     "start": 173.667,
     "end": 178.421,
     "text": "Alex: Trace the state ring clockwise: CLOSED to SYN-SENT to ESTABLISHED on the"
    },
    {
     "start": 178.441,
     "end": 183.196,
     "text": "black opening arc, then FIN-WAIT-1, FIN-WAIT-2, and TIME-WAIT on the red"
    },
    {
     "start": 183.216,
     "end": 183.991,
     "text": "closing arc."
    },
    {
     "start": 184.211,
     "end": 188.611,
     "text": "Maya: Whenever you run ss -tan on a Linux host, those exact state names tell you"
    },
    {
     "start": 188.631,
     "end": 193.031,
     "text": "where a service is stuck. Hundreds of SYN-SENT means the remote side isn't"
    },
    {
     "start": 193.051,
     "end": 197.272,
     "text": "answering; thousands of CLOSE-WAIT means your own application forgot to"
    },
    {
     "start": 197.292,
     "end": 198.944,
     "text": "call close() on its sockets!"
    },
    {
     "start": 199.164,
     "end": 203.306,
     "text": "Alex: That CLOSE-WAIT clue is pure gold: TIME-WAIT is normal on the active"
    },
    {
     "start": 203.326,
     "end": 207.712,
     "text": "closer, while piling up CLOSE-WAIT almost always points to a socket leak"
    },
    {
     "start": 207.732,
     "end": 208.936,
     "text": "in application code."
    },
    {
     "start": 209.156,
     "end": 212.745,
     "text": "Maya: Memorize that distinction and you will debug production socket leaks in"
    },
    {
     "start": 212.765,
     "end": 213.152,
     "text": "minutes."
    },
    {
     "start": 213.59199999999998,
     "end": 218.38,
     "text": "Alex: Three states to memorize for live incidents: CLOSE-WAIT piling up means"
    },
    {
     "start": 218.4,
     "end": 222.78300000000002,
     "text": "your app leaked a socket close; TIME-WAIT piling up means missing"
    },
    {
     "start": 222.803,
     "end": 227.45600000000002,
     "text": "connection pooling; SYN-RECV piling up signals a SYN flood or dropped"
    },
    {
     "start": 227.476,
     "end": 228.201,
     "text": "final ACKs."
    },
    {
     "start": 228.421,
     "end": 233.007,
     "text": "Maya: And in application code, never assume one write equals one read on TCP."
    },
    {
     "start": 233.027,
     "end": 237.614,
     "text": "TCP is a continuous byte stream, so frame your messages explicitly with"
    },
    {
     "start": 237.63400000000001,
     "end": 239.56,
     "text": "length prefixes or delimiters."
    },
    {
     "start": 240.0,
     "end": 245.583,
     "text": "Alex: Recap for Episode Four: four-tuple identity, cumulative byte ACKs, one-RTT"
    },
    {
     "start": 245.603,
     "end": 251.034,
     "text": "handshake, FIN versus RST, and keeping TIME-WAIT healthy with connection"
    },
    {
     "start": 251.054,
     "end": 251.488,
     "text": "pools."
    },
    {
     "start": 251.708,
     "end": 257.054,
     "text": "Maya: Grab the cheat sheet and six-question quiz in the hub. Next in Episode"
    },
    {
     "start": 257.074,
     "end": 262.496,
     "text": "Five: how TCP decides how fast to send with cwnd, rwnd, CUBIC, BBR, and"
    },
    {
     "start": 262.516,
     "end": 263.416,
     "text": "bufferbloat."
    }
   ]
  },
  {
   "ep": 5,
   "code": "EP05",
   "title": "TCP Flow Control, Congestion Control (CUBIC & BBR) & Bufferbloat",
   "subtitle": "min(cwnd, rwnd), Slow Start, Fast Retransmit, ECN, CUBIC vs BBR pacing, and queue delay",
   "module": "Module 2 · Transport",
   "moduleNum": 2,
   "duration": 251.66,
   "durationLabel": "4:11",
   "src": "media/EP05.mp4",
   "poster": "media/EP05_poster.png",
   "pdf": "pdfs/EP05_cheatsheet.pdf",
   "vtt": "media/EP05.vtt",
   "method": "Check 'ss -ti' to inspect live cwnd, rtt, retrans, and congestion algorithm (cubic vs bbr) on active sockets before guessing why throughput collapsed.",
   "tip": "On lossy or high-BDP WAN links, enabling BBR congestion control paces packets to bottleneck bandwidth and min RTT instead of filling router buffers until packets drop.",
   "trap": "Confusing Flow Control (rwnd, protecting the receiver's buffer) with Congestion Control (cwnd, protecting the network path) — or assuming bigger router buffers always improve performance.",
   "cheatsheet": {
    "objective": "Differentiate flow vs congestion control, trace Slow Start and Fast Recovery, compare CUBIC vs BBR, and diagnose bufferbloat.",
    "key_points": [
     "Max unacknowledged data in flight = min(cwnd, rwnd). The smaller window always wins.",
     "Flow Control (rwnd): receiver advertises free buffer space in every TCP header so sender doesn't overwhelm it.",
     "Congestion Control (cwnd): sender probes network capacity via Slow Start (~2x/RTT) until ssthresh, then Congestion Avoidance.",
     "3 duplicate ACKs trigger Fast Retransmit + Fast Recovery (gentler cwnd cut); RTO timeout triggers severe drop back to Slow Start.",
     "ECN (RFC 3168) lets routers mark IP headers on congestion instead of dropping packets.",
     "CUBIC (RFC 9438) is loss-based; BBR estimates bottleneck bandwidth (BtlBw) & min RTT to pace traffic and avoid bufferbloat."
    ],
    "formulas_commands": "In-Flight <= min(cwnd, rwnd) | ss -ti dst <ip> | sysctl net.ipv4.tcp_congestion_control",
    "worked_example": "A small 12 KB API response finishes in 1-2 RTTs during Slow Start (initial cwnd = 10 MSS = 14.6 KB). Peak link bandwidth barely matters — RTT dominates completion time!"
   },
   "quiz": [
    {
     "q": "What limits the maximum amount of unacknowledged TCP data a sender can have in flight?",
     "opts": [
      "max(cwnd, rwnd)",
      "min(cwnd, rwnd)",
      "cwnd + rwnd",
      "MTU x 2"
     ],
     "ans": 1,
     "exp": "TCP caps bytes in flight at min(cwnd, rwnd) so neither the network path (cwnd) nor the receiver's buffer (rwnd) is overwhelmed."
    },
    {
     "q": "What is the difference between Flow Control and Congestion Control?",
     "opts": [
      "Flow control protects the receiver's buffer (rwnd); Congestion control protects the network path (cwnd)",
      "They are two names for cwnd",
      "Flow control is L2; Congestion control is L7",
      "Flow control only works on UDP"
     ],
     "ans": 0,
     "exp": "Receiver-advertised rwnd prevents overflowing the receiving host; sender-computed cwnd prevents collapsing shared routers."
    },
    {
     "q": "What typically triggers TCP Fast Retransmit and Fast Recovery?",
     "opts": [
      "One delayed ACK",
      "Three duplicate ACKs for the same sequence number",
      "A FIN packet",
      "DNS TTL expiration"
     ],
     "ans": 1,
     "exp": "RFC 5681 specifies that 3 duplicate ACKs signal a likely single lost segment while later segments are still arriving, triggering immediate retransmit without waiting for RTO."
    },
    {
     "q": "How does BBR differ fundamentally from CUBIC (RFC 9438)?",
     "opts": [
      "BBR disables encryption",
      "CUBIC reacts to packet loss; BBR estimates bottleneck bandwidth and minimum RTT to pace transmission",
      "BBR uses broadcast frames",
      "CUBIC only works on IPv6"
     ],
     "ans": 1,
     "exp": "Loss-based CUBIC fills buffers until loss occurs; BBR models bottleneck bandwidth and min RTT to operate near the Kleinrock optimal point with shallow queues."
    },
    {
     "q": "What is bufferbloat?",
     "opts": [
      "A CPU cache overflow",
      "Oversized network queues holding too many packets, spiking latency and jitter",
      "A DNS cache full error",
      "Running out of RAM on a switch"
     ],
     "ans": 1,
     "exp": "Excessively deep FIFO buffers let loss-based TCP fill queues for hundreds of milliseconds before dropping a packet, destroying interactive latency."
    },
    {
     "q": "What does ECN (Explicit Congestion Notification, RFC 3168) allow a congested router to do?",
     "opts": [
      "Drop every second packet",
      "Mark IP header bits to signal congestion without dropping the packet",
      "Rewrite TCP port numbers",
      "Double the MTU"
     ],
     "ans": 1,
     "exp": "ECN lets routers set Congestion Experienced (CE) bits so TCP endpoints reduce cwnd proactively without suffering packet loss and retransmission delay."
    }
   ],
   "qa": {
    "lufs": -16.1,
    "dbtp": -3.3,
    "cues": 59,
    "dark_frames": 0
   },
   "cues": [
    {
     "start": 1.4,
     "end": 6.164,
     "text": "Alex: Episode Five answers a huge question: once a TCP connection is open, how"
    },
    {
     "start": 6.184,
     "end": 11.014,
     "text": "fast should it send without crushing the receiver or melting intermediate"
    },
    {
     "start": 11.034,
     "end": 11.546,
     "text": "routers?"
    },
    {
     "start": 11.766,
     "end": 17.137,
     "text": "Maya: TCP uses two distinct windows, and the smaller one always wins: bytes in"
    },
    {
     "start": 17.157,
     "end": 21.105,
     "text": "flight can never exceed the minimum of cwnd and rwnd."
    },
    {
     "start": 21.325,
     "end": 26.374,
     "text": "Alex: rwnd is Flow Control — the receiver literally stamps its free buffer size"
    },
    {
     "start": 26.394,
     "end": 31.444,
     "text": "into every ACK header so a fast server never overflows a busy phone. cwnd"
    },
    {
     "start": 31.464,
     "end": 36.583,
     "text": "is Congestion Control — the sender's own estimate of what the network path"
    },
    {
     "start": 36.603,
     "end": 37.277,
     "text": "can carry."
    },
    {
     "start": 37.497,
     "end": 42.648,
     "text": "Maya: Notice how small transfers behave: with an initial congestion window of 10"
    },
    {
     "start": 42.668,
     "end": 47.608,
     "text": "MSS — 14.6 kilobytes — short web responses finish inside Slow Start, so"
    },
    {
     "start": 47.628,
     "end": 50.753,
     "text": "RTT matters far more than gigabit peak speed."
    },
    {
     "start": 51.193,
     "end": 56.226,
     "text": "Alex: Watch the animated congestion graph. In Slow Start, every ACK grows cwnd"
    },
    {
     "start": 56.246,
     "end": 61.0,
     "text": "so data in flight roughly doubles every round trip until hitting the"
    },
    {
     "start": 61.02,
     "end": 62.474000000000004,
     "text": "slow-start threshold."
    },
    {
     "start": 62.694,
     "end": 67.686,
     "text": "Maya: Above that threshold, classic TCP enters Congestion Avoidance, adding"
    },
    {
     "start": 67.706,
     "end": 72.916,
     "text": "roughly one segment per RTT, while Linux default CUBIC — standardized in"
    },
    {
     "start": 72.936,
     "end": 77.783,
     "text": "RFC 9438 — grows along a cubic curve based on time since last loss."
    },
    {
     "start": 78.003,
     "end": 82.815,
     "text": "Alex: When a single packet drops, three duplicate ACKs trigger Fast Retransmit"
    },
    {
     "start": 82.83500000000001,
     "end": 87.714,
     "text": "and Fast Recovery: the sender resends the missing segment immediately and"
    },
    {
     "start": 87.73400000000001,
     "end": 92.21000000000001,
     "text": "cuts cwnd gently instead of slamming to zero. A full retransmission"
    },
    {
     "start": 92.22999999999999,
     "end": 93.821,
     "text": "timeout cuts far harder."
    },
    {
     "start": 94.041,
     "end": 98.473,
     "text": "Maya: Now compare the teal BBR curve. Instead of waiting for packet loss, BBR"
    },
    {
     "start": 98.493,
     "end": 102.988,
     "text": "periodically probes bottleneck bandwidth and minimum RTT, pacing packets"
    },
    {
     "start": 103.00800000000001,
     "end": 104.932,
     "text": "smoothly so queues never bloat."
    },
    {
     "start": 105.372,
     "end": 109.337,
     "text": "Alex: Here is one of the biggest surprises in real networks: bigger router"
    },
    {
     "start": 109.357,
     "end": 113.38,
     "text": "buffers often make latency catastrophically worse. That phenomenon is"
    },
    {
     "start": 113.4,
     "end": 114.494,
     "text": "called bufferbloat."
    },
    {
     "start": 114.714,
     "end": 119.01599999999999,
     "text": "Maya: Do the math: a one-megabyte FIFO buffer sitting in front of a 10-megabit"
    },
    {
     "start": 119.036,
     "end": 123.338,
     "text": "upload link holds 800 milliseconds of queued packets. Because loss-based"
    },
    {
     "start": 123.358,
     "end": 127.54,
     "text": "TCP keeps accelerating until a packet drops, one file upload fills the"
    },
    {
     "start": 127.56,
     "end": 130.962,
     "text": "queue and adds 800 milliseconds of lag to your Zoom call!"
    },
    {
     "start": 131.182,
     "end": 136.682,
     "text": "Alex: Two fixes kill bufferbloat: Active Queue Management like FQ-CoDel or CAKE"
    },
    {
     "start": 136.702,
     "end": 141.975,
     "text": "on routers, and Explicit Congestion Notification under RFC 3168, which"
    },
    {
     "start": 141.995,
     "end": 147.343,
     "text": "marks packets before queues overflow so senders back off without drops."
    },
    {
     "start": 147.563,
     "end": 152.958,
     "text": "Maya: On Linux servers, run ss -ti to inspect live cwnd, RTT, pacing rate, and"
    },
    {
     "start": 152.978,
     "end": 156.417,
     "text": "retransmission counts per socket in real time."
    },
    {
     "start": 156.857,
     "end": 162.827,
     "text": "Alex: Think of TCP congestion control as a closed-loop autopilot running every"
    },
    {
     "start": 162.847,
     "end": 168.56799999999998,
     "text": "single millisecond: send up to min of cwnd and rwnd, listen for ACKs,"
    },
    {
     "start": 168.588,
     "end": 174.308,
     "text": "duplicate ACKs, ECN marks, or timeouts, and adjust cwnd continuously."
    },
    {
     "start": 174.528,
     "end": 180.038,
     "text": "Maya: When your app stalls on a WAN link, check three metrics in ss -ti: is cwnd"
    },
    {
     "start": 180.058,
     "end": 185.044,
     "text": "tiny from packet loss, is rwnd zero from a slow receiver, or is RTT"
    },
    {
     "start": 185.064,
     "end": 186.838,
     "text": "inflated by bufferbloat?"
    },
    {
     "start": 187.058,
     "end": 191.883,
     "text": "Alex: Each of those three has a totally different root cause — loss points to a"
    },
    {
     "start": 191.903,
     "end": 196.596,
     "text": "dirty link or congested hop, zero rwnd points to an overloaded receiver"
    },
    {
     "start": 196.61599999999999,
     "end": 199.517,
     "text": "app, and climbing RTT points to bufferbloat."
    },
    {
     "start": 199.737,
     "end": 203.313,
     "text": "Maya: Once you read those numbers fluently, network performance stops feeling"
    },
    {
     "start": 203.333,
     "end": 204.174,
     "text": "like black magic."
    },
    {
     "start": 204.614,
     "end": 209.47,
     "text": "Alex: Field tip: on Linux WAN servers, pairing the fq fair-queue qdisc with BBR"
    },
    {
     "start": 209.49,
     "end": 214.079,
     "text": "congestion control often boosts throughput dramatically over slightly"
    },
    {
     "start": 214.099,
     "end": 216.684,
     "text": "lossy paths while cutting tail latency."
    },
    {
     "start": 216.904,
     "end": 221.07999999999998,
     "text": "Maya: And never blame the network before checking if the receiver advertised"
    },
    {
     "start": 221.1,
     "end": 225.516,
     "text": "rwnd equals zero — that means the receiving application isn't draining its"
    },
    {
     "start": 225.536,
     "end": 227.075,
     "text": "socket buffer fast enough."
    },
    {
     "start": 227.515,
     "end": 233.299,
     "text": "Alex: Episode Five recap: min of cwnd and rwnd, Slow Start into Congestion"
    },
    {
     "start": 233.31900000000002,
     "end": 238.847,
     "text": "Avoidance, three duplicate ACKs versus RTO, CUBIC versus BBR, and"
    },
    {
     "start": 238.867,
     "end": 240.895,
     "text": "eliminating bufferbloat."
    },
    {
     "start": 241.115,
     "end": 246.193,
     "text": "Maya: Grab the cheat sheet and quiz in the hub. Next in Episode Six, we see why"
    },
    {
     "start": 246.213,
     "end": 249.825,
     "text": "the web moved from TCP to QUIC over UDP with HTTP/3."
    }
   ]
  },
  {
   "ep": 6,
   "code": "EP06",
   "title": "UDP, QUIC & HTTP/1.1 -> HTTP/2 -> HTTP/3 Evolution",
   "subtitle": "8-byte UDP, TCP Head-of-Line blocking, QUIC independent streams, connection migration & HTTP semantics",
   "module": "Module 2 · Transport & Web",
   "moduleNum": 2,
   "duration": 220.91,
   "durationLabel": "3:40",
   "src": "media/EP06.mp4",
   "poster": "media/EP06_poster.png",
   "pdf": "pdfs/EP06_cheatsheet.pdf",
   "vtt": "media/EP06.vtt",
   "method": "Use 'curl --http3 -I https://example.com' or browser DevTools Protocol column to verify HTTP/2 vs HTTP/3 negotiation and Alt-Svc headers.",
   "tip": "On mobile networks with 1-2% packet loss or Wi-Fi-to-5G handoffs, HTTP/3 over QUIC eliminates cross-stream TCP HoL stalls and keeps sessions alive via Connection IDs.",
   "trap": "Assuming HTTP/2 solved Head-of-Line blocking completely: HTTP/2 solved HTTP-level HoL, but one lost TCP packet still freezes EVERY multiplexed stream on that TCP connection.",
   "cheatsheet": {
    "objective": "Compare UDP vs TCP vs QUIC, explain HTTP/1.1 -> HTTP/2 -> HTTP/3 evolution, and classify HTTP methods (safe/idempotent) and status codes.",
    "key_points": [
     "UDP (RFC 768) has an 8-byte header (src port, dst port, length, checksum) — connectionless datagrams, no order or retry.",
     "HTTP/1.1 (RFC 9112) reuses TCP via Keep-Alive but processes one response at a time per socket (browsers open ~6 sockets/host).",
     "HTTP/2 (RFC 9113) multiplexes streams over 1 TCP connection with binary framing + HPACK compression — but suffers TCP HoL blocking.",
     "QUIC (RFC 9000) builds reliability, congestion control, and mandatory TLS 1.3 directly over UDP with independent streams.",
     "HTTP/3 (RFC 9114) uses QUIC + QPACK: losing a packet on stream B never stalls streams A or C, and Connection IDs survive IP changes.",
     "HTTP Semantics (RFC 9110): GET/HEAD are safe; GET/PUT/DELETE are idempotent; POST is NOT inherently idempotent. Codes: 1xx-5xx."
    ],
    "formulas_commands": "UDP Header = 8B vs TCP = 20B | curl --http2 -I <url> | curl --http3 -I <url>",
    "worked_example": "3 streams (A, B, C) share one connection. Packet 4 of Stream B drops: in HTTP/2 over TCP, A, B, and C ALL freeze until TCP retransmits Packet 4. In HTTP/3 over QUIC, A and C finish uninterrupted while only B recovers!"
   },
   "quiz": [
    {
     "q": "How large is a standard UDP header (RFC 768)?",
     "opts": [
      "4 bytes",
      "8 bytes",
      "20 bytes",
      "40 bytes"
     ],
     "ans": 1,
     "exp": "UDP uses just 8 bytes: 2B source port, 2B destination port, 2B length, and 2B checksum."
    },
    {
     "q": "Why does a single lost packet stall ALL active streams in HTTP/2 over TCP?",
     "opts": [
      "HTTP/2 disables multiplexing",
      "TCP delivers one strictly ordered byte stream, so the OS holds later bytes until the gap is retransmitted",
      "HPACK crashes on loss",
      "TLS 1.3 drops the socket"
     ],
     "ans": 1,
     "exp": "TCP has no awareness of HTTP/2 streams — a missing byte blocks delivery of all subsequent bytes across every multiplexed stream (TCP Head-of-Line blocking)."
    },
    {
     "q": "How does QUIC (RFC 9000) allow a mobile phone to switch from Wi-Fi to 5G without dropping the connection?",
     "opts": [
      "By keeping the old IP address forever",
      "By identifying connections with a Connection ID rather than just the IP/port 4-tuple",
      "By using ARP",
      "By switching to HTTP/1.1"
     ],
     "ans": 1,
     "exp": "QUIC decouples connection identity from IP/port via Connection IDs, enabling seamless connection migration when supported by endpoints and path."
    },
    {
     "q": "Which header compression algorithms correspond to HTTP/2 and HTTP/3?",
     "opts": [
      "GZIP and Brotli",
      "HPACK (HTTP/2) and QPACK (HTTP/3)",
      "TLS and AES",
      "SNI and ALPN"
     ],
     "ans": 1,
     "exp": "HTTP/2 uses HPACK (RFC 7541); HTTP/3 uses QPACK (RFC 9204), designed to tolerate out-of-order QUIC packet delivery without blocking."
    },
    {
     "q": "Under RFC 9110, which HTTP method is NOT inherently idempotent?",
     "opts": [
      "GET",
      "PUT",
      "DELETE",
      "POST"
     ],
     "ans": 3,
     "exp": "Repeating a POST (e.g., creating an order or payment) can create duplicates unless protected by an idempotency key; GET, PUT, and DELETE are defined as idempotent."
    },
    {
     "q": "Which HTTP status code class indicates a client-side error vs a server-side error?",
     "opts": [
      "2xx client, 3xx server",
      "4xx client, 5xx server",
      "3xx client, 4xx server",
      "1xx client, 5xx server"
     ],
     "ans": 1,
     "exp": "1xx informational, 2xx success, 3xx redirection, 4xx client error (e.g., 400/401/404/429), 5xx server error (e.g., 500/502/503/504)."
    }
   ],
   "qa": {
    "lufs": -16.1,
    "dbtp": -3.2,
    "cues": 47,
    "dark_frames": 0
   },
   "cues": [
    {
     "start": 1.4,
     "end": 6.988,
     "text": "Alex: Episode Six traces how the web outgrew classic TCP. Start with UDP under"
    },
    {
     "start": 7.008,
     "end": 12.673,
     "text": "RFC 768: a tiny 8-byte header with zero handshake and zero retransmission"
    },
    {
     "start": 12.693,
     "end": 18.047,
     "text": "— ideal for DNS, voice, and building modern transports in user space."
    },
    {
     "start": 18.267,
     "end": 23.423,
     "text": "Maya: HTTP/1.1 reused TCP connections with keep-alive, but still handled one"
    },
    {
     "start": 23.443,
     "end": 28.821,
     "text": "response at a time per socket. HTTP/2 fixed that by multiplexing parallel"
    },
    {
     "start": 28.841,
     "end": 33.776,
     "text": "streams over one TCP connection and compressing headers with HPACK."
    },
    {
     "start": 33.996,
     "end": 39.677,
     "text": "Alex: Yet HTTP/2 hit a wall at Layer 4: TCP Head-of-Line blocking. Because TCP"
    },
    {
     "start": 39.697,
     "end": 45.458,
     "text": "sees one ordered byte stream, losing a single packet freezes every HTTP/2"
    },
    {
     "start": 45.478,
     "end": 47.596,
     "text": "stream sharing that socket."
    },
    {
     "start": 47.816,
     "end": 53.672,
     "text": "Maya: Enter QUIC under RFC 9000 and HTTP/3 under RFC 9114: reliability,"
    },
    {
     "start": 53.692,
     "end": 60.091,
     "text": "congestion control, and mandatory TLS 1.3 built directly on top of UDP,"
    },
    {
     "start": 60.111,
     "end": 64.521,
     "text": "with QPACK headers and truly independent streams."
    },
    {
     "start": 64.961,
     "end": 69.879,
     "text": "Alex: Watch this side-by-side animated comparison. Three streams — A, B, and C —"
    },
    {
     "start": 69.899,
     "end": 74.685,
     "text": "are downloading assets simultaneously. Suddenly, one packet belonging to"
    },
    {
     "start": 74.705,
     "end": 76.42,
     "text": "Stream B drops in transit."
    },
    {
     "start": 76.64,
     "end": 81.258,
     "text": "Maya: On the left, HTTP/2 over TCP slams on the brakes for all three streams."
    },
    {
     "start": 81.27799999999999,
     "end": 86.093,
     "text": "Even though Stream A and Stream C arrived intact in the kernel buffer, TCP"
    },
    {
     "start": 86.113,
     "end": 90.536,
     "text": "refuses to hand them to the browser until Stream B's missing byte is"
    },
    {
     "start": 90.556,
     "end": 91.45,
     "text": "retransmitted."
    },
    {
     "start": 91.67,
     "end": 96.44,
     "text": "Alex: On the right, HTTP/3 over QUIC isolates stream state. Streams A and C"
    },
    {
     "start": 96.46000000000001,
     "end": 101.507,
     "text": "glide straight through to the browser with zero delay while only Stream B"
    },
    {
     "start": 101.527,
     "end": 103.173,
     "text": "recovers its lost frame."
    },
    {
     "start": 103.393,
     "end": 108.018,
     "text": "Maya: Even better: QUIC combines transport setup and TLS 1.3 into one single"
    },
    {
     "start": 108.038,
     "end": 112.26400000000001,
     "text": "handshake, cutting cold connection latency by a full round trip."
    },
    {
     "start": 112.70400000000001,
     "end": 117.773,
     "text": "Alex: Walk out your front door on a video call and your phone switches from home"
    },
    {
     "start": 117.793,
     "end": 122.863,
     "text": "Wi-Fi to 5G, changing your IP address. Because TCP ties identity to the IP"
    },
    {
     "start": 122.883,
     "end": 126.509,
     "text": "four-tuple, every TCP socket dies and must reconnect."
    },
    {
     "start": 126.729,
     "end": 131.027,
     "text": "Maya: QUIC stamps a 64-bit Connection ID into packets instead. When your IP"
    },
    {
     "start": 131.047,
     "end": 135.346,
     "text": "changes, the server validates the new path and resumes the exact same"
    },
    {
     "start": 135.36599999999999,
     "end": 136.536,
     "text": "session seamlessly."
    },
    {
     "start": 136.756,
     "end": 142.54,
     "text": "Alex: At the HTTP layer, master RFC 9110 semantics: GET is safe and idempotent;"
    },
    {
     "start": 142.56,
     "end": 148.424,
     "text": "PUT and DELETE are idempotent; POST is NOT inherently idempotent, so never"
    },
    {
     "start": 148.444,
     "end": 152.08100000000002,
     "text": "blind-retry a POST without an idempotency key."
    },
    {
     "start": 152.301,
     "end": 158.09199999999998,
     "text": "Maya: And keep status code classes sharp: 2xx success, 3xx redirects, 4xx client"
    },
    {
     "start": 158.112,
     "end": 163.666,
     "text": "errors — don't blindly retry a 400 or 404 — and 5xx server errors where"
    },
    {
     "start": 163.686,
     "end": 166.72899999999998,
     "text": "bounded retries with jitter make sense."
    },
    {
     "start": 167.16899999999998,
     "end": 173.853,
     "text": "Alex: Pro tip when enabling HTTP/3: advertise it via the Alt-Svc header and open"
    },
    {
     "start": 173.873,
     "end": 179.38,
     "text": "UDP port 443, while keeping HTTP/2 on TCP 443 alive. Browsers"
    },
    {
     "start": 179.4,
     "end": 185.632,
     "text": "automatically race both and fall back cleanly if a corporate firewall"
    },
    {
     "start": 185.652,
     "end": 186.538,
     "text": "drops UDP."
    },
    {
     "start": 186.758,
     "end": 191.003,
     "text": "Maya: And never auto-retry a timed-out HTTP POST without an idempotency key —"
    },
    {
     "start": 191.023,
     "end": 195.148,
     "text": "the first request may have already charged the credit card before the"
    },
    {
     "start": 195.168,
     "end": 196.169,
     "text": "response dropped!"
    },
    {
     "start": 196.609,
     "end": 204.04500000000002,
     "text": "Alex: Recap: 8-byte UDP, HTTP/2 HPACK versus HTTP/3 QUIC independent streams,"
    },
    {
     "start": 204.065,
     "end": 209.821,
     "text": "Connection ID migration, and RFC 9110 method semantics."
    },
    {
     "start": 210.041,
     "end": 214.94,
     "text": "Maya: Grab the Episode Six cheat sheet and quiz in the hub. Next in Episode"
    },
    {
     "start": 214.96,
     "end": 219.074,
     "text": "Seven: TLS 1.3 handshakes, certificates, and HTTP caching."
    }
   ]
  },
  {
   "ep": 7,
   "code": "EP07",
   "title": "TLS 1.3, HTTPS, Certificates & HTTP Caching",
   "subtitle": "ECDHE forward secrecy, 1-RTT vs 0-RTT replay risk, X.509 chains, SNI/ALPN, ETag/304 & Cache-Control",
   "module": "Module 3 · Security & Delivery",
   "moduleNum": 3,
   "duration": 224.71,
   "durationLabel": "3:44",
   "src": "media/EP07.mp4",
   "poster": "media/EP07_poster.png",
   "pdf": "pdfs/EP07_cheatsheet.pdf",
   "vtt": "media/EP07.vtt",
   "method": "Inspect live TLS chains with 'openssl s_client -connect host:443 -servername host' and verify Cache-Control + ETag behavior with 'curl -I'.",
   "tip": "Use immutable fingerprinted URLs (app.a8f3c1.js) with 'Cache-Control: public, max-age=31536000, immutable' for static assets, and 'private, no-store' for personalized or sensitive responses.",
   "trap": "Thinking 'Cache-Control: no-cache' forbids storing a response: 'no-cache' STILL stores the response and revalidates it via ETag/304. Only 'no-store' prevents storage completely!",
   "cheatsheet": {
    "objective": "Trace TLS 1.3 1-RTT key exchange and certificate validation, and design safe HTTP caching policies using Cache-Control, ETag, and Vary.",
    "key_points": [
     "TLS 1.3 (RFC 8446) cuts full handshake to 1 RTT: ClientHello + ephemeral key share -> ServerHello + key share + encrypted cert + Finished.",
     "Both sides keep ephemeral private keys secret and independently derive the same shared secret -> mandatory Forward Secrecy.",
     "Application data uses fast symmetric AEAD encryption (AES-256-GCM or ChaCha20-Poly1305).",
     "0-RTT early data resumes faster but is REPLAYABLE — restrict strictly to safe/idempotent requests.",
     "SNI selects target hostname during ClientHello; ALPN negotiates h2 vs http/1.1 inside the same handshake.",
     "HTTP Caching (RFC 9111): max-age/s-maxage/stale-while-revalidate; If-None-Match (ETag) -> 304; no-cache = revalidate, no-store = never store; Vary adds headers to cache key."
    ],
    "formulas_commands": "openssl s_client -connect example.com:443 -servername example.com -alpn h2 | curl -I https://example.com",
    "worked_example": "Browser holds stale copy with ETag: \"v42\". It sends 'If-None-Match: \"v42\"'. Server checks hash -> unchanged -> replies '304 Not Modified' with 0-byte body, saving bandwidth!"
   },
   "quiz": [
    {
     "q": "How many round trips does a full TLS 1.3 handshake (RFC 8446) take after TCP connects?",
     "opts": [
      "0 RTT",
      "1 RTT",
      "2 RTT",
      "3 RTT"
     ],
     "ans": 1,
     "exp": "TLS 1.3 sends the client's ephemeral key share inside ClientHello, completing key agreement and authentication in 1 RTT (down from 2 RTT in TLS 1.2)."
    },
    {
     "q": "Why must TLS 1.3 0-RTT early data be restricted to safe, idempotent requests?",
     "opts": [
      "It is unencrypted",
      "An attacker on the wire can capture and replay 0-RTT packets to the server",
      "It breaks DNS",
      "It only works with RSA"
     ],
     "ans": 1,
     "exp": "RFC 8446 explicitly warns that 0-RTT early data lacks anti-replay protection across servers, so replaying a payment POST could double-charge a user."
    },
    {
     "q": "What is the exact difference between 'Cache-Control: no-cache' and 'Cache-Control: no-store' (RFC 9111)?",
     "opts": [
      "They are identical",
      "no-cache allows storage but requires revalidation before reuse; no-store forbids storing the response at all",
      "no-store caches for 1 minute",
      "no-cache disables TLS"
     ],
     "ans": 1,
     "exp": "no-cache is a notorious misnomer: caches MAY store the body, they just must revalidate (e.g., via If-None-Match -> 304) before serving it. Use no-store for sensitive data."
    },
    {
     "q": "Which TLS extension lets one server IP host certificates for dozens of different domains?",
     "opts": [
      "ALPN",
      "SNI (Server Name Indication)",
      "OCSP",
      "Vary"
     ],
     "ans": 1,
     "exp": "SNI (RFC 6066) sends the requested hostname in ClientHello so the server picks the matching X.509 certificate; ALPN negotiates HTTP/2 vs HTTP/1.1."
    },
    {
     "q": "When a cache revalidates a stale asset using 'If-None-Match: <ETag>' and the asset hasn't changed, what status code does the server return?",
     "opts": [
      "200 OK with full body",
      "304 Not Modified with no body",
      "404 Not Found",
      "503 Service Unavailable"
     ],
     "ans": 1,
     "exp": "304 Not Modified tells the cache its stored body is still valid, refreshing freshness headers without resending the payload."
    },
    {
     "q": "What does the HTTP 'Vary: Accept-Encoding' response header tell a shared CDN cache?",
     "opts": [
      "Never cache the file",
      "Include the request's Accept-Encoding header in the cache key so gzip and brotli clients get matching variants",
      "Expire after 60 seconds",
      "Force HTTP/3"
     ],
     "ans": 1,
     "exp": "Vary prevents a shared cache from serving a Brotli-compressed object to a client that only accepts Gzip."
    }
   ],
   "qa": {
    "lufs": -16.1,
    "dbtp": -3.1,
    "cues": 54,
    "dark_frames": 0
   },
   "cues": [
    {
     "start": 1.4,
     "end": 7.219,
     "text": "Alex: Episode Seven pairs the two pillars of modern web delivery: TLS 1.3"
    },
    {
     "start": 7.239,
     "end": 13.232,
     "text": "security and HTTP caching. TLS 1.3 under RFC 8446 removed legacy weak"
    },
    {
     "start": 13.252,
     "end": 18.896,
     "text": "ciphers and cut the full handshake down to one single round trip."
    },
    {
     "start": 19.116,
     "end": 23.134,
     "text": "Maya: How do client and server agree on an encryption key across a hostile"
    },
    {
     "start": 23.154,
     "end": 27.469,
     "text": "network without sending private keys? Both generate fresh ephemeral ECDHE"
    },
    {
     "start": 27.489,
     "end": 31.804,
     "text": "key pairs, exchange only public key shares, and mathematically derive the"
    },
    {
     "start": 31.824,
     "end": 33.288,
     "text": "exact same shared secret."
    },
    {
     "start": 33.508,
     "end": 37.977,
     "text": "Alex: Because those ephemeral keys are thrown away after the session, TLS 1.3"
    },
    {
     "start": 37.997,
     "end": 42.466,
     "text": "guarantees forward secrecy: even if someone steals the server's private"
    },
    {
     "start": 42.486,
     "end": 46.891,
     "text": "certificate key next year, they cannot decrypt traffic recorded today."
    },
    {
     "start": 47.111,
     "end": 52.182,
     "text": "Maya: Inside that same ClientHello, SNI tells the server which domain"
    },
    {
     "start": 52.202,
     "end": 58.161,
     "text": "certificate to present, and ALPN negotiates HTTP/2 or HTTP/1.1 so no extra"
    },
    {
     "start": 58.181,
     "end": 59.858,
     "text": "round trip is wasted."
    },
    {
     "start": 60.298,
     "end": 65.378,
     "text": "Alex: Follow the animated TLS 1.3 exchange. In flight one, the client sends"
    },
    {
     "start": 65.398,
     "end": 70.7,
     "text": "ClientHello along with its ephemeral public key share, SNI hostname, and"
    },
    {
     "start": 70.72,
     "end": 71.44,
     "text": "ALPN list."
    },
    {
     "start": 71.66,
     "end": 75.569,
     "text": "Maya: The server picks a curve, computes the shared secret immediately, and"
    },
    {
     "start": 75.589,
     "end": 79.783,
     "text": "returns ServerHello with its own public key share — followed right away by"
    },
    {
     "start": 79.803,
     "end": 83.712,
     "text": "its encrypted certificate chain, cryptographic proof of identity, and"
    },
    {
     "start": 83.732,
     "end": 84.224,
     "text": "Finished."
    },
    {
     "start": 84.444,
     "end": 89.977,
     "text": "Alex: The client validates the certificate chain up to a trusted root CA, checks"
    },
    {
     "start": 89.997,
     "end": 95.529,
     "text": "validity dates and hostname, sends Finished, and immediately transmits its"
    },
    {
     "start": 95.549,
     "end": 100.031,
     "text": "first encrypted HTTP request using fast symmetric AES-GCM or"
    },
    {
     "start": 100.051,
     "end": 101.382,
     "text": "ChaCha20-Poly1305."
    },
    {
     "start": 101.602,
     "end": 107.08500000000001,
     "text": "Maya: Resumed sessions can send zero-RTT early data on packet one, but remember"
    },
    {
     "start": 107.10499999999999,
     "end": 112.66499999999999,
     "text": "the RFC 8446 rule: zero-RTT can be replayed by an attacker, so restrict it"
    },
    {
     "start": 112.685,
     "end": 115.303,
     "text": "strictly to safe, idempotent reads."
    },
    {
     "start": 115.743,
     "end": 121.159,
     "text": "Alex: Now look at the animated HTTP caching state machine from RFC 9111. When a"
    },
    {
     "start": 121.179,
     "end": 126.447,
     "text": "browser or CDN checks for a stored copy, if none exists it fetches from"
    },
    {
     "start": 126.467,
     "end": 131.957,
     "text": "origin. If a copy exists and its age is under max-age, it serves instantly"
    },
    {
     "start": 131.977,
     "end": 133.893,
     "text": "with zero network traffic."
    },
    {
     "start": 134.113,
     "end": 138.641,
     "text": "Maya: When the copy goes stale, the cache doesn't blindly redownload megabytes:"
    },
    {
     "start": 138.661,
     "end": 143.065,
     "text": "it sends a conditional request with If-None-Match containing the stored"
    },
    {
     "start": 143.085,
     "end": 147.364,
     "text": "ETag. If unchanged, the origin replies 304 Not Modified with an empty"
    },
    {
     "start": 147.38400000000001,
     "end": 147.675,
     "text": "body."
    },
    {
     "start": 147.895,
     "end": 152.344,
     "text": "Alex: Watch the most misread header on the web: Cache-Control no-cache does NOT"
    },
    {
     "start": 152.364,
     "end": 156.445,
     "text": "mean don't cache! It means you may store the response, but you must"
    },
    {
     "start": 156.465,
     "end": 160.546,
     "text": "revalidate with the origin before reusing it. Only no-store forbids"
    },
    {
     "start": 160.566,
     "end": 161.036,
     "text": "storage."
    },
    {
     "start": 161.256,
     "end": 165.813,
     "text": "Maya: For personalized user data, always set private or no-store so a shared CDN"
    },
    {
     "start": 165.833,
     "end": 170.08100000000002,
     "text": "never leaks Alice's dashboard to Bob, and set Vary Accept-Encoding so"
    },
    {
     "start": 170.101,
     "end": 172.494,
     "text": "compressed variants stay keyed cleanly."
    },
    {
     "start": 172.934,
     "end": 177.505,
     "text": "Alex: Pro tip for web speed: give static JS and CSS files content-hashed"
    },
    {
     "start": 177.525,
     "end": 182.305,
     "text": "filenames with a one-year immutable max-age, while keeping index.html"
    },
    {
     "start": 182.325,
     "end": 186.688,
     "text": "short-lived or no-cache. Every deploy updates cleanly with zero"
    },
    {
     "start": 186.708,
     "end": 187.87,
     "text": "stale-cache bugs."
    },
    {
     "start": 188.09,
     "end": 192.24,
     "text": "Maya: And always test your TLS chain with openssl s_client — missing an"
    },
    {
     "start": 192.26,
     "end": 196.794,
     "text": "intermediate CA certificate often looks fine in Chrome but breaks curl,"
    },
    {
     "start": 196.814,
     "end": 198.526,
     "text": "Go, and Python API clients."
    },
    {
     "start": 198.966,
     "end": 205.157,
     "text": "Alex: Recap: TLS 1.3 one-RTT forward secrecy, SNI and ALPN, zero-RTT replay"
    },
    {
     "start": 205.177,
     "end": 211.817,
     "text": "rules, and HTTP caching with ETag 304, no-cache versus no-store, and Vary."
    },
    {
     "start": 212.037,
     "end": 217.105,
     "text": "Maya: Grab the cheat sheet and quiz in the hub. Next in Episode Eight: how"
    },
    {
     "start": 217.125,
     "end": 222.117,
     "text": "packets cross the globe via OSPF, BGP, Anycast CDNs, and L4/L7 load"
    },
    {
     "start": 222.137,
     "end": 222.865,
     "text": "balancers."
    }
   ]
  },
  {
   "ep": 8,
   "code": "EP08",
   "title": "Routing (OSPF & BGP), CDNs, Anycast & Load Balancing",
   "subtitle": "Longest Prefix Match, OSPF vs BGP AS-PATH & RPKI, Anycast origin shield, and L4 vs L7 proxies",
   "module": "Module 3 · Infrastructure",
   "moduleNum": 3,
   "duration": 227.41,
   "durationLabel": "3:47",
   "src": "media/EP08.mp4",
   "poster": "media/EP08_poster.png",
   "pdf": "pdfs/EP08_cheatsheet.pdf",
   "vtt": "media/EP08.vtt",
   "method": "Check routing decisions with 'ip route get <dst>' (LPM) and trace BGP origin validity via RPKI ROAs before blaming transit ISPs.",
   "tip": "Always put an Origin Shield between global CDN edge PoPs and your backend so simultaneous regional cache misses coalesce into a single origin request — preventing cache stampedes.",
   "trap": "Trusting 'X-Forwarded-For' blindly from the public internet: clients can spoof it unless your reverse proxy strips and overwrites client headers at the trusted edge.",
   "cheatsheet": {
    "objective": "Apply Longest Prefix Match forwarding, contrast OSPF vs BGP/RPKI, explain Anycast CDNs, and choose L4 vs L7 load balancing strategies.",
    "key_points": [
     "Routing (control plane) learns paths; Forwarding (data plane) matches destination IP using Longest Prefix Match (most specific /prefix wins).",
     "OSPF (RFC 2328) is an intra-AS link-state IGP (Dijkstra shortest path); BGP-4 (RFC 4271) is inter-AS path-vector routing by policy.",
     "BGP can prefer a longer AS_PATH over a shorter one via LOCAL_PREF / business policy; RPKI (RFC 6811) validates originating AS only.",
     "Anycast announces the SAME IP prefix from dozens of global CDN PoPs; BGP routes each user to the topologically nearest edge.",
     "CDN Origin Shield coalesces cache misses across edges to protect origin; purge/version assets on deploy.",
     "L4 LB forwards TCP/UDP by IP+port (fast, TLS passthrough); L7 reverse proxy inspects HTTP host/path/headers, handles TLS termination, rate limits & draining."
    ],
    "formulas_commands": "ip route get 1.1.1.1 | Longest Prefix Match: /26 beats /24 beats 0.0.0.0/0",
    "worked_example": "Routing table has 0.0.0.0/0 (via ISP), 10.20.0.0/16 (via Core), and 10.20.4.0/24 (via DMZ). Packet to 10.20.4.18 matches all three — router ALWAYS picks 10.20.4.0/24 (longest prefix = 24 bits)!"
   },
   "quiz": [
    {
     "q": "A router table has 0.0.0.0/0, 10.20.0.0/16, and 10.20.4.0/24. Which route does a packet to 10.20.4.18 take?",
     "opts": [
      "0.0.0.0/0",
      "10.20.0.0/16",
      "10.20.4.0/24 (Longest Prefix Match)",
      "It splits across all three"
     ],
     "ans": 2,
     "exp": "IP forwarding always picks the most specific matching prefix (Longest Prefix Match): /24 > /16 > /0."
    },
    {
     "q": "How do OSPF and BGP differ in scope and routing logic?",
     "opts": [
      "OSPF is inter-AS; BGP is intra-AS",
      "OSPF computes shortest paths inside one AS (link-state); BGP exchanges prefixes between Autonomous Systems by policy (path-vector)",
      "Both run at Layer 2",
      "BGP uses MAC addresses"
     ],
     "ans": 1,
     "exp": "OSPF (RFC 2328) optimizes internal link metrics via Dijkstra; BGP (RFC 4271) glues independent ASes together using policy (LOCAL_PREF, AS_PATH)."
    },
    {
     "q": "What does RPKI Origin Validation (RFC 6811) verify?",
     "opts": [
      "Every single hop in the AS_PATH",
      "Whether the originating AS is cryptographically authorized to announce that IP prefix",
      "TLS certificate expiry",
      "DNS A records"
     ],
     "ans": 1,
     "exp": "RPKI Route Origin Authorizations (ROAs) verify that the originating AS is permitted to announce the prefix, preventing accidental prefix hijacks — though it does not sign intermediate hops."
    },
    {
     "q": "How does Anycast route users to a nearby CDN edge?",
     "opts": [
      "Every edge uses a completely different IP",
      "Multiple global PoPs announce the same IP prefix via BGP, and internet routing steers users to the nearest PoP",
      "The user picks a PoP manually",
      "By using ARP"
     ],
     "ans": 1,
     "exp": "Anycast advertises one IP block from many geographic PoPs; BGP naturally directs traffic to the topologically closest healthy edge."
    },
    {
     "q": "What is the main difference between a Layer 4 and a Layer 7 load balancer?",
     "opts": [
      "L4 inspects HTTP paths; L7 only sees MACs",
      "L4 routes by IP and TCP/UDP port; L7 reads HTTP host, path, and headers and can terminate TLS",
      "L7 cannot do health checks",
      "L4 only works on IPv6"
     ],
     "ans": 1,
     "exp": "L4 load balancers forward transport streams at line rate; L7 reverse proxies parse HTTP to route /api vs /images, terminate/re-encrypt TLS, and enforce rate limits."
    },
    {
     "q": "Before taking a backend server offline for maintenance behind a load balancer, what should you do?",
     "opts": [
      "Unplug power immediately",
      "Drain the backend: stop sending new requests and wait for in-flight requests to finish",
      "Delete DNS",
      "Disable TCP ACKs"
     ],
     "ans": 1,
     "exp": "Graceful draining marks the backend out of rotation for new traffic while letting active requests complete cleanly with zero user 502 errors."
    }
   ],
   "qa": {
    "lufs": -16.1,
    "dbtp": -3.3,
    "cues": 50,
    "dark_frames": 0
   },
   "cues": [
    {
     "start": 1.4,
     "end": 6.001,
     "text": "Alex: Episode Eight zooms out to the global internet backbone: routing, BGP,"
    },
    {
     "start": 6.021,
     "end": 10.885,
     "text": "Anycast CDNs, and load balancing. First separate two terms: Routing is the"
    },
    {
     "start": 10.905,
     "end": 15.77,
     "text": "control plane that learns paths; Forwarding is the data plane that matches"
    },
    {
     "start": 15.79,
     "end": 19.466,
     "text": "each packet's destination IP using Longest Prefix Match."
    },
    {
     "start": 19.686,
     "end": 24.185,
     "text": "Maya: Inside one company or ISP network — an Autonomous System — OSPF uses"
    },
    {
     "start": 24.205,
     "end": 28.837,
     "text": "link-state maps and Dijkstra's algorithm to pick the lowest-cost path."
    },
    {
     "start": 28.857,
     "end": 32.625,
     "text": "Between independent Autonomous Systems, BGP-4 takes over."
    },
    {
     "start": 32.845,
     "end": 37.209,
     "text": "Alex: Crucial BGP fact: BGP does not always choose the shortest AS path!"
    },
    {
     "start": 37.229,
     "end": 41.858,
     "text": "Business policy like Local Preference can steer traffic over a cheaper"
    },
    {
     "start": 41.878,
     "end": 44.581,
     "text": "peering link even if it has more AS hops."
    },
    {
     "start": 44.801,
     "end": 49.898,
     "text": "Maya: Because one misconfigured BGP announcement can hijack global prefixes,"
    },
    {
     "start": 49.918,
     "end": 55.308,
     "text": "modern networks enforce route filters and RPKI origin validation under RFC"
    },
    {
     "start": 55.328,
     "end": 60.352,
     "text": "6811 to verify that the originating AS is authorized to announce that"
    },
    {
     "start": 60.372,
     "end": 60.864,
     "text": "prefix."
    },
    {
     "start": 61.304,
     "end": 69.116,
     "text": "Alex: Watch this animated BGP graph. The Content Network in AS 64503 originates"
    },
    {
     "start": 69.136,
     "end": 77.055,
     "text": "prefix 203.0.113.0 slash 24 and advertises it to Transit A, which prepends"
    },
    {
     "start": 77.075,
     "end": 82.20400000000001,
     "text": "its own ASN 64501 and advertises it to Home ISP."
    },
    {
     "start": 82.424,
     "end": 86.564,
     "text": "Maya: Notice the direction: BGP prefix announcements flow right to left, and"
    },
    {
     "start": 86.584,
     "end": 90.664,
     "text": "user traffic flows left to right along the chosen path. Each router's"
    },
    {
     "start": 90.684,
     "end": 94.64500000000001,
     "text": "forwarding table then applies Longest Prefix Match on every packet."
    },
    {
     "start": 94.86500000000001,
     "end": 100.84100000000001,
     "text": "Alex: Look at the table below for destination 10.20.4.18: default route slash 0"
    },
    {
     "start": 100.86099999999999,
     "end": 106.755,
     "text": "matches, slash 16 matches, and slash 24 matches. The router always picks"
    },
    {
     "start": 106.775,
     "end": 110.862,
     "text": "slash 24 because 24 matched bits beat 16 and zero."
    },
    {
     "start": 111.082,
     "end": 115.789,
     "text": "Maya: That exact Longest Prefix Match rule also explains why a stray slash 24"
    },
    {
     "start": 115.809,
     "end": 120.515,
     "text": "BGP hijack steals traffic away from a legitimate slash 23 announcement."
    },
    {
     "start": 120.955,
     "end": 126.536,
     "text": "Alex: CDNs weaponize BGP with Anycast: dozens of edge PoPs across North America,"
    },
    {
     "start": 126.556,
     "end": 132.061,
     "text": "Europe, and Asia announce the exact same IP address. BGP steers each user"
    },
    {
     "start": 132.081,
     "end": 135.24,
     "text": "to the closest healthy edge automatically."
    },
    {
     "start": 135.46,
     "end": 139.38,
     "text": "Maya: When an edge has a cache miss, it routes through an Origin Shield that"
    },
    {
     "start": 139.4,
     "end": 143.376,
     "text": "combines simultaneous misses into one request, stopping cache stampedes"
    },
    {
     "start": 143.39600000000002,
     "end": 145.29,
     "text": "from melting your origin database."
    },
    {
     "start": 145.51,
     "end": 150.534,
     "text": "Alex: Behind the edge sit proxies and load balancers. A forward proxy acts for"
    },
    {
     "start": 150.554,
     "end": 155.719,
     "text": "clients; a reverse proxy acts for servers. Layer 4 load balancers route by"
    },
    {
     "start": 155.739,
     "end": 160.833,
     "text": "IP and port at ultra-high speed, while Layer 7 proxies inspect HTTP host,"
    },
    {
     "start": 160.853,
     "end": 165.877,
     "text": "path, and headers — routing slash api to API servers and slash images to"
    },
    {
     "start": 165.897,
     "end": 166.71800000000002,
     "text": "media nodes."
    },
    {
     "start": 166.938,
     "end": 171.289,
     "text": "Maya: Pick your balancing algorithm wisely: Round Robin for uniform work, Least"
    },
    {
     "start": 171.309,
     "end": 175.48,
     "text": "Connections for variable request durations, and Consistent Hashing for"
    },
    {
     "start": 175.5,
     "end": 179.371,
     "text": "stateful caches. Always drain backends gracefully before deploys."
    },
    {
     "start": 179.811,
     "end": 184.225,
     "text": "Alex: Pro tip: if your reverse proxy terminates TLS at the edge, re-encrypt"
    },
    {
     "start": 184.245,
     "end": 188.338,
     "text": "traffic to internal backends in zero-trust environments, and use"
    },
    {
     "start": 188.358,
     "end": 193.028,
     "text": "Consistent Hashing in front of sharded caches so scaling doesn't wipe hit"
    },
    {
     "start": 193.048,
     "end": 193.414,
     "text": "rates."
    },
    {
     "start": 193.63400000000001,
     "end": 197.489,
     "text": "Maya: And never trust X-Forwarded-For blindly from untrusted networks —"
    },
    {
     "start": 197.50900000000001,
     "end": 201.781,
     "text": "configure your edge proxy to strip incoming forwarded headers and append"
    },
    {
     "start": 201.801,
     "end": 205.953,
     "text": "the real peer IP so attackers cannot spoof their way past rate limits."
    },
    {
     "start": 206.393,
     "end": 212.45499999999998,
     "text": "Alex: Recap: Longest Prefix Match, OSPF versus BGP and RPKI, Anycast CDN origin"
    },
    {
     "start": 212.475,
     "end": 217.87,
     "text": "shields, and L4 versus L7 reverse proxies with graceful draining."
    },
    {
     "start": 218.09,
     "end": 222.251,
     "text": "Maya: Grab the cheat sheet and quiz in the hub. Next in Episode Nine: real-time"
    },
    {
     "start": 222.27100000000002,
     "end": 225.572,
     "text": "streaming protocols and defense-in-depth network security."
    }
   ]
  },
  {
   "ep": 9,
   "code": "EP09",
   "title": "Real-Time Protocols (SSE, WebSocket, gRPC) & Network Security",
   "subtitle": "Polling vs SSE vs WebSocket 101 vs gRPC backpressure, Defense-in-Depth zones, Zero Trust & CORS",
   "module": "Module 4 · Real-Time & Security",
   "moduleNum": 4,
   "duration": 216.45,
   "durationLabel": "3:36",
   "src": "media/EP09.mp4",
   "poster": "media/EP09_poster.png",
   "pdf": "pdfs/EP09_cheatsheet.pdf",
   "vtt": "media/EP09.vtt",
   "method": "Match real-time transport to directionality (SSE for 1-way feeds, WebSocket for browser duplex, gRPC for service-to-service) and enforce default-deny firewall zones.",
   "tip": "Always add heartbeats (pings), reconnect with exponential backoff + jitter, and enforce bounded send queues (backpressure) on long-lived WebSocket/gRPC connections so slow clients don't OOM your server.",
   "trap": "Treating CORS as server-side authentication: CORS is enforced ONLY by web browsers. Curl and attackers ignore CORS completely — always authenticate and authorize every request on the server.",
   "cheatsheet": {
    "objective": "Select the right real-time communication protocol with backpressure, and design defense-in-depth network security with Zero Trust and proper CORS understanding.",
    "key_points": [
     "Short polling (timer) wastes requests; Long polling holds HTTP open until data or timeout.",
     "SSE (EventSource) streams one-way server->client updates over plain HTTP with built-in auto-reconnect — ideal for feeds/scores/LLM tokens.",
     "WebSocket (RFC 6455) upgrades HTTP/1.1 via '101 Switching Protocols' into a full-duplex persistent binary/text frame channel.",
     "gRPC runs over HTTP/2 with Protocol Buffers: supports unary, server/client/bidirectional streaming with native HTTP/2 flow-control backpressure.",
     "Defense in Depth: Public/Edge Zone -> Application Zone -> Restricted Data Zone; stateful firewalls track return flows; default-deny inbound.",
     "VPN encrypts a tunnel into a network; Zero Trust (NIST SP 800-207) verifies identity, device & least-privilege on EVERY request. CORS is browser-only (OPTIONS preflight)."
    ],
    "formulas_commands": "WebSocket Upgrade: HTTP/1.1 101 Switching Protocols | SSE: Content-Type: text/event-stream",
    "worked_example": "Building an AI token streamer? Choose SSE (1-way server->client, works through HTTP/2 proxies, auto-reconnects). Building multiplayer chat/whiteboard? Choose WebSocket (low-latency full duplex)."
   },
   "quiz": [
    {
     "q": "Which real-time protocol is best suited for one-way server-to-browser streams (like live scores or AI token streaming) with built-in auto-reconnect?",
     "opts": [
      "Short polling",
      "Server-Sent Events (SSE / EventSource)",
      "ARP",
      "UDP broadcast"
     ],
     "ans": 1,
     "exp": "SSE uses a standard streaming HTTP response (text/event-stream) and browser EventSource automatically reconnects with Last-Event-ID."
    },
    {
     "q": "What HTTP status code confirms a WebSocket handshake upgrade over HTTP/1.1 (RFC 6455)?",
     "opts": [
      "200 OK",
      "101 Switching Protocols",
      "304 Not Modified",
      "206 Partial Content"
     ],
     "ans": 1,
     "exp": "The client sends Upgrade: websocket and the server replies 101 Switching Protocols to transition the TCP socket to full-duplex WebSocket frames."
    },
    {
     "q": "Why does gRPC handle slow consumers more safely than raw ad-hoc TCP streams?",
     "opts": [
      "gRPC drops all packets",
      "gRPC runs over HTTP/2, which provides per-stream flow-control windows for backpressure",
      "gRPC disables encryption",
      "gRPC uses short polling"
     ],
     "ans": 1,
     "exp": "HTTP/2 stream and connection flow control lets gRPC receivers apply backpressure when falling behind, preventing unbounded server memory growth."
    },
    {
     "q": "How does Zero Trust (NIST SP 800-207) differ from a traditional VPN perimeter?",
     "opts": [
      "Zero Trust disables TLS",
      "VPN trusts traffic once inside the tunnel; Zero Trust verifies identity, device posture, and least privilege on every request",
      "Zero Trust removes all firewalls",
      "They are identical"
     ],
     "ans": 1,
     "exp": "In Zero Trust, network location (even inside a corporate VPN) never implies trust — every request is authenticated, authorized, and encrypted."
    },
    {
     "q": "Does CORS protect your backend API from unauthorized curl scripts or attackers?",
     "opts": [
      "Yes, CORS blocks all non-browser requests",
      "No — CORS is enforced only by browsers; servers must still enforce authentication and authorization",
      "Yes, if OPTIONS is enabled",
      "Only over IPv6"
     ],
     "ans": 1,
     "exp": "CORS controls whether browser JavaScript can read cross-origin responses; non-browser HTTP clients ignore CORS headers completely."
    },
    {
     "q": "What does a stateful firewall do that a stateless packet filter does not?",
     "opts": [
      "Encrypts payloads with AES",
      "Tracks active connection state so legitimate return traffic is automatically permitted",
      "Routes BGP prefixes",
      "Caches HTTP images"
     ],
     "ans": 1,
     "exp": "A stateful firewall maintains a connection table so outbound-initiated sessions allow matching return packets without opening wide inbound ephemeral ports."
    }
   ],
   "qa": {
    "lufs": -16.1,
    "dbtp": -3.3,
    "cues": 52,
    "dark_frames": 0
   },
   "cues": [
    {
     "start": 1.4,
     "end": 6.345,
     "text": "Alex: Episode Nine covers two essentials of modern production systems: real-time"
    },
    {
     "start": 6.365,
     "end": 11.243,
     "text": "communication and defense-in-depth security. Start with real-time updates"
    },
    {
     "start": 11.263,
     "end": 13.189,
     "text": "after the first HTTP request."
    },
    {
     "start": 13.409,
     "end": 17.575,
     "text": "Maya: Short polling fires requests on a timer — simple, but wasteful. Long"
    },
    {
     "start": 17.595,
     "end": 21.883,
     "text": "polling holds the request open until new data arrives or it times out."
    },
    {
     "start": 21.903,
     "end": 26.315,
     "text": "Server-Sent Events — SSE — streams one-way server-to-client updates over"
    },
    {
     "start": 26.335,
     "end": 30.809,
     "text": "plain HTTP with automatic reconnect, making it perfect for notifications,"
    },
    {
     "start": 30.829,
     "end": 33.025,
     "text": "live scores, and AI token streaming."
    },
    {
     "start": 33.245,
     "end": 38.432,
     "text": "Alex: When you need true two-way browser messaging for chat or live"
    },
    {
     "start": 38.452,
     "end": 44.492,
     "text": "collaboration, WebSocket under RFC 6455 upgrades an HTTP/1.1 connection"
    },
    {
     "start": 44.512,
     "end": 49.87,
     "text": "with status 101 Switching Protocols into a full-duplex channel."
    },
    {
     "start": 50.09,
     "end": 55.197,
     "text": "Maya: Between backend microservices, gRPC over HTTP/2 delivers compact Protobuf"
    },
    {
     "start": 55.217,
     "end": 59.903,
     "text": "framing, unary or bidirectional streaming, and built-in HTTP/2 flow"
    },
    {
     "start": 59.923,
     "end": 65.03,
     "text": "control for backpressure. For every long-lived connection, add heartbeats"
    },
    {
     "start": 65.05,
     "end": 66.92699999999999,
     "text": "and reconnect with backoff."
    },
    {
     "start": 67.367,
     "end": 71.722,
     "text": "Alex: Watch the animated security shield on the right. Good network security"
    },
    {
     "start": 71.742,
     "end": 76.223,
     "text": "assumes default-deny: allow only the exact traffic each user and service"
    },
    {
     "start": 76.243,
     "end": 78.286,
     "text": "needs, and block everything else."
    },
    {
     "start": 78.506,
     "end": 82.971,
     "text": "Maya: Divide infrastructure into concentric zones: the Public Edge zone accepts"
    },
    {
     "start": 82.991,
     "end": 87.332,
     "text": "HTTPS with rate limiting and DDoS absorption, the Application zone runs"
    },
    {
     "start": 87.352,
     "end": 91.878,
     "text": "behind stateful firewalls that track return flows, and the Restricted Data"
    },
    {
     "start": 91.898,
     "end": 96.363,
     "text": "zone allows connections strictly from approved app identities — never the"
    },
    {
     "start": 96.38300000000001,
     "end": 97.346,
     "text": "public internet."
    },
    {
     "start": 97.566,
     "end": 102.78399999999999,
     "text": "Alex: Understand VPN versus Zero Trust: a VPN builds an encrypted tunnel into a"
    },
    {
     "start": 102.804,
     "end": 107.951,
     "text": "private network, whereas Zero Trust under NIST SP 800-207 never trusts a"
    },
    {
     "start": 107.971,
     "end": 113.262,
     "text": "request merely because it came from inside the VPN — it verifies identity,"
    },
    {
     "start": 113.282,
     "end": 117.35300000000001,
     "text": "device posture, and least privilege on every single call."
    },
    {
     "start": 117.57300000000001,
     "end": 121.805,
     "text": "Maya: And keep admin panels, databases, and SSH off the public internet"
    },
    {
     "start": 121.825,
     "end": 122.525,
     "text": "completely."
    },
    {
     "start": 122.965,
     "end": 127.676,
     "text": "Alex: Let's clear up CORS once and for all. Cross-Origin Resource Sharing is a"
    },
    {
     "start": 127.696,
     "end": 132.276,
     "text": "browser policy that decides whether JavaScript on Site A is allowed to"
    },
    {
     "start": 132.296,
     "end": 136.745,
     "text": "read responses from API B, using an OPTIONS preflight for non-simple"
    },
    {
     "start": 136.765,
     "end": 137.337,
     "text": "requests."
    },
    {
     "start": 137.557,
     "end": 141.901,
     "text": "Maya: CORS does NOT replace server-side authentication or authorization. An"
    },
    {
     "start": 141.921,
     "end": 146.391,
     "text": "attacker using curl or Python never runs a browser preflight — so every"
    },
    {
     "start": 146.411,
     "end": 150.312,
     "text": "API endpoint must validate tokens and permissions server-side."
    },
    {
     "start": 150.532,
     "end": 156.225,
     "text": "Alex: To stop abusive traffic, layer rate limits returning HTTP 429, Anycast"
    },
    {
     "start": 156.245,
     "end": 161.529,
     "text": "DDoS absorption at the edge, and alerts on denied firewall flows."
    },
    {
     "start": 161.749,
     "end": 165.879,
     "text": "Maya: Combine that with segmented zones and least privilege, and one compromised"
    },
    {
     "start": 165.899,
     "end": 169.412,
     "text": "frontend container can never pivot straight into your database."
    },
    {
     "start": 169.852,
     "end": 174.454,
     "text": "Alex: Pro tip for real-time backends: always cap outbound queue size per"
    },
    {
     "start": 174.474,
     "end": 179.567,
     "text": "WebSocket client and send ping/pong heartbeats so a single stalled mobile"
    },
    {
     "start": 179.587,
     "end": 182.018,
     "text": "phone can never exhaust server RAM."
    },
    {
     "start": 182.238,
     "end": 184.993,
     "text": "Maya: And never reflect arbitrary Origin headers into"
    },
    {
     "start": 185.013,
     "end": 189.362,
     "text": "Access-Control-Allow-Origin with credentials enabled — validate against an"
    },
    {
     "start": 189.382,
     "end": 193.317,
     "text": "explicit allowlist and keep database ports off the public internet."
    },
    {
     "start": 193.757,
     "end": 198.645,
     "text": "Alex: Recap: pick SSE, WebSocket, or gRPC by directionality and backpressure,"
    },
    {
     "start": 198.665,
     "end": 203.691,
     "text": "enforce concentric default-deny security zones with Zero Trust, and never"
    },
    {
     "start": 203.711,
     "end": 205.973,
     "text": "confuse CORS with authentication."
    },
    {
     "start": 206.193,
     "end": 209.849,
     "text": "Maya: Grab the cheat sheet and quiz in the hub. Now let's finish strong in"
    },
    {
     "start": 209.869,
     "end": 213.525,
     "text": "Episode Ten with the complete troubleshooting toolkit and production"
    },
    {
     "start": 213.54500000000002,
     "end": 214.606,
     "text": "resilience patterns."
    }
   ]
  },
  {
   "ep": 10,
   "code": "EP10",
   "title": "Network Troubleshooting Toolkit & Production Resilience",
   "subtitle": "Layer-by-layer spiral (dig, ping, traceroute, ss, openssl, curl, tcpdump) + backoff, jitter & circuit breakers",
   "module": "Module 4 · Operations & Resilience",
   "moduleNum": 4,
   "duration": 199.29,
   "durationLabel": "3:19",
   "src": "media/EP10.mp4",
   "poster": "media/EP10_poster.png",
   "pdf": "pdfs/EP10_cheatsheet.pdf",
   "vtt": "media/EP10.vtt",
   "method": "Change ONE variable at a time, jump straight to the symptom's layer (DNS->dig, TLS->openssl, HTTP->curl, Sockets->ss, Wire->tcpdump), and re-run the exact same test.",
   "tip": "Run 'curl -w \"dns:%{time_namelookup} tcp:%{time_connect} tls:%{time_appconnect} ttfb:%{time_starttransfer}\n\" -o /dev/null -s <url>' to pinpoint the exact slow layer in one second!",
   "trap": "Panicking over packet loss at ONE intermediate traceroute hop when the final destination shows 0% loss — that intermediate router is simply rate-limiting ICMP replies!",
   "cheatsheet": {
    "objective": "Execute systematic layer-by-layer network diagnostics with CLI tools and engineer resilient clients with timeouts, jittered backoff, retry budgets, and circuit breakers.",
    "key_points": [
     "Troubleshooting Spiral: Observe Symptom -> DNS (dig) -> Reachability (ping/traceroute) -> Transport (ss) -> TLS (openssl) -> HTTP (curl) -> Wire (tcpdump).",
     "Connection refused = TCP RST (port closed / app down). Timeout = silent drop (firewall / black hole).",
     "Single-hop loss in traceroute with clean end-to-end ping = harmless ICMP rate limiting on that router's control plane.",
     "Always configure connect timeout, read timeout, and an overall request deadline — never leave infinite default timeouts.",
     "Retry ONLY safe/idempotent ops (or use idempotency keys) with capped exponential backoff + random jitter inside a shared retry budget.",
     "Circuit Breaker (Closed -> Open -> Half-Open) stops hammering a failing dependency and probes recovery safely."
    ],
    "formulas_commands": "dig +short host | traceroute -n host | ss -tulnp | openssl s_client -connect h:443 | curl -vI url | tcpdump -ni any port 443",
    "worked_example": "Users report 'API slow'. curl -w shows dns:0.004s, tcp:0.015s, tls:0.032s, ttfb:2.450s! Verdict: Network, DNS, and TLS took 51 ms total — the 2.4s delay is strictly inside backend app/DB!"
   },
   "quiz": [
    {
     "q": "In traceroute, Hop 4 shows 60% packet loss, while Hops 5 through the final destination show 0% loss and low latency. What is happening?",
     "opts": [
      "The internet cable at Hop 4 is severed",
      "Hop 4 is simply rate-limiting ICMP Time Exceeded replies on its control plane while forwarding traffic normally",
      "DNS is broken",
      "TLS handshake failed"
     ],
     "ans": 1,
     "exp": "Routers prioritize hardware packet forwarding over generating CPU-bound ICMP replies; loss that does NOT carry through to later hops is harmless ICMP rate limiting."
    },
    {
     "q": "Which single curl flag/trick splits total latency into DNS, TCP connect, TLS handshake, and Time-To-First-Byte?",
     "opts": [
      "curl --retry 5",
      "curl -w with time_namelookup, time_connect, time_appconnect, time_starttransfer",
      "curl -X POST",
      "curl --insecure"
     ],
     "ans": 1,
     "exp": "curl -w timing variables immediately expose whether a slowdown is in DNS, TCP, TLS, or backend application processing."
    },
    {
     "q": "Why must exponential backoff ALWAYS include random jitter?",
     "opts": [
      "To encrypt retries",
      "To prevent synchronized thundering herds where thousands of clients retry at the exact same millisecond",
      "To double MTU",
      "To bypass DNS TTL"
     ],
     "ans": 1,
     "exp": "Without jitter, clients that fail together retry in lockstep waves, repeatedly knocking over a recovering backend."
    },
    {
     "q": "What are the three states of a Circuit Breaker resilience pattern?",
     "opts": [
      "SYN, ACK, FIN",
      "Closed (normal), Open (fail fast), Half-Open (trial probe)",
      "Discover, Offer, Request",
      "Fresh, Stale, Purged"
     ],
     "ans": 1,
     "exp": "When failure rates cross a threshold, the breaker opens to fail fast and protect the dependency; after a cooldown, Half-Open sends a trial request to check recovery."
    },
    {
     "q": "Which tool verifies whether a Linux server process is actually listening on TCP port 8443?",
     "opts": [
      "dig",
      "ss -tulnp",
      "traceroute",
      "arp -a"
     ],
     "ans": 1,
     "exp": "ss -tulnp lists all listening TCP/UDP sockets with numeric ports and owning process IDs."
    },
    {
     "q": "When every higher-layer tool is inconclusive and you need ground truth directly from the NIC, which tool captures raw packets?",
     "opts": [
      "curl",
      "tcpdump (and Wireshark for analysis)",
      "dig",
      "ping"
     ],
     "ans": 1,
     "exp": "tcpdump captures raw packets (saving .pcap files for Wireshark) so you can inspect exact TCP flags, TLS alerts, and retransmissions on the wire."
    }
   ],
   "qa": {
    "lufs": -16.1,
    "dbtp": -3.0,
    "cues": 50,
    "dark_frames": 0
   },
   "cues": [
    {
     "start": 1.4,
     "end": 5.765,
     "text": "Alex: Welcome to Episode Ten, our finale: practical network troubleshooting and"
    },
    {
     "start": 5.785,
     "end": 10.151,
     "text": "production resilience. Great engineers don't guess randomly — they follow"
    },
    {
     "start": 10.171,
     "end": 12.734,
     "text": "the protocol stack inward from the symptom."
    },
    {
     "start": 12.954,
     "end": 17.109,
     "text": "Maya: Match the tool to the symptom: name resolution error? Start with dig."
    },
    {
     "start": 17.129,
     "end": 20.982,
     "text": "Reachability or latency spike? Run ping and traceroute. Port not"
    },
    {
     "start": 21.002,
     "end": 25.218,
     "text": "answering? Run ss -tulnp on the server to verify the listening socket."
    },
    {
     "start": 25.438,
     "end": 30.532,
     "text": "Alex: Certificate warning? Run openssl s_client with servername. Slow API? Run"
    },
    {
     "start": 30.552,
     "end": 35.291,
     "text": "curl with write-out timing variables to split DNS, TCP connect, TLS"
    },
    {
     "start": 35.311,
     "end": 38.701,
     "text": "handshake, and time-to-first-byte in one second."
    },
    {
     "start": 38.921,
     "end": 43.453,
     "text": "Maya: And when everything still looks mysterious, run tcpdump to capture a raw"
    },
    {
     "start": 43.473,
     "end": 48.131,
     "text": "pcap and open it in Wireshark. Packets never lie — you will see every RST,"
    },
    {
     "start": 48.151,
     "end": 51.418,
     "text": "retransmission, and TLS alert straight off the wire."
    },
    {
     "start": 51.858,
     "end": 57.079,
     "text": "Alex: Trace this animated diagnostic spiral: observe when the symptom began,"
    },
    {
     "start": 57.099,
     "end": 62.544,
     "text": "step through DNS, L3 reachability, L4 sockets, TLS, and HTTP, then change"
    },
    {
     "start": 62.564,
     "end": 65.164,
     "text": "one variable at a time and re-test."
    },
    {
     "start": 65.384,
     "end": 69.976,
     "text": "Maya: Read two classic signals accurately: Connection Refused means TCP Reset —"
    },
    {
     "start": 69.996,
     "end": 74.461,
     "text": "the host is up, the port is closed. A timeout means silent drop. And in"
    },
    {
     "start": 74.481,
     "end": 79.136,
     "text": "traceroute, packet loss at just one middle hop while the destination shows"
    },
    {
     "start": 79.156,
     "end": 82.674,
     "text": "zero percent loss is simply harmless ICMP rate limiting!"
    },
    {
     "start": 82.894,
     "end": 86.991,
     "text": "Alex: Now look at the resilience state machine on the right. Real networks"
    },
    {
     "start": 87.011,
     "end": 91.10900000000001,
     "text": "always drop packets and stall, so resilient services enforce connect"
    },
    {
     "start": 91.129,
     "end": 93.955,
     "text": "timeouts, read timeouts, and overall deadlines."
    },
    {
     "start": 94.175,
     "end": 98.174,
     "text": "Maya: When retries are safe — or guarded by an idempotency key — use capped"
    },
    {
     "start": 98.194,
     "end": 102.368,
     "text": "exponential backoff with random jitter inside a shared retry budget, and"
    },
    {
     "start": 102.388,
     "end": 106.678,
     "text": "wrap unhealthy dependencies in a Circuit Breaker that flips Closed to Open"
    },
    {
     "start": 106.69800000000001,
     "end": 107.436,
     "text": "to Half-Open."
    },
    {
     "start": 107.876,
     "end": 113.239,
     "text": "Alex: Look at this real curl write-out breakdown: DNS 4 milliseconds, TCP"
    },
    {
     "start": 113.259,
     "end": 119.104,
     "text": "connect 15 milliseconds, TLS 32 milliseconds, and Time-To-First-Byte 2.45"
    },
    {
     "start": 119.124,
     "end": 119.747,
     "text": "seconds."
    },
    {
     "start": 119.967,
     "end": 124.642,
     "text": "Maya: In literally one command, you just proved the entire network path took 51"
    },
    {
     "start": 124.662,
     "end": 128.823,
     "text": "milliseconds and the remaining 2.4 seconds sat inside the backend"
    },
    {
     "start": 128.843,
     "end": 130.367,
     "text": "application or database."
    },
    {
     "start": 130.587,
     "end": 134.998,
     "text": "Alex: And look at the retry formula: capped exponential backoff multiplied by"
    },
    {
     "start": 135.018,
     "end": 139.179,
     "text": "random jitter. Without jitter, ten thousand failed clients retry in"
    },
    {
     "start": 139.199,
     "end": 143.734,
     "text": "lockstep waves, creating a thundering herd that re-crashes the recovering"
    },
    {
     "start": 143.754,
     "end": 144.233,
     "text": "service."
    },
    {
     "start": 144.453,
     "end": 148.54,
     "text": "Maya: Add a shared retry budget — capping retries at say 10 percent of total"
    },
    {
     "start": 148.56,
     "end": 152.29500000000002,
     "text": "traffic — so a brownout never amplifies into a full retry storm."
    },
    {
     "start": 152.735,
     "end": 157.324,
     "text": "Alex: Pro tip: alias that curl timing one-liner in your shell today. It ends 'is"
    },
    {
     "start": 157.344,
     "end": 161.373,
     "text": "it the network or the backend?' arguments in one second with hard"
    },
    {
     "start": 161.393,
     "end": 162.68099999999998,
     "text": "millisecond evidence."
    },
    {
     "start": 162.901,
     "end": 167.192,
     "text": "Maya: And audit every HTTP client in your codebase for missing timeouts and"
    },
    {
     "start": 167.212,
     "end": 171.69,
     "text": "unjittered retries — retry storms cause more self-inflicted outages than"
    },
    {
     "start": 171.71,
     "end": 172.815,
     "text": "hardware failures."
    },
    {
     "start": 173.255,
     "end": 179.238,
     "text": "Alex: Congratulations — you just completed all ten episodes of Master Computer"
    },
    {
     "start": 179.258,
     "end": 185.24099999999999,
     "text": "Networks 2027, from Ethernet frames and CIDR math to BGP, TLS 1.3, QUIC,"
    },
    {
     "start": 185.261,
     "end": 187.242,
     "text": "Zero Trust, and tcpdump."
    },
    {
     "start": 187.462,
     "end": 191.985,
     "text": "Maya: Download all ten one-page PDF cheat sheets, explore the interactive visual"
    },
    {
     "start": 192.005,
     "end": 196.529,
     "text": "flows gallery, and test yourself with all sixty quiz questions in the hub."
    },
    {
     "start": 196.549,
     "end": 197.45,
     "text": "Happy building!"
    }
   ]
  }
 ]
};
