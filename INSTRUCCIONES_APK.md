# 📱 Instrucciones de Descarga APK - KazeFit

## 📍 Ubicación del Botón de Descarga

El botón **"Descargar APK"** apunta a la siguiente ruta:

```
/public/apk/KazeFit.apk
```

### En el código, se referencia así:
```
href="/apk/KazeFit.apk" download
```

## 📂 Dónde Subir el APK

Debes colocar tu archivo APK en la siguiente carpeta del proyecto:

```
vercel/share/v0-project/public/apk/
```

**Nombre esperado:** `KazeFit.apk`

### Pasos para subir el APK a Visual Studio Code:

1. **Descarga o crea tu APK** en tu computadora local
2. **Abre tu proyecto en VS Code**
3. **Navega a la carpeta:** `public/apk/`
4. **Copia o arrastra el archivo APK** a esa carpeta en VS Code
5. **Git add:** `git add public/apk/KazeFit.apk`
6. **Git commit:** `git commit -m "Add KazeFit APK release"`
7. **Git push:** `git push origin main` (o tu rama correspondiente)

## 🔍 Ubicaciones de Botones de Descarga en la Web

El botón "Descargar APK" se encuentra en:

1. **Navbar (Navegación Principal)**
   - Desktop: Botón visible en la barra superior
   - Mobile: Accesible en el menú desplegable

2. **Hero Section (Sección Principal)**
   - Botón primario grande: "Descargar Ahora"
   - Botón secundario en sección CTA

3. **Sección CTA**
   - "Descargar KazeFit Ahora"

## ✅ Checklist de Funcionalidad

- ✓ Todos los módulos traducidos al español
- ✓ Botones de descarga funcionando en todas las secciones
- ✓ Ruta correcta: `/apk/KazeFit.apk`
- ✓ Carpeta destino: `public/apk/KazeFit.apk`

## 📝 Nota Importante

Una vez subas el APK a la carpeta `public/apk/` y hagas git push, el archivo estará disponible para descargar a través de todos los botones en la web.

