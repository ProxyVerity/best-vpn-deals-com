export const EXCHANGE_LINK_REL = 'noopener noreferrer';
export const LISTING_LINK_REL = 'nofollow noopener noreferrer';

export function getServiceLinkRel(kind: 'exchange' | 'listing'): string {
  return kind === 'exchange' ? EXCHANGE_LINK_REL : LISTING_LINK_REL;
}
