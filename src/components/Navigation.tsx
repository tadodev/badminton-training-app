import { Button } from './Button';
import type { LucideIcon } from 'lucide-react';

interface NavItem {
  key: string;
  label: string;
  icon: LucideIcon;
}

interface NavigationProps {
  items: NavItem[];
  activeItem: string;
  onItemChange: (item: string) => void;
}

export const Navigation = ({ items, activeItem, onItemChange }: NavigationProps) => (
    <div className="flex gap-2 flex-wrap">
        {items.map(item => (
            <Button
                key={item.key}
                variant={activeItem === item.key ? 'primary' : 'secondary'}
                onClick={() => onItemChange(item.key)}
                icon={item.icon}
            >
                {item.label}
            </Button>
        ))}
    </div>
);
