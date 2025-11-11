#! /bin/bash

read -p "Introduce el nombre del proyecto: " projectName

echo $projectName

mkdir -p "./$projectName"

indexFile="./$projectName/index.html"

touch "$indexFile"

echo "
<!DOCTYPE html>
<html lang='en'>
<head>
    <meta charset='UTF-8'>
    <meta name='viewport' content='width=device-width, initial-scale=1.0'>
    <link rel='stylesheet' href='style.css'>
   <script src='script.js' defer></script> 
    <title>$projectName</title>
</head>
<body>
    <h1>$projectName</h1>
</body>
</html>
" >> "$indexFile"

styleFile="./$projectName/style.css"
touch "$styleFile"

echo " 
*{
    margin: 0;
    padding: 0;
}

" >> "$styleFile"


scriptFile="./$projectName/script.js"
touch "$scriptFile"