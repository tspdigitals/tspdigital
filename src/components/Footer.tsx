const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-8">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
            TSP
          </div>
          <p className="text-muted-foreground text-sm mb-4">
            Transforming businesses through innovative digital solutions
          </p>
          <p className="text-muted-foreground text-xs">
            © {new Date().getFullYear()} TSP. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
