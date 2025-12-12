import { memo, useCallback } from 'react';
import { type NodeProps, type Node } from '@xyflow/react';
import { GitBranch } from 'lucide-react';
import { BaseNode } from './abstract/BaseNode';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useStore } from '@/store';
import type { ConditionalNodeData } from '@/types';

type ConditionalNodeProps = NodeProps<Node<ConditionalNodeData>>;

export const ConditionalNode = memo(function ConditionalNode({ id, data, selected = false }: ConditionalNodeProps) {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const handleConditionChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateNodeField(id, 'condition', e.target.value);
  }, [id, updateNodeField]);

  const condition = data?.condition || '';

  return (
    <BaseNode
      id={id}
      title="Conditional"
      description="Branch workflow based on conditions"
      icon={<GitBranch className="w-4 h-4" />}
      inputs={[
        { id: `${id}-input`, type: 'target', position: 'left' }
      ]}
      outputs={[
        { id: `${id}-true`, type: 'source', position: 'right', label: 'True' },
        { id: `${id}-false`, type: 'source', position: 'right', label: 'False' },
      ]}
      selected={selected}
      minHeight={180}
    >
      <div className="space-y-3">
        {/* Condition */}
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Condition (JavaScript expression)</Label>
          <Textarea
            value={condition}
            onChange={handleConditionChange}
            className="min-h-[60px] font-mono text-xs resize-none"
            placeholder='e.g., input.length > 0 || input === "test"'
          />
        </div>

        {/* Branch indicator */}
        <div className="flex gap-2">
          <div className="flex-1 p-2 bg-green-50 dark:bg-green-950/30 rounded border border-green-200 dark:border-green-800">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span className="text-[10px] text-green-700 dark:text-green-300 font-medium">True branch</span>
            </div>
          </div>
          <div className="flex-1 p-2 bg-red-50 dark:bg-red-950/30 rounded border border-red-200 dark:border-red-800">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-red-500 rounded-full" />
              <span className="text-[10px] text-red-700 dark:text-red-300 font-medium">False branch</span>
            </div>
          </div>
        </div>
      </div>
    </BaseNode>
  );
});

export default ConditionalNode;
