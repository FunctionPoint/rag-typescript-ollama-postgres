import * as pg from "pg";
import { RagStore } from "./RagStore.js";

export class PostgresRagStore extends RagStore
{
	config: string;
	client!: pg.Client;

	constructor( config: string )
	{
		super();
		this.config = config;
	}

	async connect()
	{
		this.client = new pg.Client( this.config );
		await this.client.connect();
	}

	async disconnect()
	{
		this.client.end();
	}

	async deleteDocuments()
	{
		const query = "DELETE FROM documents";
		await this.client.query( query );
	}

	async insertDocument( content: string, embedding: number[] )
	{
		await this.client.query(
			"INSERT INTO documents ( content, embedding ) VALUES ( $1, $2 )",
			[ content, JSON.stringify( embedding ) ]
		);
	}

	async search( embedding: number[], limit = 10 ): Promise<any[]>
	{
		// <=> performs cosine distance with pgvector.
		const result = await this.client.query(
			`SELECT id, content, embedding <=> $1::vector AS distance
				FROM documents
				ORDER BY embedding <=> $1::vector
				LIMIT $2`,
			[ JSON.stringify( embedding ), limit ]
		);
		return result.rows;
	}

}
