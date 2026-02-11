// Copyright 2017-2026 @polkadot/apps-config authors & contributors
// SPDX-License-Identifier: Apache-2.0

// eslint-disable-next-line header/header
import type { EndpointOption } from './types.js';


import { nodesPilierWhiteOnBluePNG } from '../ui/logos/nodes/index.js';

const PILIER_TESTNET_GENESIS = '0x595907fed0aa5f3f92b51cd38cdef9c4134c9b743416e656f1481d1e7ff2a24d';


// The available endpoints that will show in the dropdown. For the most part (with the exception of
// Polkadot) we try to keep this to live chains only, with RPCs hosted by the community/chain vendor
//   info: The chain logo name as defined in ../ui/logos/index.ts in namedLogos (this also needs to align with @polkadot/networks)
//   text: The text to display on the dropdown
//   providers: The actual hosted secure websocket endpoint

export const testRelayPilier: EndpointOption = {
  dnslink: 'pilier',
  genesisHash: PILIER_TESTNET_GENESIS,
  homepage: 'https://pilier.net',
  info: 'pilier',
  isPeopleForIdentity: false,
  isRelay: true,
  linked: [],
  providers: {
    'Pilier Network': 'wss://rpc.test.pilier.net'
  },
  teleport: [],
  text: 'Pilier Testnet',
  ui: {
    color: '#3366aa',
    logo: nodesPilierWhiteOnBluePNG
  }
};
