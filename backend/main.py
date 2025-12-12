"""
Pipeline Parser Backend

A FastAPI backend that receives pipeline data (nodes and edges) 
and returns analysis including whether the graph is a DAG.
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
from collections import defaultdict, deque

app = FastAPI(
    title="Pipeline Parser API",
    description="API for parsing and validating pipeline graphs",
    version="1.0.0",
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Pydantic models for request/response
class Position(BaseModel):
    x: float
    y: float


class NodeData(BaseModel):
    id: str
    nodeType: str
    # Allow additional fields
    class Config:
        extra = "allow"


class PipelineNode(BaseModel):
    id: str
    type: str
    position: Position
    data: NodeData


class PipelineEdge(BaseModel):
    id: str
    source: str
    target: str
    sourceHandle: Optional[str] = None
    targetHandle: Optional[str] = None


class PipelineParseRequest(BaseModel):
    nodes: list[PipelineNode]
    edges: list[PipelineEdge]


class PipelineParseResponse(BaseModel):
    num_nodes: int
    num_edges: int
    is_dag: bool


def is_dag_kahn(nodes: list[PipelineNode], edges: list[PipelineEdge]) -> bool:
    """
    Check if the graph is a Directed Acyclic Graph using Kahn's algorithm.
    
    Kahn's algorithm works by:
    1. Computing in-degree for each node
    2. Starting with nodes that have no incoming edges
    3. Processing nodes and reducing in-degrees of neighbors
    4. If all nodes are processed, it's a DAG
    
    Time complexity: O(V + E) where V = nodes, E = edges
    Space complexity: O(V + E)
    """
    if not nodes:
        return True  # Empty graph is a DAG
    
    if not edges:
        return True  # Graph with no edges is a DAG
    
    # Build adjacency list and compute in-degrees
    node_ids = {node.id for node in nodes}
    adj_list: dict[str, list[str]] = defaultdict(list)
    in_degree: dict[str, int] = {node_id: 0 for node_id in node_ids}
    
    for edge in edges:
        # Only consider edges where both endpoints exist
        if edge.source in node_ids and edge.target in node_ids:
            adj_list[edge.source].append(edge.target)
            in_degree[edge.target] += 1
    
    # Initialize queue with nodes having in-degree 0
    queue: deque[str] = deque()
    for node_id in node_ids:
        if in_degree[node_id] == 0:
            queue.append(node_id)
    
    # Process nodes
    processed_count = 0
    while queue:
        current = queue.popleft()
        processed_count += 1
        
        # Reduce in-degree for all neighbors
        for neighbor in adj_list[current]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)
    
    # If we processed all nodes, it's a DAG
    return processed_count == len(node_ids)


def is_dag_dfs(nodes: list[PipelineNode], edges: list[PipelineEdge]) -> bool:
    """
    Alternative implementation using DFS with cycle detection.
    Uses three colors: WHITE (unvisited), GRAY (in current path), BLACK (processed)
    
    A cycle exists if we encounter a GRAY node during DFS.
    """
    if not nodes:
        return True
    
    if not edges:
        return True
    
    # Build adjacency list
    node_ids = {node.id for node in nodes}
    adj_list: dict[str, list[str]] = defaultdict(list)
    
    for edge in edges:
        if edge.source in node_ids and edge.target in node_ids:
            adj_list[edge.source].append(edge.target)
    
    # Colors: 0 = WHITE, 1 = GRAY, 2 = BLACK
    color: dict[str, int] = {node_id: 0 for node_id in node_ids}
    
    def has_cycle(node: str) -> bool:
        """Returns True if a cycle is detected starting from this node."""
        color[node] = 1  # Mark as GRAY (in progress)
        
        for neighbor in adj_list[node]:
            if color[neighbor] == 1:  # Back edge to GRAY node = cycle
                return True
            if color[neighbor] == 0 and has_cycle(neighbor):
                return True
        
        color[node] = 2  # Mark as BLACK (completed)
        return False
    
    # Check all nodes (handles disconnected components)
    for node_id in node_ids:
        if color[node_id] == 0:  # Unvisited
            if has_cycle(node_id):
                return False
    
    return True


@app.get("/")
async def root():
    """Health check endpoint."""
    return {"status": "ok", "message": "Pipeline Parser API is running"}


@app.post("/pipelines/parse", response_model=PipelineParseResponse)
async def parse_pipeline(request: PipelineParseRequest) -> PipelineParseResponse:
    """
    Parse a pipeline and return analysis.
    
    Args:
        request: Pipeline data containing nodes and edges
        
    Returns:
        Analysis results including node count, edge count, and DAG status
        
    Raises:
        HTTPException: If the request data is invalid
    """
    try:
        num_nodes = len(request.nodes)
        num_edges = len(request.edges)
        
        # Use Kahn's algorithm for DAG detection (cleaner, no recursion limit issues)
        is_dag = is_dag_kahn(request.nodes, request.edges)
        
        return PipelineParseResponse(
            num_nodes=num_nodes,
            num_edges=num_edges,
            is_dag=is_dag,
        )
    
    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Failed to parse pipeline: {str(e)}"
        )


@app.get("/health")
async def health_check():
    """Detailed health check endpoint."""
    return {
        "status": "healthy",
        "api_version": "1.0.0",
        "endpoints": [
            {"path": "/", "method": "GET", "description": "Root endpoint"},
            {"path": "/pipelines/parse", "method": "POST", "description": "Parse pipeline"},
            {"path": "/health", "method": "GET", "description": "Health check"},
        ]
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
