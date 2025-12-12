import type { DragEvent, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface DraggableNodeProps {
  type: string;
  label: string;
  icon?: ReactNode;
}

export function DraggableNode({ type, label, icon }: DraggableNodeProps) {
  const onDragStart = (event: DragEvent<HTMLDivElement>, nodeType: string) => {
    const appData = { nodeType };
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-1.5',
        'min-w-[72px] h-[72px] px-2',
        'rounded-lg border border-border',
        'bg-card hover:bg-accent/50',
        'cursor-grab active:cursor-grabbing',
        'transition-colors duration-200',
        'select-none'
      )}
      onDragStart={(event) => onDragStart(event, type)}
      draggable
      role="button"
      aria-label={`Drag to add ${label} node`}
    >
      {icon && (
        <span className="text-muted-foreground">
          {icon}
        </span>
      )}
      <span className="text-xs font-medium text-foreground">{label}</span>
    </div>
  );
}

export default DraggableNode;
