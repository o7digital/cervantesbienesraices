FROM directus/directus:12.6.1
USER root
RUN apk add --no-cache su-exec
# Railway mounts the persistent media volume as root. Prepare it, then run Directus unprivileged.
CMD ["sh", "-c", "mkdir -p /directus/uploads && chown node:node /directus/uploads && exec su-exec node node docker-entrypoint.cjs"]
EXPOSE 8055
