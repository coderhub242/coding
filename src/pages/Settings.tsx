import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { NotificationSettings } from '@/components/notifications/NotificationSettings';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Shield, 
  Trash2, 
  Save,
  AlertTriangle,
  Eye,
  EyeOff
} from 'lucide-react';

const Settings = () => {
  const { user, signOut } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  
  // Profile settings
  const [profile, setProfile] = useState({
    name: '',
    phone: '',
    class_standard: '',
    stream: '',
    target_exam: ''
  });

  // App preferences
  const [preferences, setPreferences] = useState({
    theme: 'system',
    language: 'en',
    autoSync: true,
    offlineMode: false,
    dataUsage: 'standard'
  });

  // Privacy settings
  const [privacy, setPrivacy] = useState({
    profileVisible: false,
    shareProgress: true,
    analyticsEnabled: true
  });

  // Password change
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  useEffect(() => {
    console.log('Settings component mounted, user:', user);
    if (user) {
      console.log('Fetching profile for user ID:', user.id);
      fetchProfile();
    }
  }, [user]);

  const fetchProfile = async () => {
    console.log('fetchProfile called, user:', user?.id);
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user?.id)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setProfile({
          name: data.name || '',
          phone: data.phone || '',
          class_standard: data.class_standard?.toString() || '',
          stream: data.stream || '',
          target_exam: data.target_exam || ''
        });
      } else {
        // Profile doesn't exist yet, show empty form
        console.log('No profile found for user, showing empty form');
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
      toast({
        title: "Error",
        description: "Failed to load profile data",
        variant: "destructive"
      });
    }
  };

  const updateProfile = async () => {
    if (!user?.id) {
      toast({
        title: "Error",
        description: "User not authenticated",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase
        .from('profiles')
        .upsert({
          id: user.id,
          name: profile.name,
          phone: profile.phone,
          class_standard: profile.class_standard ? parseInt(profile.class_standard) : null,
          stream: profile.stream,
          target_exam: profile.target_exam
        }, {
          onConflict: 'id'
        });

      if (error) throw error;

      toast({
        title: "Success",
        description: "Profile updated successfully"
      });
    } catch (error) {
      console.error('Error updating profile:', error);
      toast({
        title: "Error",
        description: "Failed to update profile",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const changePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast({
        title: "Error",
        description: "New passwords don't match",
        variant: "destructive"
      });
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast({
        title: "Error",
        description: "Password must be at least 6 characters",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({
        password: passwordData.newPassword
      });

      if (error) throw error;

      toast({
        title: "Success",
        description: "Password updated successfully"
      });
      
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setShowChangePassword(false);
    } catch (error) {
      console.error('Error changing password:', error);
      toast({
        title: "Error",
        description: "Failed to change password",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const deleteAccount = async () => {
    setLoading(true);
    try {
      // Note: This would typically require admin intervention for complete deletion
      // For now, we'll just sign out and show a message
      toast({
        title: "Account Deletion Request",
        description: "Please contact support to delete your account",
        variant: "destructive"
      });
      await signOut();
    } catch (error) {
      console.error('Error requesting account deletion:', error);
      toast({
        title: "Error",
        description: "Failed to process deletion request",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="container mx-auto p-6 max-w-4xl">
        <div className="text-center">
          <p>Please log in to access settings.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6 max-w-4xl">
      <div className="flex items-center gap-3 mb-6">
        <SettingsIcon className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold">Settings</h1>
      </div>

      {/* Profile Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Profile Information
          </CardTitle>
          <CardDescription>
            Update your personal information and academic details
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={profile.name}
                onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Enter your full name"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                value={profile.phone}
                onChange={(e) => setProfile(prev => ({ ...prev, phone: e.target.value }))}
                placeholder="Enter your phone number"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="class">Class/Standard</Label>
              <Select value={profile.class_standard} onValueChange={(value) => setProfile(prev => ({ ...prev, class_standard: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your class" />
                </SelectTrigger>
                <SelectContent>
                  {[6, 7, 8, 9, 10, 11, 12].map((cls) => (
                    <SelectItem key={cls} value={cls.toString()}>Class {cls}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="stream">Stream</Label>
              <Select value={profile.stream} onValueChange={(value) => setProfile(prev => ({ ...prev, stream: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your stream" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PCM">PCM (Physics, Chemistry, Math)</SelectItem>
                  <SelectItem value="PCB">PCB (Physics, Chemistry, Biology)</SelectItem>
                  <SelectItem value="PCMB">PCMB (Physics, Chemistry, Math, Biology)</SelectItem>
                  <SelectItem value="Foundation">Foundation</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="target">Target Exam</Label>
              <Select value={profile.target_exam} onValueChange={(value) => setProfile(prev => ({ ...prev, target_exam: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your target exam" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="JEE">JEE (Joint Entrance Examination)</SelectItem>
                  <SelectItem value="NEET">NEET (National Eligibility Entrance Test)</SelectItem>
                  <SelectItem value="Both">Both JEE and NEET</SelectItem>
                  <SelectItem value="Foundation">Foundation</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <Button onClick={updateProfile} disabled={loading} className="mt-4">
            <Save className="h-4 w-4 mr-2" />
            Save Profile
          </Button>
        </CardContent>
      </Card>

      {/* Notifications */}
      <NotificationSettings />

      {/* App Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>App Preferences</CardTitle>
          <CardDescription>
            Customize your app experience and performance settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium">Auto Sync</Label>
              <p className="text-sm text-muted-foreground">Automatically sync data when connected</p>
            </div>
            <Switch
              checked={preferences.autoSync}
              onCheckedChange={(checked) => setPreferences(prev => ({ ...prev, autoSync: checked }))}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium">Offline Mode</Label>
              <p className="text-sm text-muted-foreground">Enable offline functionality when available</p>
            </div>
            <Switch
              checked={preferences.offlineMode}
              onCheckedChange={(checked) => setPreferences(prev => ({ ...prev, offlineMode: checked }))}
            />
          </div>
          
          <div className="space-y-2">
            <Label>Data Usage</Label>
            <Select value={preferences.dataUsage} onValueChange={(value) => setPreferences(prev => ({ ...prev, dataUsage: value }))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low - Reduce image quality</SelectItem>
                <SelectItem value="standard">Standard - Balanced quality</SelectItem>
                <SelectItem value="high">High - Best quality</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Privacy & Security */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Privacy & Security
          </CardTitle>
          <CardDescription>
            Manage your privacy settings and account security
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium">Share Progress</Label>
              <p className="text-sm text-muted-foreground">Allow sharing progress in leaderboards</p>
            </div>
            <Switch
              checked={privacy.shareProgress}
              onCheckedChange={(checked) => setPrivacy(prev => ({ ...prev, shareProgress: checked }))}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium">Analytics</Label>
              <p className="text-sm text-muted-foreground">Help improve the app with usage analytics</p>
            </div>
            <Switch
              checked={privacy.analyticsEnabled}
              onCheckedChange={(checked) => setPrivacy(prev => ({ ...prev, analyticsEnabled: checked }))}
            />
          </div>
          
          <Separator />
          
          <div className="space-y-3">
            <Button
              variant="outline"
              onClick={() => setShowChangePassword(!showChangePassword)}
              className="w-full justify-start"
            >
              {showChangePassword ? <EyeOff className="h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />}
              Change Password
            </Button>
            
            {showChangePassword && (
              <div className="space-y-3 p-4 border rounded-lg">
                <div className="space-y-2">
                  <Label htmlFor="current-password">Current Password</Label>
                  <Input
                    id="current-password"
                    type="password"
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData(prev => ({ ...prev, currentPassword: e.target.value }))}
                    placeholder="Enter current password"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="new-password">New Password</Label>
                  <Input
                    id="new-password"
                    type="password"
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData(prev => ({ ...prev, newPassword: e.target.value }))}
                    placeholder="Enter new password"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm New Password</Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    value={passwordData.confirmPassword}
                    onChange={(e) => setPasswordData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                    placeholder="Confirm new password"
                  />
                </div>
                
                <Button onClick={changePassword} disabled={loading} className="w-full">
                  Update Password
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-destructive/50">
        <CardHeader>
          <CardTitle className="text-destructive flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Danger Zone
          </CardTitle>
          <CardDescription>
            Irreversible actions that affect your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!showDeleteConfirm ? (
            <Button
              variant="destructive"
              onClick={() => setShowDeleteConfirm(true)}
              className="w-full"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete Account
            </Button>
          ) : (
            <div className="space-y-3">
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  This action cannot be undone. This will permanently delete your account and remove all your data.
                </AlertDescription>
              </Alert>
              
              <div className="flex gap-2">
                <Button
                  variant="destructive"
                  onClick={deleteAccount}
                  disabled={loading}
                  className="flex-1"
                >
                  Yes, Delete Account
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;