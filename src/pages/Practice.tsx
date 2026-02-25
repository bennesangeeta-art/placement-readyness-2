import { CheckCircle, Circle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export function Practice() {
  const problems = [
    { id: 1, title: 'Two Sum', difficulty: 'Easy', category: 'Arrays', completed: true },
    { id: 2, title: 'Valid Parentheses', difficulty: 'Easy', category: 'Stack', completed: true },
    { id: 3, title: 'Merge Two Sorted Lists', difficulty: 'Easy', category: 'Linked List', completed: false },
    { id: 4, title: 'Best Time to Buy Stock', difficulty: 'Easy', category: 'Arrays', completed: false },
    { id: 5, title: 'Binary Tree Inorder', difficulty: 'Medium', category: 'Tree', completed: false },
    { id: 6, title: 'Validate BST', difficulty: 'Medium', category: 'Tree', completed: false },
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
        <h2 className="text-3xl font-bold text-foreground mb-2">Practice Problems</h2>
        <p className="text-foreground/60">Sharpen your coding skills with curated problems.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Problem List */}
        <div className="lg:col-span-2 space-y-4">
          {problems.map((problem) => (
            <Card key={problem.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {problem.completed ? (
                    <CheckCircle className="w-6 h-6 text-green-500" />
                  ) : (
                    <Circle className="w-6 h-6 text-foreground/30" />
                  )}
                  <div>
                    <h3 className="font-semibold text-foreground">{problem.title}</h3>
                    <p className="text-sm text-foreground/60">{problem.category}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(problem.difficulty)}`}>
                    {problem.difficulty}
                  </span>
                  <Button variant="primary" size="sm">
                    Solve
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Progress Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Your Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-foreground/60">Easy</span>
                    <span className="text-sm font-medium">15/50</span>
                  </div>
                  <div className="w-full bg-foreground/10 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '30%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-foreground/60">Medium</span>
                    <span className="text-sm font-medium">8/40</span>
                  </div>
                  <div className="w-full bg-foreground/10 rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '20%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-foreground/60">Hard</span>
                    <span className="text-sm font-medium">2/20</span>
                  </div>
                  <div className="w-full bg-foreground/10 rounded-full h-2">
                    <div className="bg-red-500 h-2 rounded-full" style={{ width: '10%' }}></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {['Arrays', 'Stack', 'Linked List', 'Tree', 'Graph', 'DP'].map((cat) => (
                  <span
                    key={cat}
                    className="px-3 py-1 bg-primary-50 text-primary rounded-full text-sm cursor-pointer hover:bg-primary-100 transition-colors"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
