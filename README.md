Project Documentation
Table of Contents
User
Post
Comment
Category
Channel
Reaction
Enums
Database Schema

User
Endpoints

Signup
Description: Register a new user.
Endpoint: POST /users/signup

Login
Description: User login.
Endpoint: POST /users/login

Logout
Description: User logout.
Endpoint: POST /users/logout

Profile
Description: Fetch user profile.
Endpoint: GET /users/profile

Update Profile
Description: Fetch user profile.
Endpoint: PUT /users/profile

Post
Endpoints

Create
Description: Create a new post.
Endpoint: POST /posts/create

Update
Description: Update an existing post.
Endpoint: PUT /posts/update

Publish
Description: Publish a post.
Endpoint: POST /posts/publish

Unpublish
Description: Unpublish a post.
Endpoint: POST /posts/unpublish

Get 1 Post
Description: Retrieve a single post.
Endpoint: GET /posts/:id

Get All Posts
Description: Retrieve all posts.
Endpoint: GET /posts

Delete Post
Description: Delete a post.
Endpoint: DELETE /posts/:id

Comment
Endpoints

Create
Description: Create a new comment.
Endpoint: POST /comments/create

Update
Description: Update an existing comment.
Endpoint: PUT /comments/update

Get 1 Comment
Description: Retrieve a single comment.
Endpoint: GET /comments/:id

Get All Comments
Description: Retrieve all comments.
Endpoint: GET /comments

Delete Comment
Description: Delete a comment.
Endpoint: DELETE /comments/:id

Category
Endpoints
Create
Description: Create a new category.
Endpoint: POST /categories/create

Update
Description: Update an existing category.
Endpoint: PUT /categories/update

Delete
Description: Delete a category.
Endpoint: DELETE /categories/:id

Get 1 Ite
Description: Retrieve a single category.
Endpoint: GET /categories/:id

Get All Items
Description: Retrieve all categories.
Endpoint: GET /categories

Channel
Endpoints

Create
Description: Create a new channel.
Endpoint: POST /channels/create

Update
Description: Update an existing channel.
Endpoint: PUT /channels/update

Delete
Description: Delete a channel.
Endpoint: DELETE /channels/:id

Get 1 Item
Description: Retrieve a single channel.
Endpoint: GET /channels/:id

Get All Items
Description: Retrieve all channels.
Endpoint: GET /channels

Reaction
Endpoints

Create
Description: Create a new reaction.
Endpoint: POST /reactions/create

Change Type
Description: Change the type of an existing reaction.
Endpoint: PUT /reactions/change-type

Delete
Description: Delete a reaction.
Endpoint: DELETE /reactions/:id

Enums

Type
LIKES
DISLIKES

Status
ACTIVE
BLOCKED
INACTIVE
REMOVED

Database Schema
USER
ID
FIRST NAME
LAST NAME
NICKNAME
EMAIL
PASSWORD
DESCRIPTION
STATUS
POST
ID
TITLE
DESCRIPTION
PUBLISH
CHANNEL(@RELATION)
COMMENTS(@RELATION)
REACTIONS(@RELATION)
USERS(@RELATION)
CATEGORY(@RELATION)
COMMENT
ID
DESCRIPTION
POST(@RELATION)
COMMENTS(@RELATION)
REACTIONS(@RELATION)
USERS(@RELATION)
CATEGORY
ID
NAME
DESCRIPTION
CHANNEL
ID
NAME
DESCRIPTION
REACTION
ID
POST(@RELATION)
COMMENTS(@RELATION)
TYPE
USERS(@RELATION)
