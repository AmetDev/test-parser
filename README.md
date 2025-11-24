собираем приложение 

``` 
в корне проекта в случае необходимости докера
pwd - ваш путь проекта

docker build -t aparser .

docker run --rm -v "$(pwd):/app" aparser
```