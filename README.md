# RAG Node.js, TypeScript, Ollama, SQLite, Postgres,

This is an educational project implementing AI RAG.

RAG stands for Retrieval Augmented Generation.\
It is used for querying a LLM within a specific context of documents,\
when those documents are is to too large to be passed as a prompt.

This project will first index some documents into a vector store.\
Then then a user query is executed strictly within the context of these documents.\
First the best matching documents are retrieved from the vector store.\
Then the matching documents are attached to the query to a normal LLM,\
producing a human readable result.

Tools used are: VSCode, TypeScript, Node.js, Ollama, SQLite\
or Postgres with pgvector and pgAdmin.

# Getting started

## Setup

First install all the prerequisites be using [setup.md](doc/setup.md).

## Running

Then run the code in indexing and then query mode.\
It's described in [running.md](doc/running.md).

## Code

When everying ran, check out the code how it works.\
It's described here: [code.md](doc/code.md).

## Have fun!
