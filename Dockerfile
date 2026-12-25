FROM node:18-alpine

EXPOSE 8100
EXPOSE 3000
EXPOSE 5000
EXPOSE 5173
EXPOSE 50000

WORKDIR /spotme-web/
COPY package.json package-lock.json ./
RUN CYPRESS_INSTALL_BINARY=0 npm ci && npm install -g serve@14.2.3
COPY . ./
RUN npm run build_dev

ENTRYPOINT ["serve","-s","dist"]