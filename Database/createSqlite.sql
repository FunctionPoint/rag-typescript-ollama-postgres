-- In DB Browser, load vec0.dll extension from ./node_modules/sqlite-vec<platform>/vec0*

create virtual table documents using vec0(
  id integer primary key,
  embedding float[768],
  content text );

  