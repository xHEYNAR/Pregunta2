# 🛠️ Instalación

## Requisitos Previos

- Versiones superio o igual 
- Node.js 20.11
- Composer 2.8.6
- PHP 8.2.12 
- Laravel CLI
- PostgreSQL 16.8
- Git

---

## Clonar el repositorio

```bash
git clone https://github.com/jhonas321/Formulario-Web.git
cd Proyecto-Formulario
```


## Levantar el proyecto en desarrollo

### Frontend (React)

```bash
cd Frontend
npm install
npm run dev
```

### Backend (Laravel)

```bash
cd Backend
cp .env.example .env
php artisan key:generate

# Configurar conexión a la base de datos PostgreSQL en el archivo .env
php artisan migrate

composer install
php artisan serve

```
