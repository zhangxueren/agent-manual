/**
 * Node Detail Panel Component
 * Design: Engineering specification sheet style
 */

import { Node, getPrerequisites, getDependents } from '@/data/knowledgeGraph';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { CheckCircle2, Circle, ExternalLink, Clock, Tag, ArrowRight, ArrowLeft } from 'lucide-react';

interface NodeDetailPanelProps {
  node: Node;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNodeClick: (nodeId: string) => void;
}

export function NodeDetailPanel({ node, isCompleted, onToggleComplete, onNodeClick }: NodeDetailPanelProps) {
  const prerequisites = getPrerequisites(node.id);
  const dependents = getDependents(node.id);

  const priorityColor = {
    P0: 'oklch(0.70 0.18 60)',
    P1: 'oklch(0.65 0.18 30)',
    P2: 'oklch(0.60 0.02 240)',
  }[node.priority];

  const layerName = {
    1: 'Layer 1: 前置知识',
    2: 'Layer 2: 核心理论',
    3: 'Layer 3: 工程实践',
    4: 'Layer 4: 高级专题',
  }[node.layer];

  return (
    <Card className="h-full flex flex-col bg-card/95 backdrop-blur-sm border-2" style={{ borderColor: priorityColor }}>
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4">
          {/* Header */}
          <div>
            <div className="flex items-start justify-between gap-2 mb-2">
              <h2 className="text-xl font-bold leading-tight">{node.name}</h2>
              <Button
                size="sm"
                variant={isCompleted ? "default" : "outline"}
                onClick={onToggleComplete}
                className="shrink-0"
              >
                {isCompleted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-1" />
                    已完成
                  </>
                ) : (
                  <>
                    <Circle className="w-4 h-4 mr-1" />
                    标记完成
                  </>
                )}
              </Button>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" style={{ borderColor: priorityColor, color: priorityColor }}>
                {node.priority} {node.priority === 'P0' ? '必备' : node.priority === 'P1' ? '核心' : '进阶'}
              </Badge>
              <Badge variant="secondary">{layerName}</Badge>
              <Badge variant="secondary">{node.category}</Badge>
              {node.fromBackend && (
                <Badge variant="outline" className="border-[oklch(0.60_0.15_200)] text-[oklch(0.60_0.15_200)]">
                  后端迁移
                </Badge>
              )}
            </div>
          </div>

          <Separator />

          {/* Description */}
          <div>
            <h3 className="text-sm font-bold mb-2 flex items-center gap-2">
              <div className="w-1 h-4 rounded" style={{ backgroundColor: priorityColor }} />
              知识点描述
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{node.description}</p>
          </div>

          {/* Metadata */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">预计学时:</span>
              <span className="font-bold">{node.estimatedHours}h</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Tag className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">关键词数:</span>
              <span className="font-bold">{node.keywords.length}</span>
            </div>
          </div>

          {/* Keywords */}
          <div>
            <h3 className="text-sm font-bold mb-2">关键词</h3>
            <div className="flex flex-wrap gap-2">
              {node.keywords.map((keyword, index) => (
                <span
                  key={index}
                  className="px-2 py-1 text-xs rounded border border-border bg-muted/50"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>

          <Separator />

          {/* Prerequisites */}
          {prerequisites.length > 0 && (
            <div>
              <h3 className="text-sm font-bold mb-2 flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                前置依赖 ({prerequisites.length})
              </h3>
              <div className="space-y-2">
                {prerequisites.map(prereq => (
                  <button
                    key={prereq.id}
                    onClick={() => onNodeClick(prereq.id)}
                    className="w-full text-left p-2 rounded border border-border hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{prereq.name}</span>
                      <Badge variant="outline" className="text-xs">
                        {prereq.priority}
                      </Badge>
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">{prereq.category}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Dependents */}
          {dependents.length > 0 && (
            <div>
              <h3 className="text-sm font-bold mb-2 flex items-center gap-2">
                <ArrowRight className="w-4 h-4" />
                后续知识 ({dependents.length})
              </h3>
              <div className="space-y-2">
                {dependents.map(dependent => (
                  <button
                    key={dependent.id}
                    onClick={() => onNodeClick(dependent.id)}
                    className="w-full text-left p-2 rounded border border-border hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{dependent.name}</span>
                      <Badge variant="outline" className="text-xs">
                        {dependent.priority}
                      </Badge>
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">{dependent.category}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <Separator />

          {/* Resources */}
          <div>
            <h3 className="text-sm font-bold mb-2">学习资源</h3>
            {node.resources.length > 0 ? (
              <div className="space-y-2">
                {node.resources.map((resource, index) => (
                  <a
                    key={index}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-2 rounded border border-border hover:bg-muted/50 transition-colors group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <div className="text-sm font-medium group-hover:text-primary transition-colors">
                          {resource.title}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {resource.type === 'doc' && '📄 文档'}
                          {resource.type === 'video' && '🎥 视频'}
                          {resource.type === 'course' && '📚 课程'}
                          {resource.type === 'article' && '📝 文章'}
                        </div>
                        {resource.description && (
                          <div className="text-xs text-muted-foreground mt-1">
                            {resource.description}
                          </div>
                        )}
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">暂无学习资源</p>
            )}
          </div>
        </div>
      </ScrollArea>
    </Card>
  );
}
