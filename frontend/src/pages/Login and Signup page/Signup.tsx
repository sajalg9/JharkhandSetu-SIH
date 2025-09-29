import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, UserPlus, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import RoleSelector from '@/components/RoleSelector';

const signupSchema = z.object({
  username: z.string()
    .min(3, 'Username must be at least 3 characters')
    .max(20, 'Username must be less than 20 characters')
    .regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string()
    .min(6, 'Password must be at least 6 characters')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain at least one uppercase letter, one lowercase letter, and one number'),
  confirmPassword: z.string(),
  role: z.enum(['tourist', 'guide', 'admin'], {
    required_error: 'Please select a role',
  }),
  adminCode: z.string().optional().transform(val => val ? val.trim().toUpperCase() : val),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
}).refine((data) => {
  if (data.role === 'admin' && !data.adminCode) {
    return false;
  }
  return true;
}, {
  message: "Admin authorization code is required for admin accounts",
  path: ["adminCode"],
});

type SignupFormData = z.infer<typeof signupSchema>;

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const { signup, signInWithGoogle } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const form = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: 'tourist',
      adminCode: '',
    },
  });

  const onSubmit = async (data: SignupFormData) => {
    setIsLoading(true);
    try {
      // Validate admin code if admin role is selected
      if (data.role === 'admin') {
        const validAdminCodes = [
          'ADMIN_2024_JHARKHAND', 
          'SUPER_ADMIN_ACCESS',
          'JHARKHAND_SETU_ADMIN',
          'ADMIN_MASTER_KEY_2024',
          'SIH_ADMIN_2025'
        ];
        
        // Normalize the admin code (case-insensitive)
        const normalizedCode = data.adminCode?.trim().toUpperCase();
        const normalizedValidCodes = validAdminCodes.map(code => code.toUpperCase());
        
        if (!normalizedCode || !normalizedValidCodes.includes(normalizedCode)) {
          throw new Error('Invalid admin authorization code. Please use a valid admin code.');
        }
        
        console.log('✅ Admin code validated successfully:', normalizedCode);
      }

      console.log('🔄 Submitting signup form with role:', data.role);
      
      // Adjust result type to allow optional redirect property
      const result: { role: "tourist" | "guide" | "admin"; redirect?: string } = await signup(data.username, data.email, data.password, data.role);
      
      console.log('✅ Signup result:', result);
      
      toast({
        title: 'Success!',
        description: 'Your account has been created and you are now logged in.',
      });
      
      // Navigate based on role
      console.log('🚀 Navigating based on role:', result.role);
      switch (result.role) {
        case 'tourist':
          navigate('/tourist-dashboard');
          break;
        case 'guide':
          navigate('/guide-dashboard');
          break;
        case 'admin':
          console.log('🔑 Admin account created successfully, redirecting to admin dashboard');
          navigate('/admin-dashboard');
          break;
        default:
          navigate('/');
      }
    } catch (error: any) {
      console.error('❌ Signup error:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to create account. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    try {
      const selectedRole = form.getValues('role') || 'tourist';
      const selectedAdminCode = form.getValues('adminCode');
      
      // Validate admin code for Google sign-in if admin role is selected
      if (selectedRole === 'admin') {
        const validAdminCodes = [
          'ADMIN_2024_JHARKHAND', 
          'SUPER_ADMIN_ACCESS',
          'JHARKHAND_SETU_ADMIN',
          'ADMIN_MASTER_KEY_2024',
          'SIH_ADMIN_2025'
        ];
        
        // Normalize the admin code (case-insensitive)
        const normalizedCode = selectedAdminCode?.trim().toUpperCase();
        const normalizedValidCodes = validAdminCodes.map(code => code.toUpperCase());
        
        if (!normalizedCode || !normalizedValidCodes.includes(normalizedCode)) {
          throw new Error('Invalid admin authorization code. Please enter a valid admin code before using Google Sign-In.');
        }
        
        console.log('✅ Google sign-in admin code validated:', normalizedCode);
      }
      
      console.log('🔄 Starting Google sign-in with role:', selectedRole);
      
      const result = await signInWithGoogle(selectedRole);
      
      console.log('✅ Google sign-in result:', result);
      
      toast({
        title: 'Success!',
        description: 'Your account has been created with Google and you are now logged in.',
      });
      
      // Navigate to role-based dashboard using getDashboardRoute
      switch (result?.role) {
        case 'tourist':
          navigate('/tourist-dashboard');
          break;
        case 'guide':
          navigate('/guide-dashboard');
          break;
        case 'admin':
          navigate('/admin-dashboard');
          break;
        default:
          navigate('/');
      }
    } catch (error: any) {
      console.error('❌ Google sign-in error:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to create account with Google. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-tertiary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </div>

        <Card className="border-0 shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-primary">Create Account</CardTitle>
            <CardDescription>
              Join Jharkhand Setu and start exploring
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                {/* Role Selection */}
                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <RoleSelector
                          selectedRole={field.value}
                          onRoleChange={field.onChange}
                          className="mb-6"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Username</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Choose a username"
                          {...field}
                          disabled={isLoading}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="Enter your email"
                          {...field}
                          disabled={isLoading}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Create a password"
                            {...field}
                            disabled={isLoading}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                            onClick={() => setShowPassword(!showPassword)}
                            disabled={isLoading}
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Confirm Password</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type={showConfirmPassword ? 'text' : 'password'}
                            placeholder="Confirm your password"
                            {...field}
                            disabled={isLoading}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            disabled={isLoading}
                          >
                            {showConfirmPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Admin Code Field - Only show when admin role is selected */}
                {form.watch('role') === 'admin' && (
                  <FormField
                    control={form.control}
                    name="adminCode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <span>Admin Authorization Code</span>
                          <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded">Required</span>
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter admin authorization code"
                            {...field}
                            disabled={isLoading}
                            className="font-mono"
                          />
                        </FormControl>
                        <FormMessage />
                        <p className="text-xs text-gray-600">
                          Contact your system administrator for the authorization code.
                        </p>
                      </FormItem>
                    )}
                  />
                )}

                <Button
                  type="submit"
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Creating account...
                    </div>
                  ) : (
                    <div className="flex items-center">
                      <UserPlus className="w-4 h-4 mr-2" />
                      Create Account
                    </div>
                  )}
                </Button>
              </form>
            </Form>

            {/* Divider */}
            <div className="flex items-center my-6">
              <div className="flex-1 border-t border-gray-200"></div>
              <div className="px-4 text-sm text-muted-foreground">or</div>
              <div className="flex-1 border-t border-gray-200"></div>
            </div>

            {/* Google Sign In Button */}
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={handleGoogleSignIn}
              disabled={isGoogleLoading || isLoading}
            >
              {isGoogleLoading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600 mr-2"></div>
                  Creating account with Google...
                </div>
              ) : (
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Continue with Google
                </div>
              )}
            </Button>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  Sign in here
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Signup;