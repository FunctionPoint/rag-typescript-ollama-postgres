// Abstract base class for RAG implementations of multiple models.

export abstract class Rag
{
	abstract deleteDocuments(): void;
	abstract insertDocument( content: string ): void;
	abstract embed( text: string ): Promise<number[]>;
	abstract search( query: string, limit: number ): Promise<any[]>;
	abstract ask( question: string ): Promise<string>;
	abstract end(): void;
}

