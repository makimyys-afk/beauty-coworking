import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, FileText, Upload, Download, Eye } from "lucide-react";
import { useLocation } from "wouter";

export default function Documents() {
  const [, setLocation] = useLocation();

  const documents = [
    {
      id: 1,
      name: "Паспорт",
      type: "Удостоверение личности",
      uploadDate: "15.03.2024",
      status: "verified" as const,
      size: "2.3 МБ"
    },
    {
      id: 2,
      name: "Диплом парикмахера",
      type: "Образование",
      uploadDate: "20.03.2024",
      status: "verified" as const,
      size: "1.8 МБ"
    },
    {
      id: 3,
      name: "Медицинская книжка",
      type: "Медицинский документ",
      uploadDate: "25.03.2024",
      status: "pending" as const,
      size: "3.1 МБ"
    },
    {
      id: 4,
      name: "Сертификат повышения квалификации",
      type: "Образование",
      uploadDate: "01.04.2024",
      status: "verified" as const,
      size: "1.5 МБ"
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "verified":
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Проверен</Badge>;
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">На проверке</Badge>;
      case "rejected":
        return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Отклонен</Badge>;
      default:
        return <Badge variant="secondary">Неизвестно</Badge>;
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
          <h1 className="text-3xl font-bold">Мои документы</h1>
        </div>

        {/* Upload Button */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <Button className="w-full" variant="outline">
              <Upload className="w-4 h-4 mr-2" />
              Загрузить новый документ
            </Button>
          </CardContent>
        </Card>

        {/* Documents List */}
        <Card>
          <CardHeader>
            <CardTitle>Загруженные документы</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {documents.map((doc, index) => (
              <div
                key={doc.id}
                className={`p-4 ${
                  index !== documents.length - 1 ? "border-b" : ""
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{doc.name}</h3>
                      <p className="text-sm text-muted-foreground">{doc.type}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span>Загружен: {doc.uploadDate}</span>
                        <span>Размер: {doc.size}</span>
                      </div>
                    </div>
                  </div>
                  {getStatusBadge(doc.status)}
                </div>
                
                <div className="flex gap-2 mt-3">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Eye className="w-4 h-4 mr-2" />
                    Просмотр
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <Download className="w-4 h-4 mr-2" />
                    Скачать
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Info */}
        <Card className="mt-6">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">
              💡 Загружайте только четкие фотографии или сканы документов. 
              Максимальный размер файла: 10 МБ. Поддерживаемые форматы: JPG, PNG, PDF.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
