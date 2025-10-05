import { useState } from "react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TouchButton } from "@/components/ui/touch-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Settings, 
  Shield, 
  Bell, 
  Database, 
  Users, 
  FileText,
  Mail,
  Phone,
  Globe,
  Save,
  RefreshCw,
  Download,
  Upload,
  Trash2,
  AlertTriangle
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const AdminSettings = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  // System settings state
  const [systemSettings, setSystemSettings] = useState({
    siteName: "MIITJEE Digital",
    siteDescription: "Premier online platform for JEE, NEET, and Foundation exam preparation",
    adminEmail: "admin@miitjee.com",
    supportEmail: "support@miitjee.com",
    phone: "+91-98765-43210",
    maxStudentsPerBatch: 50,
    maxQuestionsPerTest: 200,
    defaultTestDuration: 180,
    allowRegistrations: true,
    maintenanceMode: false
  });

  // Notification settings
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: true,
    pushNotifications: true,
    resultNotifications: true,
    enrollmentNotifications: true,
    testReminders: true,
    adminAlerts: true
  });

  // Security settings
  const [securitySettings, setSecuritySettings] = useState({
    requireEmailVerification: true,
    maxLoginAttempts: 5,
    sessionTimeout: 30,
    twoFactorAuth: false,
    passwordMinLength: 8,
    requireStrongPassword: true
  });

  const handleSaveSettings = async (category: string) => {
    setLoading(true);
    try {
      // In a real app, you would save to database
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Settings Saved",
        description: `${category} settings have been updated successfully.`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save settings. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDatabaseBackup = async () => {
    setLoading(true);
    try {
      // Simulate database backup
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Backup Created",
        description: "Database backup has been created successfully.",
      });
    } catch (error) {
      toast({
        title: "Backup Failed",
        description: "Failed to create database backup.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSystemReset = async () => {
    if (!confirm("Are you sure you want to reset system settings? This action cannot be undone.")) {
      return;
    }

    setLoading(true);
    try {
      // Reset to default settings
      setSystemSettings({
        siteName: "MIITJEE Digital",
        siteDescription: "Premier online platform for JEE, NEET, and Foundation exam preparation",
        adminEmail: "admin@miitjee.com",
        supportEmail: "support@miitjee.com",
        phone: "+91-98765-43210",
        maxStudentsPerBatch: 50,
        maxQuestionsPerTest: 200,
        defaultTestDuration: 180,
        allowRegistrations: true,
        maintenanceMode: false
      });

      toast({
        title: "Settings Reset",
        description: "System settings have been reset to defaults.",
      });
    } catch (error) {
      toast({
        title: "Reset Failed",
        description: "Failed to reset system settings.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Admin Settings</h1>
          <p className="text-muted-foreground">
            Configure system settings, security, and preferences
          </p>
        </div>

        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="database">Database</TabsTrigger>
            <TabsTrigger value="system">System</TabsTrigger>
          </TabsList>

          {/* General Settings */}
          <TabsContent value="general" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  General Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="siteName">Site Name</Label>
                    <Input
                      id="siteName"
                      value={systemSettings.siteName}
                      onChange={(e) => setSystemSettings({...systemSettings, siteName: e.target.value})}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="adminEmail">Admin Email</Label>
                    <Input
                      id="adminEmail"
                      type="email"
                      value={systemSettings.adminEmail}
                      onChange={(e) => setSystemSettings({...systemSettings, adminEmail: e.target.value})}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="supportEmail">Support Email</Label>
                    <Input
                      id="supportEmail"
                      type="email"
                      value={systemSettings.supportEmail}
                      onChange={(e) => setSystemSettings({...systemSettings, supportEmail: e.target.value})}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="phone">Support Phone</Label>
                    <Input
                      id="phone"
                      value={systemSettings.phone}
                      onChange={(e) => setSystemSettings({...systemSettings, phone: e.target.value})}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="siteDescription">Site Description</Label>
                  <Textarea
                    id="siteDescription"
                    rows={3}
                    value={systemSettings.siteDescription}
                    onChange={(e) => setSystemSettings({...systemSettings, siteDescription: e.target.value})}
                  />
                </div>

                <Separator />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="maxStudents">Max Students per Batch</Label>
                    <Input
                      id="maxStudents"
                      type="number"
                      value={systemSettings.maxStudentsPerBatch}
                      onChange={(e) => setSystemSettings({...systemSettings, maxStudentsPerBatch: parseInt(e.target.value)})}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="maxQuestions">Max Questions per Test</Label>
                    <Input
                      id="maxQuestions"
                      type="number"
                      value={systemSettings.maxQuestionsPerTest}
                      onChange={(e) => setSystemSettings({...systemSettings, maxQuestionsPerTest: parseInt(e.target.value)})}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="defaultDuration">Default Test Duration (minutes)</Label>
                    <Input
                      id="defaultDuration"
                      type="number"
                      value={systemSettings.defaultTestDuration}
                      onChange={(e) => setSystemSettings({...systemSettings, defaultTestDuration: parseInt(e.target.value)})}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="allowRegistrations">Allow New Registrations</Label>
                    <p className="text-sm text-muted-foreground">Enable student registrations</p>
                  </div>
                  <Switch
                    id="allowRegistrations"
                    checked={systemSettings.allowRegistrations}
                    onCheckedChange={(checked) => setSystemSettings({...systemSettings, allowRegistrations: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="maintenanceMode">Maintenance Mode</Label>
                    <p className="text-sm text-muted-foreground">Disable access for maintenance</p>
                  </div>
                  <Switch
                    id="maintenanceMode"
                    checked={systemSettings.maintenanceMode}
                    onCheckedChange={(checked) => setSystemSettings({...systemSettings, maintenanceMode: checked})}
                  />
                </div>

                <TouchButton
                  onClick={() => handleSaveSettings("General")}
                  disabled={loading}
                  className="w-full md:w-auto"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save General Settings
                </TouchButton>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Settings */}
          <TabsContent value="security" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Security Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Email Verification Required</Label>
                        <p className="text-sm text-muted-foreground">Require email verification for new accounts</p>
                      </div>
                      <Switch
                        checked={securitySettings.requireEmailVerification}
                        onCheckedChange={(checked) => setSecuritySettings({...securitySettings, requireEmailVerification: checked})}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Two-Factor Authentication</Label>
                        <p className="text-sm text-muted-foreground">Enable 2FA for admin accounts</p>
                      </div>
                      <Switch
                        checked={securitySettings.twoFactorAuth}
                        onCheckedChange={(checked) => setSecuritySettings({...securitySettings, twoFactorAuth: checked})}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Strong Password Required</Label>
                        <p className="text-sm text-muted-foreground">Enforce strong password policy</p>
                      </div>
                      <Switch
                        checked={securitySettings.requireStrongPassword}
                        onCheckedChange={(checked) => setSecuritySettings({...securitySettings, requireStrongPassword: checked})}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="maxAttempts">Max Login Attempts</Label>
                      <Input
                        id="maxAttempts"
                        type="number"
                        value={securitySettings.maxLoginAttempts}
                        onChange={(e) => setSecuritySettings({...securitySettings, maxLoginAttempts: parseInt(e.target.value)})}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                      <Input
                        id="sessionTimeout"
                        type="number"
                        value={securitySettings.sessionTimeout}
                        onChange={(e) => setSecuritySettings({...securitySettings, sessionTimeout: parseInt(e.target.value)})}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="passwordLength">Minimum Password Length</Label>
                      <Input
                        id="passwordLength"
                        type="number"
                        value={securitySettings.passwordMinLength}
                        onChange={(e) => setSecuritySettings({...securitySettings, passwordMinLength: parseInt(e.target.value)})}
                      />
                    </div>
                  </div>
                </div>

                <TouchButton
                  onClick={() => handleSaveSettings("Security")}
                  disabled={loading}
                  className="w-full md:w-auto"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Security Settings
                </TouchButton>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notification Settings */}
          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notification Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-medium">Communication Channels</h3>
                    
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Email Notifications</Label>
                        <p className="text-sm text-muted-foreground">Send notifications via email</p>
                      </div>
                      <Switch
                        checked={notificationSettings.emailNotifications}
                        onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, emailNotifications: checked})}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>SMS Notifications</Label>
                        <p className="text-sm text-muted-foreground">Send notifications via SMS</p>
                      </div>
                      <Switch
                        checked={notificationSettings.smsNotifications}
                        onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, smsNotifications: checked})}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Push Notifications</Label>
                        <p className="text-sm text-muted-foreground">Send browser push notifications</p>
                      </div>
                      <Switch
                        checked={notificationSettings.pushNotifications}
                        onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, pushNotifications: checked})}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-medium">Notification Types</h3>
                    
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Result Notifications</Label>
                        <p className="text-sm text-muted-foreground">Notify when results are published</p>
                      </div>
                      <Switch
                        checked={notificationSettings.resultNotifications}
                        onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, resultNotifications: checked})}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Enrollment Notifications</Label>
                        <p className="text-sm text-muted-foreground">Notify on new enrollments</p>
                      </div>
                      <Switch
                        checked={notificationSettings.enrollmentNotifications}
                        onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, enrollmentNotifications: checked})}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Test Reminders</Label>
                        <p className="text-sm text-muted-foreground">Send test reminder notifications</p>
                      </div>
                      <Switch
                        checked={notificationSettings.testReminders}
                        onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, testReminders: checked})}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Admin Alerts</Label>
                        <p className="text-sm text-muted-foreground">Critical system alerts for admins</p>
                      </div>
                      <Switch
                        checked={notificationSettings.adminAlerts}
                        onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, adminAlerts: checked})}
                      />
                    </div>
                  </div>
                </div>

                <TouchButton
                  onClick={() => handleSaveSettings("Notification")}
                  disabled={loading}
                  className="w-full md:w-auto"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Notification Settings
                </TouchButton>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Database Settings */}
          <TabsContent value="database" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Database Management
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-medium">Database Operations</h3>
                    
                    <TouchButton
                      onClick={handleDatabaseBackup}
                      disabled={loading}
                      className="w-full justify-start"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Create Database Backup
                    </TouchButton>

                    <TouchButton
                      variant="outline"
                      disabled={loading}
                      className="w-full justify-start"
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Restore from Backup
                    </TouchButton>

                    <TouchButton
                      variant="outline"
                      disabled={loading}
                      className="w-full justify-start"
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Optimize Database
                    </TouchButton>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-medium">Database Statistics</h3>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Total Students:</span>
                        <Badge variant="secondary">1,247</Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Total Tests:</span>
                        <Badge variant="secondary">156</Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Total Questions:</span>
                        <Badge variant="secondary">2,854</Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Database Size:</span>
                        <Badge variant="secondary">245 MB</Badge>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="flex items-center gap-2 text-destructive mb-2">
                    <AlertTriangle className="h-4 w-4" />
                    <span className="font-medium">Danger Zone</span>
                  </div>
                  
                  <TouchButton
                    variant="destructive"
                    onClick={() => {
                      if (confirm("Are you sure you want to clean up old data? This action cannot be undone.")) {
                        // Handle cleanup
                      }
                    }}
                    className="mr-2"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Clean Old Data
                  </TouchButton>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* System Settings */}
          <TabsContent value="system" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  System Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-medium">System Information</h3>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>App Version:</span>
                        <Badge variant="outline">v2.1.0</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Database Version:</span>
                        <Badge variant="outline">PostgreSQL 15.2</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Last Updated:</span>
                        <Badge variant="outline">2 days ago</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Server Status:</span>
                        <Badge className="bg-emerald-500">Online</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-medium">System Actions</h3>
                    
                    <TouchButton
                      variant="outline"
                      className="w-full justify-start"
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Clear Cache
                    </TouchButton>

                    <TouchButton
                      variant="outline"
                      onClick={handleSystemReset}
                      className="w-full justify-start"
                    >
                      <Settings className="h-4 w-4 mr-2" />
                      Reset to Defaults
                    </TouchButton>

                    <TouchButton
                      variant="outline"
                      className="w-full justify-start"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export Settings
                    </TouchButton>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
};

export default AdminSettings;