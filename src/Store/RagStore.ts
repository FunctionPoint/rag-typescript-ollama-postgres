// Abstract base class for multiple factor store implementations.

export abstract class RagStore
{
	abstract connect(): void;
	abstract disconnect(): void;
	abstract deleteDocuments(): void
	abstract insertDocument( content: string, embedding: number[] ): void;
	abstract search( embedding: number[], limit: number ): Promise<any[]>;
}

