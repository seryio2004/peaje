# Bing Webmaster Tools e IndexNow

## Alta inicial en Bing

1. Entra en [Bing Webmaster Tools](https://www.bing.com/webmasters/) e inicia sesión.
2. Pulsa **Añadir sitio** y elige **Importar desde Google Search Console**. Autoriza el acceso con la cuenta de Google que ya tiene verificada la propiedad de El Peaje.
3. Selecciona la propiedad de `elpejae.com` y confirma la importación. Bing la verifica automáticamente. Si no tienes acceso a Search Console, añade `https://elpejae.com/` manualmente y sigue uno de los métodos de verificación que ofrece Bing. [Ayuda de Bing sobre el alta](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b)
4. Abre **Sitemaps** para esa propiedad. Si `https://elpejae.com/sitemap.xml` ya se importó, revisa su estado. Si falta, pulsa **Enviar sitemap**, pega esa URL y confirma. [Ayuda de Bing sobre sitemaps](https://www.bing.com/webmasters/help/Sitemaps-3b5cf6ed)

## Después de cada despliegue de producción

En el checkout del commit recién publicado, sustituye `SHA_PREVIO` por el commit del despliegue anterior. Revisa primero las URLs que se enviarían.

```bash
npm run seo:indexnow -- --since SHA_PREVIO --sitemap https://elpejae.com/sitemap.xml
```

Antes del primer envío, abre [el archivo público de la clave](https://elpejae.com/84dfe0639544d387744afe95ec4ee47b.txt) y comprueba que devuelve HTTP 200 y contiene la clave que figura en su nombre. Después, ejecuta:

```bash
npm run seo:indexnow -- --since SHA_PREVIO --sitemap https://elpejae.com/sitemap.xml --send
```

El modo seco es el predeterminado y también se puede pedir con `--dry-run`. Sin `--sitemap`, el script lee `out/sitemap.xml` del export local de producción. En el primer despliegue, omite `--since` para incluir el sitemap completo. El script envía lotes de hasta 10 000 URLs de producción. HTTP 200 confirma la recepción y HTTP 202 indica que queda pendiente validar la clave. [Documentación de IndexNow](https://www.indexnow.org/documentation)

El filtro `--since` compara el commit anterior con `HEAD` en `app/` y `lib/`. Estima el impacto a partir de las rutas registradas, el código de cada juego y las traducciones. Los cambios compartidos pueden incluir todo el sitemap. El filtro trabaja con las URLs que siguen presentes en el sitemap de producción. Si el despliegue cambia contenido indexable desde fuera de esos directorios, omite `--since` para incluirlo.
