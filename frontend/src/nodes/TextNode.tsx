import { memo, useCallback, useMemo, useRef, useEffect, useState } from 'react';
import { type NodeProps, Handle, Position, type Node } from '@xyflow/react';
import { Type, Settings, Maximize2, MoreHorizontal } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useStore } from '@/store';
import { cn } from '@/lib/utils';
import type { TextNodeData } from '@/types';

type TextNodeProps = NodeProps<Node<TextNodeData>>;

// Regex to match valid JavaScript variable names inside {{ }}
const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

// Extract unique variables from text
function extractVariables(text: string): string[] {
  const matches = text.matchAll(VARIABLE_REGEX);
  const variables = new Set<string>();
  for (const match of matches) {
    variables.add(match[1]);
  }
  return Array.from(variables);
}

export const TextNode = memo(function TextNode({ id, data, selected = false }: TextNodeProps) {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [dimensions, setDimensions] = useState({ width: 280, height: 'auto' as string | number });

  const currText = data?.text ?? '{{input}}';

  // Extract variables from text
  const variables = useMemo(() => extractVariables(currText), [currText]);

  const handleTextChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value;
    updateNodeField(id, 'text', newText);

    // Update variables in node data
    const newVariables = extractVariables(newText);
    updateNodeField(id, 'variables', newVariables);
  }, [id, updateNodeField]);

  // Auto-resize the textarea and node
  useEffect(() => {
    if (textareaRef.current) {
      const textarea = textareaRef.current;

      // Reset height to calculate scrollHeight
      textarea.style.height = 'auto';

      // Calculate new height
      const scrollHeight = textarea.scrollHeight;
      const newHeight = Math.max(60, scrollHeight);
      textarea.style.height = `${newHeight}px`;

      // Calculate width based on longest line
      const lines = currText.split('\n');
      const longestLine = lines.reduce((max: string, line: string) =>
        line.length > max.length ? line : max, '');

      // Approximate width calculation (8px per character + padding)
      const estimatedWidth = Math.max(280, Math.min(500, longestLine.length * 8 + 60));

      setDimensions({
        width: estimatedWidth,
        height: newHeight + 140 + (variables.length > 0 ? variables.length * 24 : 0),
      });
    }
  }, [currText, variables.length]);

  // Calculate handle positions for variables
  const getVariableHandleStyle = (index: number) => {
    const totalHandles = variables.length;
    if (totalHandles === 0) return {};

    // Position handles in the content area
    const baseTop = 100; // Start below header
    const spacing = 24;
    const top = baseTop + (index * spacing);

    return { top: `${top}px` };
  };

  return (
    <div
      className={cn(
        'bg-card rounded-lg border shadow-md transition-all duration-200',
        'hover:shadow-lg border-border',
        selected && 'ring-2 ring-primary shadow-lg',
      )}
      style={{
        width: dimensions.width,
        minHeight: typeof dimensions.height === 'number' ? dimensions.height : undefined,
      }}
      role="group"
      aria-label="Text node"
    >
      {/* Dynamic Variable Handles */}
      {variables.map((variable, index) => (
        <Handle
          key={`${id}-var-${variable}`}
          type="target"
          position={Position.Left}
          id={`${id}-var-${variable}`}
          className={cn(
            '!w-3 !h-3 !bg-blue-500 !border-2 !border-background',
            'transition-colors hover:!bg-blue-600',
          )}
          style={getVariableHandleStyle(index)}
        />
      ))}

      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-muted/30 rounded-t-lg">
        <div className="flex items-center gap-2">
          <Type className="w-4 h-4 text-muted-foreground" />
          <span className="font-medium text-sm text-foreground">Text</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Maximize"
            title='Maximize'
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
          <button
            className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Settings"
              title='Settings'
          >
            <Settings className="w-3.5 h-3.5" />
          </button>
          <button
            className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
            aria-label="More options"
            title='More options'
          >
            <MoreHorizontal className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Variable Labels */}
      {variables.length > 0 && (
        <div className="px-2 py-2 border-b border-border bg-blue-50/50 dark:bg-blue-950/20">
          <div className="flex flex-wrap gap-1">
            {variables.map((variable) => (
              <span
                key={variable}
                className="relative flex items-center gap-1 text-[10px] px-2 py-0.5 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 rounded-full"
              >
                {variable}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-3">
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Text Content</Label>
          <Textarea
            ref={textareaRef}
            value={currText}
            onChange={handleTextChange}
            className="min-h-[60px] resize-none font-mono text-sm"
            placeholder='Enter text. Use {{variable}} syntax for dynamic values.'
          />
        </div>

        {variables.length > 0 && (
          <p className="mt-2 text-[10px] text-muted-foreground">
            {variables.length} variable{variables.length !== 1 ? 's' : ''} detected: {variables.join(', ')}
          </p>
        )}
      </div>

      {/* Output Handle */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        className={cn(
          '!w-3 !h-3 !bg-primary/70 !border-2 !border-background',
          'transition-colors hover:!bg-primary',
        )}
        style={{ top: '50%' }}
      />
    </div>
  );
});

export default TextNode;
