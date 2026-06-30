import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { ReactNode } from 'react';

interface ContactCardProps {
  href: string;
  icon: ReactNode;
  title: string;
  subtitle: string;
  iconBgClass?: string;
}

export default function ContactCard({
  href,
  icon,
  title,
  subtitle,
  iconBgClass,
}: ContactCardProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all hover:-translate-y-1 hover:bg-white/10"
    >
      <div className="flex items-center gap-4">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-full ${iconBgClass}`}
        >
          {icon}
        </div>
        <div className="flex flex-col text-left">
          <span className="text-sm font-light text-white/60">{subtitle}</span>
          <span className="text-lg font-medium text-white tracking-wide">
            {title}
          </span>
        </div>
      </div>
      <ArrowRight className="h-5 w-5 text-white/40 transition-transform group-hover:translate-x-1 group-hover:text-white" />
    </Link>
  );
}
