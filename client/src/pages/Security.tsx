import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { 
  ChevronLeft, 
  Lock, 
  Smartphone, 
  Key, 
  Shield,
  Monitor,
  MapPin,
  AlertCircle
} from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";

export default function Security() {
  const [, setLocation] = useLocation();
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  const activeSessions = [
    {
      id: 1,
      device: "Chrome на Windows",
      location: "Москва, Россия",
      ip: "192.168.1.1",
      lastActive: "Сейчас",
      isCurrent: true
    },
    {
      id: 2,
      device: "Safari на iPhone",
      location: "Москва, Россия",
      ip: "192.168.1.2",
      lastActive: "2 часа назад",
      isCurrent: false
    }
  ];

  const loginHistory = [
    {
      id: 1,
      date: "13.11.2025, 17:28",
      device: "Chrome на Windows",
      location: "Москва, Россия",
      status: "success" as const
    },
    {
      id: 2,
      date: "12.11.2025, 09:15",
      device: "Safari на iPhone",
      location: "Москва, Россия",
      status: "success" as const
    },
    {
      id: 3,
      date: "11.11.2025, 18:42",
      device: "Chrome на Windows",
      location: "Москва, Россия",
      status: "success" as const
    }
  ];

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
          <h1 className="text-3xl font-bold">Безопасность</h1>
        </div>

        {/* Change Password */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-primary" />
              <CardTitle>Смена пароля</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="currentPassword">Текущий пароль</Label>
              <Input
                id="currentPassword"
                type="password"
                placeholder="Введите текущий пароль"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="newPassword">Новый пароль</Label>
              <Input
                id="newPassword"
                type="password"
                placeholder="Введите новый пароль"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Подтвердите новый пароль</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Повторите новый пароль"
              />
            </div>

            <Button className="w-full">
              Изменить пароль
            </Button>
          </CardContent>
        </Card>

        {/* Two-Factor Authentication */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-primary" />
              <CardTitle>Двухфакторная аутентификация</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="2fa">Включить 2FA</Label>
                <p className="text-sm text-muted-foreground">
                  Дополнительная защита вашего аккаунта
                </p>
              </div>
              <Switch
                id="2fa"
                checked={twoFactorEnabled}
                onCheckedChange={setTwoFactorEnabled}
              />
            </div>

            {twoFactorEnabled && (
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm mb-3">
                  Для завершения настройки двухфакторной аутентификации:
                </p>
                <ol className="text-sm space-y-2 list-decimal list-inside">
                  <li>Установите приложение Google Authenticator</li>
                  <li>Отсканируйте QR-код в приложении</li>
                  <li>Введите код из приложения для подтверждения</li>
                </ol>
                <Button className="w-full mt-4" variant="outline">
                  Настроить 2FA
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Active Sessions */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Monitor className="w-5 h-5 text-primary" />
              <CardTitle>Активные сеансы</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {activeSessions.map((session, index) => (
              <div
                key={session.id}
                className={`p-4 ${
                  index !== activeSessions.length - 1 ? "border-b" : ""
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold">{session.device}</h3>
                      {session.isCurrent && (
                        <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                          Текущий
                        </Badge>
                      )}
                    </div>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{session.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4" />
                        <span>IP: {session.ip}</span>
                      </div>
                      <p>Последняя активность: {session.lastActive}</p>
                    </div>
                  </div>
                </div>
                
                {!session.isCurrent && (
                  <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
                    Завершить сеанс
                  </Button>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Login History */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Key className="w-5 h-5 text-primary" />
              <CardTitle>История входов</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {loginHistory.map((login, index) => (
              <div
                key={login.id}
                className={`p-4 ${
                  index !== loginHistory.length - 1 ? "border-b" : ""
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium">{login.date}</p>
                    <p className="text-sm text-muted-foreground">{login.device}</p>
                    <p className="text-sm text-muted-foreground">{login.location}</p>
                  </div>
                  <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                    Успешно
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Security Alert */}
        <Card>
          <CardContent className="p-4">
            <div className="flex gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold mb-1">Советы по безопасности</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Используйте уникальный и сложный пароль</li>
                  <li>• Включите двухфакторную аутентификацию</li>
                  <li>• Не передавайте свои данные третьим лицам</li>
                  <li>• Регулярно проверяйте активные сеансы</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
