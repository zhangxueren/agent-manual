/**
 * Main Home Page
 * Design: Three-column engineering blueprint layout
 */

import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { KnowledgeGraphView } from '@/components/KnowledgeGraphView';
import { NodeDetailPanel } from '@/components/NodeDetailPanel';
import { FilterPanel } from '@/components/FilterPanel';
import { ProgressPanel } from '@/components/ProgressPanel';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getNodeById, Layer, Priority } from '@/data/knowledgeGraph';
import { useProgress } from '@/hooks/useProgress';
import { BookOpen, Map, BarChart3, Menu, X } from 'lucide-react';

export default function Home() {
  const [, setLocation] = useLocation();
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [selectedLayer, setSelectedLayer] = useState<Layer | undefined>();
  const [selectedPriority, setSelectedPriority] = useState<Priority | undefined>();
  const [showBackendOnly, setShowBackendOnly] = useState(false);
  const [leftPanelOpen, setLeftPanelOpen] = useState(true);
  const [rightPanelOpen, setRightPanelOpen] = useState(false);

  const { isNodeCompleted, toggleNodeCompletion } = useProgress();

  const selectedNode = selectedNodeId ? getNodeById(selectedNodeId) : null;

  const handleNodeSelect = (nodeId: string) => {
    setSelectedNodeId(nodeId);
    setRightPanelOpen(true);
  };

  const handleReset = () => {
    setSelectedLayer(undefined);
    setSelectedPriority(undefined);
    setShowBackendOnly(false);
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Header */}
      <header className="border-b border-border bg-card/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLeftPanelOpen(!leftPanelOpen)}
              className="lg:hidden"
            >
              {leftPanelOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </Button>
            <div>
              <h1 className="text-xl font-bold">AI Agent工程师转型知识图谱</h1>
              <p className="text-xs text-muted-foreground hidden sm:block">
                Backend Engineer → AI Agent Engineer
              </p>
            </div>
          </div>

          <nav className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation('/')}
              className="text-xs"
            >
              <Map className="w-4 h-4 mr-1" />
              知识图谱
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation('/guide')}
              className="text-xs"
            >
              <BookOpen className="w-4 h-4 mr-1" />
              转型指南
            </Button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Filters & Progress */}
        <aside
          className={`${
            leftPanelOpen ? 'translate-x-0' : '-translate-x-full'
          } lg:translate-x-0 fixed lg:relative z-40 w-80 h-[calc(100vh-4rem)] border-r border-border bg-background transition-transform duration-300`}
        >
          <Tabs defaultValue="filter" className="h-full flex flex-col">
            <TabsList className="grid w-full grid-cols-2 rounded-none border-b border-border">
              <TabsTrigger value="filter" className="text-xs">
                <BarChart3 className="w-3 h-3 mr-1" />
                筛选
              </TabsTrigger>
              <TabsTrigger value="progress" className="text-xs">
                <BarChart3 className="w-3 h-3 mr-1" />
                进度
              </TabsTrigger>
            </TabsList>

            <TabsContent value="filter" className="flex-1 overflow-auto p-4 mt-0">
              <FilterPanel
                selectedLayer={selectedLayer}
                selectedPriority={selectedPriority}
                showBackendOnly={showBackendOnly}
                onLayerChange={setSelectedLayer}
                onPriorityChange={setSelectedPriority}
                onBackendToggle={setShowBackendOnly}
                onReset={handleReset}
              />
            </TabsContent>

            <TabsContent value="progress" className="flex-1 overflow-auto p-4 mt-0">
              <ProgressPanel />
            </TabsContent>
          </Tabs>
        </aside>

        {/* Center - Knowledge Graph */}
        <main className="flex-1 relative">
          <KnowledgeGraphView
            selectedLayer={selectedLayer}
            selectedPriority={selectedPriority}
            showBackendOnly={showBackendOnly}
            onNodeSelect={handleNodeSelect}
          />

          {/* Mobile overlay */}
          {leftPanelOpen && (
            <div
              className="lg:hidden fixed inset-0 bg-background/80 backdrop-blur-sm z-30"
              onClick={() => setLeftPanelOpen(false)}
            />
          )}
        </main>

        {/* Right Sidebar - Node Details */}
        {selectedNode && (
          <aside
            className={`${
              rightPanelOpen ? 'translate-x-0' : 'translate-x-full'
            } fixed lg:relative z-40 right-0 w-96 h-[calc(100vh-4rem)] border-l border-border bg-background transition-transform duration-300`}
          >
            <div className="h-full flex flex-col">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h2 className="text-sm font-bold">节点详情</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setRightPanelOpen(false)}
                  className="lg:hidden"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex-1 overflow-hidden">
                <NodeDetailPanel
                  node={selectedNode}
                  isCompleted={isNodeCompleted(selectedNode.id)}
                  onToggleComplete={() => toggleNodeCompletion(selectedNode.id)}
                  onNodeClick={handleNodeSelect}
                />
              </div>
            </div>
          </aside>
        )}

        {/* Right panel mobile overlay */}
        {rightPanelOpen && selectedNode && (
          <div
            className="lg:hidden fixed inset-0 bg-background/80 backdrop-blur-sm z-30"
            onClick={() => setRightPanelOpen(false)}
          />
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-border bg-card/95 backdrop-blur-sm py-3">
        <div className="container flex items-center justify-between text-xs text-muted-foreground">
          <div>
            AI Agent工程师转型知识图谱 © 2025
          </div>
          <div className="flex items-center gap-4">
            <span>为后端工程师量身定制</span>
            <span>•</span>
            <span>系统化学习路径</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
