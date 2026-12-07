import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer className="py-8 border-t border-border">
      <div className="container text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()}{" "}
        <a
          href="https://www.yusuffux.com/"
          className="text-primary hover:underline font-medium"
        >
          Yusuff UX (YusuffGems)
        </a>
        . {t("footer.rights")}
      </div>
    </footer>
  );
};

export default Footer;