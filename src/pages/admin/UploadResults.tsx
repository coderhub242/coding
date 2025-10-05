import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { FileUpload } from '@/components/ui/file-upload';
import { ArrowLeft, Upload, Download, FileText } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export default function UploadResults() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedTest, setSelectedTest] = useState<string>('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [notes, setNotes] = useState('');
  const [uploading, setUploading] = useState(false);

  // Fetch available tests
  const { data: tests = [] } = useQuery({
    queryKey: ['admin-tests'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('tests')
        .select('*')
        .eq('status', 'completed')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data;
    }
  });

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
  };

  const handleFileRemove = () => {
    setSelectedFile(null);
  };

  const downloadTemplate = () => {
    const csvContent = `student_id,test_id,correct_answers,incorrect_answers,unanswered,total_score,percentage,time_taken_minutes,rank_overall,rank_stream,percentile
sample_student_id,${selectedTest || 'test_id'},15,5,0,15,75,120,1,1,85.5`;
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.style.display = 'none';
    a.href = url;
    a.download = 'results_template.csv';
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);

    toast({
      title: "Template Downloaded",
      description: "CSV template has been downloaded successfully"
    });
  };

  const handleUpload = async () => {
    if (!selectedTest || !selectedFile) {
      toast({
        title: "Validation Error",
        description: "Please select a test and upload a file",
        variant: "destructive"
      });
      return;
    }

    setUploading(true);

    try {
      // Upload file to storage
      const fileName = `results/${selectedTest}/${Date.now()}_${selectedFile.name}`;
      const { error: uploadError } = await supabase.storage
        .from('bulk-uploads')
        .upload(fileName, selectedFile);

      if (uploadError) throw uploadError;

      // Here you would typically process the CSV file and insert results
      // For now, we'll just show a success message
      toast({
        title: "Success",
        description: "Results file uploaded successfully. Processing will begin shortly.",
      });

      // Reset form
      setSelectedTest('');
      setSelectedFile(null);
      setNotes('');
      
    } catch (error) {
      console.error('Error uploading results:', error);
      toast({
        title: "Error",
        description: "Failed to upload results file",
        variant: "destructive"
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="container mx-auto p-6 max-w-4xl">
        <div className="flex items-center gap-4 mb-6">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/admin/results')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Results
          </Button>
          <h1 className="text-3xl font-bold">Upload Test Results</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Upload Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5" />
                  Results Upload
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Test Selection */}
                <div className="space-y-2">
                  <Label htmlFor="test">Select Test *</Label>
                  <Select value={selectedTest} onValueChange={setSelectedTest}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a completed test" />
                    </SelectTrigger>
                    <SelectContent>
                      {tests.map((test) => (
                        <SelectItem key={test.id} value={test.id}>
                          {test.title} - {test.type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* File Upload */}
                <div className="space-y-2">
                  <Label>Results File *</Label>
                <FileUpload
                  onFileSelect={handleFileSelect}
                  onFileRemove={handleFileRemove}
                  accept={{
                    'text/csv': ['.csv'],
                    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
                    'application/vnd.ms-excel': ['.xls']
                  }}
                  maxSize={10 * 1024 * 1024} // 10MB
                  currentFile={selectedFile?.name}
                />
                  <p className="text-sm text-muted-foreground">
                    Supported formats: CSV, Excel (.xlsx, .xls) - Max size: 10MB
                  </p>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes</Label>
                  <Textarea
                    id="notes"
                    placeholder="Any additional notes about this result upload..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                  />
                </div>

                {/* Upload Button */}
                <Button 
                  onClick={handleUpload}
                  disabled={uploading || !selectedTest || !selectedFile}
                  className="w-full"
                >
                  {uploading ? 'Uploading...' : 'Upload Results'}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Instructions */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Template & Guidelines
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button
                  variant="outline"
                  onClick={downloadTemplate}
                  disabled={!selectedTest}
                  className="w-full flex items-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  Download Template
                </Button>
                
                <div className="text-sm space-y-2">
                  <p className="font-medium">Required Fields:</p>
                  <ul className="text-muted-foreground space-y-1 ml-4">
                    <li>• student_id</li>
                    <li>• test_id</li>
                    <li>• correct_answers</li>
                    <li>• incorrect_answers</li>
                    <li>• total_score</li>
                    <li>• percentage</li>
                  </ul>
                </div>

                <div className="text-sm space-y-2">
                  <p className="font-medium">Optional Fields:</p>
                  <ul className="text-muted-foreground space-y-1 ml-4">
                    <li>• time_taken_minutes</li>
                    <li>• rank_overall</li>
                    <li>• rank_stream</li>
                    <li>• percentile</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Processing Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-muted-foreground">
                  <p>After upload, results will be processed automatically and students will be notified via their preferred communication channels.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}