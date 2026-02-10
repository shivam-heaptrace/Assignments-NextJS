### GET ALL POSTS

GET http://localhost:3000/api/posts/

### CREATE NEW POST

POST http://localhost:3000/api/posts
Content-Type: application/json

{
"content": "new post"
}

### GET POST BY POST ID

GET http://localhost:3000/api/posts/100
Content-Type: application/json

### UPDATE POST BY POST ID

PUT http://localhost:3000/api/posts/100
Content-Type: application/json

{
"content": "updated post"
}

### DELETE POST BY POST ID

DELETE http://localhost:3000/api/posts/100
