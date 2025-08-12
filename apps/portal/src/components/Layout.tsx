import { motion } from 'framer-motion';
import { Home, Info, Menu } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Outlet } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { Button } from '@monorepo/ui';

function Layout() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="flex h-16 items-center px-4">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-bold">Portal</h1>
            <nav className="hidden md:flex space-x-4">
              <Button variant="ghost" asChild>
                <Link to="/">
                  <Home className="mr-2 h-4 w-4" />
                  {t('home')}
                </Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link to="/about">
                  <Info className="mr-2 h-4 w-4" />
                  {t('about')}
                </Link>
              </Button>
            </nav>
          </div>

          <div className="ml-auto md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Outlet />
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-card mt-auto">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          {t('footer_text')}
        </div>
      </footer>
    </div>
  );
}

export default Layout;
