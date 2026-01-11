/**
 * Custom Graph Node Component
 * Design: Engineering blueprint style with annotation lines
 */

import { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { Node } from '@/data/knowledgeGraph';
import { Badge } from '@/components/ui/badge';

interface GraphNodeProps {
  data: {
    node: Node;
    isSelected: boolean;
    onClick: () => void;
  };
}

export const GraphNode = memo(({ data }: GraphNodeProps) => {
  const { node, isSelected, onClick } = data;

  const priorityColor = {
    P0: 'oklch(0.70 0.18 60)',
    P1: 'oklch(0.65 0.18 30)',
    P2: 'oklch(0.60 0.02 240)',
  }[node.priority];

  const layerColor = {
    1: 'oklch(0.70 0.18 60)',
    2: 'oklch(0.65 0.18 30)',
    3: 'oklch(0.60 0.15 200)',
    4: 'oklch(0.55 0.12 280)',
  }[node.layer];

  return (
    <div
      onClick={onClick}
      className="relative cursor-pointer group"
      style={{
        width: 180,
      }}
    >
      {/* Connection handles */}
      <Handle
        type="target"
        position={Position.Left}
        style={{
          background: priorityColor,
          width: 8,
          height: 8,
          border: '2px solid oklch(0.25 0.05 240)',
        }}
      />
      <Handle
        type="source"
        position={Position.Right}
        style={{
          background: priorityColor,
          width: 8,
          height: 8,
          border: '2px solid oklch(0.25 0.05 240)',
        }}
      />

      {/* Node card */}
      <div
        className="relative px-3 py-2 rounded-sm transition-all duration-300"
        style={{
          backgroundColor: isSelected ? 'oklch(0.35 0.06 240)' : 'oklch(0.30 0.06 240)',
          borderWidth: 2,
          borderColor: isSelected ? priorityColor : 'oklch(0.45 0.04 240)',
          borderStyle: 'solid',
          boxShadow: isSelected 
            ? `0 0 20px ${priorityColor}80, 0 0 40px ${priorityColor}40`
            : '0 2px 8px oklch(0.15 0.02 240 / 0.5)',
          transform: isSelected ? 'scale(1.05)' : 'scale(1)',
        }}
      >
        {/* Priority badge */}
        <div className="absolute -top-2 -right-2 z-10">
          <Badge
            variant="outline"
            className="text-[10px] px-1 py-0 h-4 font-bold"
            style={{
              backgroundColor: priorityColor,
              borderColor: priorityColor,
              color: 'oklch(0.15 0.02 240)',
            }}
          >
            {node.priority}
          </Badge>
        </div>

        {/* Backend transfer indicator */}
        {node.fromBackend && (
          <div 
            className="absolute -top-2 -left-2 w-4 h-4 rounded-full border-2 z-10 flex items-center justify-center text-[8px] font-bold"
            style={{
              backgroundColor: 'oklch(0.30 0.06 240)',
              borderColor: 'oklch(0.60 0.15 200)',
              color: 'oklch(0.60 0.15 200)',
            }}
            title="后端技能迁移"
          >
            ↑
          </div>
        )}

        {/* Layer indicator */}
        <div
          className="absolute top-1 left-1 w-1 h-full rounded-full"
          style={{
            backgroundColor: layerColor,
            opacity: 0.6,
          }}
        />

        {/* Node content */}
        <div className="pl-2">
          <div className="text-xs font-bold mb-1 leading-tight text-foreground">
            {node.name}
          </div>
          <div className="text-[10px] text-muted-foreground leading-tight">
            {node.category}
          </div>
          <div className="text-[9px] text-muted-foreground mt-1">
            {node.estimatedHours}h
          </div>
        </div>

        {/* Hover effect - annotation line */}
        <div
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            width: 1,
            height: 24,
            backgroundColor: 'oklch(0.70 0.02 240)',
          }}
        >
          <div
            className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
            style={{
              backgroundColor: priorityColor,
            }}
          />
        </div>
      </div>
    </div>
  );
});

GraphNode.displayName = 'GraphNode';
