import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Play, Trophy, Users } from "lucide-react";

export function Hero() {
  return (
    <section className="relative bg-black text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffd700' fill-opacity='0.1'%3E%3Cpath d='M30 30c0-11.046 8.954-20 20-20s20 8.954 20 20-8.954 20-20 20-20-8.954-20-20zm0 0c0 11.046-8.954 20-20 20s-20-8.954-20-20 8.954-20 20-20 20 8.954 20 20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge className="mb-4 bg-yellow-400 text-black hover:bg-yellow-300">
              🏆 Лицензированный FIDE клуб
            </Badge>
            
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              Мастерство шахмат 
              <span className="text-yellow-400"> начинается здесь</span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Изучайте классические дебюты, совершенствуйте тактику и стратегию 
              под руководством опытных мастеров. От новичка до гроссмейстера.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button size="lg" className="bg-yellow-400 hover:bg-yellow-300 text-black font-semibold">
                <Play className="w-5 h-5 mr-2" />
                Начать обучение
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                Записаться на пробное занятие
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400">500+</div>
                <div className="text-sm text-gray-300">Учеников</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400">15+</div>
                <div className="text-sm text-gray-300">Лет опыта</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400">50+</div>
                <div className="text-sm text-gray-300">Призеров</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl p-8 shadow-2xl">
              <div className="grid grid-cols-8 gap-1 aspect-square bg-white rounded-lg p-4">
                {/* Chess board pattern */}
                {Array.from({ length: 64 }, (_, i) => {
                  const row = Math.floor(i / 8);
                  const col = i % 8;
                  const isBlack = (row + col) % 2 === 1;
                  return (
                    <div
                      key={i}
                      className={`aspect-square rounded-sm flex items-center justify-center text-2xl ${
                        isBlack ? 'bg-black' : 'bg-white border border-gray-200'
                      }`}
                    >
                      {/* Add some chess pieces */}
                      {i === 0 && <span className="text-black">♜</span>}
                      {i === 1 && <span className="text-black">♞</span>}
                      {i === 7 && <span className="text-black">♜</span>}
                      {i === 56 && <span className="text-white">♖</span>}
                      {i === 57 && <span className="text-white">♘</span>}
                      {i === 63 && <span className="text-white">♖</span>}
                      {i === 28 && <span className="text-white">♔</span>}
                      {i === 35 && <span className="text-black">♚</span>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}