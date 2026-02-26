import { Facebook, Youtube, Heart } from "lucide-react";
import { CHURCH_NAME, LOGO_URL, SOCIAL_LINKS } from "../constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white py-16 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
              <img src={LOGO_URL} alt="Logo" className="h-10 w-auto" />
              <span className="font-bold text-gray-900 text-xl uppercase tracking-tight">
                {CHURCH_NAME}
              </span>
            </div>
            <p className="text-gray-500 max-w-xs text-center md:text-left">
              Uma comunidade de fé servindo ao Senhor com alegria no Bairro Prenda.
            </p>
          </div>

          <div className="flex flex-col items-center gap-6">
            <h4 className="font-bold text-gray-900 uppercase tracking-widest text-sm">Siga-nos</h4>
            <div className="flex gap-6">
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-50 text-gray-400 hover:bg-blue-600 hover:text-white transition-all"
              >
                <Facebook size={24} />
              </a>
              <a
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-50 text-gray-400 hover:bg-red-600 hover:text-white transition-all"
              >
                <Youtube size={24} />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end gap-4">
            <a
              href="#home"
              className="text-gray-600 hover:text-red-600 font-medium transition-colors"
            >
              Voltar ao topo
            </a>
            <p className="text-gray-400 text-sm">
              © {currentYear} {CHURCH_NAME}.
            </p>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-50 flex flex-col items-center gap-2">
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <span>Feito com</span>
            <Heart size={14} className="text-red-500 fill-red-500" />
            <span>para a glória de Deus</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
