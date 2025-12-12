import { memo, useCallback } from 'react';
import { type NodeProps, type Node } from '@xyflow/react';
import { ArrowRightFromLine } from 'lucide-react';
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
import type { InputNodeData } from '@/types';

type InputNodeProps = NodeProps<Node<InputNodeData>>;

export const InputNode = memo(function InputNode({ id, data, selected = false }: InputNodeProps) {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const handleNameChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    updateNodeField(id, 'inputName', e.target.value);
  }, [id, updateNodeField]);

  const handleTypeChange = useCallback((value: string) => {
    updateNodeField(id, 'inputType', value);
  }, [id, updateNodeField]);

  const currName = data?.inputName || id.replace('customInput-', 'input_');
  const inputType = data?.inputType || 'Text';

  return (
    <BaseNode
      id={id}
      title="Input"
      description="Pass data of different types into your workflow"
      icon={<ArrowRightFromLine className="w-4 h-4" />}
      outputs={[
        { id: `${id}-value`, type: 'source', position: 'right' }
      ]}
      selected={selected}
    >
      <div className="space-y-3">
        {/* Name Input */}
        <div className="space-y-1.5">
          <Input
            value={currName}
            onChange={handleNameChange}
            className="bg-primary/10 border-0 text-center font-medium h-8"
            placeholder="input_name"
          />
        </div>

        {/* Type Dropdown */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Type</Label>
            <span className="text-[10px] text-muted-foreground/60">Dropdown</span>
          </div>
          <Select value={inputType} onValueChange={handleTypeChange}>
            <SelectTrigger className="h-8">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Text">Text</SelectItem>
              <SelectItem value="File">File</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </BaseNode>
  );
});

export default InputNode;
