/**
 * Learning Progress Management Hook
 * Uses localStorage for persistence
 */

import { useState, useEffect } from 'react';
import { knowledgeGraphData } from '@/data/knowledgeGraph';

const STORAGE_KEY = 'agent-manual-progress';

interface ProgressData {
  completedNodes: Set<string>;
  lastUpdated: string;
}

export function useProgress() {
  const [completedNodes, setCompletedNodes] = useState<Set<string>>(new Set());
  const [isLoaded, setIsLoaded] = useState(false);

  // Load progress from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const data: { completedNodes: string[]; lastUpdated: string } = JSON.parse(stored);
        setCompletedNodes(new Set(data.completedNodes));
      }
    } catch (error) {
      console.error('Failed to load progress:', error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save progress to localStorage
  const saveProgress = (nodes: Set<string>) => {
    try {
      const data = {
        completedNodes: Array.from(nodes),
        lastUpdated: new Date().toISOString(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Failed to save progress:', error);
    }
  };

  // Toggle node completion
  const toggleNodeCompletion = (nodeId: string) => {
    setCompletedNodes(prev => {
      const newSet = new Set<string>(prev);
      if (newSet.has(nodeId)) {
        newSet.delete(nodeId);
      } else {
        newSet.add(nodeId);
      }
      saveProgress(newSet);
      return newSet;
    });
  };

  // Check if node is completed
  const isNodeCompleted = (nodeId: string): boolean => {
    return completedNodes.has(nodeId);
  };

  // Get completion statistics
  const getStats = () => {
    const totalNodes = knowledgeGraphData.nodes.length;
    const completedCount = completedNodes.size;
    const completionRate = totalNodes > 0 ? (completedCount / totalNodes) * 100 : 0;

    const completedByLayer = {
      1: 0,
      2: 0,
      3: 0,
      4: 0,
    };

    const totalByLayer = {
      1: 0,
      2: 0,
      3: 0,
      4: 0,
    };

    knowledgeGraphData.nodes.forEach(node => {
      totalByLayer[node.layer]++;
      if (completedNodes.has(node.id)) {
        completedByLayer[node.layer]++;
      }
    });

    const completedByPriority = {
      P0: 0,
      P1: 0,
      P2: 0,
    };

    const totalByPriority = {
      P0: 0,
      P1: 0,
      P2: 0,
    };

    knowledgeGraphData.nodes.forEach(node => {
      totalByPriority[node.priority]++;
      if (completedNodes.has(node.id)) {
        completedByPriority[node.priority]++;
      }
    });

    const totalHours = knowledgeGraphData.nodes.reduce((sum, node) => sum + node.estimatedHours, 0);
    const completedHours = knowledgeGraphData.nodes
      .filter(node => completedNodes.has(node.id))
      .reduce((sum, node) => sum + node.estimatedHours, 0);

    return {
      totalNodes,
      completedCount,
      completionRate,
      completedByLayer,
      totalByLayer,
      completedByPriority,
      totalByPriority,
      totalHours,
      completedHours,
    };
  };

  // Reset all progress
  const resetProgress = () => {
    setCompletedNodes(new Set());
    localStorage.removeItem(STORAGE_KEY);
  };

  // Export progress data
  const exportProgress = () => {
    const stats = getStats();
    const data = {
      exportDate: new Date().toISOString(),
      completedNodes: Array.from(completedNodes),
      statistics: stats,
    };
    return JSON.stringify(data, null, 2);
  };

  // Import progress data
  const importProgress = (jsonString: string) => {
    try {
      const data = JSON.parse(jsonString);
      if (data.completedNodes && Array.isArray(data.completedNodes)) {
        const newSet = new Set<string>(data.completedNodes);
        setCompletedNodes(newSet);
        saveProgress(newSet);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Failed to import progress:', error);
      return false;
    }
  };

  return {
    isLoaded,
    completedNodes,
    toggleNodeCompletion,
    isNodeCompleted,
    getStats,
    resetProgress,
    exportProgress,
    importProgress,
  };
}
