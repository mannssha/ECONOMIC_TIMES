export const CNI_SECTORS = [
  { id: 'all', name: 'All CNI Sectors', count: 48 },
  { id: 'power', name: 'Power & Energy Grid', count: 12, icon: 'Zap' },
  { id: 'water', name: 'Water & Dam Management', count: 8, icon: 'Droplets' },
  { id: 'airports', name: 'Aviation & Rail Logistics', count: 10, icon: 'Plane' },
  { id: 'telecom', name: 'Telecom & SatCom Systems', count: 9, icon: 'Radio' },
  { id: 'defense', name: 'Defense Command Nodes', count: 5, icon: 'ShieldAlert' },
  { id: 'health', name: 'Critical Healthcare Systems', count: 4, icon: 'Activity' },
];

export const CNI_NODES = [
  {
    id: 'GRID-ALPHA-01',
    name: 'National Power Grid Alpha - Regional SCADA Gateway',
    sector: 'power',
    location: 'Northern Zone Main Switching Hub',
    status: 'CRITICAL_RISK',
    healthScore: 62,
    activeThreats: ['SCADA Modbus Exploitation', 'Zero-Day Firmware Tampering'],
    vulnerabilities: [
      { id: 'CVE-2026-9812', name: 'Unauthenticated SCADA Modbus Command Injection', cvss: 9.8, severity: 'CRITICAL' },
      { id: 'CVE-2025-4410', name: 'Schneider Electric PLC Buffer Overflow', cvss: 8.6, severity: 'HIGH' }
    ],
    ip: '10.240.11.45',
    os: 'VXWorks Embedded 7.2',
    protocols: ['Modbus TCP', 'DNP3', 'IEC 60870-5-104'],
    lastScanned: '2 mins ago',
    coordinates: { x: 25, y: 35 }
  },
  {
    id: 'WATER-HYDRO-04',
    name: 'Metropolitan Water Reclamation PLC Cluster',
    sector: 'water',
    location: 'District Water Filtration Substation',
    status: 'SECURE',
    healthScore: 98,
    activeThreats: [],
    vulnerabilities: [
      { id: 'CVE-2025-1109', name: 'Legacy HTTP Admin Portal Stored Cross-Site Scripting', cvss: 4.3, severity: 'MEDIUM' }
    ],
    ip: '10.180.4.12',
    os: 'Siemens SIMATIC OS',
    protocols: ['PROFINET', 'EtherNet/IP'],
    lastScanned: '5 mins ago',
    coordinates: { x: 45, y: 65 }
  },
  {
    id: 'AIRPORT-ATC-02',
    name: 'International Airport Radar & Air Traffic Gateway',
    sector: 'airports',
    location: 'Sector 4 Avionics Telemetry Center',
    status: 'UNDER_ATTACK',
    healthScore: 41,
    activeThreats: ['ADSB Telemetry Spoofing', 'Distributed Denial of Service (120 Gbps)'],
    vulnerabilities: [
      { id: 'CVE-2026-3301', name: 'ADS-B Receiver Packet Desynchronization Flaw', cvss: 9.1, severity: 'CRITICAL' },
      { id: 'CVE-2026-1044', name: 'OpenSSL Memory Corruption in Telemetry Service', cvss: 7.9, severity: 'HIGH' }
    ],
    ip: '172.16.88.102',
    os: 'Red Hat Enterprise Linux 9.4 CNI Hardened',
    protocols: ['ADS-B', 'ASTERIX', 'HTTPS'],
    lastScanned: '1 min ago',
    coordinates: { x: 70, y: 25 }
  },
  {
    id: 'SATCOM-TELECOM-09',
    name: '5G Core Backbone Satellite Telemetry Terminal',
    sector: 'telecom',
    location: 'Central Fiber Exchange Uplink',
    status: 'WARNING',
    healthScore: 78,
    activeThreats: ['BGP Hijack Anomaly'],
    vulnerabilities: [
      { id: 'CVE-2025-8821', name: 'Cisco IOS XE Remote Code Execution Vulnerability', cvss: 8.8, severity: 'HIGH' }
    ],
    ip: '192.168.1.1',
    os: 'Cisco IOS XE 17.9',
    protocols: ['BGP', 'gRPC', 'SSH'],
    lastScanned: '12 mins ago',
    coordinates: { x: 82, y: 60 }
  },
  {
    id: 'DEFENSE-GRID-01',
    name: 'Strategic Ballistic Defense Radar Feed',
    sector: 'defense',
    location: 'Secure Command Operations Vault',
    status: 'SECURE',
    healthScore: 100,
    activeThreats: [],
    vulnerabilities: [],
    ip: '10.0.0.1 (Airgapped Gateway)',
    os: 'SEL4 Microkernel Hardened OS',
    protocols: ['MIL-STD-1553', 'Encrypted Tactical Data Link'],
    lastScanned: '30 sec ago',
    coordinates: { x: 15, y: 75 }
  },
  {
    id: 'HEALTH-MED-03',
    name: 'Regional Hospital ICU Oxygen & Power Backup Grid',
    sector: 'health',
    location: 'Central Trauma Medical Facility',
    status: 'SECURE',
    healthScore: 94,
    activeThreats: [],
    vulnerabilities: [
      { id: 'CVE-2024-5510', name: 'Medical IoT Gateway Outdated Firmware', cvss: 5.4, severity: 'MEDIUM' }
    ],
    ip: '10.50.12.90',
    os: 'Windows Server 2022 LTSC',
    protocols: ['HL7', 'DICOM', 'BACnet'],
    lastScanned: '8 mins ago',
    coordinates: { x: 55, y: 40 }
  }
];

