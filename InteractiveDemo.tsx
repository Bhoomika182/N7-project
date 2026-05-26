

import React, { useState } from "react";
import { toast } from "sonner";

// Import all components
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Checkbox } from "../ui/checkbox";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Switch } from "../ui/switch";
import { Slider } from "../ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Calendar } from "../ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./dropdown-menu";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "./context-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Toaster } from "../ui/sonner";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { Separator } from "../ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";

// Mock data
type Task = {
  id: number;
  title: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
};

export default function InteractiveDemo() {
  // State for various interactive components
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "Review pull requests", completed: false, priority: "high" },
    { id: 2, title: "Update documentation", completed: true, priority: "medium" },
    { id: 3, title: "Fix navigation bug", completed: false, priority: "high" },
    { id: 4, title: "Write tests", completed: false, priority: "low" },
  ]);
  const [newTask, setNewTask] = useState("");
  const [selectedPriority, setSelectedPriority] = useState<"low" | "medium" | "high">("medium");
  const [progress, setProgress] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [volume, setVolume] = useState(50);
  const [notifications, setNotifications] = useState(true);
  const [activeTab, setActiveTab] = useState("tasks");

  // Helper functions
  const addTask = () => {
    if (!newTask.trim()) {
      toast.error("Task title cannot be empty!");
      return;
    }
    const task: Task = {
      id: Date.now(),
      title: newTask,
      completed: false,
      priority: selectedPriority,
    };
    setTasks([task, ...tasks]);
    setNewTask("");
    toast.success(`Task "${newTask}" added!`);
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
    toast.success("Task status updated");
  };

  const deleteTask = (id: number) => {
    const task = tasks.find(t => t.id === id);
    setTasks(tasks.filter(task => task.id !== id));
    toast.error(`Deleted "${task?.title}"`);
  };

  const calculateProgress = () => {
    const completed = tasks.filter(t => t.completed).length;
    const total = tasks.length;
    return total === 0 ? 0 : (completed / total) * 100;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "destructive";
      case "medium": return "default";
      case "low": return "secondary";
      default: return "default";
    }
  };

  return (
    <div className="min-h-screen bg-background p-6 md:p-8">
      <Toaster position="top-right" />
      
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Interactive Component Demo</h1>
        <p className="text-muted-foreground mt-2">
          Click, toggle, and interact with every component to see them in action
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:w-auto">
          <TabsTrigger value="tasks">📋 Task Manager</TabsTrigger>
          <TabsTrigger value="forms">📝 Forms & Inputs</TabsTrigger>
          <TabsTrigger value="overlays">💬 Overlays & Menus</TabsTrigger>
          <TabsTrigger value="data">📊 Data Display</TabsTrigger>
        </TabsList>

        {/* TAB 1: TASK MANAGER */}
        <TabsContent value="tasks" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Task Manager</CardTitle>
              <CardDescription>
                Add, complete, and delete tasks - all components work together
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Progress Section */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Overall Progress</span>
                  <span className="font-medium">{Math.round(calculateProgress())}%</span>
                </div>
                <Progress value={calculateProgress()} />
              </div>

              {/* Add Task Form */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Input
                  placeholder="Enter a new task..."
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addTask()}
                  className="flex-1"
                />
                <Select value={selectedPriority} onValueChange={(v: any) => setSelectedPriority(v)}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">🟢 Low</SelectItem>
                    <SelectItem value="medium">🟡 Medium</SelectItem>
                    <SelectItem value="high">🔴 High</SelectItem>
                  </SelectContent>
                </Select>
                <Button onClick={addTask}>Add Task</Button>
              </div>

              {/* Tasks Table */}
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[50px]">Done</TableHead>
                    <TableHead>Task</TableHead>
                    <TableHead className="w-[100px]">Priority</TableHead>
                    <TableHead className="w-[100px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tasks.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center text-muted-foreground">
                        No tasks yet. Add one above!
                      </TableCell>
                    </TableRow>
                  ) : (
                    tasks.map((task) => (
                      <TableRow key={task.id} className={task.completed ? "opacity-60" : ""}>
                        <TableCell>
                          <Checkbox
                            checked={task.completed}
                            onCheckedChange={() => toggleTask(task.id)}
                          />
                        </TableCell>
                        <TableCell className={task.completed ? "line-through" : ""}>
                          {task.title}
                        </TableCell>
                        <TableCell>
                          <Badge variant={getPriorityColor(task.priority)}>
                            {task.priority}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteTask(task.id)}
                          >
                            Delete
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>

              {/* Stats */}
              <div className="flex gap-4 text-sm">
                <Badge variant="outline">Total: {tasks.length}</Badge>
                <Badge variant="outline">Completed: {tasks.filter(t => t.completed).length}</Badge>
                <Badge variant="outline">Remaining: {tasks.filter(t => !t.completed).length}</Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 2: FORMS & INPUTS */}
        <TabsContent value="forms" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column - Basic Inputs */}
            <Card>
              <CardHeader>
                <CardTitle>Basic Inputs</CardTitle>
                <CardDescription>Try typing, toggling, and selecting</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Text Input</label>
                  <Input placeholder="Type something..." />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Textarea</label>
                  <Textarea placeholder="Multi-line text input..." rows={3} />
                </div>

                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium">Notifications</label>
                  <Switch checked={notifications} onCheckedChange={setNotifications} />
                </div>
                <Alert>
                  <AlertTitle>Notifications are {notifications ? "ON" : "OFF"}</AlertTitle>
                  <AlertDescription>
                    {notifications 
                      ? "You will receive email and push notifications" 
                      : "You won't receive any notifications"}
                  </AlertDescription>
                </Alert>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Volume: {volume}%</label>
                  <Slider value={[volume]} onValueChange={(v) => setVolume(v[0])} max={100} />
                </div>

                <RadioGroup defaultValue="option1" className="flex gap-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="option1" id="option1" />
                    <label htmlFor="option1">Option 1</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="option2" id="option2" />
                    <label htmlFor="option2">Option 2</label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Right Column - Advanced Inputs */}
            <Card>
              <CardHeader>
                <CardTitle>Advanced Inputs</CardTitle>
                <CardDescription>Calendar, selects, and more</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Calendar (Date Picker)</label>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    className="rounded-md border"
                  />
                  {selectedDate && (
                    <p className="text-sm text-muted-foreground mt-2">
                      Selected: {selectedDate.toLocaleDateString()}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Dropdown Select</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose an option" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="apple">🍎 Apple</SelectItem>
                      <SelectItem value="banana">🍌 Banana</SelectItem>
                      <SelectItem value="cherry">🍒 Cherry</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" className="w-full">Hover over me</Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>This is a tooltip! 👋</p>
                  </TooltipContent>
                </Tooltip>

                <div className="flex gap-2">
                  <Avatar>
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm font-medium">shadcn/ui</p>
                    <p className="text-xs text-muted-foreground">Beautifully designed components</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* TAB 3: OVERLAYS & MENUS */}
        <TabsContent value="overlays" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Dialogs */}
            <Card>
              <CardHeader>
                <CardTitle>Dialogs & Modals</CardTitle>
                <CardDescription>Click buttons to open overlays</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>Open Dialog</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Confirm Action</DialogTitle>
                      <DialogDescription>
                        This action cannot be undone. Are you sure you want to proceed?
                      </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={() => {
                        setDialogOpen(false);
                        toast.success("Action confirmed!");
                      }}>
                        Confirm
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline">Open Dropdown Menu</Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56">
                    <DropdownMenuItem onClick={() => toast.info("Profile clicked")}>
                      👤 Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => toast.info("Settings clicked")}>
                      ⚙️ Settings
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => toast.info("Help clicked")}>
                      ❓ Help
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      variant="destructive"
                      onClick={() => toast.error("Logout clicked")}
                    >
                      🚪 Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardContent>
            </Card>

            {/* Context Menu */}
            <Card>
              <CardHeader>
                <CardTitle>Context Menu</CardTitle>
                <CardDescription>Right-click anywhere in this box</CardDescription>
              </CardHeader>
              <CardContent>
                <ContextMenu>
                  <ContextMenuTrigger>
                    <div className="bg-muted/50 rounded-lg p-12 text-center border-2 border-dashed">
                      <p className="text-muted-foreground">
                        Right-click here for context menu
                      </p>
                    </div>
                  </ContextMenuTrigger>
                  <ContextMenuContent className="w-64">
                    <ContextMenuItem onClick={() => toast.info("Copy clicked")}>
                      📋 Copy
                    </ContextMenuItem>
                    <ContextMenuItem onClick={() => toast.info("Paste clicked")}>
                      📎 Paste
                    </ContextMenuItem>
                    <ContextMenuItem onClick={() => toast.info("Cut clicked")}>
                      ✂️ Cut
                    </ContextMenuItem>
                    <ContextMenuItem variant="destructive" onClick={() => toast.error("Delete clicked")}>
                      🗑️ Delete
                    </ContextMenuItem>
                  </ContextMenuContent>
                </ContextMenu>
              </CardContent>
            </Card>
          </div>

          {/* Toast Buttons */}
          <Card>
            <CardHeader>
              <CardTitle>Toast Notifications</CardTitle>
              <CardDescription>Click to trigger different toast types</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              <Button onClick={() => toast.success("Success! Operation completed")}>
                Success Toast
              </Button>
              <Button variant="destructive" onClick={() => toast.error("Error! Something went wrong")}>
                Error Toast
              </Button>
              <Button variant="outline" onClick={() => toast.info("Info: New update available")}>
                Info Toast
              </Button>
              <Button 
                variant="secondary" 
                onClick={() => toast.warning("Warning: Session expiring soon")}
              >
                Warning Toast
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => toast("Custom toast with action", {
                  action: { label: "Undo", onClick: () => toast.info("Undone!") }
                })}
              >
                Action Toast
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 4: DATA DISPLAY */}
        <TabsContent value="data" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Card Example</CardTitle>
                <CardDescription>With header, content, and footer</CardDescription>
              </CardHeader>
              <CardContent>
                <p>This is the main content area of a card component.</p>
                <div className="mt-4 flex gap-2">
                  <Badge>Default</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="outline">Outline</Badge>
                </div>
              </CardContent>
              <div className="border-t px-6 py-3 text-sm text-muted-foreground">
                Card footer
              </div>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Statistics</CardTitle>
                <CardDescription>Real-time stats from your tasks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Total Tasks</span>
                    <span className="font-bold">{tasks.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Completed</span>
                    <span className="font-bold text-green-600">
                      {tasks.filter(t => t.completed).length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Completion Rate</span>
                    <span className="font-bold">
                      {Math.round(calculateProgress())}%
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common operations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" onClick={() => {
                  setTasks([]);
                  toast.warning("All tasks cleared!");
                }}>
                  Clear All Tasks
                </Button>
                <Button variant="outline" className="w-full" onClick={() => {
                  setVolume(50);
                  setNotifications(true);
                  toast.info("Settings reset to default");
                }}>
                  Reset Settings
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Alert Examples */}
          <div className="space-y-3">
            <Alert>
              <AlertTitle>Heads up!</AlertTitle>
              <AlertDescription>
                This is an informational alert. You can use these for system messages.
              </AlertDescription>
            </Alert>
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>
                Something went wrong. Please try again later.
              </AlertDescription>
            </Alert>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}