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
Endpoint: POST /user/signup
Login

Description: User login.
Endpoint: POST /user/login
Logout

Description: User logout.
Endpoint: POST /user/logout
Profile

Description: Fetch user profile.
Endpoint: GET /user/profile
Post
Endpoints
Create

Description: Create a new post.
Endpoint: POST /post/create
Update

Description: Update an existing post.
Endpoint: PUT /post/update
Publish

Description: Publish a post.
Endpoint: POST /post/publish
Unpublish

Description: Unpublish a post.
Endpoint: POST /post/unpublish
Get 1 Post

Description: Retrieve a single post.

Endpoint: GET /post/:id
Get All Posts

Description: Retrieve all posts.
Endpoint: GET /post
Delete Post

Description: Delete a post.
Endpoint: DELETE /post/:id
Comment
Endpoints
Create

Description: Create a new comment.
Endpoint: POST /comment/create
Update

Description: Update an existing comment.
Endpoint: PUT /comment/update
Get 1 Comment

Description: Retrieve a single comment.
Endpoint: GET /comment/:id
Get All Comments

Description: Retrieve all comments.
Endpoint: GET /comment
Delete Comment

Description: Delete a comment.
Endpoint: DELETE /comment/:id
Category
Endpoints
Create

Description: Create a new category.
Endpoint: POST /category/create
Update

Description: Update an existing category.
Endpoint: PUT /category/update
Delete

Description: Delete a category.
Endpoint: DELETE /category/:id
Get 1 Item

Description: Retrieve a single category.
Endpoint: GET /category/:id
Get All Items

Description: Retrieve all categories.
Endpoint: GET /category
Channel
Endpoints
Create

Description: Create a new channel.
Endpoint: POST /channel/create
Update

Description: Update an existing channel.
Endpoint: PUT /channel/update
Delete

Description: Delete a channel.
Endpoint: DELETE /channel/:id
Get 1 Item

Description: Retrieve a single channel.
Endpoint: GET /channel/:id
Get All Items

Description: Retrieve all channels.
Endpoint: GET /channel
Reaction
Endpoints
Create

Description: Create a new reaction.
Endpoint: POST /reaction/create
Change Type

Description: Change the type of an existing reaction.
Endpoint: PUT /reaction/change-type
Delete

Description: Delete a reaction.
Endpoint: DELETE /reaction/:id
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