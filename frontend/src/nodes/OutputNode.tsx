import { memo, useCallback } from 'react';
import { type NodeProps, type Node } from '@xyflow/react';
import { ArrowLeftFromLine, AlertCircle } from 'lucide-react';
import { BaseNode } from './abstract/BaseNode';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useStore } from '@/store';
import type { OutputNodeData } from '@/types';

type OutputNodeProps = NodeProps<Node<OutputNodeData>>;

export const OutputNode = memo(function OutputNode({ id, data, selected = false }: OutputNodeProps) {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const handleNameChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    updateNodeField(id, 'outputName', e.target.value);
  }, [id, updateNodeField]);

  const handleTypeChange = useCallback((value: string) => {
    updateNodeField(id, 'outputType', value);
  }, [id, updateNodeField]);

  const handleValueChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    updateNodeField(id, 'outputValue', e.target.value);
  }, [id, updateNodeField]);

  const handleFormatToggle = useCallback((checked: boolean) => {
    updateNodeField(id, 'formatOutput', checked);
  }, [id, updateNodeField]);

  const currName = data?.outputName || id.replace('customOutput-', 'output_');
  const outputType = data?.outputType || 'Text';
  const outputValue = data?.outputValue || '';
  const formatOutput = data?.formatOutput ?? true;

  const showWarning = !outputValue;

  return (
    <BaseNode
      id={id}
      title="Output"
      description="Output data of different types from your workflow"
      icon={<ArrowLeftFromLine className="w-4 h-4" />}
      inputs={[
        { id: `${id}-value`, type: 'target', position: 'left' }
      ]}
      selected={selected}
      variant={showWarning ? 'danger' : 'primary'}
    >
      <div className="space-y-3">
        {/* Name Input */}
        <div className="space-y-1.5">
          <Input
            value={currName}
            onChange={handleNameChange}
            className="bg-primary/10 border-0 text-center font-medium h-8"
            placeholder="output_name"
          />
        </div>

        {/* Type Dropdown */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Type</Label>
            <span className="text-[10px] text-muted-foreground/60">Dropdown</span>
          </div>
          <Select value={outputType} onValueChange={handleTypeChange}>
            <SelectTrigger className="h-8">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Text">Text</SelectItem>
              <SelectItem value="Image">Image</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Output Value */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Output *</Label>
            <span className="text-[10px] text-muted-foreground/60">Text</span>
          </div>
          <Input
            value={outputValue}
            onChange={handleValueChange}
            className={`h-8 ${showWarning ? 'border-red-400 focus-visible:ring-red-400' : ''}`}
            placeholder='Type "{{" to utilize variables'
          />
        </div>

        {/* Format Output Toggle */}
        <div className="flex items-center justify-between">
          <Label className="text-xs text-muted-foreground">Format output</Label>
          <Switch checked={formatOutput} onCheckedChange={handleFormatToggle} />
        </div>

        {/* Warning */}
        {showWarning && (
          <div className="flex items-center gap-2 p-2 bg-red-50 dark:bg-red-950/30 rounded-md border border-red-200 dark:border-red-800">
            <AlertCircle className="w-4 h-4 text-red-500" />
            <span className="text-xs text-red-600 dark:text-red-400">Output field is required</span>
          </div>
        )}
      </div>
    </BaseNode>
  );
});

export default OutputNode;
