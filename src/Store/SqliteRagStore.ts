import { DatabaseSync } from "node:sqlite";
import * as sqliteVec from "sqlite-vec";
import * as fs from "node:fs";


export class SqliteRagStore
{
	config: string;
	database!: DatabaseSync;

	constructor( config: string )
	{
		this.config = config;
	}

	async connect()
	{
		if( !fs.existsSync( this.config ) )
			throw Error( "SQLite database file does not exist: " + this.config );

		this.database = new DatabaseSync( this.config, { allowExtension: true } );
		this.database.exec( "PRAGMA quick_check" );

		sqliteVec.load( this.database );
	}

	async disconnect()
	{
		this.database.close();
	}

	async deleteDocuments()
	{
		const query = "DELETE FROM documents";
		this.database.exec( query );
	}

	async insertDocument( content: string, embedding: number[] )
	{
		const query = "INSERT INTO documents ( content, embedding ) VALUES ( ?, ? )";
		const statement = this.database.prepare( query );
		const result = statement.run( content, JSON.stringify( embedding ) );
		if( result.changes != 1 )
			throw Error( "Insert vector failed" );
	}

	async search( embedding: number[], limit = 10 ): Promise<any[]>
	{
		// Performs cosine distance search.
		const query =
			`SELECT * FROM documents
				WHERE embedding match ?
				ORDER BY distance LIMIT 10`;
		const statement = this.database.prepare( query );
		const embeddingJson = JSON.stringify( embedding );
		const result = statement.all( embeddingJson );

		return result;
	}

}
