import type { Node, Edge } from "@xyflow/react";
import type { ReactNode } from "react";

// Handle configuration
export interface HandleConfig {
  id: string;
  label?: string;
  type: "source" | "target";
  position?: "top" | "bottom" | "left" | "right";
  gap?: number;
}

// Base node data that all nodes share
export interface BaseNodeData {
  [key: string]: unknown;
}

// Props for the BaseNode component
export interface BaseNodeProps {
  id: string;
  title: string;
  description?: string;
  icon?: ReactNode;
  inputs?: HandleConfig[];
  outputs?: HandleConfig[];
  children?: ReactNode;
  selected?: boolean;
  className?: string;
  minWidth?: number;
  minHeight?: number;
}

// Input node specific data
export interface InputNodeData extends BaseNodeData {
  inputName: string;
  inputType: "Text" | "File";
}

// Output node specific data
export interface OutputNodeData extends BaseNodeData {
  outputName: string;
  outputType: "Text" | "Image";
  outputValue?: string;
  formatOutput?: boolean;
}

// LLM node specific data
export interface LLMNodeData extends BaseNodeData {
  model?: string;
  temperature?: number;
}

// Text node specific data
export interface TextNodeData extends BaseNodeData {
  text: string;
  variables?: string[];
}

// Filter node specific data
export interface FilterNodeData extends BaseNodeData {
  condition: string;
  operator: "equals" | "contains" | "greater" | "less";
  value: string;
}

// Transform node specific data
export interface TransformNodeData extends BaseNodeData {
  transformType: "uppercase" | "lowercase" | "trim" | "split" | "join";
  delimiter?: string;
}

// API node specific data
export interface APINodeData extends BaseNodeData {
  method: "GET" | "POST" | "PUT" | "DELETE";
  url: string;
  headers?: Record<string, string>;
}

// Conditional node specific data
export interface ConditionalNodeData extends BaseNodeData {
  condition: string;
}

// Merge node specific data
export interface MergeNodeData extends BaseNodeData {
  mergeType: "concat" | "object" | "array";
}

// All node data types
export type NodeData =
  | InputNodeData
  | OutputNodeData
  | LLMNodeData
  | TextNodeData
  | FilterNodeData
  | TransformNodeData
  | APINodeData
  | ConditionalNodeData
  | MergeNodeData;

// Pipeline types for API
export interface PipelineNode {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: NodeData;
}

export interface PipelineEdge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  targetHandle?: string;
}

export interface PipelineParseRequest {
  nodes: PipelineNode[];
  edges: PipelineEdge[];
}

export interface PipelineParseResponse {
  num_nodes: number;
  num_edges: number;
  is_dag: boolean;
}

// React Flow node and edge types
export type AppNode = Node<NodeData>;
export type AppEdge = Edge;
