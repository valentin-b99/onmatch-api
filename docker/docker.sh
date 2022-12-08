#!/bin/sh

echo "Stating $APP_ENV app..."

if [ $APP_ENV = "local" ]
then
  npm run develop
else
  npm run build
  npm run start
fi
