# Инструкция по развертыванию приложения "Бьюти-коворкинг" на хостинге

## 📋 Системные требования

### Минимальные требования сервера:
- **ОС:** Ubuntu 20.04 LTS или новее (или любой Linux-дистрибутив)
- **RAM:** минимум 1 ГБ (рекомендуется 2 ГБ)
- **Диск:** минимум 5 ГБ свободного места
- **CPU:** 1 ядро (рекомендуется 2 ядра)

### Необходимое ПО:
- **Node.js:** версия 18.x или новее
- **pnpm:** менеджер пакетов
- **MySQL:** версия 8.0 или новее
- **Nginx:** для проксирования (опционально, но рекомендуется)

---

## 🚀 Пошаговая инструкция по установке

### Шаг 1: Подготовка сервера

Обновите систему и установите необходимые пакеты:

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl wget git build-essential
```

### Шаг 2: Установка Node.js

Установите Node.js версии 18.x:

```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
```

Проверьте установку:

```bash
node --version  # должно быть v18.x.x или выше
npm --version
```

### Шаг 3: Установка pnpm

```bash
npm install -g pnpm
pnpm --version
```

### Шаг 4: Установка MySQL

```bash
sudo apt install -y mysql-server
sudo systemctl start mysql
sudo systemctl enable mysql
```

Настройте безопасность MySQL:

```bash
sudo mysql_secure_installation
```

### Шаг 5: Создание базы данных

Войдите в MySQL:

```bash
sudo mysql
```

Выполните следующие команды:

```sql
CREATE DATABASE beauty_coworking CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'beauty_user'@'localhost' IDENTIFIED BY 'ваш_надежный_пароль';
GRANT ALL PRIVILEGES ON beauty_coworking.* TO 'beauty_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### Шаг 6: Загрузка и распаковка проекта

Загрузите архив на сервер (через SCP, FTP или wget):

```bash
# Если загружаете через SCP с локального компьютера:
# scp beauty-coworking-for-hosting.tar.gz user@your-server:/home/user/

# На сервере:
cd /home/user
tar -xzf beauty-coworking-for-hosting.tar.gz
cd beauty-coworking
```

### Шаг 7: Настройка переменных окружения

Отредактируйте файл `.env`:

```bash
nano .env
```