export const ATTACK_SCENARIOS = [
  {
    id: 'scada-ransomware',
    title: 'SCADA Blackout Ransomware Attack',
    targetNodeId: 'GRID-ALPHA-01',
    sector: 'Power Grid',
    severity: 'CRITICAL',
    vector: 'Spearphishing -> Modbus PLC Buffer Overflow -> Grid Frequency Disruption',
    steps: [
      { step: 1, title: 'Initial Access', description: 'Attacker compromises Substation Operator PC via spearphishing attachment containing zero-day macro.', status: 'completed' },
      { step: 2, title: 'Lateral Movement', description: 'Exploits CVE-2025-4410 to pivot from Enterprise Network into Operational Technology (OT) SCADA subnet.', status: 'completed' },
      { step: 3, title: 'Industrial Control Tampering', description: 'Sends malicious Modbus write commands to alter transformer voltage relays.', status: 'in_progress' },
      { step: 4, title: 'Grid Cascade Threat', description: 'Simulated blackout of 1.4 million civilian end-users if unchecked.', status: 'pending' },
    ],
    recommendedFix: 'Execute Sentinel AI Isolation Protocol #409: Isolate SCADA Gateway 10.240.11.45 via Zero-Trust eBPF Rule and Deploy PLC Firmware Micro-patch.',
    autofixScript: `# Sentinel Blue Team Autonomous Remediation Payload
iptables -A INPUT -p tcp --dport 502 -s 10.240.11.0/24 -j DROP
kubectl apply -f https://sentinel.cni.gov/patches/modbus-rate-limiter.yaml
systemctl restart scada-guard-daemon
ebpf-firewall block --node GRID-ALPHA-01 --vector PLC_WRITE`
  },
  {
    id: 'adsb-spoofing',
    title: 'Air Traffic Radar ADS-B Telemetry Injection',
    targetNodeId: 'AIRPORT-ATC-02',
    sector: 'Aviation Logistics',
    severity: 'HIGH',
    vector: 'SDR RF Spoofing -> ADS-B Receiver Memory Poisoning -> Phantom Aircraft Ghosting',
    steps: [
      { step: 1, title: 'RF Signal Injection', description: 'Rogue Software Defined Radio (SDR) broadcasts fake ADS-B positional packets.', status: 'completed' },
      { step: 2, title: 'Radar Desynchronization', description: 'Exploits CVE-2026-3301 packet buffer overflow causing ATC screen corruption.', status: 'completed' },
      { step: 3, title: 'Flight Disruption', description: 'Forced grounded departure of 42 commercial flights.', status: 'in_progress' },
    ],
    recommendedFix: 'Deploy AI Cryptographic Packet Verification Filter on ATC Receiver Buffer & Geofence SDR Coordinates.',
    autofixScript: `# Sentinel Blue Team Autonomous Remediation Payload
systemctl stop adsb-receiver-service
curl -X POST https://atc-gateway.local/api/v1/enable-crypto-attestation
iptables -I INPUT -p udp --dport 1090 -m string --algo bm --hex-string "|7f8a92|" -j DROP
systemctl start adsb-receiver-service`
  }
];

export const MITRE_TTACTICS = [
  { id: 'TA0001', name: 'Initial Access', count: 14, techniques: ['T1190 Exploit Public-Facing App', 'T1566 Phishing', 'T1195 Supply Chain'] },
  { id: 'TA0002', name: 'Execution', count: 22, techniques: ['T1059 Command Scripting', 'T1203 Exploitation for Execution'] },
  { id: 'TA0003', name: 'Persistence', count: 18, techniques: ['T1543 System Process', 'T1136 Create Account'] },
  { id: 'TA0004', name: 'Privilege Escalation', count: 12, techniques: ['T1068 Exploitation for Privilege Escalation'] },
  { id: 'TA0005', name: 'Defense Evasion', count: 31, techniques: ['T1070 Indicator Removal', 'T1562 Impair Defenses'] },
  { id: 'TA0008', name: 'Lateral Movement', count: 19, techniques: ['T1210 Exploitation of Remote Services', 'T1570 Lateral Tool Transfer'] },
  { id: 'TA0040', name: 'Impact (ICS/OT)', count: 28, techniques: ['T0826 Loss of Control', 'T0831 Manipulation of Control', 'T0855 Unauthorized Command'] },
];

export const AI_COPILOT_SUGGESTIONS = [
  "Run zero-day vulnerability scan on Power Grid SCADA nodes",
  "Explain SCADA Modbus attack vector and NIST mitigation strategy",
  "Generate automated eBPF firewall rule for ATC Airport node",
  "Show real-time compliance score against CISA Cross-Sector CPGs",
  "Simulate cascading power failure mitigation using AI Red/Blue Team"
];
