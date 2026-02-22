export type DatasetModule = {
	c(pages: number, is_shared: boolean): number;
	K(key_length: number): number;
};
export type RxCacheHandle = {
	memory: WebAssembly.Memory;
	thunk: WebAssembly.Module;
	vm: WebAssembly.Module;
};
export declare class RxCache {
	get shared(): boolean;
	get handle(): RxCacheHandle;
}
export declare function internal_create_module(memory: WebAssembly.Memory): DatasetModule;
export declare function internal_get_cached_vm_handle(): WebAssembly.Module;
export declare function internal_initialise(K: Uint8Array, memory: WebAssembly.Memory, exports: DatasetModule): RxCache;
export type RxCacheOptions = {
	/**
	* @deprecated This has no effect, now that there are separate libraries to actually do this.
	* 	          Use 'randomx.js-shared' or 'randomwow.js-shared' for shared memory.
	*/
	shared?: boolean;
};
export declare function randomx_init_cache(K: string | Uint8Array | undefined | null, cache: RxCache): RxCache;
export declare function randomx_init_cache(K?: string | Uint8Array | undefined | null, conf?: RxCacheOptions | undefined | null): RxCache;
export declare function randomx_machine_id(): string;
export declare function randomx_create_vm(cache: RxCache | RxCacheHandle): {
	calculate_hash(H: Uint8Array | string): Uint8Array;
	calculate_hex_hash(H: Uint8Array | string): string;
};
export declare function randomx_benchmark_become_miner(): Promise<void>;

export {};
