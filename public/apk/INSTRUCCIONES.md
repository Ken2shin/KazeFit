# Instrucciones para Descargar KazeFit APK

## Descripción

Este directorio (`/public/apk/`) contiene los archivos APK de la aplicación KazeFit.

## Cómo Proceder

### 1. Preparar el APK
- Compila tu aplicación móvil KazeFit en Android Studio
- Genera el archivo APK (ej: `KazeFit.apk`)
- Copia el archivo APK a este directorio

### 2. Estructura de Archivos
```
public/
└── apk/
    ├── KazeFit.apk          (Tu archivo APK aquí)
    ├── INSTRUCCIONES.md     (Este archivo)
    └── .gitkeep             (Archivo de control de Git)
```

### 3. Descargar desde el Sitio Web
Los usuarios pueden descargar el APK desde cualquiera de estos botones:
- **Botón en la página principal**: "Descargar APK"
- **Botón en la sección de características**: "Descargar Ahora"
- **Botón en la sección de contacto**: "Descargar KazeFit Ahora"

Todos estos botones apuntan a: `/apk/KazeFit.apk`

### 4. Git Push
Una vez que subes el APK a este directorio, puedes hacer:

```bash
# Desde Visual Studio Code Terminal
git add public/apk/KazeFit.apk
git commit -m "Actualizar APK de KazeFit"
git push origin main
```

### 5. Verificación en Producción
Cuando despliegas en Vercel:
- El APK será servido desde: `https://tu-dominio.vercel.app/apk/KazeFit.apk`
- Los usuarios podrán descargar el APK directamente desde los botones del sitio

### 6. Actualizar APK Futuras
Para actualizar a una nueva versión:
1. Reemplaza el archivo `KazeFit.apk` con la nueva versión
2. Guarda los cambios
3. Haz git push
4. Los usuarios descargarán automáticamente la nueva versión

## Nota Importante
- El archivo APK debe estar en este directorio exacto
- No elimines el archivo `.gitkeep`
- Asegúrate de que el tamaño del APK no exceda los límites de tu hosting

## URLs de Descarga
- **Desarrollo Local**: `http://localhost:3000/apk/KazeFit.apk`
- **Producción**: `https://tu-dominio.vercel.app/apk/KazeFit.apk`
