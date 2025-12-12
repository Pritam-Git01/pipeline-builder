import { DraggableNode } from './DraggableNode';
import { 
  ArrowRightFromLine, 
  ArrowLeftFromLine, 
  Brain, 
  Type,
  Filter,
  Wand2,
  Globe,
  GitBranch,
  Combine,
} from 'lucide-react';

const nodeTypes = [
  { type: 'customInput', label: 'Input', icon: <ArrowRightFromLine className="w-5 h-5" /> },
  { type: 'customOutput', label: 'Output', icon: <ArrowLeftFromLine className="w-5 h-5" /> },
  { type: 'llm', label: 'LLM', icon: <Brain className="w-5 h-5" /> },
  { type: 'text', label: 'Text', icon: <Type className="w-5 h-5" /> },
  { type: 'filter', label: 'Filter', icon: <Filter className="w-5 h-5" /> },
  { type: 'transform', label: 'Transform', icon: <Wand2 className="w-5 h-5" /> },
  { type: 'api', label: 'API', icon: <Globe className="w-5 h-5" /> },
  { type: 'conditional', label: 'Conditional', icon: <GitBranch className="w-5 h-5" /> },
  { type: 'merge', label: 'Merge', icon: <Combine className="w-5 h-5" /> },
];

export function PipelineToolbar() {
  return (
    <div className="border-b border-border bg-card">
      <div className="px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          {nodeTypes.map((node) => (
            <DraggableNode
              key={node.type}
              type={node.type}
              label={node.label}
              icon={node.icon}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default PipelineToolbar;
