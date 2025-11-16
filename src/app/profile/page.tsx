
'use client';

import { useState, useEffect } from 'react';
import { useAuthStore } from '../store/auth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { User, ShoppingBag, Settings, LifeBuoy } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '../../components/ui/dialog';
import ContentLayout from '../components/ContentLayout';

export default function ProfilePage() {
  const { user, setUser } = useAuthStore();
  const [editUser, setEditUser] = useState(user);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    setEditUser(user);
  }, [user]);

  const handleSave = async () => {
    if (!editUser) return;

    const response = await fetch('/api/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editUser),
    });

    if (response.ok) {
      const { data } = await response.json();
      setUser(data);
      setIsDialogOpen(false);
    } else {
      // Handle error
      console.error('Failed to update profile');
    }
  };

  if (!user) {
    return (
      <ContentLayout>
        <div className="container mx-auto py-8">
          <p>Please log in to view your profile.</p>
        </div>
      </ContentLayout>
    );
  }

  return (
    <ContentLayout>
      <div className="container mx-auto py-8">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <div className="flex items-center space-x-4">
              <div className="h-24 w-24 bg-gray-200 rounded-full flex items-center justify-center">
                <User size={48} className="text-gray-500" />
              </div>
              <div>
                <CardTitle className="text-2xl">{user.name}</CardTitle>
                <CardDescription>{user.email}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button>Edit Profile</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Edit Profile</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="name">Name</label>
                    <Input
                      id="name"
                      value={editUser?.name || ''}
                      onChange={(e) => setEditUser(editUser ? { ...editUser, name: e.target.value } : null)}
                    />
                  </div>
                  <div>
                    <label htmlFor="email">Email</label>
                    <Input
                      id="email"
                      type="email"
                      value={editUser?.email || ''}
                      onChange={(e) => setEditUser(editUser ? { ...editUser, email: e.target.value } : null)}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleSave}>Save</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Account</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Order History</CardTitle>
                    <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">View your past orders.</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Settings</CardTitle>
                    <Settings className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">Manage your account settings.</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Support</CardTitle>
                    <LifeBuoy className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">Contact support for help.</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </ContentLayout>
  );
}


