export type ImAccess = {
  imRevoked?: boolean;
  imSharedAt?: string | null;
};

const ACCESS_DURATION_MS = 30 * 24 * 60 * 60 * 1000;

export function getImAccessStatus(access: ImAccess, now = Date.now()) {
  const sharedAt = access.imSharedAt ? new Date(access.imSharedAt).getTime() : NaN;
  const expiresAt = Number.isFinite(sharedAt) ? sharedAt + ACCESS_DURATION_MS : null;
  const expired = expiresAt !== null && now > expiresAt;

  if (access.imRevoked) {
    return { enabled: false, label: 'Manually revoked', color: 'text-red-800 bg-red-50', expiresAt };
  }
  if (expired) {
    return { enabled: false, label: 'Auto-expired', color: 'text-amber-900 bg-amber-50', expiresAt };
  }
  if (expiresAt === null) {
    return { enabled: true, label: 'Expiry unavailable', color: 'text-ink bg-canvas', expiresAt };
  }

  const daysLeft = Math.max(1, Math.ceil((expiresAt - now) / (24 * 60 * 60 * 1000)));
  return {
    enabled: true,
    label: daysLeft <= 7 ? `Expires in ${daysLeft}d` : `${daysLeft}d remaining`,
    color: daysLeft <= 7 ? 'text-amber-900 bg-amber-50' : 'text-emerald-800 bg-emerald-50',
    expiresAt,
  };
}
