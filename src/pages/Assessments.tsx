import { ClipboardCheck, Clock, Play } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export function Assessments() {
  const assessments = [
    {
      id: 1,
      title: 'Frontend Fundamentals',
      description: 'HTML, CSS, JavaScript basics',
      duration: '30 min',
      questions: 20,
      difficulty: 'Easy',
    },
    {
      id: 2,
      title: 'React Mastery',
      description: 'Components, Hooks, State Management',
      duration: '45 min',
      questions: 25,
      difficulty: 'Medium',
    },
    {
      id: 3,
      title: 'Data Structures',
      description: 'Arrays, Trees, Graphs, Algorithms',
      duration: '60 min',
      questions: 30,
      difficulty: 'Hard',
    },
    {
      id: 4,
      title: 'System Design Basics',
      description: 'Scalability, Architecture, Databases',
      duration: '45 min',
      questions: 15,
      difficulty: 'Medium',
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'text-green-600 bg-green-50';
      case 'Medium':
        return 'text-yellow-600 bg-yellow-50';
      case 'Hard':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Assessments</h2>
        <p className="text-foreground/60">Test your knowledge with timed assessments.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {assessments.map((assessment) => (
          <Card key={assessment.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{assessment.title}</CardTitle>
                  <CardDescription className="mt-2">{assessment.description}</CardDescription>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(assessment.difficulty)}`}>
                  {assessment.difficulty}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-6 mb-4">
                <div className="flex items-center gap-2 text-foreground/60">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">{assessment.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-foreground/60">
                  <ClipboardCheck className="w-4 h-4" />
                  <span className="text-sm">{assessment.questions} questions</span>
                </div>
              </div>
              <Button variant="primary" className="w-full">
                <Play className="w-4 h-4 mr-2" />
                Start Assessment
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
