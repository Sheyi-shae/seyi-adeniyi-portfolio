
import { SocialIcon } from "react-social-icons";

 const socialLinks = [
  { icon: <SocialIcon network="github" url="https://github.com/Sheyi-shae" bgColor="#181717" />, href: "#", label: "GitHub" },
  { icon: <SocialIcon network="linkedin" url="https://www.linkedin.com/in/seyi-adeniyi-26179b37b" bgColor="#0077b5" />, href: "#", label: "LinkedIn" },
  { icon: <SocialIcon network="twitter" url="https://facebook.com" bgColor="#ff5a01" />, href: "#", label: "Twitter" },
   { icon: <SocialIcon network="whatsapp" url="https://wa.me/234814299505" bgColor="#25d366" />, href: "#", label: "WhatsApp" },
];

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <a href="#" className="text-xl font-bold tracking-tight">
              SA<span className="text-primary">.</span>
            </a>
            <p className="text-sm text-muted-foreground mt-2">
              © {currentYear} Seyi Emmanuel Adeniyi. All rights reserved.
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <div
                key={social.label}
                
                aria-label={social.label}
                className="p-2  h-12  hover:bg-primary/10 hover:text-primary transition-all"
              >
                {social.icon}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
