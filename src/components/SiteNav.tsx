import React from 'react';

export type SectionId = 'Architecture' | 'Construction' | 'Design';

const items: {id: SectionId;label: string;}[] = [
{ id: 'Architecture', label: 'Architecture' },
{ id: 'Construction', label: 'Construction' },
{ id: 'Design', label: 'Design' }];


type SiteNavProps = {
  active: SectionId;
};

export function SiteNav({ active }: SiteNavProps) {
  return (
    <nav
      aria-label="Sections"
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 py-8">
      
      <ul className="flex items-center gap-8 sm:gap-12">
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`font-['Poppins'] text-[11px] uppercase tracking-nav transition-colors duration-200 ease-out ${
                isActive ?
                'text-ink' :
                'text-muted/60 hover:text-muted focus-visible:text-ink'}`
                }>
                
                {item.label}
              </a>
            </li>);

        })}
      </ul>
    </nav>);

}