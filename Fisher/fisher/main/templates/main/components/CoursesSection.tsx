import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Clock, Users, Star, Trophy } from "lucide-react";

export function CoursesSection() {
  const courses = [
    {
      title: "Основы шахмат",
      description: "Изучение правил, основных принципов игры и простейших комбинаций",
      level: "Начинающий",
      duration: "2 месяца",
      students: 45,
      rating: 4.9,
      price: "3 000 ₽/мес",
      features: ["Изучение фигур и правил", "Основные дебюты", "Простые тактики"],
      color: "from-yellow-400 to-yellow-600"
    },
    {
      title: "Тактические комбинации",
      description: "Развитие тактического мышления через решение задач и этюдов",
      level: "Средний",
      duration: "3 месяца",
      students: 32,
      rating: 4.8,
      price: "4 500 ₽/мес",
      features: ["Двойной удар", "Связка и развязка", "Вилка и рентген"],
      color: "from-yellow-400 to-yellow-600"
    },
    {
      title: "Стратегия и позиционная игра",
      description: "Глубокое понимание позиционных принципов и долгосрочного планирования",
      level: "Продвинутый",
      duration: "4 месяца",
      students: 18,
      rating: 5.0,
      price: "6 000 ₽/мес",
      features: ["Пешечные структуры", "Слабые поля", "План игры"],
      color: "from-yellow-400 to-yellow-600"
    },
    {
      title: "Дебютная подготовка",
      description: "Изучение классических и современных дебютных систем",
      level: "Все уровни",
      duration: "2 месяца",
      students: 28,
      rating: 4.7,
      price: "3 500 ₽/мес",
      features: ["Испанская партия", "Сицилианская защита", "Ферзевый гамбит"],
      color: "from-yellow-400 to-yellow-600"
    }
  ];

  return (
    <section id="classes" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">
            Наши курсы и занятия
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Выберите программу обучения, которая соответствует вашему уровню и целям.
            Все курсы ведут квалифицированные тренеры с международными титулами.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course, index) => (
            <Card key={index} className="relative overflow-hidden hover:shadow-xl transition-all duration-300 group border-gray-200">
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${course.color}`}></div>
              
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="secondary" className="text-xs bg-gray-100 text-black">
                    {course.level}
                  </Badge>
                  <div className="flex items-center gap-1 text-sm text-yellow-600">
                    <Star className="w-4 h-4 fill-current" />
                    {course.rating}
                  </div>
                </div>
                <CardTitle className="text-lg group-hover:text-yellow-600 transition-colors text-black">
                  {course.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-gray-600 leading-relaxed">
                  {course.description}
                </p>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Users className="w-4 h-4" />
                    {course.students} учеников
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium text-sm text-black">Программа:</h4>
                  <ul className="space-y-1">
                    {course.features.map((feature, idx) => (
                      <li key={idx} className="text-xs text-gray-600 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-semibold text-lg text-black">
                      {course.price}
                    </span>
                  </div>
                  <Button className="w-full bg-black hover:bg-gray-800 text-white" variant="outline">
                    Записаться
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-yellow-400 hover:bg-yellow-300 text-black font-semibold">
            <Trophy className="w-5 h-5 mr-2" />
            Смотреть все курсы
          </Button>
        </div>
      </div>
    </section>
  );
}