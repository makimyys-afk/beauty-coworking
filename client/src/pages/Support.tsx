import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  ChevronLeft, 
  MessageCircle, 
  Mail, 
  Phone, 
  HelpCircle,
  FileQuestion,
  ChevronRight,
  Clock
} from "lucide-react";
import { useLocation } from "wouter";

export default function Support() {
  const [, setLocation] = useLocation();

  const faqCategories = [
    {
      id: 1,
      title: "Бронирование",
      icon: HelpCircle,
      questions: 5,
      path: "/support/faq/booking"
    },
    {
      id: 2,
      title: "Оплата и возврат",
      icon: HelpCircle,
      questions: 8,
      path: "/support/faq/payment"
    },
    {
      id: 3,
      title: "Рабочие места",
      icon: HelpCircle,
      questions: 6,
      path: "/support/faq/workspaces"
    },
    {
      id: 4,
      title: "Аккаунт и безопасность",
      icon: HelpCircle,
      questions: 4,
      path: "/support/faq/account"
    }
  ];

  const tickets = [
    {
      id: 1,
      subject: "Вопрос по бронированию",
      status: "open" as const,
      date: "13.11.2025",
      lastUpdate: "2 часа назад"
    },
    {
      id: 2,
      subject: "Проблема с оплатой",
      status: "resolved" as const,
      date: "10.11.2025",
      lastUpdate: "3 дня назад"
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "open":
        return <span className="text-yellow-600">Открыт</span>;
      case "resolved":
        return <span className="text-green-600">Решен</span>;
      case "closed":
        return <span className="text-gray-600">Закрыт</span>;
      default:
        return <span className="text-gray-600">Неизвестно</span>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation("/profile")}
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-3xl font-bold">Центр поддержки</h1>
        </div>

        {/* Contact Methods */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Свяжитесь с нами</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start" size="lg">
              <MessageCircle className="w-5 h-5 mr-3" />
              <div className="text-left flex-1">
                <p className="font-semibold">Онлайн-чат</p>
                <p className="text-sm text-muted-foreground">Обычно отвечаем за 5 минут</p>
              </div>
            </Button>

            <Button variant="outline" className="w-full justify-start" size="lg">
              <Mail className="w-5 h-5 mr-3" />
              <div className="text-left flex-1">
                <p className="font-semibold">Email</p>
                <p className="text-sm text-muted-foreground">support@beauty-coworking.ru</p>
              </div>
            </Button>

            <Button variant="outline" className="w-full justify-start" size="lg">
              <Phone className="w-5 h-5 mr-3" />
              <div className="text-left flex-1">
                <p className="font-semibold">Телефон</p>
                <p className="text-sm text-muted-foreground">8 (800) 555-35-35</p>
              </div>
            </Button>
          </CardContent>
        </Card>

        {/* FAQ Categories */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center gap-2">
              <FileQuestion className="w-5 h-5 text-primary" />
              <CardTitle>Часто задаваемые вопросы</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {faqCategories.map((category, index) => (
              <div
                key={category.id}
                className={`flex items-center justify-between p-4 cursor-pointer hover:bg-muted/50 transition-colors ${
                  index !== faqCategories.length - 1 ? "border-b" : ""
                }`}
                onClick={() => setLocation(category.path)}
              >
                <div className="flex items-center gap-3">
                  <category.icon className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-semibold">{category.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {category.questions} вопросов
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* My Tickets */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Мои обращения</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {tickets.length > 0 ? (
              tickets.map((ticket, index) => (
                <div
                  key={ticket.id}
                  className={`p-4 cursor-pointer hover:bg-muted/50 transition-colors ${
                    index !== tickets.length - 1 ? "border-b" : ""
                  }`}
                  onClick={() => setLocation(`/support/tickets/${ticket.id}`)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">{ticket.subject}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>#{ticket.id}</span>
                        <span>{ticket.date}</span>
                        {getStatusBadge(ticket.status)}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>Обновлено: {ticket.lastUpdate}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-muted-foreground">
                <p>У вас пока нет обращений</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* New Ticket Form */}
        <Card>
          <CardHeader>
            <CardTitle>Создать новое обращение</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="subject">Тема обращения</Label>
              <Input
                id="subject"
                placeholder="Кратко опишите вашу проблему"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Категория</Label>
              <select
                id="category"
                className="w-full px-3 py-2 border rounded-md"
              >
                <option>Выберите категорию</option>
                <option>Бронирование</option>
                <option>Оплата и возврат</option>
                <option>Рабочие места</option>
                <option>Технические проблемы</option>
                <option>Другое</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Описание проблемы</Label>
              <Textarea
                id="message"
                placeholder="Подробно опишите вашу проблему или вопрос..."
                rows={5}
              />
            </div>

            <Button className="w-full">
              Отправить обращение
            </Button>
          </CardContent>
        </Card>

        {/* Working Hours */}
        <Card className="mt-6">
          <CardContent className="p-4">
            <h3 className="font-semibold mb-2">⏰ Часы работы поддержки</h3>
            <p className="text-sm text-muted-foreground">
              Понедельник - Пятница: 9:00 - 21:00<br />
              Суббота - Воскресенье: 10:00 - 18:00<br />
              Онлайн-чат доступен 24/7
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
