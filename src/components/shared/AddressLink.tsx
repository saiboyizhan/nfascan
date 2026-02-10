import { Link } from 'react-router';
import { formatAddress } from '@/lib/utils';
import { BSCSCAN_URL } from '@/config/chains';
import { Tooltip } from '@/components/ui/Tooltip';
import { cn } from '@/lib/utils';

interface AddressLinkProps {
  address: string;
  className?: string;
  internal?: boolean;
}

export function AddressLink({
  address,
  className,
  internal,
}: AddressLinkProps) {
  const display = formatAddress(address);
  const baseClass = cn(
    'font-mono text-sm text-amber-400 hover:text-amber-300 transition-colors',
    className,
  );

  const link = internal ? (
    <Link to={`/address/${address}`} className={baseClass}>
      {display}
    </Link>
  ) : (
    <a
      href={`${BSCSCAN_URL}/address/${address}`}
      target="_blank"
      rel="noopener noreferrer"
      className={baseClass}
    >
      {display}
    </a>
  );

  return <Tooltip content={address}>{link}</Tooltip>;
}
