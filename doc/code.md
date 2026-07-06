# Code

The project has an object oriented design, with each class having separate responsibilities.\
The classes `OllamaRag` and `PostgresRagStore` are designed to have an abstract base class \
and sibling classes that implement other AI providers and vector stores.

## main.ts

This is the entry point of the app.\
It just creates a new instance of the class `RagApp` and calls the method `start`.

## RagApp.ts

This the main app. When started with the argument `-index`,\
it indexes the documents contained in `documents.json`\
into the Postgres table `documents`, which is emptied first.

When the app started in query mode (without arguments)\
it creates an `OllamaRag` instance and calls the method `ask()` with a question\
and then logs the result on the console.

## PostgresRagStore.ts

Class `PostgresRagStore` encapsulates access to the vector store in Postgres.\
It has methods to connect to the database, delete old documents,\
insert (embed) new documents, and query similar documents with a vector.

## OllamaRag.ts

Class `OllamaRag` encapsulates access to 2 AI LLMs in Ollama:\
- An embedding model `nomic-embed-text` to store and query documents.\
- A simple query model `llama3.2:1b` for human readable responses\
  where the best matching embedded documents are given as context.

## Finished

What was all, hope you had fun. Or go back to [README.md](../README.md)

