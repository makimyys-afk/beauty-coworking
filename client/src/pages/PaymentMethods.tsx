import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, CreditCard, Plus, Trash2 } from "lucide-react";
import { useLocation } from "wouter";

export default function PaymentMethods() {
  const [, setLocation] = useLocation();

  const paymentMethods = [
    {
      id: 1,
      type: "card",
      number: "**** **** **** 4242",
      holder: "MARIA ORLOVA",
      expiry: "12/26",
      isDefault: true,
      brand: "Visa"
    },
    {
      id: 2,
      type: "card",
      number: "**** **** **** 8888",
      holder: "MARIA ORLOVA",
      expiry: "09/25",
      isDefault: false,
      brand: "Mastercard"
    }
  ];

  const getCardBrandColor = (brand: string) => {
    switch (brand) {
      case "Visa":
        return "bg-blue-600";
      case "Mastercard":
        return "bg-orange-600";
      case "Mir":
        return "bg-green-600";
      default:
        return "bg-gray-600";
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
          <h1 className="text-3xl font-bold">Способы оплаты</h1>
        </div>

        {/* Add Payment Method */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <Button className="w-full" variant="outline">
              <Plus className="w-4 h-4 mr-2" />
              Добавить карту
            </Button>
          </CardContent>
        </Card>

        {/* Payment Methods List */}
        <Card>
          <CardHeader>
            <CardTitle>Мои карты</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {paymentMethods.map((method, index) => (
              <div
                key={method.id}
                className={`p-4 ${
                  index !== paymentMethods.length - 1 ? "border-b" : ""
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* Card Icon */}
                  <div className={`p-3 ${getCardBrandColor(method.brand)} rounded-lg`}>
                    <CreditCard className="w-6 h-6 text-white" />
                  </div>

                  {/* Card Details */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold">{method.brand}</h3>
                      {method.isDefault && (
                        <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                          Основная
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">
                      {method.number}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {method.holder} • Действует до {method.expiry}
                    </p>

                    {/* Actions */}
                    <div className="flex gap-2 mt-3">
                      {!method.isDefault && (
                        <Button variant="outline" size="sm">
                          Сделать основной
                        </Button>
                      )}
                      <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Удалить
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Info */}
        <Card className="mt-6">
          <CardContent className="p-4">
            <h3 className="font-semibold mb-2">💳 Безопасность платежей</h3>
            <p className="text-sm text-muted-foreground">
              Все платежные данные надежно зашифрованы и хранятся в соответствии 
              с международными стандартами безопасности PCI DSS. Мы не храним 
              полные данные вашей карты.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