Убедитесь, что параметры подключения к БД корректны:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=beauty_user
DB_PASSWORD=ваш_надежный_пароль
DB_NAME=beauty_coworking
```

### Шаг 8: Импорт данных в базу

Импортируйте SQL-дамп:

```bash
mysql -u beauty_user -p beauty_coworking < /путь/к/beauty_coworking_dump.sql
```

Если дамп находится в архиве проекта:

```bash
cd /home/user/beauty-coworking-package
mysql -u beauty_user -p beauty_coworking < beauty_coworking_dump.sql
```

### Шаг 9: Установка зависимостей

```bash
cd /home/user/beauty-coworking
pnpm install
```

Это может занять несколько минут.

### Шаг 10: Сборка приложения

```bash
pnpm build
```

После успешной сборки проверьте наличие директории `dist`:

```bash
ls -la dist/
```

### Шаг 11: Копирование изображений

Убедитесь, что изображения скопированы в production-сборку:

```bash
cp public/workspace-*.jpg dist/public/
```

### Шаг 12: Запуск приложения

#### Вариант А: Запуск в режиме разработки (не рекомендуется для production)

```bash
pnpm start
```

#### Вариант Б: Запуск с PM2 (рекомендуется)

Установите PM2:

```bash
npm install -g pm2
```

Запустите приложение:

```bash
pm2 start dist/index.js --name beauty-coworking
pm2 save
pm2 startup
```

Проверьте статус:

```bash
pm2 status
pm2 logs beauty-coworking
```

### Шаг 13: Настройка Nginx (опционально, но рекомендуется)

Установите Nginx:

```bash
sudo apt install -y nginx
```

Создайте конфигурацию:

```bash
sudo nano /etc/nginx/sites-available/beauty-coworking
```

Добавьте следующую конфигурацию:

```nginx
server {
    listen 80;
    server_name ваш-домен.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Активируйте конфигурацию:

```bash
sudo ln -s /etc/nginx/sites-available/beauty-coworking /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Шаг 14: Настройка SSL (опционально, но рекомендуется)

Установите Certbot:

```bash
sudo apt install -y certbot python3-certbot-nginx
```

Получите SSL-сертификат:

```bash
sudo certbot --nginx -d ваш-домен.com
```

---

## 🔧 Управление приложением

### Команды PM2:

```bash
# Просмотр статуса
pm2 status

# Просмотр логов
pm2 logs beauty-coworking

# Перезапуск
pm2 restart beauty-coworking

# Остановка
pm2 stop beauty-coworking

# Удаление из PM2
pm2 delete beauty-coworking
```

### Обновление приложения:

```bash
cd /home/user/beauty-coworking
git pull  # если используете Git
pnpm install
pnpm build
cp public/workspace-*.jpg dist/public/
pm2 restart beauty-coworking
```

---

## 🔐 Безопасность

### Рекомендации:

1. **Измените пароль базы данных** на надежный (минимум 16 символов)
2. **Настройте файрвол:**
   ```bash
   sudo ufw allow 22/tcp
   sudo ufw allow 80/tcp
   sudo ufw allow 443/tcp
   sudo ufw enable
   ```
3. **Ограничьте доступ к MySQL** только с localhost
4. **Регулярно обновляйте систему:**
   ```bash
   sudo apt update && sudo apt upgrade -y
   ```
5. **Настройте автоматическое резервное копирование БД:**
   ```bash
   # Создайте скрипт бэкапа
   nano /home/user/backup-db.sh
   ```
   
   Содержимое скрипта:
   ```bash
   #!/bin/bash
   DATE=$(date +%Y%m%d_%H%M%S)
   mysqldump -u beauty_user -p'ваш_пароль' beauty_coworking > /home/user/backups/beauty_coworking_$DATE.sql
   # Удалить бэкапы старше 7 дней
   find /home/user/backups/ -name "*.sql" -mtime +7 -delete
   ```
   
   Сделайте скрипт исполняемым:
   ```bash
   chmod +x /home/user/backup-db.sh
   mkdir -p /home/user/backups
   ```
   
   Добавьте в crontab (ежедневный бэкап в 2:00):
   ```bash
   crontab -e
   # Добавьте строку:
   0 2 * * * /home/user/backup-db.sh
   ```

---

## 📊 Мониторинг

### Проверка работы приложения:

```bash
# Проверка процесса
pm2 status

# Проверка портов
sudo netstat -tlnp | grep 3000

# Проверка логов
pm2 logs beauty-coworking --lines 100

# Проверка использования ресурсов
pm2 monit
```

### Проверка MySQL:

```bash
sudo systemctl status mysql
mysql -u beauty_user -p -e "SHOW DATABASES;"
```

---

## 🐛 Устранение неполадок

### Приложение не запускается:

1. Проверьте логи: `pm2 logs beauty-coworking`
2. Проверьте подключение к БД: `mysql -u beauty_user -p`
3. Убедитесь, что порт 3000 свободен: `sudo lsof -i:3000`

### Изображения не отображаются:

```bash
cp public/workspace-*.jpg dist/public/
pm2 restart beauty-coworking
```

### База данных не подключается:

1. Проверьте параметры в `.env`
2. Проверьте, что MySQL запущен: `sudo systemctl status mysql`
3. Проверьте права пользователя в MySQL

---

## 📝 Полезные команды

```bash
# Просмотр использования диска
df -h

# Просмотр использования памяти
free -h

# Просмотр загрузки CPU
top

# Очистка кэша npm/pnpm
pnpm store prune

# Просмотр версии приложения
cat package.json | grep version
```

---

## 📞 Поддержка

При возникновении проблем проверьте:
- Логи приложения: `pm2 logs beauty-coworking`
- Логи Nginx: `sudo tail -f /var/log/nginx/error.log`
- Логи MySQL: `sudo tail -f /var/log/mysql/error.log`

---

**Дата создания:** 13 ноября 2025  
**Версия:** 1.0.0  
**Статус:** Production Ready
