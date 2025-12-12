import { memo, useCallback } from 'react';
import { type NodeProps, type Node } from '@xyflow/react';
import { Filter } from 'lucide-react';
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
import type { FilterNodeData } from '@/types';

type FilterNodeProps = NodeProps<Node<FilterNodeData>>;

export const FilterNode = memo(function FilterNode({ id, data, selected = false }: FilterNodeProps) {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const handleConditionChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    updateNodeField(id, 'condition', e.target.value);
  }, [id, updateNodeField]);

  const handleOperatorChange = useCallback((value: string) => {
    updateNodeField(id, 'operator', value);
  }, [id, updateNodeField]);

  const handleValueChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    updateNodeField(id, 'value', e.target.value);
  }, [id, updateNodeField]);

  const condition = data?.condition || '';
  const operator = data?.operator || 'equals';
  const value = data?.value || '';

  return (
    <BaseNode
      id={id}
      title="Filter"
      description="Filter data based on conditions"
      icon={<Filter className="w-4 h-4" />}
      inputs={[
        { id: `${id}-input`, type: 'target', position: 'left' }
      ]}
      outputs={[
        { id: `${id}-pass`, type: 'source', position: 'right', label: 'Pass' },
        { id: `${id}-fail`, type: 'source', position: 'right', label: 'Fail' },
      ]}
      selected={selected}
      variant="warning"
    >
      <div className="space-y-3">
        {/* Field/Condition */}
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Field</Label>
          <Input
            value={condition}
            onChange={handleConditionChange}
            className="h-8"
            placeholder="e.g., status, count"
          />
        </div>

        {/* Operator */}
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Operator</Label>
          <Select value={operator} onValueChange={handleOperatorChange}>
            <SelectTrigger className="h-8">
              <SelectValue placeholder="Select operator" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="equals">Equals</SelectItem>
              <SelectItem value="contains">Contains</SelectItem>
              <SelectItem value="greater">Greater than</SelectItem>
              <SelectItem value="less">Less than</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Value */}
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Value</Label>
          <Input
            value={value}
            onChange={handleValueChange}
            className="h-8"
            placeholder="Comparison value"
          />
        </div>
      </div>
    </BaseNode>
  );
});

export default FilterNode;
