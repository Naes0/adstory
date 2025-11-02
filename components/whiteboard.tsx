'use client';
import { nodeTypes } from '@/lib/types';
import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  Background,
  Controls,
  ReactFlow,
  type Connection,
  type Edge,
  type EdgeChange,
  type Node,
  type NodeChange,
} from '@xyflow/react';
import { useCallback, useState } from 'react';

const initialNodes = [
  {
    id: 'n1',
    type: 'storyNode',
    position: { x: -200, y: 0 },
    data: {
      id: 'n1',
      name: 'Story 1',
      description: 'John Doe is a software engineer',
    },
  },
  {
    id: 'n2',
    type: 'storyNode',
    position: { x: 100, y: 0 },
    data: {
      id: 'n2',
      name: 'Story 2',
      description: 'Jane Doe is a software engineer',
    },
  },
];
const initialEdges = [
  { id: 'n1-n2', source: 'n1', target: 'n2', animated: true },
];

export const Whiteboard = () => {
  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);

  console.log('rerendering whiteboard');

  const onNodesChange = useCallback(
    (changes: NodeChange[]) =>
      setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
    []
  );
  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) =>
      setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    []
  );
  const onConnect = useCallback(
    (params: Connection) =>
      setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
    []
  );

  return (
    <div className='w-full h-full'>
      <ReactFlow
        nodeTypes={nodeTypes}
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
};
