FROM node:22-alpine
WORKDIR /app
COPY index.html escape.html ships.html server.js ./
COPY assets ./assets
ENV PORT=3000 DATA_DIR=/data
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 CMD wget -qO- http://127.0.0.1:3000/health || exit 1
CMD ["node", "server.js"]
