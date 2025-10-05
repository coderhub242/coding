import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Save, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

export default function CreateTest() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'weekly' as 'weekly' | 'scholarship',
    stream: 'jee' as 'jee' | 'neet' | 'foundation',
    duration_minutes: 180,
    total_questions: 0,
    total_marks: 0,
    negative_marking: false,
    negative_marks_per_question: 0.25,
    instructions: '',
    syllabus: '',
    scheduled_at: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.type || !formData.stream) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase
        .from('tests')
        .insert([{
          title: formData.title,
          description: formData.description,
          type: formData.type,
          stream: formData.stream,
          duration_minutes: formData.duration_minutes,
          total_questions: formData.total_questions,
          total_marks: formData.total_marks,
          negative_marking: formData.negative_marking,
          negative_marks_per_question: formData.negative_marks_per_question,
          instructions: formData.instructions,
          syllabus: formData.syllabus,
          scheduled_at: formData.scheduled_at ? new Date(formData.scheduled_at).toISOString() : null,
          status: 'draft'
        }]);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Test created successfully"
      });
      
      navigate('/admin/tests');
    } catch (error) {
      console.error('Error creating test:', error);
      toast({
        title: "Error",
        description: "Failed to create test",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="container mx-auto p-6 max-w-4xl">
        <div className="flex items-center gap-4 mb-6">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/admin/tests')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Tests
          </Button>
          <h1 className="text-3xl font-bold">Create New Test</h1>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Test Configuration</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Test Title *</Label>
                  <Input
                    id="title"
                    placeholder="Enter test title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Enter test description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                  />
                </div>
              </div>

              {/* Test Configuration */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="type">Test Type *</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value: 'weekly' | 'scholarship') => 
                      setFormData({ ...formData, type: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="weekly">Weekly Test</SelectItem>
                      <SelectItem value="scholarship">Scholarship Test</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="stream">Stream *</Label>
                  <Select
                    value={formData.stream}
                    onValueChange={(value: 'jee' | 'neet' | 'foundation') => 
                      setFormData({ ...formData, stream: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="jee">JEE</SelectItem>
                      <SelectItem value="neet">NEET</SelectItem>
                      <SelectItem value="foundation">Foundation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Test Parameters */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="duration_minutes">Duration (minutes)</Label>
                  <Input
                    id="duration_minutes"
                    type="number"
                    min="1"
                    value={formData.duration_minutes}
                    onChange={(e) => setFormData({ ...formData, duration_minutes: parseInt(e.target.value) || 180 })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="total_questions">Total Questions</Label>
                  <Input
                    id="total_questions"
                    type="number"
                    min="0"
                    value={formData.total_questions}
                    onChange={(e) => setFormData({ ...formData, total_questions: parseInt(e.target.value) || 0 })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="total_marks">Total Marks</Label>
                  <Input
                    id="total_marks"
                    type="number"
                    min="0"
                    value={formData.total_marks}
                    onChange={(e) => setFormData({ ...formData, total_marks: parseInt(e.target.value) || 0 })}
                  />
                </div>
              </div>

              {/* Negative Marking */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="negative_marking"
                    checked={formData.negative_marking}
                    onCheckedChange={(checked) => setFormData({ ...formData, negative_marking: checked })}
                  />
                  <Label htmlFor="negative_marking">Enable Negative Marking</Label>
                </div>

                {formData.negative_marking && (
                  <div className="space-y-2 ml-6">
                    <Label htmlFor="negative_marks_per_question">Negative Marks per Question</Label>
                    <Input
                      id="negative_marks_per_question"
                      type="number"
                      step="0.25"
                      min="0"
                      max="5"
                      value={formData.negative_marks_per_question}
                      onChange={(e) => setFormData({ ...formData, negative_marks_per_question: parseFloat(e.target.value) || 0.25 })}
                      className="w-32"
                    />
                  </div>
                )}
              </div>

              {/* Scheduling */}
              <div className="space-y-2">
                <Label htmlFor="scheduled_at">Schedule Test (Optional)</Label>
                <Input
                  id="scheduled_at"
                  type="datetime-local"
                  value={formData.scheduled_at}
                  onChange={(e) => setFormData({ ...formData, scheduled_at: e.target.value })}
                />
              </div>

              {/* Instructions */}
              <div className="space-y-2">
                <Label htmlFor="instructions">Instructions</Label>
                <Textarea
                  id="instructions"
                  placeholder="Enter test instructions for students..."
                  value={formData.instructions}
                  onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                  rows={4}
                />
              </div>

              {/* Syllabus */}
              <div className="space-y-2">
                <Label htmlFor="syllabus">Syllabus</Label>
                <Textarea
                  id="syllabus"
                  placeholder="Enter syllabus covered in this test..."
                  value={formData.syllabus}
                  onChange={(e) => setFormData({ ...formData, syllabus: e.target.value })}
                  rows={3}
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-end">
                <Button type="submit" disabled={loading} className="flex items-center gap-2">
                  <Save className="h-4 w-4" />
                  {loading ? 'Creating...' : 'Create Test'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}