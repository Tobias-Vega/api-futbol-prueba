# API de Resultados de Fútbol en Tiempo Real

Aplicación web que muestra resultados de partidos de fútbol en tiempo real utilizando la API de [football-data.org](https://www.football-data.org/).

## 📋 Características

- ✅ Visualización de partidos por fecha con navegación (día anterior/siguiente/hoy)
- ✅ Agrupación de partidos por competición
- ✅ Actualización automática cada 60 segundos (solo para el día actual)
- ✅ Indicador de carga al cambiar de fecha
- ✅ Estados de partido en tiempo real (programado, en vivo, entretiempo, finalizado)
- ✅ Conversión automática de UTC a hora local
- ✅ Diseño responsive

## 🛠️ Requisitos Previos

- **Node.js** (versión 18 o superior)
- **npm** (viene incluido con Node.js)
- **Token de API** de [football-data.org](https://www.football-data.org/client/register) (gratuito)

## 📦 Instalación

### 1. Clonar el repositorio

```bash
cd c:\Users\Usuario\Desktop\proyeto-prueba\prueba-api-futbol
```

### 2. Instalar dependencias del cliente Angular

```bash
cd client
npm install
```

### 3. Configurar el token de la API

Obtén tu token gratuito en: https://www.football-data.org/client/register

Edita el archivo `client/src/environments/environment.ts` y reemplaza el token:

```typescript
export const environment = {
  production: false,
  footballApiToken: 'TU_TOKEN_AQUI'
};
```

También actualiza `client/src/environments/environment.prod.ts` con el mismo token.

## 🚀 Ejecución

### Ejecutar el cliente Angular

```bash
cd client
npm start
```

La aplicación se abrirá automáticamente en `http://localhost:4200`

## 🎯 Uso

1. **Navegación por fechas**: Usa los botones "Día anterior" y "Día siguiente" para explorar partidos en diferentes fechas
2. **Volver a hoy**: Click en "Ir a Hoy" para volver al día actual
3. **Actualización automática**: Los partidos del día actual se actualizan automáticamente cada 60 segundos
4. **Visualización de partidos**: 
   - Hora de inicio para partidos programados
   - "En vivo" para partidos en curso
   - "Entretiempo" para descansos
   - "Finalizado" para partidos terminados

## 📁 Estructura del Proyecto

```
client/
├── src/
│   ├── app/
│   │   ├── models/          # Interfaces TypeScript
│   │   ├── services/        # Servicio HTTP para la API
│   │   └── pages/
│   │       └── football-page/  # Componente principal
│   ├── environments/        # Configuración de entornos
│   └── proxy.conf.json      # Configuración del proxy para CORS
├── package.json
└── angular.json
```

## 🔧 Configuración del Proxy

El proyecto usa un proxy para evitar problemas de CORS. La configuración se encuentra en `proxy.conf.json` y redirige las peticiones de `/api` a `https://api.football-data.org/v4`.

## 🌐 API Utilizada

- **API**: [football-data.org](https://www.football-data.org/)
- **Versión**: v4
- **Documentación**: https://www.football-data.org/documentation/quickstart
- **Plan gratuito**: 10 llamadas por minuto

## 💡 Notas

- El plan gratuito de la API tiene un límite de 10 llamadas por minuto
- Solo los partidos del día actual se actualizan automáticamente para optimizar el uso de la API
- Los tiempos se muestran en hora local del navegador
- No todas las competiciones incluyen logos de equipos en la API gratuita

## 🐛 Solución de Problemas

### Error: "Failed to load matches"
- Verifica que tu token de API sea válido
- Asegúrate de no haber excedido el límite de llamadas (10/min en plan gratuito)

### Los partidos no se muestran
- Verifica que haya partidos programados para la fecha seleccionada
- Algunas fechas pueden no tener partidos de las competiciones disponibles en el plan gratuito

### Error de compilación
```bash
cd client
rm -rf node_modules package-lock.json
npm install
```
