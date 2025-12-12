import { memo, useCallback } from 'react';
import { type NodeProps, type Node } from '@xyflow/react';
import { Globe } from 'lucide-react';
import { BaseNode } from './abstract/BaseNode';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useStore } from '@/store';
import type { APINodeData } from '@/types';

type APINodeProps = NodeProps<Node<APINodeData>>;

const methodColors = {
  GET: 'success',
  POST: 'default',
  PUT: 'warning',
  DELETE: 'destructive',
} as const;

export const APINode = memo(function APINode({ id, data, selected = false }: APINodeProps) {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const handleMethodChange = useCallback((value: string) => {
    updateNodeField(id, 'method', value);
  }, [id, updateNodeField]);

  const handleUrlChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    updateNodeField(id, 'url', e.target.value);
  }, [id, updateNodeField]);

  const method = (data?.method || 'GET') as keyof typeof methodColors;
  const url = data?.url || '';

  return (
    <BaseNode
      id={id}
      title="API Request"
      description="Make HTTP requests to external APIs"
      icon={<Globe className="w-4 h-4" />}
      inputs={[
        { id: `${id}-headers`, type: 'target', position: 'left', label: 'Headers' },
        { id: `${id}-body`, type: 'target', position: 'left', label: 'Body' },
      ]}
      outputs={[
        { id: `${id}-response`, type: 'source', position: 'right', label: 'Response' },
        { id: `${id}-error`, type: 'source', position: 'right', label: 'Error' },
      ]}
      selected={selected}
      minHeight={200}
    >
      <div className="space-y-3">
        {/* Method */}
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Method</Label>
          <Select value={method} onValueChange={handleMethodChange}>
            <SelectTrigger className="h-8">
              <SelectValue placeholder="Select method" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="GET">
                <span className="flex items-center gap-2">
                  <Badge variant="success" className="text-[10px] px-1.5">GET</Badge>
                  Read data
                </span>
              </SelectItem>
              <SelectItem value="POST">
                <span className="flex items-center gap-2">
                  <Badge variant="default" className="text-[10px] px-1.5">POST</Badge>
                  Create data
                </span>
              </SelectItem>
              <SelectItem value="PUT">
                <span className="flex items-center gap-2">
                  <Badge variant="warning" className="text-[10px] px-1.5">PUT</Badge>
                  Update data
                </span>
              </SelectItem>
              <SelectItem value="DELETE">
                <span className="flex items-center gap-2">
                  <Badge variant="destructive" className="text-[10px] px-1.5">DELETE</Badge>
                  Delete data
                </span>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* URL */}
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">URL</Label>
          <Input
            value={url}
            onChange={handleUrlChange}
            className="h-8 font-mono text-xs"
            placeholder="https://api.example.com/endpoint"
          />
        </div>

        {/* Status indicator */}
        <div className="flex items-center justify-between p-2 bg-muted/50 rounded">
          <span className="text-xs text-muted-foreground">Status</span>
          <Badge variant={url ? 'success' : 'outline'} className="text-[10px]">
            {url ? 'Ready' : 'No URL'}
          </Badge>
        </div>
      </div>
    </BaseNode>
  );
});

export default APINode;
