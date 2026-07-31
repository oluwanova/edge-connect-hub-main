// src/pages/edgegigs/PostGig.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// Add these to imports in EdgeGigsHome.tsx, FindGigs.tsx, etc.
import {
  Briefcase, Users, Award, TrendingUp,
  ChevronRight, ArrowRight, Target, Heart,
  CheckCircle, Clock, Zap, Shield, Star,
  ThumbsUp, MessageSquare, Share2, Eye,
  Code, Smartphone, Palette, PenTool,
  Rocket, Gift, Crown, Sparkles,
  Globe  // ← Make sure Globe is imported
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/features/auth/AuthContext';
import { ProtectedRoute } from '@/features/auth/ProtectedRoute';

const PostGigContent = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { userData } = useAuth();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    budget: '',
    duration: '',
    spots: 1,
    skills: [] as string[]
  });

  const categories = [
    { value: 'social-engagement', label: 'Social Engagement' },
    { value: 'reviews-ratings', label: 'Reviews & Ratings' },
    { value: 'content-creation', label: 'Content Creation' },
    { value: 'tech-tasks', label: 'Tech Tasks' },
    { value: 'app-testing', label: 'App Testing' },
    { value: 'design-creative', label: 'Design & Creative' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Validate
    if (!formData.title || !formData.description || !formData.category || !formData.budget || !formData.duration) {
      toast({
        title: 'Validation Error',
        description: 'Please fill in all required fields.',
        variant: 'destructive'
      });
      setLoading(false);
      return;
    }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    toast({
      title: 'Gig Posted Successfully!',
      description: 'Your gig has been posted and is now visible to freelancers.',
      variant: 'success'
    });

    setLoading(false);
    navigate('/edgegigs/find');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
      <Navbar />

      <div className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-3xl">
          {/* Header */}
          <div className="text-center mb-8">
            <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-orange-500/20 to-red-600/20 border-orange-500/30 text-orange-300">
              <Briefcase className="h-3 w-3 mr-2" />
              Post a Gig
            </Badge>
            <h1 className="font-oswald-black text-3xl md:text-4xl font-black text-white uppercase tracking-tight">
              Post a{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
                New Gig
              </span>
            </h1>
            <p className="text-slate-300/90 mt-2">
              Hire freelancers from our community for simple tasks.
            </p>
          </div>

          {/* Form */}
          <Card className="bg-slate-900/30 border border-slate-800">
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Gig Title */}
                <div>
                  <Label className="text-white font-oswald-bold uppercase text-sm">
                    Gig Title <span className="text-red-400">*</span>
                  </Label>
                  <Input
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g., Follow 10 Instagram Accounts"
                    className="mt-1 bg-slate-800/50 border-slate-700 text-white"
                    required
                  />
                </div>

                {/* Description */}
                <div>
                  <Label className="text-white font-oswald-bold uppercase text-sm">
                    Description <span className="text-red-400">*</span>
                  </Label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe the gig, what's required, and any instructions..."
                    className="mt-1 bg-slate-800/50 border-slate-700 text-white min-h-[120px]"
                    required
                  />
                </div>

                {/* Category */}
                <div>
                  <Label className="text-white font-oswald-bold uppercase text-sm">
                    Category <span className="text-red-400">*</span>
                  </Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData({ ...formData, category: value })}
                  >
                    <SelectTrigger className="mt-1 bg-slate-800/50 border-slate-700 text-white">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-700 text-white">
                      {categories.map((cat) => (
                        <SelectItem key={cat.value} value={cat.value}>
                          {cat.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Budget */}
                  <div>
                    <Label className="text-white font-oswald-bold uppercase text-sm">
                      Budget <span className="text-red-400">*</span>
                    </Label>
                    <Input
                      type="text"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      placeholder="e.g., ₦1,500"
                      className="mt-1 bg-slate-800/50 border-slate-700 text-white"
                      required
                    />
                  </div>

                  {/* Duration */}
                  <div>
                    <Label className="text-white font-oswald-bold uppercase text-sm">
                      Duration <span className="text-red-400">*</span>
                    </Label>
                    <Input
                      type="text"
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                      placeholder="e.g., 30 minutes"
                      className="mt-1 bg-slate-800/50 border-slate-700 text-white"
                      required
                    />
                  </div>
                </div>

                {/* Spots */}
                <div>
                  <Label className="text-white font-oswald-bold uppercase text-sm">
                    Number of Spots
                  </Label>
                  <Input
                    type="number"
                    value={formData.spots}
                    onChange={(e) => setFormData({ ...formData, spots: parseInt(e.target.value) || 1 })}
                    min={1}
                    max={100}
                    className="mt-1 bg-slate-800/50 border-slate-700 text-white"
                  />
                </div>

                {/* Disclaimer */}
                <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-amber-400 font-bold">Guidelines</p>
                      <ul className="text-xs text-amber-400/80 space-y-1 mt-1">
                        <li>• Be clear and specific about what you need</li>
                        <li>• Set realistic budgets and timelines</li>
                        <li>• Review applications carefully before hiring</li>
                        <li>• Communicate clearly with your freelancer</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Submit */}
                <div className="flex gap-3">
                  <Button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500 text-white font-oswald-black h-12 text-lg uppercase"
                  >
                    {loading ? 'Posting...' : 'Post Gig'}
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate('/edgegigs')}
                    className="border-slate-700 text-white hover:bg-slate-800"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

const PostGig = () => {
  return (
    <ProtectedRoute>
      <PostGigContent />
    </ProtectedRoute>
  );
};

export default PostGig;