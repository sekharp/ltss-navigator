import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { t } from "@/lib/i18n";

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-primary border-t border-primary/20 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex-1">
            <p className="text-xs text-primary-foreground/80 leading-relaxed">
              {t('footer.disclaimer')}
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <Link 
              to="/terms" 
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors inline-flex items-center"
            >
              {t('footer.terms')}
            </Link>
            <Link 
              to="/about/privacy" 
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors inline-flex items-center"
            >
              {t('footer.privacy')}
            </Link>
            <a 
              href="https://myfriendben.org" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors inline-flex items-center gap-1"
            >
              MyFriendBen
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-primary-foreground/20">
          <p className="text-xs text-primary-foreground/80 text-center">
            {t('footer.copyright').replace('{year}', currentYear.toString())}
          </p>
        </div>
      </div>
    </footer>
  );
};