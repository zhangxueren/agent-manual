/**
 * Filter Control Panel
 * Design: Engineering control panel with precise toggles
 */

import { Layer, Priority } from '@/data/knowledgeGraph';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

interface FilterPanelProps {
  selectedLayer?: Layer;
  selectedPriority?: Priority;
  showBackendOnly: boolean;
  onLayerChange: (layer?: Layer) => void;
  onPriorityChange: (priority?: Priority) => void;
  onBackendToggle: (show: boolean) => void;
  onReset: () => void;
}

export function FilterPanel({
  selectedLayer,
  selectedPriority,
  showBackendOnly,
  onLayerChange,
  onPriorityChange,
  onBackendToggle,
  onReset,
}: FilterPanelProps) {
  const layers: { value: Layer; label: string; color: string }[] = [
    { value: 1, label: 'Layer 1: 前置知识', color: 'oklch(0.70 0.18 60)' },
    { value: 2, label: 'Layer 2: 核心理论', color: 'oklch(0.65 0.18 30)' },
    { value: 3, label: 'Layer 3: 工程实践', color: 'oklch(0.60 0.15 200)' },
    { value: 4, label: 'Layer 4: 高级专题', color: 'oklch(0.55 0.12 280)' },
  ];

  const priorities: { value: Priority; label: string; color: string }[] = [
    { value: 'P0', label: 'P0 必备', color: 'oklch(0.70 0.18 60)' },
    { value: 'P1', label: 'P1 核心', color: 'oklch(0.65 0.18 30)' },
    { value: 'P2', label: 'P2 进阶', color: 'oklch(0.60 0.02 240)' },
  ];

  return (
    <Card className="p-4 bg-card/95 backdrop-blur-sm space-y-4">
      {/* Layer Filter */}
      <div>
        <h3 className="text-sm font-bold mb-3 flex items-center gap-2">
          <div className="w-1 h-4 rounded bg-primary" />
          层级筛选
        </h3>
        <div className="grid grid-cols-1 gap-2">
          {layers.map(layer => (
            <Button
              key={layer.value}
              size="sm"
              variant={selectedLayer === layer.value ? 'default' : 'outline'}
              onClick={() => onLayerChange(selectedLayer === layer.value ? undefined : layer.value)}
              className="justify-start text-xs h-8"
              style={
                selectedLayer === layer.value
                  ? {
                      backgroundColor: layer.color,
                      borderColor: layer.color,
                      color: 'oklch(0.15 0.02 240)',
                    }
                  : {}
              }
            >
              <div
                className="w-2 h-2 rounded-full mr-2"
                style={{ backgroundColor: layer.color }}
              />
              {layer.label}
            </Button>
          ))}
        </div>
      </div>

      <Separator />

      {/* Priority Filter */}
      <div>
        <h3 className="text-sm font-bold mb-3 flex items-center gap-2">
          <div className="w-1 h-4 rounded bg-accent" />
          优先级筛选
        </h3>
        <div className="grid grid-cols-1 gap-2">
          {priorities.map(priority => (
            <Button
              key={priority.value}
              size="sm"
              variant={selectedPriority === priority.value ? 'default' : 'outline'}
              onClick={() =>
                onPriorityChange(selectedPriority === priority.value ? undefined : priority.value)
              }
              className="justify-start text-xs h-8"
              style={
                selectedPriority === priority.value
                  ? {
                      backgroundColor: priority.color,
                      borderColor: priority.color,
                      color: 'oklch(0.15 0.02 240)',
                    }
                  : {}
              }
            >
              <div
                className="w-2 h-2 rounded-sm border-2 mr-2"
                style={{ borderColor: priority.color }}
              />
              {priority.label}
            </Button>
          ))}
        </div>
      </div>

      <Separator />

      {/* Backend Transfer Toggle */}
      <div>
        <h3 className="text-sm font-bold mb-3 flex items-center gap-2">
          <div className="w-1 h-4 rounded bg-[oklch(0.60_0.15_200)]" />
          技能迁移
        </h3>
        <div className="flex items-center justify-between">
          <Label htmlFor="backend-toggle" className="text-xs cursor-pointer">
            仅显示后端可迁移技能
          </Label>
          <Switch
            id="backend-toggle"
            checked={showBackendOnly}
            onCheckedChange={onBackendToggle}
          />
        </div>
      </div>

      <Separator />

      {/* Reset Button */}
      <Button
        variant="outline"
        size="sm"
        onClick={onReset}
        className="w-full text-xs"
      >
        重置筛选
      </Button>

      {/* Info */}
      <div className="text-xs text-muted-foreground leading-relaxed pt-2 border-t border-border">
        <p className="mb-2">
          💡 <strong>提示:</strong>
        </p>
        <ul className="space-y-1 ml-4 list-disc">
          <li>点击节点查看详情</li>
          <li>拖拽图谱调整视角</li>
          <li>滚轮缩放图谱</li>
          <li>黄色线条表示前置依赖</li>
        </ul>
      </div>
    </Card>
  );
}
