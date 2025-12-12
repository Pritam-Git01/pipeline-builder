import { memo, useCallback } from 'react';
import { type NodeProps, type Node } from '@xyflow/react';
import { Wand2 } from 'lucide-react';
import { BaseNode } from './abstract/BaseNode';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useStore } from '@/store';
import type { TransformNodeData } from '@/types';

type TransformNodeProps = NodeProps<Node<TransformNodeData>>;

export const TransformNode = memo(function TransformNode({ id, data, selected = false }: TransformNodeProps) {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const handleTypeChange = useCallback((value: string) => {
    updateNodeField(id, 'transformType', value);
  }, [id, updateNodeField]);

  const handleDelimiterChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    updateNodeField(id, 'delimiter', e.target.value);
  }, [id, updateNodeField]);

  const transformType = data?.transformType || 'uppercase';
  const delimiter = data?.delimiter || '';
  const showDelimiter = transformType === 'split' || transformType === 'join';

  return (
    <BaseNode
      id={id}
      title="Transform"
      description="Transform text data"
      icon={<Wand2 className="w-4 h-4" />}
      inputs={[
        { id: `${id}-input`, type: 'target', position: 'left' }
      ]}
      outputs={[
        { id: `${id}-output`, type: 'source', position: 'right' }
      ]}
      selected={selected}
      variant="success"
    >
      <div className="space-y-3">
        {/* Transform Type */}
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Transform Type</Label>
          <Select value={transformType} onValueChange={handleTypeChange}>
            <SelectTrigger className="h-8">
              <SelectValue placeholder="Select transform" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="uppercase">Uppercase</SelectItem>
              <SelectItem value="lowercase">Lowercase</SelectItem>
              <SelectItem value="trim">Trim</SelectItem>
              <SelectItem value="split">Split</SelectItem>
              <SelectItem value="join">Join</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Delimiter (conditional) */}
        {showDelimiter && (
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Delimiter</Label>
            <Input
              value={delimiter}
              onChange={handleDelimiterChange}
              className="h-8"
              placeholder="e.g., , or ;"
            />
          </div>
        )}

        {/* Preview */}
        <div className="p-2 bg-muted/50 rounded text-xs text-muted-foreground">
          <p className="font-medium mb-1">Preview:</p>
          <p>
            {transformType === 'uppercase' && '"Hello" → "HELLO"'}
            {transformType === 'lowercase' && '"HELLO" → "hello"'}
            {transformType === 'trim' && '"  text  " → "text"'}
            {transformType === 'split' && `"a${delimiter || ','}b" → ["a", "b"]`}
            {transformType === 'join' && `["a", "b"] → "a${delimiter || ','}b"`}
          </p>
        </div>
      </div>
    </BaseNode>
  );
});

export default TransformNode;
