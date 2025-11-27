
import './Footer.css'
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-link">
        
        <div className='row'>
          <h2 className="logo">ENGEH-SHOP</h2>
          <p className="text">
            Votre boutique en ligne de confiance pour des produits de qualité au meilleur prix.
          </p>
          <div className="flex-icon">
            <a href="https://facebook.com" aria-label="Facebook" className="icon">
              <Facebook size={20} />
            </a>
            <a href="https://instagram.com" aria-label="Instagram" className="icon">
              <Instagram size={20} />
            </a>
            <a href="https://twitter.com" aria-label="Twitter" className="icon">
              <Twitter size={20} />
            </a>
            <a href="https://youtube.com" aria-label="YouTube" className="icon">
              <Youtube size={20} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-icon">Liens rapides</h3>
          <ul className="text-space">
            <li><Link href="/shop" className="icon">Boutique</Link></li>
            <li><Link href="/about" className="icon">À propos</Link></li>
            <li><Link href="/faq" className="icon">FAQ</Link></li>
            <li><Link href="/signup" className="icon">Contact</Link></li>
          </ul>
        </div>

        
        <div>
          <h3 className="text-icon">Informations légales</h3>
          <ul className="text-space">
            <li><Link href="/terms" className="icon">Conditions d’utilisation</Link></li>
            <li><Link href="/privacy" className="icon">Politique de confidentialité</Link></li>
            <li><Link href="/returns" className="icon">Retours & remboursements</Link></li>
          </ul>
        </div>

       
        <div>
          <h3>Contact</h3>
          <ul>
            <li>
              <Mail size={18} /><a href="https://www.gmail.com"><span>engehnjockmartin237@gmail.com</span></a> 
            </li>
            <li>
              <Phone size={18} /> <span>+237 682 84 30 87</span>
            </li>
            <li>
              <MapPin size={18} /> <span>123 Rue du deido, Douala</span>
            </li>
          </ul>
        </div>
      </div>

     
      <div className="new-full">
        © {new Date().getFullYear()} ENGEH-SHOP. Tous droits réservés.
      </div>
    </footer>
  );
}
