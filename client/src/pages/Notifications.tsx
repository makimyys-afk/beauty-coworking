import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { ChevronLeft, Bell, Mail, MessageSquare, Calendar } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";

export default function Notifications() {
  const [, setLocation] = useLocation();

  const [settings, setSettings] = useState({
    // Push уведомления
    pushBookings: true,
    pushPayments: true,
    pushPromotions: false,
    pushReviews: true,
    
    // Email уведомления
    emailBookings: true,
    emailPayments: true,
    emailPromotions: false,
    emailReviews: false,
    emailWeeklyReport: true,
    
    // SMS уведомления
    smsBookings: true,
    smsPayments: false,
    smsPromotions: false
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings({ ...settings, [key]: !settings[key] });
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
          <h1 className="text-3xl font-bold">Уведомления</h1>
        </div>

        {/* Push Notifications */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary" />
              <CardTitle>Push-уведомления</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="pushBookings">Бронирования</Label>
                <p className="text-sm text-muted-foreground">
                  Уведомления о новых и предстоящих бронированиях
                </p>
              </div>
              <Switch
                id="pushBookings"
                checked={settings.pushBookings}
                onCheckedChange={() => handleToggle("pushBookings")}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="pushPayments">Платежи</Label>
                <p className="text-sm text-muted-foreground">
                  Уведомления о списаниях и пополнениях
                </p>
              </div>
              <Switch
                id="pushPayments"
                checked={settings.pushPayments}
                onCheckedChange={() => handleToggle("pushPayments")}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="pushReviews">Отзывы</Label>
                <p className="text-sm text-muted-foreground">
                  Новые отзывы о рабочих местах
                </p>
              </div>
              <Switch
                id="pushReviews"
                checked={settings.pushReviews}
                onCheckedChange={() => handleToggle("pushReviews")}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="pushPromotions">Акции и предложения</Label>
                <p className="text-sm text-muted-foreground">
                  Специальные предложения и скидки
                </p>
              </div>
              <Switch
                id="pushPromotions"
                checked={settings.pushPromotions}
                onCheckedChange={() => handleToggle("pushPromotions")}
              />
            </div>
          </CardContent>
        </Card>

        {/* Email Notifications */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-primary" />
              <CardTitle>Email-уведомления</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="emailBookings">Бронирования</Label>
                <p className="text-sm text-muted-foreground">
                  Подтверждения и напоминания о бронированиях
                </p>
              </div>
              <Switch
                id="emailBookings"
                checked={settings.emailBookings}
                onCheckedChange={() => handleToggle("emailBookings")}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="emailPayments">Платежи</Label>
                <p className="text-sm text-muted-foreground">
                  Чеки и отчеты о платежах
                </p>
              </div>
              <Switch
                id="emailPayments"
                checked={settings.emailPayments}
                onCheckedChange={() => handleToggle("emailPayments")}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="emailWeeklyReport">Еженедельный отчет</Label>
                <p className="text-sm text-muted-foreground">
                  Статистика и аналитика за неделю
                </p>
              </div>
              <Switch
                id="emailWeeklyReport"
                checked={settings.emailWeeklyReport}
                onCheckedChange={() => handleToggle("emailWeeklyReport")}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="emailReviews">Отзывы</Label>
                <p className="text-sm text-muted-foreground">
                  Новые отзывы о рабочих местах
                </p>
              </div>
              <Switch
                id="emailReviews"
                checked={settings.emailReviews}
                onCheckedChange={() => handleToggle("emailReviews")}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="emailPromotions">Акции и новости</Label>
                <p className="text-sm text-muted-foreground">
                  Рассылка о новых возможностях и акциях
                </p>
              </div>
              <Switch
                id="emailPromotions"
                checked={settings.emailPromotions}
                onCheckedChange={() => handleToggle("emailPromotions")}
              />
            </div>
          </CardContent>
        </Card>

        {/* SMS Notifications */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-primary" />
              <CardTitle>SMS-уведомления</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="smsBookings">Бронирования</Label>
                <p className="text-sm text-muted-foreground">
                  Напоминания за 1 час до начала
                </p>
              </div>
              <Switch
                id="smsBookings"
                checked={settings.smsBookings}
                onCheckedChange={() => handleToggle("smsBookings")}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="smsPayments">Платежи</Label>
                <p className="text-sm text-muted-foreground">
                  Коды подтверждения платежей
                </p>
              </div>
              <Switch
                id="smsPayments"
                checked={settings.smsPayments}
                onCheckedChange={() => handleToggle("smsPayments")}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="smsPromotions">Акции</Label>
                <p className="text-sm text-muted-foreground">
                  Важные акции и специальные предложения
                </p>
              </div>
              <Switch
                id="smsPromotions"
                checked={settings.smsPromotions}
                onCheckedChange={() => handleToggle("smsPromotions")}
              />
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <Button className="w-full">
          Сохранить настройки
        </Button>
      </div>
    </div>
  );
}
