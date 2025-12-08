import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Calendar, MapPin, Users, Clock, Trophy, Target } from "lucide-react";

export function EventsSection() {
  const events = [
    {
      title: "Турнир \"Золотая пешка\"",
      date: "15 августа 2025",
      time: "10:00 - 18:00",
      location: "Главный зал",
      participants: "48 / 64",
      category: "Турнир",
      level: "Все уровни",
      prize: "50 000 ₽",
      description: "Ежемесячный турнир среди участников клуба всех возрастов и уровней подготовки.",
      status: "Регистрация открыта"
    },
    {
      title: "Мастер-класс по эндшпилю",
      date: "22 августа 2025",
      time: "19:00 - 21:00",
      location: "Зал 2",
      participants: "12 / 16",
      category: "Мастер-класс",
      level: "Средний+",
      prize: "Сертификат",
      description: "Международный мастер проведет практическое занятие по технике игры в эндшпиле.",
      status: "Идет набор"
    },
    {
      title: "Детский чемпионат",
      date: "5 сентября 2025",
      time: "14:00 - 17:00",
      location: "Детская зона",
      participants: "24 / 32",
      category: "Чемпионат",
      level: "До 16 лет",
      prize: "Кубки и медали",
      description: "Командный турнир среди юных шахматистов с торжественной церемонией награждения.",
      status: "Скоро открытие"
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Турнир": return "bg-yellow-100 text-black";
      case "Мастер-класс": return "bg-gray-100 text-black";
      case "Чемпионат": return "bg-yellow-100 text-black";
      default: return "bg-gray-100 text-black";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Регистрация открыта": return "bg-yellow-400 text-black";
      case "Идет набор": return "bg-gray-200 text-black";
      case "Скоро открытие": return "bg-gray-200 text-black";
      default: return "bg-gray-100 text-black";
    }
  };

  return (
    <section id="events" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Мероприятия и турниры
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Принимайте участие в турнирах, мастер-классах и специальных мероприятиях. 
            Развивайтесь и соревнуйтесь с шахматистами своего уровня.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {events.map((event, index) => (
            <Card key={index} className="relative overflow-hidden hover:shadow-xl transition-all duration-300 group bg-white border-gray-200">
              <CardHeader className="space-y-4">
                <div className="flex justify-between items-start">
                  <Badge className={getCategoryColor(event.category)}>
                    {event.category}
                  </Badge>
                  <Badge className={getStatusColor(event.status)} variant="outline">
                    {event.status}
                  </Badge>
                </div>
                
                <CardTitle className="text-xl group-hover:text-yellow-600 transition-colors text-black">
                  {event.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  {event.description}
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-black">
                      <Calendar className="w-4 h-4 text-yellow-600" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-black">
                      <Clock className="w-4 h-4 text-yellow-600" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-black">
                      <MapPin className="w-4 h-4 text-yellow-600" />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-black">
                      <Users className="w-4 h-4 text-yellow-600" />
                      <span>{event.participants}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-black">
                      <Target className="w-4 h-4 text-yellow-600" />
                      <span>{event.level}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-black">
                      <Trophy className="w-4 h-4 text-yellow-600" />
                      <span>{event.prize}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <Button className="w-full bg-black hover:bg-gray-800 text-white">
                    Зарегистрироваться
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-2xl p-8 border">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-black mb-4">
              Хотите организовать собственное мероприятие?
            </h3>
            <p className="text-black mb-6 max-w-2xl mx-auto">
              Мы поможем вам провести корпоративный турнир, детский праздник или мастер-класс 
              в нашем клубе с профессиональной поддержкой.
            </p>
            <Button variant="outline" className="border-black text-black hover:bg-black hover:text-white">
              Связаться с нами
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}