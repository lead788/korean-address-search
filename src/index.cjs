'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	searchAddress: { path: "/rest/search_juso", method: "POST" },
};

/** 도로명주소 조회 */
function searchAddress(input, options) {
	return request(OPS.searchAddress, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		searchAddress: bind(searchAddress),
	};
}

module.exports = searchAddress;
module.exports.default = searchAddress;
Object.assign(module.exports, { searchAddress, createClient, ApickError });
