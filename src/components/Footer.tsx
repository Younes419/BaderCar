const Footer = () => {
  return (
    <footer className="border-t border-border/50 px-4 py-8 sm:px-6 sm:py-10">
      <div className="container mx-auto flex flex-col items-center justify-between gap-3 sm:flex-row sm:gap-4">
        <p className="font-heading text-lg text-foreground">
          Baderino <span className="text-accent">Car</span>
        </p>
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Baderino Car. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
