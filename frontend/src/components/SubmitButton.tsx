import { useState, useCallback } from 'react';
import { Play, Loader2, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { useStore } from '@/store';
import { submitPipeline } from '@/api/pipeline';
import type { PipelineParseResponse, PipelineNode, PipelineEdge } from '@/types';

type SubmitState = 'idle' | 'loading' | 'success' | 'error';

export function SubmitButton() {
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [result, setResult] = useState<PipelineParseResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const getNodes = useStore((state) => state.getNodes);
  const getEdges = useStore((state) => state.getEdges);

  const handleSubmit = useCallback(async () => {
    setSubmitState('loading');
    setError(null);
    
    try {
      const nodes = getNodes();
      const edges = getEdges();
      
      // Transform nodes and edges to API format
      const pipelineNodes: PipelineNode[] = nodes.map((node) => ({
        id: node.id,
        type: node.type || 'unknown',
        position: node.position,
        data: node.data,
      }));
      
      const pipelineEdges: PipelineEdge[] = edges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        sourceHandle: edge.sourceHandle || undefined,
        targetHandle: edge.targetHandle || undefined,
      }));
      
      const response = await submitPipeline({
        nodes: pipelineNodes,
        edges: pipelineEdges,
      });
      
      setResult(response);
      setSubmitState('success');
      setDialogOpen(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
      setSubmitState('error');
      setDialogOpen(true);
    }
  }, [getNodes, getEdges]);

  const handleCloseDialog = useCallback(() => {
    setDialogOpen(false);
    // Reset state after dialog closes
    setTimeout(() => {
      setSubmitState('idle');
      setResult(null);
      setError(null);
    }, 200);
  }, []);

  return (
    <>
      <div className="bg-card">
        <div className="flex items-center justify-center">
          <Button 
            onClick={handleSubmit}
            disabled={submitState === 'loading'}
            className="min-w-[140px] text-xs py-0.5"
          >
            {submitState === 'loading' ? (
              <>
                <Loader2 className="size-3.5 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Play className="size-3.5" />
                Submit Pipeline
              </>
            )}
          </Button>
        </div>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {submitState === 'success' ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  Pipeline Submitted
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-red-500" />
                  Submission Failed
                </>
              )}
            </DialogTitle>
            <DialogDescription>
              {submitState === 'success'
                ? 'Your pipeline has been analyzed successfully.'
                : 'There was an error submitting your pipeline.'}
            </DialogDescription>
          </DialogHeader>

          {submitState === 'success' && result && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="p-3 bg-muted rounded-lg text-center">
                  <p className="text-2xl font-bold text-foreground">{result.num_nodes}</p>
                  <p className="text-xs text-muted-foreground">Nodes</p>
                </div>
                <div className="p-3 bg-muted rounded-lg text-center">
                  <p className="text-2xl font-bold text-foreground">{result.num_edges}</p>
                  <p className="text-xs text-muted-foreground">Edges</p>
                </div>
                <div className="p-3 bg-muted rounded-lg text-center">
                  <Badge 
                    variant={result.is_dag ? 'success' : 'warning'}
                    className="text-sm"
                  >
                    {result.is_dag ? 'Valid DAG' : 'Not a DAG'}
                  </Badge>
                  <p className="text-xs text-muted-foreground mt-1">Status</p>
                </div>
              </div>

              {!result.is_dag && (
                <div className="flex items-start gap-2 p-3 bg-yellow-50 dark:bg-yellow-950/30 rounded-lg border border-yellow-200 dark:border-yellow-800">
                  <AlertTriangle className="w-4 h-4 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-yellow-700 dark:text-yellow-300">
                    Your pipeline contains cycles. A valid workflow should be a Directed Acyclic Graph (DAG).
                  </p>
                </div>
              )}
            </div>
          )}

          {submitState === 'error' && error && (
            <div className="p-3 bg-red-50 dark:bg-red-950/30 rounded-lg border border-red-200 dark:border-red-800">
              <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
            </div>
          )}

          <DialogFooter>
            <Button onClick={handleCloseDialog}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default SubmitButton;
