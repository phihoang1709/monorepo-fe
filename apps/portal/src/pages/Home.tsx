import { Button } from '@monorepo/ui';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Users, Zap } from 'lucide-react';
import { useTranslation } from 'react-i18next';

function Home() {
  const { t } = useTranslation();

  const features = [
    {
      icon: Zap,
      title: 'Fast Performance',
      description: 'Lightning-fast loading times and smooth interactions.',
    },
    {
      icon: Users,
      title: 'User Friendly',
      description: 'Intuitive design that makes everything easy to use.',
    },
    {
      icon: Star,
      title: 'Premium Quality',
      description: 'High-quality features and reliable performance.',
    },
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center py-20"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-6">{t('welcome')}</h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Discover amazing features and build something incredible with our
          modern platform.
        </p>
        <div className="flex gap-4 justify-center">
          <Button size="lg" className="group">
            Get Started
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button variant="outline" size="lg">
            Learn More
          </Button>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="py-16"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Choose Us?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We provide the best tools and features to help you succeed.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                className="text-center p-6 rounded-lg border bg-card hover:shadow-lg transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-center py-16 bg-muted/50 rounded-lg"
      >
        <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
          Join thousands of users who are already building amazing things with
          our platform.
        </p>
        <Button size="lg">Start Your Journey</Button>
      </motion.section>
    </div>
  );
}

export default Home;
