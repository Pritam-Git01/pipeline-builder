import { memo, useCallback } from 'react';
import { type NodeProps, type Node } from '@xyflow/react';
import { Combine } from 'lucide-react';
import { BaseNode } from './abstract/BaseNode';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useStore } from '@/store';
import type { MergeNodeData } from '@/types';

type MergeNodeProps = NodeProps<Node<MergeNodeData>>;

export const MergeNode = memo(function MergeNode({ id, data, selected = false }: MergeNodeProps) {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const handleTypeChange = useCallback((value: string) => {
    updateNodeField(id, 'mergeType', value);
  }, [id, updateNodeField]);

  const mergeType = data?.mergeType || 'concat';

  return (
    <BaseNode
      id={id}
      title="Merge"
      description="Combine multiple inputs into one output"
      icon={<Combine className="w-4 h-4" />}
      inputs={[
        { id: `${id}-input1`, type: 'target', position: 'left', label: 'Input 1' },
        { id: `${id}-input2`, type: 'target', position: 'left', label: 'Input 2' },
        { id: `${id}-input3`, type: 'target', position: 'left', label: 'Input 3' },
      ]}
      outputs={[
        { id: `${id}-output`, type: 'source', position: 'right' }
      ]}
      selected={selected}
      variant="primary"
    >
      <div className="space-y-3">
        {/* Merge Type */}
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Merge Strategy</Label>
          <Select value={mergeType} onValueChange={handleTypeChange}>
            <SelectTrigger className="h-8">
              <SelectValue placeholder="Select merge type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="concat">Concatenate Strings</SelectItem>
              <SelectItem value="object">Merge Objects</SelectItem>
              <SelectItem value="array">Create Array</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Preview */}
        <div className="p-2 bg-muted/50 rounded text-xs text-muted-foreground">
          <p className="font-medium mb-1">Output format:</p>
          <code className="text-[10px] bg-muted px-1 py-0.5 rounded">
            {mergeType === 'concat' && '"input1" + "input2" + "input3"'}
            {mergeType === 'object' && '{ ...input1, ...input2, ...input3 }'}
            {mergeType === 'array' && '[input1, input2, input3]'}
          </code>
        </div>
      </div>
    </BaseNode>
  );
});

export default MergeNode;
