import { ServiceItem } from '../types';
import { serviceLogoUrl } from '../lib/serviceAssets';

function logos(id: string) {
  return {
    logo32: serviceLogoUrl(id, 32),
    logo64: serviceLogoUrl(id, 64),
    logo: serviceLogoUrl(id, 256),
  };
}

/** Five MVP services from ZEXVRO context.md (A2A removed from MVP) */
export const activeServices: ServiceItem[] = [
  {
    id: 'zer0',
    name: 'Zer0',
    headline: 'Explore privacy for business payments.',
    shortDesc: 'Zero-knowledge payment tooling in development',
    fullDesc:
      'A workspace for payment flows, proofs, and stealth tooling. The privacy protocol is under active development; availability depends on the environment and funding restrictions.',
    iconName: 'ShieldCheck',
    techDetails: ['ZK proofs', 'Stealth tooling', 'Payment workflows'],
    hologramColor: 'from-violet-500/20 via-purple-500/10 to-transparent',
    ...logos('zer0'),
  },
  {
    id: 'morph',
    name: 'Morph',
    headline: 'Turn Web2 into Web3 — step by step.',
    shortDesc: 'Transformation agent for Web2 → Web3 migration',
    fullDesc:
      'Start with your existing code, understand the integration work, and build a migration plan with an agent. CLI and web workflows keep project context close to the work.',
    iconName: 'Zap',
    techDetails: ['CLI + web agent', 'Repo inspection', 'Persistent memory', 'Deploy assist'],
    hologramColor: 'from-amber-500/20 via-orange-500/10 to-transparent',
    ...logos('morph'),
  },
  {
    id: 'reqwid',
    name: 'REQWID',
    headline: 'Give humans and agents the right access.',
    shortDesc: 'Human and agent capability checks for product flows',
    fullDesc:
      'SDK and API flows for human verification, agent authentication, and action-level access policies. Verification strength depends on the ceremony and policy you choose.',
    iconName: 'UserCheck',
    techDetails: ['SDK / API', 'Human verification', 'Agent capabilities'],
    hologramColor: 'from-blue-500/20 via-indigo-500/10 to-transparent',
    ...logos('reqwid'),
  },
  {
    id: 'nfto',
    name: 'NFTo',
    headline: 'Ship NFTs without the chain lecture.',
    shortDesc: 'Deploy and sell NFTs without chain complexity',
    fullDesc:
      'Guided collection create, mint, sale, and embed checkout on Stellar/Soroban. Built for indie studios and product teams who want NFTs — not wallets and gas lectures.',
    iconName: 'Coins',
    techDetails: ['Soroban collections', 'USDC checkout', 'Embed SDK', 'Studio analytics'],
    hologramColor: 'from-pink-500/20 via-purple-500/10 to-transparent',
    ...logos('nfto'),
  },
  {
    id: 'dedsec',
    name: 'DEDSEC',
    headline: 'Charge for API access, automatically.',
    shortDesc: 'x402 paid access gateway for APIs & compute',
    fullDesc:
      'HTTP 402 payment challenges in front of resources. Verify Soroban auth, settle USDC per request, fail closed — economic access control for agent traffic and free-tier abuse.',
    iconName: 'CreditCard',
    techDetails: ['x402 v2', 'USDC exact', 'Replay protection', 'Edge enforcement'],
    hologramColor: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    ...logos('dedsec'),
  },
];

/** ZEXVRO Labs — learning track surfaced in the carousel (not one of the 5 MVP services). */
export const labsService: ServiceItem = {
  id: 'labs',
  name: 'ZEXVRO Labs',
  headline: 'Learn Web3 by building it.',
  shortDesc: 'Hands-on Web3 learning track',
  fullDesc:
    'Learn Web3 by building — not by lectures. Guided labs, badges, and certificates at labs.zexvro.in.',
  iconName: 'GraduationCap',
  techDetails: ['Guided labs', 'Badges & certs', 'Projects', 'Know the stack'],
  hologramColor: 'from-indigo-500/20 via-violet-500/10 to-transparent',
  href: 'https://labs.zexvro.in',
  ...logos('zer0'),
};

export const comingSoonServicesCount = 0;
