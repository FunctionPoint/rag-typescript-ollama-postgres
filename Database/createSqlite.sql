-- In DB Browser, load vec0.dll extension from ./node_modules/sqlite-vec<platform>

drop table documents;

create virtual table documents using vec0(
  id integer primary key,
  embedding float[768],
  content text );

insert into documents ( embedding, content ) 
	values ( embed( "Hi there" ), "Hi there" );

select embed(  'Hi' ) from documents ;