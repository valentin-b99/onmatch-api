#!/bin/sh

echo "Stating $APP_ENV app..."

if [ $APP_ENV = "local" ]
then
  npm run dev
else
  npm run build
  npm run start
fi
