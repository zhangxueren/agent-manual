/**
 * Knowledge Graph Visualization Component
 * Design: Architectural Blueprint - Force-directed graph with engineering annotations
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import ReactFlow, {
  Node as FlowNode,
  Edge as FlowEdge,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  ConnectionLineType,
  MarkerType,
  NodeTypes,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { knowledgeGraphData, Node, Priority, Layer } from '@/data/knowledgeGraph';
import { GraphNode } from './GraphNode';

interface KnowledgeGraphViewProps {
  selectedLayer?: Layer;
  selectedPriority?: Priority;
  showBackendOnly?: boolean;
  onNodeSelect?: (nodeId: string) => void;
}

const nodeTypes: NodeTypes = {
  custom: GraphNode,
};

export function KnowledgeGraphView({
  selectedLayer,
  selectedPriority,
  showBackendOnly,
  onNodeSelect,
}: KnowledgeGraphViewProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  // Filter nodes based on criteria
  const filteredNodes = useMemo(() => {
    return knowledgeGraphData.nodes.filter(node => {
      if (selectedLayer && node.layer !== selectedLayer) return false;
      if (selectedPriority && node.priority !== selectedPriority) return false;
      if (showBackendOnly && !node.fromBackend) return false;
      return true;
    });
  }, [selectedLayer, selectedPriority, showBackendOnly]);

  // Convert to ReactFlow format with force-directed layout
  const initialNodes: FlowNode[] = useMemo(() => {
    const layerSpacing = 400;
    const nodeSpacing = 180;
    const layerGroups: { [key: number]: Node[] } = { 1: [], 2: [], 3: [], 4: [] };
    
    filteredNodes.forEach(node => {
      layerGroups[node.layer].push(node);
    });

    return filteredNodes.map((node, index) => {
      const layerIndex = node.layer - 1;
      const nodesInLayer = layerGroups[node.layer];
      const positionInLayer = nodesInLayer.indexOf(node);
      const layerHeight = (nodesInLayer.length - 1) * nodeSpacing;
      
      return {
        id: node.id,
        type: 'custom',
        position: {
          x: layerIndex * layerSpacing + 100,
          y: positionInLayer * nodeSpacing - layerHeight / 2 + 300,
        },
        data: {
          node,
          isSelected: selectedNodeId === node.id,
          onClick: () => {
            setSelectedNodeId(node.id);
            onNodeSelect?.(node.id);
          },
        },
      };
    });
  }, [filteredNodes, selectedNodeId, onNodeSelect]);

  // Filter edges to only show connections between visible nodes
  const initialEdges: FlowEdge[] = useMemo(() => {
    const visibleNodeIds = new Set(filteredNodes.map(n => n.id));
    
    return knowledgeGraphData.edges
      .filter(edge => visibleNodeIds.has(edge.source) && visibleNodeIds.has(edge.target))
      .map((edge, index) => ({
        id: `${edge.source}-${edge.target}-${index}`,
        source: edge.source,
        target: edge.target,
        type: 'smoothstep',
        animated: edge.type === 'prerequisite',
        style: {
          stroke: edge.type === 'prerequisite' 
            ? 'oklch(0.70 0.18 60)' // Yellow for prerequisites
            : edge.type === 'extends'
            ? 'oklch(0.65 0.18 30)' // Orange for extensions
            : 'oklch(0.60 0.02 240)', // Gray for related
          strokeWidth: edge.type === 'prerequisite' ? 2 : 1,
          opacity: 0.6,
        },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: edge.type === 'prerequisite' 
            ? 'oklch(0.70 0.18 60)'
            : edge.type === 'extends'
            ? 'oklch(0.65 0.18 30)'
            : 'oklch(0.60 0.02 240)',
        },
        label: edge.type === 'prerequisite' ? '前置' : edge.type === 'extends' ? '扩展' : '相关',
        labelStyle: {
          fontSize: 10,
          fill: 'oklch(0.70 0.02 240)',
          fontFamily: 'Roboto Mono, monospace',
        },
        labelBgStyle: {
          fill: 'oklch(0.25 0.05 240)',
          fillOpacity: 0.8,
        },
      }));
  }, [filteredNodes]);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Update nodes when filters change
  useEffect(() => {
    setNodes(initialNodes);
    setEdges(initialEdges);
  }, [initialNodes, initialEdges, setNodes, setEdges]);

  const onNodeClick = useCallback((_event: React.MouseEvent, node: FlowNode) => {
    setSelectedNodeId(node.id);
    onNodeSelect?.(node.id);
  }, [onNodeSelect]);

  return (
    <div className="w-full h-full relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        connectionLineType={ConnectionLineType.SmoothStep}
        fitView
        minZoom={0.3}
        maxZoom={1.5}
        defaultViewport={{ x: 0, y: 0, zoom: 0.8 }}
      >
        <Background 
          color="oklch(0.35 0.04 240 / 0.3)" 
          gap={8} 
          size={1}
          style={{ backgroundColor: 'oklch(0.25 0.05 240)' }}
        />
        <Controls />
        <MiniMap 
          nodeColor={(node) => {
            const data = node.data as { node: Node };
            const priority = data.node.priority;
            return priority === 'P0' 
              ? 'oklch(0.70 0.18 60)'
              : priority === 'P1'
              ? 'oklch(0.65 0.18 30)'
              : 'oklch(0.60 0.02 240)';
          }}
          maskColor="oklch(0.25 0.05 240 / 0.8)"
          style={{
            backgroundColor: 'oklch(0.22 0.04 240)',
          }}
        />
      </ReactFlow>

      {/* Layer Legend */}
      <div className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm border border-border rounded p-3 text-xs z-10">
        <h3 className="font-bold mb-2 text-sm">图谱层级</h3>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[oklch(0.70_0.18_60)]"></div>
            <span>Layer 1: 前置知识</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[oklch(0.65_0.18_30)]"></div>
            <span>Layer 2: 核心理论</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[oklch(0.60_0.15_200)]"></div>
            <span>Layer 3: 工程实践</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[oklch(0.55_0.12_280)]"></div>
            <span>Layer 4: 高级专题</span>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-border">
          <h3 className="font-bold mb-2 text-sm">优先级</h3>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 border-2 border-[oklch(0.70_0.18_60)]"></div>
              <span>P0 必备</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 border-2 border-[oklch(0.65_0.18_30)]"></div>
              <span>P1 核心</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 border-2 border-[oklch(0.60_0.02_240)]"></div>
              <span>P2 进阶</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm border border-border rounded p-3 text-xs z-10">
        <div className="space-y-1">
          <div className="flex justify-between gap-4">
            <span className="text-muted-foreground">显示节点:</span>
            <span className="font-bold">{filteredNodes.length} / {knowledgeGraphData.nodes.length}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-muted-foreground">预计学时:</span>
            <span className="font-bold">
              {filteredNodes.reduce((sum, node) => sum + node.estimatedHours, 0)}h
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
