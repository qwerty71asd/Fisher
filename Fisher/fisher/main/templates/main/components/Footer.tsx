import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube } from "lucide-react";
import logoImage from "figma:asset/fb10816174918fbfeb7458d44cf1ab2713649096.png";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* About */}
          <div className="lg:col-span-2">
            <button 
              onClick={scrollToTop}
              className="flex items-center space-x-3 mb-6 group hover:opacity-80 transition-opacity"
            >
              <div className="w-12 h-12 flex items-center justify-center">
                <img 
                  src={logoImage} 
                  alt="Логотип ФИШЕР" 
                  className="w-10 h-10 object-contain"
                />
              </div>
              <div>
                <h3 className="text-xl font-semibold group-hover:text-yellow-400 transition-colors">ФИШЕР</h3>
                <p className="text-sm text-gray-400">Шахматный клуб</p>
              </div>
            </button>
            <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
              Мы обучаем шахматам более 15 лет, готовим спортсменов всех уровней - 
              от начинающих до кандидатов в мастера. Наш клуб - это место, где растут чемпионы.
            </p>
            <div className="flex space-x-4">
              <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 hover:bg-yellow-400 hover:text-black hover:border-yellow-400">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 hover:bg-yellow-400 hover:text-black hover:border-yellow-400">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 hover:bg-yellow-400 hover:text-black hover:border-yellow-400">
                <Youtube className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Быстрые ссылки</h4>
            <ul className="space-y-3">
              {[
                "О клубе",
                "Наши тренеры", 
                "Расписание занятий",
                "Цены и абонементы",
                "Правила клуба",
                "Галерея",
                "Отзывы"
              ].map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Контакты</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-300">ул. Пушкина, 10</p>
                  <p className="text-sm text-gray-300">Москва, 101000</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-yellow-400" />
                <a href="tel:+74951234567" className="text-sm text-gray-300 hover:text-yellow-400">
                  +7 (495) 123-45-67
                </a>
              </div>
              
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-yellow-400" />
                <a href="mailto:info@chessclub.ru" className="text-sm text-gray-300 hover:text-yellow-400">
                  info@chessclub.ru
                </a>
              </div>
              
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-yellow-400 mt-0.5" />
                <div className="text-sm text-gray-300">
                  <p>Пн-Пт: 16:00 - 22:00</p>
                  <p>Сб-Вс: 10:00 - 20:00</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-gray-800" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            © 2025 Шахматный клуб ФИШЕР. Все права защищены.
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-yellow-400">Политика конфиденциальности</a>
            <a href="#" className="hover:text-yellow-400">Условия использования</a>
          </div>
        </div>
      </div>
    </footer>
  );
}