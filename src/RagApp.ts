import { OllamaRag } from './Model/OllamaRag.js';
import { RagStore } from './Store/RagStore.js';
import { SqliteRagStore } from './Store/SqliteRagStore.js';
import { PostgresRagStore } from './Store/PostgresRagStore.js';

import * as fs from 'node:fs';

export class RagApp
{
	rag!: OllamaRag;

	async start()
	{
		await this.createRag();

		if( process.argv.includes( "-index" ) )
			await this.indexDocuments();

		await this.queryRag();

		await this.end();
	}

	async createRag()
	{
		const store = this.createStore();
		await store.connect();

		const ragModel = this.getEnv( "OLLAMA_MODEL" );
		const ragEmbeddingModel = this.getEnv( "OLLAMA_EMBEDDING_MODEL" );
		this.rag = new OllamaRag( store, ragModel, ragEmbeddingModel );
	}

	createStore(): RagStore
	{
		const config = this.getEnv( "STORE_CONFIG" );

		const sqlitePrefix = "sqlite:";
		if( config.toLowerCase().startsWith( sqlitePrefix ) ) {
			const sqlitePath = config.substring( sqlitePrefix.length );
			return new SqliteRagStore( sqlitePath );
		}

		if( config.toLocaleLowerCase().startsWith( "postgres:" ) )
			return new PostgresRagStore( config );

		throw Error( "Unknown database config: " + config );
	}

	getEnv( variable: string ): string
	{
		const value = process.env[ variable ];
		if( !value )
			throw new Error( "Environment variable not set: " + variable );
		return value;
	}

	async indexDocuments()
	{
		console.log( "Indexing documents..." );
		await this.rag.deleteDocuments();

		const text = fs.readFileSync( "documents.json", "utf8" );
		const documents: string[] = JSON.parse( text );
		for( let document of documents )
			await this.rag.insertDocument( document );

		console.log( "Completed." );
	}

	async queryRag()
	{
		const question = "What is RAG?";
		console.log( "Question: " + question );

		const answer = await this.rag.ask( question );
		console.log( "Answer: " + answer );
	}

	async end()
	{
		await this.rag.end();
	}

}

