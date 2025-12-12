import { memo, type ReactNode } from 'react';
import { Handle, Position, useReactFlow } from '@xyflow/react';
import { cn } from '@/lib/utils';
import type { HandleConfig } from '@/types';
import { Settings, Maximize2, Trash2 } from 'lucide-react';

export interface BaseNodeProps {
  id: string;
  title: string;
  description?: string;
  icon?: ReactNode;
  inputs?: HandleConfig[];
  outputs?: HandleConfig[];
  children?: ReactNode;
  selected?: boolean;
  className?: string;
  minWidth?: number;
  minHeight?: number;
  headerActions?: ReactNode;
  footer?: ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
}

const positionMap = {
  top: Position.Top,
  bottom: Position.Bottom,
  left: Position.Left,
  right: Position.Right,
};

const variantStyles = {
  default: 'border-border',
  primary: 'border-primary/50 ring-1 ring-primary/20',
  success: 'border-green-500/50 ring-1 ring-green-500/20',
  warning: 'border-yellow-500/50 ring-1 ring-yellow-500/20',
  danger: 'border-red-500/50 ring-1 ring-red-500/20',
};

const BaseNode = memo(function BaseNode({
  id,
  title,
  description,
  icon,
  inputs = [],
  outputs = [],
  children,
  selected = false,
  className,
  minWidth = 280,
  minHeight,
  headerActions,
  footer,
  variant = 'default',
}: BaseNodeProps) {
  const { deleteElements } = useReactFlow();
  // Handle node deletion
  const handleDelete = () => {
    deleteElements({ nodes: [{ id }] });
  };

  // Calculate handle positions for multiple handles on same side
  const getHandleStyle = (index: number, total: number, position: Position) => {
    if (total <= 1) return {};

    const spacing = 100 / (total + 1);
    const offset = spacing * (index + 1);

    if (position === Position.Left || position === Position.Right) {
      return { top: `${offset}%` };
    }
    return { left: `${offset}%` };
  };

  // Group handles by position
  const groupedInputs = inputs.reduce<Record<string, HandleConfig[]>>((acc, handle) => {
    const pos = handle.position || 'left';
    if (!acc[pos]) acc[pos] = [];
    acc[pos].push(handle);
    return acc;
  }, {});

  const groupedOutputs = outputs.reduce<Record<string, HandleConfig[]>>((acc, handle) => {
    const pos = handle.position || 'right';
    if (!acc[pos]) acc[pos] = [];
    acc[pos].push(handle);
    return acc;
  }, {});

  return (
    <div
      className={cn(
        'bg-card rounded-lg border shadow-md transition-all duration-200',
        'hover:shadow-lg',
        selected && 'ring-2 ring-primary shadow-lg',
        variantStyles[variant],
        className
      )}
      style={{
        minWidth,
        minHeight,
      }}
      role="group"
      aria-label={`${title} node`}
    >
      {/* Input Handles */}
      {Object.entries(groupedInputs).map(([position, handles]) =>
        handles.map((handle, index) => (
          <Handle
            key={handle.id}
            type="target"
            title={handle.label}
            position={positionMap[position as keyof typeof positionMap]}
            id={handle.id}
            className={cn(
              '!w-3 !h-3 !bg-muted-foreground/50 !border-2 !border-background',
              'transition-colors hover:!bg-primary',
            )}
            style={getHandleStyle(index, handles.length, positionMap[position as keyof typeof positionMap])}
          />
        ))
      )}

      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-muted/30 rounded-t-lg">
        <div className="flex items-center gap-2">
          {icon && (
            <span className="text-muted-foreground shrink-0">
              {icon}
            </span>
          )}
          <span className="font-medium text-sm text-foreground truncate">
            {title}
          </span>
        </div>
        <div className="flex items-center gap-1">
          {headerActions || (
            <>
              <button
                className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Maximize"
                title="Maximize"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
              <button
                className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Settings"
                title="Settings"
              >
                <Settings className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleDelete}
                className="p-1 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                aria-label="Delete node"
                title="Delete node"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Description */}
      {description && (
        <p className="px-3 py-2 text-xs text-muted-foreground border-b border-border">
          {description}
        </p>
      )}

      {/* Content */}
      <div className="p-3">
        {children}
      </div>

      {/* Footer */}
      {footer && (
        <div className="px-3 py-2 border-t border-border bg-muted/20 rounded-b-lg">
          {footer}
        </div>
      )}

      {/* Handle Labels for inputs */}
      {/* {inputs.map((handle) => {
        if (!handle.label) return null;
        const pos = handle.position || 'left';
        const index = groupedInputs[pos]?.findIndex(h => h.id === handle.id) || 0;
        const total = groupedInputs[pos]?.length || 1;
        const offset = total <= 1 ? 50 : (100 / (total + 1)) * (index + 1);

        return (
          <span
            key={`label-${handle.id}`}
            className="absolute text-[10px] text-muted-foreground font-medium pointer-events-none"
            style={{
              left: pos === 'left' ? '16px' : undefined,
              right: pos === 'right' ? '16px' : undefined,
              top: pos === 'left' || pos === 'right' ? `calc(${offset}% - 6px)` : undefined,
            }}
          >
            {handle.label}
          </span>
        );
      })} */}

      {/* Output Handles */}
      {Object.entries(groupedOutputs).map(([position, handles]) =>
        handles.map((handle, index) => (
          <Handle
            key={handle.id}
            type="source"
            position={positionMap[position as keyof typeof positionMap]}
            id={handle.id}
            className={cn(
              '!w-3 !h-3 !bg-primary/70 !border-2 !border-background',
              'transition-colors hover:!bg-primary',
            )}
            style={getHandleStyle(index, handles.length, positionMap[position as keyof typeof positionMap])}
          />
        ))
      )}
    </div>
  );
});

export { BaseNode };
export default BaseNode;
