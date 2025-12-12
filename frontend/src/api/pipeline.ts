import type { PipelineParseRequest, PipelineParseResponse } from '@/types';

const API_BASE_URL = 'http://localhost:8000';

export async function submitPipeline(
  request: PipelineParseRequest
): Promise<PipelineParseResponse> {
  const response = await fetch(`${API_BASE_URL}/pipelines/parse`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

export function formatPipelineResponse(response: PipelineParseResponse): string {
  const dagStatus = response.is_dag ? 'yes' : 'no';
  return `Pipeline submitted: ${response.num_nodes} nodes, ${response.num_edges} edges. DAG: ${dagStatus}`;
}
