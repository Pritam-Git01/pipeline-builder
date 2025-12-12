import { memo, useCallback } from 'react';
import { type NodeProps, type Node } from '@xyflow/react';
import { Brain } from 'lucide-react';
import { BaseNode } from './abstract/BaseNode';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { useStore } from '@/store';
import type { LLMNodeData } from '@/types';

type LLMNodeProps = NodeProps<Node<LLMNodeData>>;

export const LLMNode = memo(function LLMNode({ id, data, selected = false }: LLMNodeProps) {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const handleModelChange = useCallback((value: string) => {
    updateNodeField(id, 'model', value);
  }, [id, updateNodeField]);

  const handleTemperatureChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    if (!isNaN(value) && value >= 0 && value <= 2) {
      updateNodeField(id, 'temperature', value);
    }
  }, [id, updateNodeField]);

  const model = data?.model || 'gpt-4';
  const temperature = data?.temperature ?? 0.7;

  return (
    <BaseNode
      id={id}
      title="LLM"
      description="Process text using a Large Language Model"
      icon={<Brain className="w-4 h-4" />}
      inputs={[
        { id: `${id}-system`, type: 'target', position: 'left', label: 'System' },
        { id: `${id}-prompt`, type: 'target', position: 'left', label: 'Prompt' },
      ]}
      outputs={[
        { id: `${id}-response`, type: 'source', position: 'right' }
      ]}
      selected={selected}
      minHeight={220}
    >
      <div className="space-y-3">
        {/* Model Selection */}
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Model</Label>
          <Select value={model} onValueChange={handleModelChange}>
            <SelectTrigger className="h-8">
              <SelectValue placeholder="Select model" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="gpt-4">GPT-4</SelectItem>
              <SelectItem value="gpt-4-turbo">GPT-4 Turbo</SelectItem>
              <SelectItem value="gpt-3.5-turbo">GPT-3.5 Turbo</SelectItem>
              <SelectItem value="claude-4-opus">Claude 4 Opus</SelectItem>
              <SelectItem value="claude-4-sonnet">Claude 4 Sonnet</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Temperature */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Temperature</Label>
            <span className="text-[10px] text-muted-foreground">{temperature}</span>
          </div>
          <Input
            type="range"
            min="0"
            max="2"
            step="0.1"
            value={temperature}
            onChange={handleTemperatureChange}
            className="h-2 cursor-pointer"
          />
        </div>

        {/* Info */}
        <div className="text-xs text-muted-foreground p-2 bg-muted/50 rounded">
          <p>Connect system prompt and user prompt inputs.</p>
          <p className="mt-1">Output: Generated response</p>
        </div>
      </div>
    </BaseNode>
  );
});

export default LLMNode;
