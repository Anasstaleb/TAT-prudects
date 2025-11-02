import { NavLink } from 'react-router-dom';
import { Clapperboard, Compass, Newspaper, Sparkles } from 'lucide-react';

const links = [
  { to: '/', label: 'Home', icon: Sparkles },
  { to: '/discover', label: 'Discover', icon: Compass },
  { to: '/schedule', label: 'Schedule', icon: Clapperboard },
  { to: '/news', label: 'News', icon: Newspaper },
];

export function Sidebar() {
  return (
    <aside className="hidden h-screen w-64 flex-col border-r border-white/5 bg-surface/60 p-6 backdrop-blur lg:flex">
      <div className="flex items-center gap-2">
        <div className="rounded-full border border-primary/60 bg-primary/10 p-2 text-primary shadow-glow">
          <Clapperboard className="h-6 w-6" />
        </div>
        <div>
          <p className="font-display text-3xl uppercase tracking-wide text-white">Anime</p>
          <p className="text-xs font-medium uppercase text-white/60">Odyssey</p>
        </div>
      </div>
      <nav className="mt-10 flex flex-1 flex-col gap-1 text-sm">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                isActive ? 'bg-primary/20 text-white shadow-glow' : 'text-white/70 hover:bg-white/5'
              }`
            }
            end={to === '/'}
          >
            <Icon className="h-5 w-5" />
            <span className="font-medium uppercase tracking-widest">{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="rounded-xl border border-white/5 bg-white/5 p-4 text-xs text-white/60">
        Crafted for anime fans. Discover seasonal hits, track schedules, and follow the latest headlines in one enchanted interface.
      </div>
    </aside>
  );
}
