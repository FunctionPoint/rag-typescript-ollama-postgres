import { OllamaRag } from './OllamaRag.js';
import { PostgresRagStore } from './PostgresRagStore.js';
import * as fs from 'node:fs';

export class RagApp
{
	rag!: OllamaRag;

	async start()
	{
		await this.createRag();
		if( process.argv.includes( "-index" ) )
			await this.indexDocuments();
		else
			await this.queryRag();
		await this.end();
	}

	async createRag()
	{
		const storeConfig = this.getEnv( "POSTGRES_CONFIG" );
		const storeTable = this.getEnv( "POSTGRES_TABLE" );
		const store = new PostgresRagStore( storeConfig, storeTable );
		await store.connect();

		const ragModel = this.getEnv( "OLLAMA_MODEL" );
		const ragEmbeddingModel = this.getEnv( "OLLAMA_EMBEDDING_MODEL" );
		this.rag = new OllamaRag( store, ragModel, ragEmbeddingModel );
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
		await this.rag.deleteDocuments();

		const text = fs.readFileSync( "documents.json", "utf8" );
		const documents: string[] = JSON.parse( text );
		for( let document of documents )
			await this.rag.insertDocument( document );

		console.log( "Documents indexed." );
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

