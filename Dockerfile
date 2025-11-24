FROM node:22-alpine

COPY package*.json ./
RUN npm install

WORKDIR /app

COPY . .

CMD ["sh", "-c", "node a-parser.com.js && node count-words.js && echo 'Файлы сохранены'"]