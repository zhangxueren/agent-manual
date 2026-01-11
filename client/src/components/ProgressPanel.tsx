/**
 * Progress Statistics Panel
 * Design: Engineering dashboard with metrics
 */

import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Download, Upload, RotateCcw } from 'lucide-react';
import { useProgress } from '@/hooks/useProgress';
import { toast } from 'sonner';

export function ProgressPanel() {
  const { getStats, resetProgress, exportProgress, importProgress } = useProgress();
  const stats = getStats();

  const handleExport = () => {
    const data = exportProgress();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `agent-manual-progress-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('学习进度已导出');
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const content = e.target?.result as string;
          if (importProgress(content)) {
            toast.success('学习进度已导入');
          } else {
            toast.error('导入失败,请检查文件格式');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const handleReset = () => {
    if (confirm('确定要重置所有学习进度吗?此操作不可恢复。')) {
      resetProgress();
      toast.success('学习进度已重置');
    }
  };

  return (
    <Card className="p-4 bg-card/95 backdrop-blur-sm space-y-4">
      <div>
        <h2 className="text-lg font-bold mb-1 flex items-center gap-2">
          <div className="w-1 h-5 rounded bg-primary" />
          学习进度
        </h2>
        <p className="text-xs text-muted-foreground">追踪你的AI Agent转型之路</p>
      </div>

      <Separator />

      {/* Overall Progress */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium">总体完成度</span>
          <span className="text-sm font-bold">{stats.completionRate.toFixed(1)}%</span>
        </div>
        <Progress value={stats.completionRate} className="h-2" />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>{stats.completedCount} / {stats.totalNodes} 节点</span>
          <span>{stats.completedHours} / {stats.totalHours} 小时</span>
        </div>
      </div>

      <Separator />

      {/* Layer Progress */}
      <div>
        <h3 className="text-sm font-bold mb-3">分层进度</h3>
        <div className="space-y-3">
          {[
            { layer: 1, name: 'Layer 1: 前置知识', color: 'oklch(0.70 0.18 60)' },
            { layer: 2, name: 'Layer 2: 核心理论', color: 'oklch(0.65 0.18 30)' },
            { layer: 3, name: 'Layer 3: 工程实践', color: 'oklch(0.60 0.15 200)' },
            { layer: 4, name: 'Layer 4: 高级专题', color: 'oklch(0.55 0.12 280)' },
          ].map(({ layer, name, color }) => {
            const completed = stats.completedByLayer[layer as 1 | 2 | 3 | 4];
            const total = stats.totalByLayer[layer as 1 | 2 | 3 | 4];
            const percentage = total > 0 ? (completed / total) * 100 : 0;
            
            return (
              <div key={layer}>
                <div className="flex justify-between items-center mb-1">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
                    <span className="text-xs">{name}</span>
                  </div>
                  <span className="text-xs font-bold">
                    {completed}/{total}
                  </span>
                </div>
                <Progress 
                  value={percentage} 
                  className="h-1.5"
                  style={{
                    // @ts-ignore - CSS variable
                    '--progress-background': color,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      <Separator />

      {/* Priority Progress */}
      <div>
        <h3 className="text-sm font-bold mb-3">优先级进度</h3>
        <div className="space-y-3">
          {[
            { priority: 'P0' as const, name: 'P0 必备', color: 'oklch(0.70 0.18 60)' },
            { priority: 'P1' as const, name: 'P1 核心', color: 'oklch(0.65 0.18 30)' },
            { priority: 'P2' as const, name: 'P2 进阶', color: 'oklch(0.60 0.02 240)' },
          ].map(({ priority, name, color }) => {
            const completed = stats.completedByPriority[priority];
            const total = stats.totalByPriority[priority];
            const percentage = total > 0 ? (completed / total) * 100 : 0;
            
            return (
              <div key={priority}>
                <div className="flex justify-between items-center mb-1">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-sm border-2" style={{ borderColor: color }} />
                    <span className="text-xs">{name}</span>
                  </div>
                  <span className="text-xs font-bold">
                    {completed}/{total}
                  </span>
                </div>
                <Progress 
                  value={percentage} 
                  className="h-1.5"
                  style={{
                    // @ts-ignore - CSS variable
                    '--progress-background': color,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      <Separator />

      {/* Actions */}
      <div className="space-y-2">
        <Button
          variant="outline"
          size="sm"
          onClick={handleExport}
          className="w-full text-xs justify-start"
        >
          <Download className="w-3 h-3 mr-2" />
          导出进度
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleImport}
          className="w-full text-xs justify-start"
        >
          <Upload className="w-3 h-3 mr-2" />
          导入进度
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleReset}
          className="w-full text-xs justify-start text-destructive hover:text-destructive"
        >
          <RotateCcw className="w-3 h-3 mr-2" />
          重置进度
        </Button>
      </div>
    </Card>
  );
}
