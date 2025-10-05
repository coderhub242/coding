import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  isAdmin: boolean | null;
  isTeacher: boolean | null;
  userRole: string | null;
  signUp: (email: string, password: string, metadata?: any) => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signInWithGoogle: () => Promise<{ error: any }>;
  signOut: () => Promise<{ error: any }>;
  updateProfile: (updates: any) => Promise<{ error: any }>;
  checkUserRole: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [isTeacher, setIsTeacher] = useState<boolean | null>(null);
  const [userRole, setUserRole] = useState<string | null>(null);

  const checkUserRole = async () => {
    if (!user) {
      setIsAdmin(null);
      setIsTeacher(null);
      setUserRole(null);
      return;
    }

    try {
      // Check user roles from user_roles table
      const { data: roles, error: roleError } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id);

      if (roleError) {
        console.error('Error fetching user roles:', roleError);
      }

      // Check profile for fallback
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('target_exam')
        .eq('id', user.id)
        .single();

      if (profileError && profileError.code !== 'PGRST116') {
        console.error('Error fetching profile:', profileError);
      }

      const userRoles = roles?.map(r => r.role) || [];
      const isAdminFromRoles = userRoles.includes('admin');
      const isTeacherFromRoles = userRoles.includes('teacher');
      const isAdminFromProfile = profile?.target_exam === 'admin';

      const adminStatus = isAdminFromRoles || isAdminFromProfile;
      const teacherStatus = isTeacherFromRoles || adminStatus;

      setIsAdmin(adminStatus);
      setIsTeacher(teacherStatus);
      setUserRole(adminStatus ? 'admin' : (isTeacherFromRoles ? 'teacher' : 'student'));
    } catch (error) {
      console.error('Error checking user role:', error);
      setIsAdmin(false);
      setIsTeacher(false);
      setUserRole('student');
    }
  };

  useEffect(() => {
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        
        if (session?.user) {
          // Check user role when user signs in
          setTimeout(() => checkUserRole(), 100);
        } else {
          setIsAdmin(null);
          setIsTeacher(null);
          setUserRole(null);
        }
        
        setLoading(false);
      }
    );

    // THEN check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      
      if (session?.user) {
        setTimeout(() => checkUserRole(), 100);
      }
      
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Check role when user changes
  useEffect(() => {
    if (user) {
      checkUserRole();
    }
  }, [user]);

  const signUp = async (email: string, password: string, metadata?: any) => {
    const redirectUrl = `${window.location.origin}/`;
    
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectUrl,
        data: metadata
      }
    });
    return { error };
  };

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    return { error };
  };

  const signInWithGoogle = async () => {
    const redirectUrl = `${window.location.origin}/`;
    
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: redirectUrl
      }
    });
    return { error };
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    return { error };
  };

  const updateProfile = async (updates: any) => {
    if (!user) return { error: new Error('No user found') };

    const { error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', user.id);

    return { error };
  };

  const value = {
    user,
    session,
    loading,
    isAdmin,
    isTeacher,
    userRole,
    signUp,
    signIn,
    signInWithGoogle,
    signOut,
    updateProfile,
    checkUserRole
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};