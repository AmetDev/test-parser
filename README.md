собираем приложение 

``` 
в корне проекта запускаем  докер в случае необходимости
pwd - ваш путь проекта

docker build -t aparser .

docker run --rm -v "$(pwd):/app" aparser
```