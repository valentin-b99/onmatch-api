# Api

Interface of OnMatch, allowing the service.

> Ce projet est basé sur le SGC [Strapi](https://strapi.io/)

<br/>

## Soft required :
- npm `>=6.0.0`
- Node `>=14.19.1 <=16.x.x`
- MySQL `>=5.7.8`
- MariaDB `>=10.2.7`

<br/>

## Dependencies :
- Strapi `^4.3.6`

## Scripts usefull :
- `npm run build`: Build api in production environment
- `npm run develop`: Build admin UI with development config
- `npm run start`: Launch the api

<br/>

## Start the project in local with docker
### Build :
`docker-compose -f docker-compose-local.yml build`

### Execute :
`docker-compose -f docker-compose-local.yml up`

<br/>

## Start the project in local without docker
### Install :
`npm install`

### Execute :
`npm run develop`
`npm run test`

<br/>


## Access to the api :
http://localhost:1337/


<br/>


## CI/CD
- `npm install`
- `npm test`

<br/>


# 🚀 Getting started with Strapi

Strapi comes with a full featured [Command Line Interface](https://docs.strapi.io/developer-docs/latest/developer-resources/cli/CLI.html) (CLI) which lets you scaffold and manage your project in seconds.

### `develop`

Start your Strapi application with autoReload enabled. [Learn more](https://docs.strapi.io/developer-docs/latest/developer-resources/cli/CLI.html#strapi-develop)

```
npm run develop
# or
yarn develop
```

### `start`

Start your Strapi application with autoReload disabled. [Learn more](https://docs.strapi.io/developer-docs/latest/developer-resources/cli/CLI.html#strapi-start)

```
npm run start
# or
yarn start
```

### `build`

Build your admin panel. [Learn more](https://docs.strapi.io/developer-docs/latest/developer-resources/cli/CLI.html#strapi-build)

```
npm run build
# or
yarn build
```

## ⚙️ Deployment

Strapi gives you many possible deployment options for your project. Find the one that suits you on the [deployment section of the documentation](https://docs.strapi.io/developer-docs/latest/setup-deployment-guides/deployment.html).

## 📚 Learn more

- [Resource center](https://strapi.io/resource-center) - Strapi resource center.
- [Strapi documentation](https://docs.strapi.io) - Official Strapi documentation.
- [Strapi tutorials](https://strapi.io/tutorials) - List of tutorials made by the core team and the community.
- [Strapi blog](https://docs.strapi.io) - Official Strapi blog containing articles made by the Strapi team and the community.
- [Changelog](https://strapi.io/changelog) - Find out about the Strapi product updates, new features and general improvements.

Feel free to check out the [Strapi GitHub repository](https://github.com/strapi/strapi). Your feedback and contributions are welcome!

## ✨ Community

- [Discord](https://discord.strapi.io) - Come chat with the Strapi community including the core team.
- [Forum](https://forum.strapi.io/) - Place to discuss, ask questions and find answers, show your Strapi project and get feedback or just talk with other Community members.
- [Awesome Strapi](https://github.com/strapi/awesome-strapi) - A curated list of awesome things related to Strapi.

---

<sub>🤫 Psst! [Strapi is hiring](https://strapi.io/careers).</sub>

# Folders schema
https://docs.strapi.io/developer-docs/latest/setup-deployment-guides/file-structure.html
