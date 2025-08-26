import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ShieldCheck, Timer, Bot, UserX, Moon, Smartphone, MessageCircle, Zap, Lock } from 'lucide-react';
import { mockFeatures } from '../mock';

const LandingPage = ({ onLogin }) => {
  const iconMap = {
    'shield-check': ShieldCheck,
    'timer': Timer,
    'bot': Bot,
    'user-x': UserX,
    'moon': Moon,
    'smartphone': Smartphone
  };

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="dark-header">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-primary rounded flex items-center justify-center">
            <MessageCircle className="w-6 h-6 text-black" />
          </div>
          <span className="display-medium text-white">Phantom Ink</span>
        </div>
        
        <nav className="dark-nav">
          <a href="#features" className="dark-nav-link">Features</a>
          <a href="#security" className="dark-nav-link">Security</a>
          <a href="#download" className="dark-nav-link">Download</a>
          <Button 
            className="btn-primary"
            onClick={onLogin}
          >
            Launch App
          </Button>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="dark-container">
        <section className="hero-section">
          <div className="max-w-4xl mx-auto text-center space-y-8 py-32">
            <Badge variant="secondary" className="bg-brand-hover text-brand-primary border-brand-primary/30">
              <Zap className="w-4 h-4 mr-2" />
              Next-Gen Secure Messaging
            </Badge>
            
            <h1 className="display-huge text-white">
              Messages That
              <span className="text-brand-primary block mt-2">Vanish Into Shadows</span>
            </h1>
            
            <p className="body-large text-text-secondary max-w-2xl mx-auto">
              Experience the future of private communication with Phantom Ink. 
              End-to-end encryption, AI assistance, and self-destructing messages 
              in one seamless dark interface.
            </p>
            
            <div className="flex items-center justify-center gap-4 pt-8">
              <Button 
                className="btn-primary dark-button-animate"
                onClick={onLogin}
              >
                <MessageCircle className="w-5 h-5" />
                Start Messaging
              </Button>
              <Button className="btn-secondary dark-button-animate">
                <Lock className="w-5 h-5" />
                Learn Security
              </Button>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-32">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="display-large text-white mb-6">
                Built for Privacy,
                <span className="text-brand-primary block">Designed for You</span>
              </h2>
              <p className="body-large text-text-secondary max-w-2xl mx-auto">
                Every feature crafted with security and user experience in mind
              </p>
            </div>
            
            <div className="dark-grid">
              {mockFeatures.map((feature) => {
                const IconComponent = iconMap[feature.icon];
                return (
                  <Card key={feature.id} className="bg-bg-secondary border-border-subtle p-8 dark-hover">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-brand-hover rounded flex items-center justify-center flex-shrink-0">
                        {IconComponent && <IconComponent className="w-6 h-6 text-brand-primary" />}
                      </div>
                      <div>
                        <h3 className="heading-2 text-white mb-3">{feature.title}</h3>
                        <p className="body-medium text-text-secondary">{feature.description}</p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Security Section */}
        <section id="security" className="py-32 bg-bg-secondary">
          <div className="max-w-4xl mx-auto text-center">
            <ShieldCheck className="w-16 h-16 text-brand-primary mx-auto mb-8" />
            <h2 className="display-large text-white mb-6">
              Military-Grade Security
            </h2>
            <p className="body-large text-text-secondary mb-12">
              Your conversations are protected with the same encryption technology 
              used by governments and Fortune 500 companies worldwide.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-brand-hover rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lock className="w-8 h-8 text-brand-primary" />
                </div>
                <h3 className="heading-3 text-white mb-2">256-bit AES</h3>
                <p className="body-small text-text-secondary">Industry standard encryption</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-brand-hover rounded-full flex items-center justify-center mx-auto mb-4">
                  <UserX className="w-8 h-8 text-brand-primary" />
                </div>
                <h3 className="heading-3 text-white mb-2">Zero Knowledge</h3>
                <p className="body-small text-text-secondary">We can't read your messages</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-brand-hover rounded-full flex items-center justify-center mx-auto mb-4">
                  <Timer className="w-8 h-8 text-brand-primary" />
                </div>
                <h3 className="heading-3 text-white mb-2">Auto-Delete</h3>
                <p className="body-small text-text-secondary">Messages disappear forever</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="download" className="py-32">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="display-large text-white mb-6">
              Ready to Go Dark?
            </h2>
            <p className="body-large text-text-secondary mb-12">
              Join thousands of users who've already made the switch to secure messaging.
            </p>
            
            <Button 
              className="btn-primary dark-button-animate text-xl px-12 py-6 h-auto"
              onClick={onLogin}
            >
              <MessageCircle className="w-6 h-6" />
              Launch Phantom Ink
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default LandingPage;