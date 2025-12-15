# Levantar el Frontend desde Docker Hub

Si quieres levantar el frontend en cualquier computadora, solo necesitas tener Docker instalado. No es necesario construir la imagen ni tener el código fuente, solo sigue estos pasos:

1. **Asegúrate de tener Docker instalado.**

2. **Descarga la imagen del frontend desde Docker Hub:**

   ```sh
   docker pull kslechon/frontexamen:1.0
   ```

3. **Crea la red de Docker (si aún no existe):**

   Esto permite que el frontend se comunique con otros contenedores (por ejemplo, el backend).

   ```sh
   docker network create red-lechonKevin
   ```

4. **Levanta el frontend usando la imagen descargada:**

   ```sh
   docker run -d -p 5173:80 --name examenfront --network red-lechonKevin kslechon/frontexamen:1.0
   ```

   - `-d`: Ejecuta el contenedor en segundo plano.
   - `-p 5173:80`: Expone el frontend en el puerto 5173 de tu máquina local.
   - `--name examenfront`: Nombre del contenedor.
   - `--network red-lechonKevin`: Conecta el contenedor a la red de Docker.
   - `kslechon/frontexamen:1.0`: Imagen pública de Docker Hub.

5. **Abre tu navegador y accede a:**

   [http://localhost:5173](http://localhost:5173)

---

**Repositorio de la imagen en Docker Hub:**

[https://hub.docker.com/r/kslechon/frontexamen](https://hub.docker.com/r/kslechon/frontexamen)

---

> Recuerda: El backend debe estar corriendo y accesible desde la red `red-lechonKevin` para que el frontend funcione correctamente.
