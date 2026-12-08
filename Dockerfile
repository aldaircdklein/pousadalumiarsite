# =============================================================================
# Pousada Lumiar -- site estatico (Vite/React multipagina) em nginx
# =============================================================================
#   docker compose up -d --build
#
# Publicado SO no loopback (127.0.0.1:8095) pelo compose.yaml: a entrada publica
# (80/443 + TLS) e a borda `nginx` em ../nginx, que faz proxy por server_name.
#
# Sem backend: o servico apenas entrega o build estatico (dist/). O .htaccess do
# projeto era para Apache/cPanel; as regras equivalentes (URLs limpas, 404,
# cache, seguranca) estao em nginx/pousadalumiar.conf deste repositorio.
# =============================================================================

# -----------------------------------------------------------------------------
# 1. Build (Vite multipagina + scripts/postbuild.mjs -> dist/)
# -----------------------------------------------------------------------------
FROM node:20-alpine AS build

WORKDIR /app

# Camada de dependencias separada: so reinstala quando o lockfile muda.
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# -----------------------------------------------------------------------------
# 2. Runtime: nginx enxuto servindo o dist/
# -----------------------------------------------------------------------------
FROM nginx:1.28-alpine

ENV TZ=America/Sao_Paulo

# Remove a pagina de boas-vindas (o default_server do container).
RUN rm -f /etc/nginx/conf.d/default.conf /etc/nginx/http.d/default.conf

COPY nginx/pousadalumiar.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

# Healthcheck na 8080 (porta interna; o compose publica em 127.0.0.1:8095).
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://127.0.0.1:8080/healthz || exit 1

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
