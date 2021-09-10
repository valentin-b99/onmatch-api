# Api

Interface of OnMatch, allowing the service.

> Ce projet est basé sur un framework [Next.js](https://nextjs.org/)

<br/>

### Used soft. 
- MySQL Database (https://www.mysql.com/fr/)


## Soft required : 
- npm `^6.0.0`

<br/>

## Dependencies :
- Strapi `^3.6.1`
- Node `^>=10.16.0 <=14.x.x`

## Scripts usefull :
- `npm run build`: Build api in production environment
- `npm run develop`: Build admin UI with development config
- `npm run start`: Launch the api

<br/>

## Start the project in local with docker
### Edit .env file 
Copy `.env.example` file to `.env` and replace variables.

### Edit config file
If needed, edit variables of the `config` folder.

**Mind to not push theses changes!**

### Build : 
`docker-compose -f docker-compose-local.yml build`

### Execute : 
`docker-compose -f docker-compose-local.yml up`

<br/>

## Start the project in local without docker
### Edit .env file 
Copy `.env.example` file to `.env` and replace variables.

### Edit config file
If needed, edit variables of the `config` folder.

**Mind to not push theses changes!**

### Install : 
`npm install`

### Execute : 
`npm run start`

<br/>


## Access to the api :
http://localhost:1337/


<br/>


## CI/CD
- `npm install`

<br/>

