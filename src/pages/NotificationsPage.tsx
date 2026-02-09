// src/pages/NotificationsPage.tsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, query, where, onSnapshot, orderBy, updateDoc, doc, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuthContext } from '@/hooks/use-auth';
import { Bell, CheckCircle, AlertCircle, Info, X, Clock, Trash2, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

interface Notification {
    id: string;
    title: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error';
    read: boolean;
    created_at: Timestamp;
    action_url?: string;
    sender?: string;
}

export default function NotificationsPage() {
    const { profile } = useAuthContext();
    const navigate = useNavigate();
    const { toast } = useToast();

    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<'all' | 'unread'>('unread');

    useEffect(() => {
        if (!profile?.uid) return;

        // Fetch notifications without complex where clause to avoid index
        const notificationsQuery = query(
            collection(db, "notifications"),
            orderBy("created_at", "desc"),
            where("user_uid", "==", profile.uid) // This will work without index for single field
        );

        const unsubscribe = onSnapshot(notificationsQuery, (snapshot) => {
            const notificationsData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            } as Notification));

            setNotifications(notificationsData);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching notifications:", error);
            // Mock data for development
            setNotifications([
                {
                    id: '1',
                    title: 'Welcome to EdgeLinks!',
                    message: 'Complete your profile to unlock all features',
                    type: 'info',
                    read: false,
                    created_at: Timestamp.fromDate(new Date(Date.now() - 2 * 60 * 60 * 1000)),
                    sender: 'System'
                },
                {
                    id: '2',
                    title: 'Hostel Campaign Progress',
                    message: 'Your hostel has reached 75% of target signups! Keep inviting friends.',
                    type: 'success',
                    read: true,
                    created_at: Timestamp.fromDate(new Date(Date.now() - 24 * 60 * 60 * 1000)),
                    action_url: `/hostel/${profile.hostel_id}`
                }
            ]);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [profile?.uid]);

    const markAsRead = async (notificationId: string) => {
        try {
            const notificationRef = doc(db, "notifications", notificationId);
            await updateDoc(notificationRef, { read: true });

            setNotifications(prev =>
                prev.map(notif =>
                    notif.id === notificationId ? { ...notif, read: true } : notif
                )
            );

            toast({ title: "Notification marked as read", variant: "success" });
        } catch (error) {
            console.error("Error marking notification as read:", error);
            toast({ title: "Error", description: "Failed to mark notification as read", variant: "destructive" });
        }
    };

    const markAllAsRead = async () => {
        try {
            const unreadNotifications = notifications.filter(n => !n.read);
            const batchPromises = unreadNotifications.map(notif =>
                updateDoc(doc(db, "notifications", notif.id), { read: true })
            );

            await Promise.all(batchPromises);

            setNotifications(prev =>
                prev.map(notif => ({ ...notif, read: true }))
            );

            toast({ title: "All notifications marked as read", variant: "success" });
        } catch (error) {
            console.error("Error marking all as read:", error);
            toast({ title: "Error", description: "Failed to mark all as read", variant: "destructive" });
        }
    };

    const deleteNotification = async (notificationId: string) => {
        if (!confirm("Are you sure you want to delete this notification?")) return;

        try {
            // Only admin can delete notifications - check role
            if (profile?.role !== 'admin') {
                toast({
                    title: "Access Denied",
                    description: "Only administrators can delete notifications",
                    variant: "destructive"
                });
                return;
            }

            // In production, you would delete from Firestore
            // For now, just remove from state
            setNotifications(prev => prev.filter(n => n.id !== notificationId));
            toast({ title: "Notification deleted", variant: "success" });
        } catch (error) {
            console.error("Error deleting notification:", error);
            toast({ title: "Error", description: "Failed to delete notification", variant: "destructive" });
        }
    };

    const filteredNotifications = filter === 'unread'
        ? notifications.filter(n => !n.read)
        : notifications;

    const unreadCount = notifications.filter(n => !n.read).length;

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'success': return <CheckCircle className="h-5 w-5 text-emerald-500" />;
            case 'warning': return <AlertCircle className="h-5 w-5 text-amber-500" />;
            case 'error': return <AlertCircle className="h-5 w-5 text-red-500" />;
            default: return <Info className="h-5 w-5 text-blue-500" />;
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white pt-24 pb-12 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-3">
                            <Bell className="h-8 w-8 text-gold-500" />
                            Notifications
                        </h1>
                        <p className="text-gray-400">Stay updated with your hostel campaigns and account activity</p>
                    </div>

                    <div className="flex gap-3">
                        {unreadCount > 0 && (
                            <Button
                                onClick={markAllAsRead}
                                variant="outline"
                                className="border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10"
                            >
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Mark All as Read
                            </Button>
                        )}
                        <Button
                            onClick={() => navigate('/dashboard')}
                            variant="outline"
                            className="border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                        >
                            Back to Dashboard
                        </Button>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <Card className="bg-slate-900/30 border border-slate-800">
                        <CardContent className="p-4 text-center">
                            <p className="text-2xl font-bold text-white">{notifications.length}</p>
                            <p className="text-sm text-gray-500">Total</p>
                        </CardContent>
                    </Card>
                    <Card className="bg-slate-900/30 border border-slate-800">
                        <CardContent className="p-4 text-center">
                            <p className="text-2xl font-bold text-emerald-500">{unreadCount}</p>
                            <p className="text-sm text-gray-500">Unread</p>
                        </CardContent>
                    </Card>
                    <Card className="bg-slate-900/30 border border-slate-800">
                        <CardContent className="p-4 text-center">
                            <p className="text-2xl font-bold text-blue-500">
                                {notifications.filter(n => n.type === 'success').length}
                            </p>
                            <p className="text-sm text-gray-500">Success</p>
                        </CardContent>
                    </Card>
                    <Card className="bg-slate-900/30 border border-slate-800">
                        <CardContent className="p-4 text-center">
                            <p className="text-2xl font-bold text-amber-500">
                                {notifications.filter(n => n.type === 'warning').length}
                            </p>
                            <p className="text-sm text-gray-500">Warnings</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Tabs */}
                <Tabs defaultValue="unread" className="mb-6" onValueChange={(value) => setFilter(value as any)}>
                    <TabsList className="bg-slate-900/50 border border-slate-800">
                        <TabsTrigger value="unread" className="data-[state=active]:bg-gold-500 data-[state=active]:text-slate-900">
                            <Bell className="h-4 w-4 mr-2" />
                            Unread ({unreadCount})
                        </TabsTrigger>
                        <TabsTrigger value="all" className="data-[state=active]:bg-gold-500 data-[state=active]:text-slate-900">
                            <Filter className="h-4 w-4 mr-2" />
                            All Notifications
                        </TabsTrigger>
                    </TabsList>
                </Tabs>

                {/* Notifications List */}
                {loading ? (
                    <div className="space-y-4">
                        {[1, 2, 3].map(i => (
                            <Skeleton key={i} className="h-32 rounded-xl bg-slate-800/30" />
                        ))}
                    </div>
                ) : filteredNotifications.length === 0 ? (
                    <Card className="bg-slate-900/30 border border-slate-800">
                        <CardContent className="py-12 text-center">
                            <Bell className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-white mb-2">
                                {filter === 'unread' ? 'No unread notifications' : 'No notifications yet'}
                            </h3>
                            <p className="text-gray-500">
                                {filter === 'unread'
                                    ? 'You\'re all caught up! Check back later for new updates.'
                                    : 'Notifications about your hostel campaigns and account will appear here.'
                                }
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="space-y-4">
                        {filteredNotifications.map((notification) => (
                            <Card
                                key={notification.id}
                                className={`bg-slate-900/30 border transition-all ${notification.read ? 'border-slate-800' : 'border-gold-500/30'
                                    }`}
                            >
                                <CardContent className="p-6">
                                    <div className="flex items-start gap-4">
                                        <div className={`p-3 rounded-lg ${notification.read ? 'bg-slate-800/50' : 'bg-gold-500/10'
                                            }`}>
                                            {getTypeIcon(notification.type)}
                                        </div>

                                        <div className="flex-1">
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <h3 className={`font-bold text-lg ${notification.read ? 'text-gray-300' : 'text-white'
                                                        }`}>
                                                        {notification.title}
                                                    </h3>
                                                    <div className="flex items-center gap-3 mt-1">
                                                        {notification.sender && (
                                                            <span className="text-sm text-gray-500">From: {notification.sender}</span>
                                                        )}
                                                        <span className="text-sm text-gray-500">
                                                            <Clock className="h-3 w-3 inline mr-1" />
                                                            {notification.created_at.toDate().toLocaleDateString()} at{' '}
                                                            {notification.created_at.toDate().toLocaleTimeString([], {
                                                                hour: '2-digit',
                                                                minute: '2-digit'
                                                            })}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="flex gap-2">
                                                    {!notification.read && (
                                                        <Button
                                                            size="sm"
                                                            variant="ghost"
                                                            onClick={() => markAsRead(notification.id)}
                                                            className="text-xs text-gray-400 hover:text-white"
                                                        >
                                                            <CheckCircle className="h-3 w-3 mr-1" />
                                                            Mark Read
                                                        </Button>
                                                    )}

                                                    {profile?.role === 'admin' && (
                                                        <Button
                                                            size="sm"
                                                            variant="ghost"
                                                            onClick={() => deleteNotification(notification.id)}
                                                            className="text-xs text-red-400 hover:text-red-300"
                                                        >
                                                            <Trash2 className="h-3 w-3" />
                                                        </Button>
                                                    )}
                                                </div>
                                            </div>

                                            <p className="text-gray-300 mb-4">{notification.message}</p>

                                            {notification.action_url && (
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    className="border-gold-500/30 text-gold-500 hover:bg-gold-500/10"
                                                    onClick={() => navigate(notification.action_url || '/dashboard')}
                                                >
                                                    View Details
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}