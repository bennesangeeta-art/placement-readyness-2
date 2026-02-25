import { useState } from 'react';
import { TopBar } from './components/layout/TopBar';
import { ContextHeader } from './components/layout/ContextHeader';
import { PrimaryWorkspace } from './components/layout/PrimaryWorkspace';
import { SecondaryPanel } from './components/layout/SecondaryPanel';
import { ProofFooter, type ChecklistItem } from './components/layout/ProofFooter';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/Card';
import { Button } from './components/ui/Button';
import { Input } from './components/ui/Input';
import { Badge } from './components/ui/Badge';
import './styles/theme.css';

const initialChecklist: ChecklistItem[] = [
  { id: 'ui-built', label: 'UI Built', completed: false },
  { id: 'logic-working', label: 'Logic Working', completed: false },
  { id: 'test-passed', label: 'Test Passed', completed: false },
  { id: 'deployed', label: 'Deployed', completed: false },
];

const samplePrompt = `Create a premium dashboard component with:
- Clean card-based layout
- Status indicators
- Action buttons
- Consistent spacing`;

function App() {
  const [checklist, setChecklist] = useState<ChecklistItem[]>(initialChecklist);
  const [inputValue, setInputValue] = useState('');

  const handleChecklistToggle = (id: string, completed: boolean) => {
    setChecklist(prev =>
      prev.map(item => (item.id === id ? { ...item, completed } : item))
    );
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(samplePrompt);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Bar */}
      <TopBar
        projectName="KodNest Premium Build System"
        currentStep={2}
        totalSteps={5}
        status="in-progress"
      />

      {/* Context Header */}
      <ContextHeader
        headline="Design System Components"
        subtext="A calm, intentional design system for premium SaaS products. Built with consistency and clarity in mind."
      />

      {/* Main Content Area */}
      <div className="flex flex-1">
        {/* Primary Workspace */}
        <PrimaryWorkspace>
          <div className="space-y-6 max-w-text">
            {/* Component Showcase */}
            <Card>
              <CardHeader>
                <CardTitle>Button Variants</CardTitle>
                <CardDescription>
                  Primary buttons use solid deep red. Secondary buttons are outlined.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4">
                  <Button variant="primary">Primary Button</Button>
                  <Button variant="secondary">Secondary Button</Button>
                  <Button variant="ghost">Ghost Button</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Badge Variants</CardTitle>
                <CardDescription>
                  Status badges with muted, intentional styling.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="not-started">Not Started</Badge>
                  <Badge variant="in-progress">In Progress</Badge>
                  <Badge variant="shipped">Shipped</Badge>
                  <Badge variant="success">Success</Badge>
                  <Badge variant="warning">Warning</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Form Input</CardTitle>
                <CardDescription>
                  Clean borders, no heavy shadows, clear focus state.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Input
                  placeholder="Enter your text here..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Typography</CardTitle>
                <CardDescription>
                  Serif headings with generous spacing, clean sans-serif body text.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <h1 className="font-serif text-4xl">Heading 1</h1>
                <h2 className="font-serif text-3xl">Heading 2</h2>
                <h3 className="font-serif text-2xl">Heading 3</h3>
                <p className="text-body text-foreground/70">
                  Body text uses a clean sans-serif font at 16px with a comfortable
                  line-height of 1.6. Maximum width for text blocks is 720px to
                  ensure optimal readability.
                </p>
              </CardContent>
            </Card>
          </div>
        </PrimaryWorkspace>

        {/* Secondary Panel */}
        <SecondaryPanel
          stepExplanation="This step demonstrates the core UI components of the design system. Each component follows the established patterns for color, spacing, and interaction."
          promptText={samplePrompt}
          onCopy={handleCopy}
          onBuildInLovable={() => console.log('Build in Lovable')}
          onItWorked={() => console.log('It Worked')}
          onError={() => console.log('Error')}
          onAddScreenshot={() => console.log('Add Screenshot')}
        />
      </div>

      {/* Proof Footer */}
      <ProofFooter
        items={checklist}
        onItemToggle={handleChecklistToggle}
      />
    </div>
  );
}

export default App;
