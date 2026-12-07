export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface SearchAddressInput {
	/** 검색어입니다. 도로명(`디지털로`), 도로명+건물번호(`디지털로 226`), 지번(`가리봉동 135-6`), 건물명(`크림슨빌딩`) 모두 받습니다. 시·구 이름을 앞에 붙이면 결과가 좁혀집니다. */
	juso: string;
	/** 결과 페이지 번호입니다. 1 이상의 정수이며 생략하면 1입니다. 페이지당 10건입니다. */
	page?: string;
}
/** 도로명주소 조회 */
export function searchAddress(input: SearchAddressInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	searchAddress(input: SearchAddressInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof searchAddress;
export default main;
