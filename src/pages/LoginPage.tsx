import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '@/lib/hooks/useAuth';
import { validateEmail, validateRequired } from '@/utils/validation';
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
} from '@/components/ui';

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/account/profile" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');

    const emailValidation = validateEmail(email);
    const passwordValidation = validateRequired(password, 'Password');

    setEmailError(emailValidation.error ?? '');
    setPasswordError(passwordValidation.error ?? '');

    if (!emailValidation.isValid || !passwordValidation.isValid) {
      return;
    }

    setIsLoading(true);

    try {
      await login(email, password);
      navigate('/account/profile');
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Failed to login');
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50 px-4">
      <Card className="w-full max-w-md">
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle>Welcome back</CardTitle>
            <CardDescription>Sign in to your account to continue</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {serverError && (
              <Alert variant="danger">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{serverError}</AlertDescription>
              </Alert>
            )}

            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setEmailError('');
                setServerError('');
              }}
              placeholder="you@example.com"
              error={emailError}
              required
            />
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setPasswordError('');
                setServerError('');
              }}
              placeholder="Enter your password"
              error={passwordError}
              required
            />

            <Alert variant="info">
              <AlertTitle>Secure Sign-In</AlertTitle>
              <AlertDescription>
                For your security, never share your credentials. We'll keep your session
                active on this device until you choose to sign out.
              </AlertDescription>
            </Alert>
          </CardContent>
          <CardFooter className="flex flex-col gap-3">
            <Button type="submit" className="w-full" loading={isLoading}>
              Sign in
            </Button>
            <p className="text-center text-sm text-neutral-600">
              Don't have an account yet?{' '}
              <Link to="/register" className="font-medium text-primary-600 hover:text-primary-700">
                Create one now
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
