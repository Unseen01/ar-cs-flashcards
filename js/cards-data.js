/**
 * cards-data.js
 * Central data store for all 4 AR-CS Flashcards.
 * Edit titles, viva facts, or quiz questions here and every page updates automatically.
 */

export const CARDS_DATA = [
  {
    id: 0,
    badge: 'Card 0',
    title: 'OSI 7-Layer Model',
    subtitle: 'Networking Fundamentals',
    accent: '#38bdf8',
    facts: [
      'Divides network communication into 7 modular layers from Physical (L1) to Application (L7).',
      'Sender encapsulates data top-down (L7 → L1), adding headers; receiver decapsulates bottom-up (L1 → L7).',
      'Standardizes protocols so hardware and software from different vendors can interoperate.'
    ],
    quiz: {
      question: 'Which OSI layer handles logical IP addressing and packet routing across networks?',
      options: ['Layer 2 — Data Link', 'Layer 3 — Network', 'Layer 4 — Transport'],
      answerIndex: 1,
      explanation: 'Layer 3 (Network) handles logical addressing (IP) and routing packets between networks.'
    }
  },
  {
    id: 1,
    badge: 'Card 1',
    title: 'Star Network Topology',
    subtitle: 'Local Area Networks (LAN)',
    accent: '#a78bfa',
    facts: [
      'Every client node connects directly to a central switch or router via its own dedicated link.',
      'Isolates faults: if one cable or PC fails, the rest of the network keeps running normally.',
      'Single point of failure: if the central switch/router goes down, all connected nodes lose connectivity.'
    ],
    quiz: {
      question: 'What happens in a Star topology if one workstation cable gets unplugged?',
      options: [
        'The entire network crashes',
        'Only that single workstation loses connection',
        'All packets reverse direction'
      ],
      answerIndex: 1,
      explanation: 'Each device has an independent link to the central hub/switch, so one broken cable only affects that node.'
    }
  },
  {
    id: 2,
    badge: 'Card 2',
    title: 'Firewall & Packet Filtering',
    subtitle: 'Cybersecurity & Defense',
    accent: '#34d399',
    facts: [
      'Inspects incoming and outgoing network packets against security rules (IP, port, protocol).',
      'Allows legitimate traffic (e.g., HTTPS on port 443) to reach internal servers safely.',
      'Drops or blocks unauthorized/malicious packets before they can exploit internal services.'
    ],
    quiz: {
      question: 'What is the primary job of a packet-filtering firewall?',
      options: [
        'Encrypting hard drives at rest',
        'Allowing or blocking packets based on defined rules',
        'Increasing Wi-Fi signal range'
      ],
      answerIndex: 1,
      explanation: 'A packet-filtering firewall checks packet headers (IP, port, protocol) and allows or blocks traffic per policy.'
    }
  },
  {
    id: 3,
    badge: 'Card 3',
    title: 'CPU Architecture',
    subtitle: 'Computer Organization',
    accent: '#fbbf24',
    facts: [
      'Control Unit (CU) fetches instructions from RAM, decodes them, and coordinates execution signals.',
      'Arithmetic Logic Unit (ALU) performs math (add, subtract) and logic (AND, OR, compare) operations.',
      'Registers hold immediate operands and addresses at the highest speed inside the processor.'
    ],
    quiz: {
      question: 'Which CPU component performs addition, subtraction, and bitwise comparisons?',
      options: ['Control Unit (CU)', 'Arithmetic Logic Unit (ALU)', 'Main Memory (RAM)'],
      answerIndex: 1,
      explanation: 'The ALU executes all arithmetic calculations and logical comparisons during the Execute phase.'
    }
  }
];

/**
 * Safely look up a card by numeric or string ID.
 * Returns null if the ID is invalid or out of range (0–3).
 */
export function getCardById(id) {
  if (id === null || id === undefined || id === '') return null;
  const num = Number(id);
  if (!Number.isInteger(num)) return null;
  return CARDS_DATA.find((card) => card.id === num) || null;
}
