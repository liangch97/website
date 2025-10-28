import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/hooks/useAuth';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Alert,
  AlertTitle,
  AlertDescription,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Skeleton,
} from '@/components/ui';
import { ChangePasswordData, UpdateProfileData } from '@/types';

export default function ProfilePage() {
  const { user, updateProfile, changePassword, isLoading } = useAuth();
  const [isUpdating, setIsUpdating] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const ensureAddress = (address?: UpdateProfileData['address']): NonNullable<UpdateProfileData['address']> => ({
    street: address?.street ?? '',
    city: address?.city ?? '',
    state: address?.state ?? '',
    zip: address?.zip ?? '',
    country: address?.country ?? '',
  });

  const [profileForm, setProfileForm] = useState<UpdateProfileData>({
    name: user?.name ?? '',
    phone: user?.phone ?? '',
    address: ensureAddress(user?.address),
  });

  const [passwordForm, setPasswordForm] = useState<ChangePasswordData>({
    currentPassword: '',
    newPassword: '',
  });

  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    if (user) {
      setProfileForm({
        name: user.name ?? '',
        phone: user.phone ?? '',
        address: ensureAddress(user.address),
      });
    }
  }, [user]);

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdating(true);
    setSuccessMessage('');
    setErrorMessage('');

    try {
      await updateProfile(profileForm);
      setSuccessMessage('Profile updated successfully!');
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to update profile');
    } finally {
      setIsUpdating(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdating(true);
    setSuccessMessage('');
    setErrorMessage('');

    if (passwordForm.newPassword !== confirmPassword) {
      setErrorMessage('New passwords do not match');
      setIsUpdating(false);
      return;
    }

    if (passwordForm.newPassword.length < 8) {
      setErrorMessage('Password must be at least 8 characters');
      setIsUpdating(false);
      return;
    }

    try {
      await changePassword(passwordForm);
      setSuccessMessage('Password changed successfully!');
      setPasswordForm({ currentPassword: '', newPassword: '' });
      setConfirmPassword('');
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to change password');
    } finally {
      setIsUpdating(false);
    }
  };

  const updateAddressField = (
    field: keyof NonNullable<UpdateProfileData['address']>,
    value: string
  ) => {
    setProfileForm((prev) => ({
      ...prev,
      address: {
        ...ensureAddress(prev.address),
        [field]: value,
      },
    }));
  };

  if (isLoading || !user) {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-96" />
        </div>
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-4 w-64" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-neutral-900">Account Settings</h1>
        <p className="text-neutral-600">Manage your profile and account preferences</p>
      </div>

      {successMessage && (
        <Alert variant="success" dismissible onDismiss={() => setSuccessMessage('')}>
          <AlertTitle>Success</AlertTitle>
          <AlertDescription>{successMessage}</AlertDescription>
        </Alert>
      )}

      {errorMessage && (
        <Alert variant="danger" dismissible onDismiss={() => setErrorMessage('')}>
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{errorMessage}</AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">Profile Information</TabsTrigger>
          <TabsTrigger value="address">Shipping Address</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card>
            <form onSubmit={handleProfileUpdate}>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Update your name, email, and contact details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  label="Full Name"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  placeholder="Enter your full name"
                  required
                />
                <Input label="Email" value={user.email} disabled helperText="Email cannot be changed" />
                <Input
                  label="Phone Number"
                  type="tel"
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                  placeholder="+1 (555) 123-4567"
                />
              </CardContent>
              <CardFooter className="justify-end">
                <Button type="submit" loading={isUpdating}>
                  Save Changes
                </Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>

        <TabsContent value="address">
          <Card>
            <form onSubmit={handleProfileUpdate}>
              <CardHeader>
                <CardTitle>Shipping Address</CardTitle>
                <CardDescription>Default address for order delivery</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  label="Street Address"
                  value={profileForm.address?.street || ''}
                  onChange={(e) => updateAddressField('street', e.target.value)}
                  placeholder="123 Main St"
                />
                <div className="grid gap-4 md:grid-cols-2">
                  <Input
                    label="City"
                    value={profileForm.address?.city || ''}
                    onChange={(e) => updateAddressField('city', e.target.value)}
                    placeholder="San Francisco"
                  />
                  <Input
                    label="State / Province"
                    value={profileForm.address?.state || ''}
                    onChange={(e) => updateAddressField('state', e.target.value)}
                    placeholder="CA"
                  />
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <Input
                    label="ZIP / Postal Code"
                    value={profileForm.address?.zip || ''}
                    onChange={(e) => updateAddressField('zip', e.target.value)}
                    placeholder="94105"
                  />
                  <Input
                    label="Country"
                    value={profileForm.address?.country || ''}
                    onChange={(e) => updateAddressField('country', e.target.value)}
                    placeholder="United States"
                  />
                </div>
              </CardContent>
              <CardFooter className="justify-end">
                <Button type="submit" loading={isUpdating}>
                  Save Address
                </Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <form onSubmit={handlePasswordChange}>
              <CardHeader>
                <CardTitle>Change Password</CardTitle>
                <CardDescription>Keep your account secure with a strong password</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  label="Current Password"
                  type="password"
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                  placeholder="Enter current password"
                  required
                />
                <Input
                  label="New Password"
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                  placeholder="Enter new password"
                  helperText="Must be at least 8 characters"
                  required
                />
                <Input
                  label="Confirm New Password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  required
                />
              </CardContent>
              <CardFooter className="justify-end">
                <Button type="submit" loading={isUpdating}>
                  Change Password
                </Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
