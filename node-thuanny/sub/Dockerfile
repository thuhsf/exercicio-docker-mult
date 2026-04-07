FROM node:alpine

WORKDIR /calc

COPY package*.json .

RUN npm install

COPY . .

EXPOSE 4000

CMD [ "npm", "run", "start" ]


