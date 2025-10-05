import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Users, Shield, Eye, EyeOff } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';

const adminSignUpSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  institution: z.string().trim().min(2, "Institution name is required"),
  experience: z.string().min(1, "Experience is required"),
  subjects: z.string().trim().min(2, "Subject expertise is required"),
  bio: z.string().trim().max(500, "Bio must be less than 500 characters").optional(),
});

const adminSignInSchema = z.object({
  email: z.string().trim().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export default function AdminAuth() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, signIn, signUp, signInWithGoogle, loading: authLoading } = useAuth();
  const { toast } = useToast();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Form data
  const [signInData, setSignInData] = useState({
    email: '',
    password: ''
  });

  const [signUpData, setSignUpData] = useState({
    name: '',
    email: '',
    password: '',
    institution: '',
    experience: '',
    subjects: '',
    bio: ''
  });

  const from = location.state?.from?.pathname || '/admin';

  // If user is already authenticated, check their role and redirect
  if (user && !authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-primary-glow/5 p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-1 text-center">
            <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <CardTitle className="text-2xl">Already Signed In</CardTitle>
            <CardDescription>
              You are currently signed in. Please check your role or contact an administrator.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={() => navigate('/admin')} className="w-full">
              Go to Admin Dashboard
            </Button>
            <Button onClick={() => navigate('/')} variant="outline" className="w-full">
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleSignIn = async () => {
    try {
      setError('');
      setLoading(true);

      const validation = adminSignInSchema.safeParse(signInData);
      if (!validation.success) {
        setError(validation.error.errors[0].message);
        return;
      }

      const { error } = await signIn(signInData.email, signInData.password);

      if (error) {
        setError(error.message);
        return;
      }

      toast({
        title: "Success",
        description: "Signed in successfully!",
      });

      navigate(from, { replace: true });
    } catch (err: any) {
      setError(err.message || 'An error occurred during sign in');
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async () => {
    try {
      setError('');
      setLoading(true);

      const validation = adminSignUpSchema.safeParse(signUpData);
      if (!validation.success) {
        setError(validation.error.errors[0].message);
        return;
      }

      const metadata = {
        name: signUpData.name,
        target_exam: 'admin',
        institution: signUpData.institution,
        experience: signUpData.experience,
        subjects: signUpData.subjects,
        bio: signUpData.bio,
        user_type: 'admin'
      };

      const { error } = await signUp(signUpData.email, signUpData.password, metadata);

      if (error) {
        setError(error.message);
        return;
      }

      toast({
        title: "Success",
        description: "Admin account created successfully! Please check your email to verify your account.",
      });

      // Reset form
      setSignUpData({
        name: '',
        email: '',
        password: '',
        institution: '',
        experience: '',
        subjects: '',
        bio: ''
      });
    } catch (err: any) {
      setError(err.message || 'An error occurred during registration');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setError('');
      setLoading(true);

      const { error } = await signInWithGoogle();

      if (error) {
        setError(error.message);
        return;
      }

      toast({
        title: "Success",
        description: "Signed in with Google successfully!",
      });
    } catch (err: any) {
      setError(err.message || 'An error occurred during Google sign in');
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-primary-glow/5">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-primary-glow/5 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="space-y-1 text-center">
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <CardTitle className="text-3xl font-bold">Admin Portal</CardTitle>
          <CardDescription className="text-lg">
            Sign in to access the teaching dashboard and management tools
          </CardDescription>
          <div className="flex items-center justify-center gap-4 pt-2">
            <Badge variant="outline" className="flex items-center gap-1">
              <BookOpen className="w-3 h-3" />
              Course Management
            </Badge>
            <Badge variant="outline" className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              Student Analytics
            </Badge>
          </div>
        </CardHeader>

        <CardContent>
          <Tabs defaultValue="signin" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="signin">Sign In</TabsTrigger>
              <TabsTrigger value="signup">Register as Teacher</TabsTrigger>
            </TabsList>

            {error && (
              <Alert variant="destructive" className="mt-4">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <TabsContent value="signin" className="space-y-4 mt-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="signin-email">Email Address</Label>
                  <Input
                    id="signin-email"
                    type="email"
                    placeholder="teacher@school.edu"
                    value={signInData.email}
                    onChange={(e) => setSignInData({ ...signInData, email: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signin-password">Password</Label>
                  <div className="relative">
                    <Input
                      id="signin-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={signInData.password}
                      onChange={(e) => setSignInData({ ...signInData, password: e.target.value })}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <Button onClick={handleSignIn} disabled={loading} className="w-full">
                  {loading ? "Signing In..." : "Sign In to Admin Portal"}
                </Button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
                  </div>
                </div>

                <Button variant="outline" onClick={handleGoogleSignIn} disabled={loading} className="w-full">
                  Continue with Google
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="signup" className="space-y-4 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="signup-name">Full Name *</Label>
                  <Input
                    id="signup-name"
                    placeholder="Dr. Jane Smith"
                    value={signUpData.name}
                    onChange={(e) => setSignUpData({ ...signUpData, name: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-email">Email Address *</Label>
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="jane.smith@university.edu"
                    value={signUpData.email}
                    onChange={(e) => setSignUpData({ ...signUpData, email: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-password">Password *</Label>
                  <div className="relative">
                    <Input
                      id="signup-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={signUpData.password}
                      onChange={(e) => setSignUpData({ ...signUpData, password: e.target.value })}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-institution">Institution/School *</Label>
                  <Input
                    id="signup-institution"
                    placeholder="ABC University"
                    value={signUpData.institution}
                    onChange={(e) => setSignUpData({ ...signUpData, institution: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-experience">Teaching Experience *</Label>
                  <Select value={signUpData.experience} onValueChange={(value) => setSignUpData({ ...signUpData, experience: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select experience" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-2">0-2 years</SelectItem>
                      <SelectItem value="3-5">3-5 years</SelectItem>
                      <SelectItem value="6-10">6-10 years</SelectItem>
                      <SelectItem value="11-15">11-15 years</SelectItem>
                      <SelectItem value="15+">15+ years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="signup-subjects">Subject Expertise *</Label>
                  <Input
                    id="signup-subjects"
                    placeholder="Physics, Mathematics, Chemistry"
                    value={signUpData.subjects}
                    onChange={(e) => setSignUpData({ ...signUpData, subjects: e.target.value })}
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="signup-bio">Bio (Optional)</Label>
                  <Textarea
                    id="signup-bio"
                    placeholder="Brief description of your teaching philosophy and achievements..."
                    value={signUpData.bio}
                    onChange={(e) => setSignUpData({ ...signUpData, bio: e.target.value })}
                    rows={3}
                  />
                </div>
              </div>

              <Button onClick={handleSignUp} disabled={loading} className="w-full">
                {loading ? "Creating Account..." : "Create Teacher Account"}
              </Button>

              <div className="text-center text-sm text-muted-foreground">
                <p>By registering, you agree to our terms and conditions.</p>
                <p className="mt-1">Your account will be reviewed before activation.</p>
              </div>
            </TabsContent>
          </Tabs>

          <div className="mt-6 text-center">
            <Button variant="link" onClick={() => navigate('/')} className="text-sm">
              ← Back to Main Site
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}