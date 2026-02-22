import { Shield, Users, Trophy, Target } from 'lucide-react';

export const AboutPage = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-bold tracking-tight mb-4">About TechVault</h1>
        <p className="text-xl text-muted-foreground">
          We are on a mission to provide high-quality, affordable technology to everyone.
          From students to professionals, we power your potential.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
        <div>
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
            alt="Team working" 
            className="rounded-2xl shadow-xl"
          />
        </div>
        <div className="space-y-6">
          <h2 className="text-3xl font-bold">Our Story</h2>
          <p className="text-muted-foreground leading-relaxed">
            Founded in 2020, TechVault began with a simple idea: premium technology shouldn't cost a fortune. 
            We started by refurbishing high-end corporate laptops and giving them a second life. 
            Today, we are a leading retailer of both new and certified refurbished laptops in the US market.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            We believe in sustainability, quality, and transparency. Every device we sell undergoes a rigorous 
            testing process to ensure it meets our high standards.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
        <div className="bg-card p-6 rounded-xl border text-center">
          <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="h-6 w-6 text-primary" />
          </div>
          <h3 className="font-semibold text-lg mb-2">Quality First</h3>
          <p className="text-sm text-muted-foreground">Rigorous 40-point inspection for every device.</p>
        </div>
        <div className="bg-card p-6 rounded-xl border text-center">
          <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="h-6 w-6 text-primary" />
          </div>
          <h3 className="font-semibold text-lg mb-2">Customer Focus</h3>
          <p className="text-sm text-muted-foreground">24/7 support and 30-day money-back guarantee.</p>
        </div>
        <div className="bg-card p-6 rounded-xl border text-center">
          <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy className="h-6 w-6 text-primary" />
          </div>
          <h3 className="font-semibold text-lg mb-2">Industry Leaders</h3>
          <p className="text-sm text-muted-foreground">Recognized for excellence in refurbished tech.</p>
        </div>
        <div className="bg-card p-6 rounded-xl border text-center">
          <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
            <Target className="h-6 w-6 text-primary" />
          </div>
          <h3 className="font-semibold text-lg mb-2">Sustainability</h3>
          <p className="text-sm text-muted-foreground">Reducing e-waste one laptop at a time.</p>
        </div>
      </div>
    </div>
  );
};
