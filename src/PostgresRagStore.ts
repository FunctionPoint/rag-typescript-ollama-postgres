import { Pool, Client } from "pg";

export class PostgresRagStore
{
	config: string;
	table: string;
	client!: Client;

	constructor( config: string, tableName: string )
	{
		this.config = config;
		this.table = tableName;
	}

	async connect()
	{
		this.client = new Client( this.config );
		await this.client.connect();
	}

	async disconnect()
	{
		this.client.end();
	}

	async deleteDocuments()
	{
		const query = "DELETE FROM " + this.table;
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
