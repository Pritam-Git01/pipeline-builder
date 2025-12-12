import { create } from 'zustand';
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  type Connection,
  type NodeChange,
  type EdgeChange,
  MarkerType,
} from '@xyflow/react';
import type { AppNode, AppEdge, NodeData } from '@/types';

interface NodeIDs {
  [key: string]: number;
}

interface StoreState {
  nodes: AppNode[];
  edges: AppEdge[];
  nodeIDs: NodeIDs;
  getNodeID: (type: string) => string;
  addNode: (node: AppNode) => void;
  onNodesChange: (changes: NodeChange<AppNode>[]) => void;
  onEdgesChange: (changes: EdgeChange<AppEdge>[]) => void;
  onConnect: (connection: Connection) => void;
  updateNodeField: <K extends keyof NodeData>(
    nodeId: string,
    fieldName: K,
    fieldValue: NodeData[K]
  ) => void;
  getNodes: () => AppNode[];
  getEdges: () => AppEdge[];
}

export const useStore = create<StoreState>((set, get) => ({
  nodes: [],
  edges: [],
  nodeIDs: {},
  
  getNodeID: (type: string) => {
    const newIDs = { ...get().nodeIDs };
    if (newIDs[type] === undefined) {
      newIDs[type] = 0;
    }
    newIDs[type] += 1;
    set({ nodeIDs: newIDs });
    return `${type}-${newIDs[type]}`;
  },
  
  addNode: (node: AppNode) => {
    set({
      nodes: [...get().nodes, node],
    });
  },
  
  onNodesChange: (changes: NodeChange<AppNode>[]) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },
  
  onEdgesChange: (changes: EdgeChange<AppEdge>[]) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },
  
  onConnect: (connection: Connection) => {
    set({
      edges: addEdge(
        {
          ...connection,
          type: 'smoothstep',
          animated: true,
          markerEnd: {
            type: MarkerType.Arrow,
            height: 20,
            width: 20,
          },
        },
        get().edges
      ),
    });
  },
  
  updateNodeField: <K extends keyof NodeData>(
    nodeId: string,
    fieldName: K,
    fieldValue: NodeData[K]
  ) => {
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === nodeId) {
          return {
            ...node,
            data: {
              ...node.data,
              [fieldName]: fieldValue,
            },
          };
        }
        return node;
      }),
    });
  },
  
  getNodes: () => get().nodes,
  getEdges: () => get().edges,
}));
