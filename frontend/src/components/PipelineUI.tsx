import { useState, useRef, useCallback, type DragEvent } from 'react';
import {
  ReactFlow,
  Controls,
  Background,
  MiniMap,
  BackgroundVariant,
  type ReactFlowInstance,
  NodeTypes,
} from '@xyflow/react';
import { useStore } from '@/store';
import {
  InputNode,
  OutputNode,
  LLMNode,
  TextNode,
  FilterNode,
  TransformNode,
  APINode,
  ConditionalNode,
  MergeNode,
} from '@/nodes';
import type { AppNode, NodeData } from '@/types';

import '@xyflow/react/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };

const nodeTypes = {
  customInput: InputNode,
  customOutput: OutputNode,
  llm: LLMNode,
  text: TextNode,
  filter: FilterNode,
  transform: TransformNode,
  api: APINode,
  conditional: ConditionalNode,
  merge: MergeNode,
} as NodeTypes;

export enum ConnectionLineType {
  Bezier = 'default',
  Straight = 'straight',
  Step = 'step',
  SmoothStep = 'smoothstep',
  SimpleBezier = 'simplebezier',
}

export function PipelineUI() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance<AppNode> | null>(null);
  
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);
  const getNodeID = useStore((state) => state.getNodeID);
  const addNode = useStore((state) => state.addNode);
  const onNodesChange = useStore((state) => state.onNodesChange);
  const onEdgesChange = useStore((state) => state.onEdgesChange);
  const onConnect = useStore((state) => state.onConnect);

  const getInitNodeData = useCallback((nodeID: string, type: string): NodeData => {
    const baseData = { id: nodeID, nodeType: type };
    
    // Add type-specific default data
    switch (type) {
      case 'customInput':
        return { ...baseData, inputName: nodeID.replace('customInput-', 'input_'), inputType: 'Text' };
      case 'customOutput':
        return { ...baseData, outputName: nodeID.replace('customOutput-', 'output_'), outputType: 'Text', formatOutput: true };
      case 'llm':
        return { ...baseData, model: 'gpt-4', temperature: 0.7 };
      case 'text':
        return { ...baseData, text: '{{input}}', variables: ['input'] };
      case 'filter':
        return { ...baseData, condition: '', operator: 'equals', value: '' };
      case 'transform':
        return { ...baseData, transformType: 'uppercase', delimiter: '' };
      case 'api':
        return { ...baseData, method: 'GET', url: '' };
      case 'conditional':
        return { ...baseData, condition: '' };
      case 'merge':
        return { ...baseData, mergeType: 'concat' };
      default:
        return baseData as NodeData;
    }
  }, []);

  const onDrop = useCallback(
    (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault();

      if (!reactFlowWrapper.current || !reactFlowInstance) return;

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      const dataStr = event.dataTransfer.getData('application/reactflow');
      
      if (!dataStr) return;

      try {
        const appData = JSON.parse(dataStr) as { nodeType?: string };
        const type = appData?.nodeType;

        if (!type) return;

        const position = reactFlowInstance.screenToFlowPosition({
          x: event.clientX - reactFlowBounds.left,
          y: event.clientY - reactFlowBounds.top,
        });

        const nodeID = getNodeID(type);
        const newNode: AppNode = {
          id: nodeID,
          type,
          position,
          data: getInitNodeData(nodeID, type),
        };

        addNode(newNode);
      } catch (e) {
        console.error('Failed to parse drop data:', e);
      }
    },
    [reactFlowInstance, getNodeID, addNode, getInitNodeData]
  );

  const onDragOver = useCallback((event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  return (
    <div ref={reactFlowWrapper} className="flex-1 bg-background">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={setReactFlowInstance}
        nodeTypes={nodeTypes}
        proOptions={proOptions}
        snapGrid={[gridSize, gridSize]}
        snapToGrid
        connectionLineType={ConnectionLineType.Bezier}
        fitView
        className="bg-background"
      >
        <Background 
          variant={BackgroundVariant.Dots} 
          gap={gridSize} 
          size={1}
          className="bg-background"
        />
        <Controls className="bg-card border border-border rounded-lg shadow-md overflow-hidden" />
        <MiniMap 
          className="bg-card border border-border rounded-lg shadow-md"
          nodeColor={ 'var(--color-muted)'}
          nodeBorderRadius={20}
          nodeStrokeColor={'var(--color-chart-1)'}
        />
      </ReactFlow>
    </div>
  );
}

export default PipelineUI;
