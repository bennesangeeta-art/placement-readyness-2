import { BookOpen, Video, FileText, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export function Resources() {
  const resources = [
    {
      id: 1,
      title: 'Data Structures Guide',
      description: 'Comprehensive guide to essential data structures',
      type: 'Article',
      icon: FileText,
    },
    {
      id: 2,
      title: 'System Design Interview',
      description: 'Video course on system design fundamentals',
      type: 'Video',
      icon: Video,
    },
    {
      id: 3,
      title: 'React Patterns',
      description: 'Common React design patterns and best practices',
      type: 'Article',
      icon: FileText,
    },
    {
      id: 4,
      title: 'Algorithm Complexity',
      description: 'Understanding Big O notation and complexity analysis',
      type: 'Article',
      icon: BookOpen,
    },
    {
      id: 5,
      title: 'Behavioral Interview Prep',
      description: 'How to answer STAR format questions effectively',
      type: 'Video',
      icon: Video,
    },
    {
      id: 6,
      title: 'CSS Mastery',
      description: 'Advanced CSS techniques for modern web development',
      type: 'Article',
      icon: FileText,
    },
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Article':
        return 'text-blue-600 bg-blue-50';
      case 'Video':
        return 'text-purple-600 bg-purple-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Resources</h2>
        <p className="text-foreground/60">Curated learning materials to help you prepare.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resources.map((resource) => (
          <Card key={resource.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <resource.icon className="w-6 h-6 text-primary" />
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(resource.type)}`}>
                  {resource.type}
                </span>
              </div>
              <CardTitle className="mt-4">{resource.title}</CardTitle>
              <CardDescription>{resource.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="secondary" className="w-full">
                <ExternalLink className="w-4 h-4 mr-2" />
                View Resource
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
