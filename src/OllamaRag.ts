import ollama from "ollama";
import { PostgresRagStore } from "./PostgresRagStore.js";

export class OllamaRag
{
	store: PostgresRagStore;
	model: string;
	embeddingModel: string;

	constructor( store: PostgresRagStore, model: string, embeddingModel: string )
	{
		this.store = store;
		this.model = model;
		this.embeddingModel = embeddingModel;
	}

	async deleteDocuments()
	{
		await this.store.deleteDocuments();
	}

	async insertDocument( content: string )
	{
		const embedding = await this.embed( content );
		await this.store.insertDocument( content, embedding );
	}

	async embed( text: string ): Promise<number[]>
	{
		const response = await ollama.embed( {
			model: this.embeddingModel,
			input: text
		} );

		return response.embeddings[ 0 ];
	}

	async search( query: string, limit = 10 ): Promise<any[]>
	{
		const queryEmbedding = await this.embed( query );
		const result = await this.store.search( queryEmbedding, limit );
		return result;
	}

	async ask( question: string ): Promise<string>
	{
		const documents = await this.search( question, 1 );

		const context = documents
			.map( ( document ) => document.content )
			.join( "\n\n" );

		const prompt = `
			You are a helpful assistant.

			Context:
			${ context }

			Question:
			${ question }

			Answer using only the provided context.`;

		const response = await ollama.chat( {
			model: this.model,
			messages: [
				{
					role: "user",
					content: prompt,
				},
			],
		} );

		return response.message.content;
	}

	async end()
	{
		await this.store.disconnect();
	}

}
