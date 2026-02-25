import { cn } from '../../lib/utils';
import { Button } from '../ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Copy, ExternalLink, CheckCircle, AlertCircle, Image } from 'lucide-react';

export interface SecondaryPanelProps {
  stepExplanation: string;
  promptText: string;
  onCopy?: () => void;
  onBuildInLovable?: () => void;
  onItWorked?: () => void;
  onError?: () => void;
  onAddScreenshot?: () => void;
  className?: string;
}

export function SecondaryPanel({
  stepExplanation,
  promptText,
  onCopy,
  onBuildInLovable,
  onItWorked,
  onError,
  onAddScreenshot,
  className,
}: SecondaryPanelProps) {
  return (
    <aside
      className={cn(
        'w-[30%] bg-white border-l border-foreground/10',
        'p-6',
        className
      )}
    >
      <div className="space-y-6">
        {/* Step Explanation */}
        <div>
          <h3 className="font-serif text-lg text-foreground mb-2">
            Step Explanation
          </h3>
          <p className="text-sm text-foreground/60 leading-relaxed">
            {stepExplanation}
          </p>
        </div>

        {/* Copyable Prompt Box */}
        <Card>
          <CardHeader>
            <CardTitle>Prompt</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-background p-3 rounded-[6px] border border-foreground/10">
              <p className="text-sm text-foreground/80 font-mono whitespace-pre-wrap">
                {promptText}
              </p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              className="mt-3 w-full"
              onClick={onCopy}
            >
              <Copy className="w-4 h-4 mr-2" />
              Copy
            </Button>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            variant="secondary"
            className="w-full justify-start"
            onClick={onBuildInLovable}
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Build in Lovable
          </Button>

          <Button
            variant="primary"
            className="w-full justify-start"
            onClick={onItWorked}
          >
            <CheckCircle className="w-4 h-4 mr-2" />
            It Worked
          </Button>

          <Button
            variant="secondary"
            className="w-full justify-start"
            onClick={onError}
          >
            <AlertCircle className="w-4 h-4 mr-2" />
            Error
          </Button>

          <Button
            variant="ghost"
            className="w-full justify-start"
            onClick={onAddScreenshot}
          >
            <Image className="w-4 h-4 mr-2" />
            Add Screenshot
          </Button>
        </div>
      </div>
    </aside>
  );
}
