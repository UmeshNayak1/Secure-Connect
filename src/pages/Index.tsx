import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { MessageSquare, Lock, Shield, Users } from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && user) {
      navigate('/discover');
    }
  }, [user, loading, navigate]);

  return (
    <div className="min-h-screen bg-gradient-secondary">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-primary blur-3xl opacity-40 rounded-full"></div>
                <div className="relative bg-gradient-primary rounded-3xl p-6 shadow-xl">
                  <MessageSquare className="w-16 h-16 text-primary-foreground" />
                </div>
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              SecureConnect
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Privacy-first social messaging platform. Connect securely, chat freely, control who reaches you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 my-12">
            <div className="bg-card p-6 rounded-2xl shadow-md border border-border/50">
              <Lock className="w-10 h-10 text-primary mb-4 mx-auto" />
              <h3 className="font-semibold mb-2">Private by Default</h3>
              <p className="text-sm text-muted-foreground">
                Your account is private. Only accepted followers can message you.
              </p>
            </div>
            <div className="bg-card p-6 rounded-2xl shadow-md border border-border/50">
              <Shield className="w-10 h-10 text-primary mb-4 mx-auto" />
              <h3 className="font-semibold mb-2">Secure Messaging</h3>
              <p className="text-sm text-muted-foreground">
                End-to-end encrypted conversations keep your chats private.
              </p>
            </div>
            <div className="bg-card p-6 rounded-2xl shadow-md border border-border/50">
              <Users className="w-10 h-10 text-primary mb-4 mx-auto" />
              <h3 className="font-semibold mb-2">Discover People</h3>
              <p className="text-sm text-muted-foreground">
                Find and connect with people who share your interests.
              </p>
            </div>
          </div>

          <Button
            onClick={() => navigate('/auth')}
            size="lg"
            className="bg-gradient-primary hover:opacity-90 transition-opacity text-lg px-8 py-6"
          >
            Get Started
          </Button>
        </div>
        <footer className="mt-24 mx-6 mb-6 bg-gradient-primary text-white rounded-[20%] shadow-xl shadow-black/20 overflow-hidden">

        {/* subtle top highlight */}
        <div className="h-px bg-white/20 w-full"></div>

        <div className="container mx-auto px-8 py-12">

          {/* Top section */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">

            {/* Brand */}
            <div className="text-center md:text-left">
              <h2 className="text-xl font-semibold tracking-tight">
                SecureConnect
              </h2>
              <p className="text-white/80 text-sm mt-2">
                Secure. Private. Modern communication platform.
              </p>
            </div>

            {/* Links */}
            <div className="flex items-center gap-8 text-sm text-white/80">
              <span className="hover:text-white hover:translate-y-[-1px] transition-all duration-200 cursor-pointer">
                Privacy
              </span>
              <span className="hover:text-white hover:translate-y-[-1px] transition-all duration-200 cursor-pointer">
                Terms
              </span>
              <span className="hover:text-white hover:translate-y-[-1px] transition-all duration-200 cursor-pointer">
                Contact
              </span>
            </div>

          </div>

          {/* Bottom */}
          <div className="text-center text-xs text-white/60 mt-10">
            © {new Date().getFullYear()} SecureConnect. All rights reserved.
          </div>

        </div>

      </footer>
      </div>
    </div>
  );
};

export default Index;
