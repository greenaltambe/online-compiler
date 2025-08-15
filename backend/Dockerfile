FROM node:22

WORKDIR /app 

RUN apt-get update && apt-get install -y g++ && rm -rf /var/lib/apt/lists/*

COPY . .

RUN npm install

EXPOSE 5000

CMD ["npm", "start"]