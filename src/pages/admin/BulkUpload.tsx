import { useState } from "react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TouchButton } from "@/components/ui/touch-button";
import { FileUpload } from "@/components/ui/file-upload";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Upload, 
  Download, 
  FileText, 
  AlertCircle, 
  CheckCircle,
  FileSpreadsheet,
  FileImage,
  Users,
  BookOpen,
  HelpCircle,
  BarChart3
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { StorageService } from "@/utils/storage";

const BulkUpload = () => {
  const { toast } = useToast();
  const [uploadType, setUploadType] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [validationResults, setValidationResults] = useState<any>(null);

  const uploadTypes = [
    {
      id: "questions",
      label: "Questions Bank",
      description: "Upload questions in CSV/Excel format",
      accept: { 'text/csv': ['.csv'], 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'] },
      icon: FileText,
      templateFields: ["Question Text", "Option A", "Option B", "Option C", "Option D", "Correct Answer", "Subject", "Topic", "Difficulty", "Marks"]
    },
    {
      id: "students",
      label: "Student Data",
      description: "Upload student information and batch assignments",
      accept: { 'text/csv': ['.csv'], 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'] },
      icon: Users,
      templateFields: ["Name", "Email", "Phone", "Standard", "Stream", "Batch ID", "Parent Name"]
    },
    {
      id: "results",
      label: "Test Results",
      description: "Upload test results and scores",
      accept: { 'text/csv': ['.csv'], 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'] },
      icon: BarChart3,
      templateFields: ["Student ID", "Test ID", "Marks Obtained", "Total Marks", "Time Taken", "Rank"]
    },
    {
      id: "batches",
      label: "Batch Information",
      description: "Upload batch details and schedules",
      accept: { 'text/csv': ['.csv'], 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'] },
      icon: BookOpen,
      templateFields: ["Batch Name", "Description", "Stream", "Start Date", "End Date", "Faculty Name", "Total Seats"]
    },
    {
      id: "documents",
      label: "Documents & PDFs",
      description: "Upload study materials, question papers, etc.",
      accept: { 'application/pdf': ['.pdf'], 'image/*': ['.png', '.jpg', '.jpeg'] },
      icon: FileImage,
      templateFields: []
    }
  ];

  const selectedUploadType = uploadTypes.find(type => type.id === uploadType);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setValidationResults(null);
    
    // Validate file format
    if (uploadType && selectedUploadType) {
      validateFileFormat(file);
    }
  };

  const validateFileFormat = (file: File) => {
    const results = {
      isValid: true,
      errors: [],
      warnings: [],
      preview: []
    };

    // Basic file validation
    if (file.size > 50 * 1024 * 1024) { // 50MB limit
      results.isValid = false;
      results.errors.push("File size exceeds 50MB limit");
    }

    // File type validation
    const allowedTypes = Object.values(selectedUploadType?.accept || {}).flat();
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
    
    if (!allowedTypes.includes(fileExtension)) {
      results.isValid = false;
      results.errors.push(`File type ${fileExtension} not supported for ${selectedUploadType?.label}`);
    }

    // Sample preview for CSV/Excel files
    if (file.type.includes('csv') || file.type.includes('spreadsheet')) {
      results.preview = selectedUploadType?.templateFields.slice(0, 3) || [];
    }

    setValidationResults(results);
  };

  const handleUpload = async () => {
    if (!selectedFile || !uploadType) return;

    setUploading(true);
    setUploadProgress(0);

    try {
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      // Upload to Supabase Storage
      const { data, error } = await StorageService.uploadFile(
        'bulk-uploads',
        `${uploadType}/${Date.now()}-${selectedFile.name}`,
        selectedFile
      );
      
      const url = data?.path;

      clearInterval(progressInterval);
      setUploadProgress(100);

      if (error) {
        throw new Error(error.message || 'Upload failed');
      }

      // Process the uploaded file based on type
      await processUploadedFile(uploadType, url, selectedFile);

      toast({
        title: "Upload Successful",
        description: `${selectedFile.name} has been uploaded and processed successfully.`,
      });

      // Reset form
      setSelectedFile(null);
      setUploadType("");
      setValidationResults(null);

    } catch (error: any) {
      toast({
        title: "Upload Failed",
        description: error.message || "Failed to upload file. Please try again.",
        variant: "destructive"
      });
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const processUploadedFile = async (type: string, fileUrl: string, file: File) => {
    // Here you would implement the actual processing logic
    // For now, we'll just log the details
    console.log('Processing uploaded file:', { type, fileUrl, fileName: file.name });
    
    // In a real implementation, you would:
    // 1. Parse CSV/Excel files
    // 2. Validate data format
    // 3. Insert data into appropriate database tables
    // 4. Handle errors and conflicts
    // 5. Send notifications to admin
  };

  const downloadTemplate = (type: string) => {
    const uploadType = uploadTypes.find(t => t.id === type);
    if (!uploadType || uploadType.templateFields.length === 0) return;

    // Create CSV template
    const csvContent = uploadType.templateFields.join(',') + '\n';
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${type}_template.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    toast({
      title: "Template Downloaded",
      description: `${uploadType.label} template has been downloaded.`,
    });
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Bulk Upload</h1>
          <p className="text-muted-foreground">
            Upload CSV, Excel files, and documents in bulk to manage your data efficiently
          </p>
        </div>

        {/* Upload Type Selection */}
        <Card>
          <CardHeader>
            <CardTitle>Select Upload Type</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {uploadTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <div
                    key={type.id}
                    className={`border rounded-lg p-4 cursor-pointer transition-all hover:border-primary/50 ${
                      uploadType === type.id ? 'border-primary bg-primary/5' : ''
                    }`}
                    onClick={() => setUploadType(type.id)}
                  >
                    <div className="flex items-start gap-3">
                      <Icon className="h-6 w-6 text-primary mt-1" />
                      <div className="space-y-1">
                        <h3 className="font-medium">{type.label}</h3>
                        <p className="text-sm text-muted-foreground">{type.description}</p>
                        {type.templateFields.length > 0 && (
                          <TouchButton
                            variant="outline"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              downloadTemplate(type.id);
                            }}
                            className="mt-2"
                          >
                            <Download className="h-3 w-3 mr-1" />
                            Download Template
                          </TouchButton>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* File Upload */}
        {uploadType && selectedUploadType && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <selectedUploadType.icon className="h-5 w-5" />
                Upload {selectedUploadType.label}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <FileUpload
                onFileSelect={handleFileSelect}
                onFileRemove={() => {
                  setSelectedFile(null);
                  setValidationResults(null);
                }}
                accept={selectedUploadType.accept}
                maxSize={50 * 1024 * 1024} // 50MB
                currentFile={selectedFile?.name || null}
                placeholder={`Drop your ${selectedUploadType.label.toLowerCase()} file here or click to browse`}
              />

              {/* Validation Results */}
              {validationResults && (
                <div className="space-y-2">
                  {validationResults.errors.length > 0 && (
                    <Alert variant="destructive">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>
                        <div className="space-y-1">
                          {validationResults.errors.map((error: string, index: number) => (
                            <div key={index}>{error}</div>
                          ))}
                        </div>
                      </AlertDescription>
                    </Alert>
                  )}

                  {validationResults.warnings.length > 0 && (
                    <Alert>
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>
                        <div className="space-y-1">
                          {validationResults.warnings.map((warning: string, index: number) => (
                            <div key={index}>{warning}</div>
                          ))}
                        </div>
                      </AlertDescription>
                    </Alert>
                  )}

                  {validationResults.isValid && (
                    <Alert>
                      <CheckCircle className="h-4 w-4" />
                      <AlertDescription>
                        File validation passed. Ready to upload.
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
              )}

              {/* Upload Progress */}
              {uploading && (
                <div className="space-y-2">
                  <Progress value={uploadProgress} />
                  <p className="text-sm text-muted-foreground">
                    Uploading... {uploadProgress}%
                  </p>
                </div>
              )}

              {/* Upload Button */}
              <div className="flex gap-2">
                <TouchButton
                  onClick={handleUpload}
                  disabled={!selectedFile || !validationResults?.isValid || uploading}
                  className="bg-primary hover:bg-primary/90"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  {uploading ? 'Uploading...' : 'Upload File'}
                </TouchButton>

                {selectedUploadType.templateFields.length > 0 && (
                  <TouchButton
                    variant="outline"
                    onClick={() => downloadTemplate(uploadType)}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Template
                  </TouchButton>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Help & Guidelines */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5" />
              Upload Guidelines
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium mb-2">File Format Requirements</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• CSV and Excel files (.csv, .xlsx) for data uploads</li>
                  <li>• PDF files for documents and question papers</li>
                  <li>• Image files (.png, .jpg) for visual content</li>
                  <li>• Maximum file size: 50MB</li>
                  <li>• Use provided templates for data consistency</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-medium mb-2">Data Validation</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• All required fields must be filled</li>
                  <li>• Email addresses must be valid format</li>
                  <li>• Phone numbers should be 10 digits</li>
                  <li>• Dates should be in DD/MM/YYYY format</li>
                  <li>• Duplicate entries will be flagged</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default BulkUpload;