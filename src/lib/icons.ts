import * as lucide from 'lucide-static';
import * as simpleIcons from 'simple-icons';

// Built once per build: slug -> SVG path for Simple Icons.
const brandPaths = new Map<string, string>();
for (const value of Object.values(simpleIcons)) {
  if (value && typeof value === 'object' && 'slug' in value && 'path' in value) {
    brandPaths.set(String(value.slug), String(value.path));
  }
}

// Brand marks missing from Simple Icons.
const customPaths: Record<string, string> = {
  linkedin:
    'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z',
};

const escapeAttr = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export type IconOptions = {
  size?: number;
  className?: string;
  strokeWidth?: number;
  label?: string;
};

/**
 * Returns an inline SVG string.
 * `name` is a Lucide export ("ArrowUpRight"), a Simple Icons slug ("si:docker")
 * or a custom mark ("custom:linkedin").
 */
export function iconSvg(name: string, { size = 18, className = '', strokeWidth = 1.75, label }: IconOptions = {}): string {
  const cls = escapeAttr(`icon ${className}`.trim());
  const a11y = label ? `role="img" aria-label="${escapeAttr(label)}"` : 'aria-hidden="true"';

  if (name.startsWith('si:') || name.startsWith('custom:')) {
    const path = name.startsWith('si:') ? brandPaths.get(name.slice(3)) : customPaths[name.slice(7)];
    if (!path) throw new Error(`Icon not found: ${name}`);
    return `<svg class="${cls}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" focusable="false" ${a11y}><path d="${path}"/></svg>`;
  }

  const raw = (lucide as unknown as Record<string, unknown>)[name];
  if (typeof raw !== 'string') throw new Error(`Icon not found: ${name}`);
  return raw
    .replace(/\s*\n\s*/g, ' ')
    .replace(/class="[^"]*"/, `class="${cls}" focusable="false" ${a11y}`)
    .replace(/width="24"/, `width="${size}"`)
    .replace(/height="24"/, `height="${size}"`)
    .replace(/stroke-width="2"/, `stroke-width="${strokeWidth}"`)
    .trim();
}
