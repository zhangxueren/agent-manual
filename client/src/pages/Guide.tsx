/**
 * Transformation Guide Page
 * Design: Engineering documentation style with structured sections
 */

import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  threeMonthRoadmap,
  practicalProjects,
  mindsetShifts,
  skillMigrationMap,
  quickStartPath,
} from '@/data/transformationGuide';
import { Calendar, Lightbulb, Rocket, ArrowRight, Clock, Target } from 'lucide-react';

export default function Guide() {
  return (
    <div className="min-h-screen relative">
      <div className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">AI Agent工程师转型指南</h1>
          <p className="text-muted-foreground">
            为后端工程师量身定制的系统化学习路径和实战建议
          </p>
        </div>

        <Tabs defaultValue="roadmap" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto">
            <TabsTrigger value="roadmap">
              <Calendar className="w-4 h-4 mr-2" />
              学习路线
            </TabsTrigger>
            <TabsTrigger value="projects">
              <Rocket className="w-4 h-4 mr-2" />
              实战项目
            </TabsTrigger>
            <TabsTrigger value="mindset">
              <Lightbulb className="w-4 h-4 mr-2" />
              思维转变
            </TabsTrigger>
            <TabsTrigger value="migration">
              <ArrowRight className="w-4 h-4 mr-2" />
              技能迁移
            </TabsTrigger>
            <TabsTrigger value="quickstart">
              <Target className="w-4 h-4 mr-2" />
              快速上手
            </TabsTrigger>
          </TabsList>

          {/* 3-Month Roadmap */}
          <TabsContent value="roadmap" className="space-y-4">
            <Card className="p-6 bg-card/95 backdrop-blur-sm">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <div className="w-1 h-6 rounded bg-primary" />
                3个月转型计划
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                系统化的12周学习计划,从基础到实战,循序渐进掌握AI Agent开发
              </p>

              <div className="space-y-6">
                {[1, 2, 3].map(month => (
                  <div key={month}>
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                      <Badge variant="outline" className="text-sm">
                        第{month}个月
                      </Badge>
                      <span className="text-muted-foreground text-sm">
                        {month === 1 && '基础建设'}
                        {month === 2 && '核心能力'}
                        {month === 3 && '工程实战'}
                      </span>
                    </h3>

                    <div className="grid gap-4 md:grid-cols-2">
                      {threeMonthRoadmap
                        .filter(week => Math.ceil(week.week / 4) === month)
                        .map(week => (
                          <Card key={week.week} className="p-4 bg-muted/50">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <div className="text-sm font-bold mb-1">Week {week.week}</div>
                                <div className="text-lg font-bold">{week.title}</div>
                              </div>
                              <Badge variant="secondary" className="text-xs">
                                <Clock className="w-3 h-3 mr-1" />
                                {week.estimatedHours}h
                              </Badge>
                            </div>

                            <div className="space-y-3">
                              <div>
                                <div className="text-xs font-bold text-muted-foreground mb-1">
                                  学习重点
                                </div>
                                <div className="flex flex-wrap gap-1">
                                  {week.focus.map((item, i) => (
                                    <Badge key={i} variant="outline" className="text-xs">
                                      {item}
                                    </Badge>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <div className="text-xs font-bold text-muted-foreground mb-1">
                                  交付成果
                                </div>
                                <ul className="text-xs space-y-1">
                                  {week.deliverables.map((item, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                      <span className="text-primary mt-0.5">▸</span>
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </Card>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Practical Projects */}
          <TabsContent value="projects" className="space-y-4">
            <Card className="p-6 bg-card/95 backdrop-blur-sm">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <div className="w-1 h-6 rounded bg-accent" />
                实战项目建议
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                从简单到复杂,通过实战项目巩固所学知识并积累作品集
              </p>

              <div className="space-y-4">
                {practicalProjects.map(project => (
                  <Card key={project.id} className="p-5 bg-muted/50">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-bold">{project.title}</h3>
                          <Badge
                            variant={
                              project.level === '入门'
                                ? 'default'
                                : project.level === '进阶'
                                ? 'secondary'
                                : 'outline'
                            }
                          >
                            {project.level}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{project.description}</p>
                      </div>
                      <Badge variant="outline" className="shrink-0">
                        {project.estimatedDays}天
                      </Badge>
                    </div>

                    <Separator className="my-3" />

                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <div className="text-xs font-bold text-muted-foreground mb-2">
                          技术栈
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {project.techStack.map((tech, i) => (
                            <Badge key={i} variant="secondary" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="text-xs font-bold text-muted-foreground mb-2">
                          学习目标
                        </div>
                        <ul className="text-xs space-y-1">
                          {project.learningGoals.map((goal, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-primary mt-0.5">✓</span>
                              <span>{goal}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Mindset Shifts */}
          <TabsContent value="mindset" className="space-y-4">
            <Card className="p-6 bg-card/95 backdrop-blur-sm">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <div className="w-1 h-6 rounded bg-[oklch(0.60_0.15_200)]" />
                思维转变关键点
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                从后端开发到AI Agent开发,需要突破的思维模式和认知边界
              </p>

              <div className="space-y-4">
                {mindsetShifts.map(shift => (
                  <Card key={shift.id} className="p-5 bg-muted/50">
                    <div className="grid md:grid-cols-[1fr_auto_1fr] gap-4 items-center mb-4">
                      <div className="text-center">
                        <div className="text-xs font-bold text-muted-foreground mb-1">
                          后端思维
                        </div>
                        <div className="text-sm font-bold text-destructive">{shift.from}</div>
                      </div>
                      <ArrowRight className="w-6 h-6 text-primary mx-auto" />
                      <div className="text-center">
                        <div className="text-xs font-bold text-muted-foreground mb-1">
                          Agent思维
                        </div>
                        <div className="text-sm font-bold text-primary">{shift.to}</div>
                      </div>
                    </div>

                    <Separator className="my-3" />

                    <div className="space-y-3">
                      <div>
                        <div className="text-xs font-bold text-muted-foreground mb-1">
                          核心差异
                        </div>
                        <p className="text-sm leading-relaxed">{shift.explanation}</p>
                      </div>

                      <div>
                        <div className="text-xs font-bold text-muted-foreground mb-1">
                          对比示例
                        </div>
                        <pre className="text-xs bg-background/50 p-3 rounded border border-border overflow-x-auto">
                          {shift.example}
                        </pre>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Skill Migration */}
          <TabsContent value="migration" className="space-y-4">
            <Card className="p-6 bg-card/95 backdrop-blur-sm">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <div className="w-1 h-6 rounded bg-[oklch(0.55_0.12_280)]" />
                后端技能迁移地图
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                充分利用你的后端经验,快速掌握对应的AI Agent技能
              </p>

              <div className="space-y-4">
                {skillMigrationMap.map((mapping, index) => (
                  <Card key={index} className="p-5 bg-muted/50">
                    <div className="grid md:grid-cols-[1fr_auto_1fr] gap-4 items-center mb-3">
                      <div>
                        <div className="text-xs font-bold text-muted-foreground mb-1">
                          后端技能
                        </div>
                        <div className="text-sm font-bold">{mapping.backendSkill}</div>
                      </div>
                      <div className="flex items-center justify-center">
                        <div className="w-8 h-0.5 bg-border" />
                        <ArrowRight className="w-4 h-4 text-primary mx-1" />
                        <div className="w-8 h-0.5 bg-border" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-muted-foreground mb-1">
                          Agent技能
                        </div>
                        <div className="text-sm font-bold text-primary">
                          {mapping.agentSkill}
                        </div>
                      </div>
                    </div>

                    <Separator className="my-3" />

                    <div className="space-y-2">
                      <div>
                        <div className="text-xs font-bold text-muted-foreground mb-1">
                          迁移路径
                        </div>
                        <p className="text-sm">{mapping.connection}</p>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-muted-foreground mb-1">
                          实践建议
                        </div>
                        <p className="text-sm text-primary/90">{mapping.tips}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Quick Start */}
          <TabsContent value="quickstart" className="space-y-4">
            <Card className="p-6 bg-card/95 backdrop-blur-sm">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <div className="w-1 h-6 rounded bg-primary" />
                {quickStartPath.title}
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                {quickStartPath.description}
              </p>

              <div className="space-y-4">
                {quickStartPath.steps.map((step, index) => (
                  <Card key={index} className="p-5 bg-muted/50 relative">
                    <div className="absolute -left-3 top-5 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                      {index + 1}
                    </div>

                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <Badge variant="outline" className="mb-2">
                          Day {step.day}
                        </Badge>
                        <h3 className="text-lg font-bold">{step.title}</h3>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <div className="text-xs font-bold text-muted-foreground mb-2">
                          学习任务
                        </div>
                        <ul className="text-sm space-y-1.5">
                          {step.tasks.map((task, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-primary mt-0.5">□</span>
                              <span>{task}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-2 border-t border-border">
                        <div className="text-xs font-bold text-muted-foreground mb-1">
                          里程碑检查点
                        </div>
                        <div className="text-sm font-medium text-primary">
                          ✓ {step.checkpoint}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
