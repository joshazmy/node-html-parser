const { parse } = require('@test/test-target');

// HTML spec, "in body" insertion mode: a start tag for h1-h6 pops the current
// node when it is itself a heading, so headings never nest directly.
describe('a heading start tag closes an open heading', function () {
	it('closes h1 when h2 starts inside it', function () {
		const root = parse('<h1>a<h2>b</h2>c');
		root.toString().should.eql('<h1>a</h1><h2>b</h2>c');
	});

	it('closes h3 when h4 starts inside it and drops the stray end tag', function () {
		const root = parse('<div><h3>a<h4>b</h4></h3></div>');
		root.toString().should.eql('<div><h3>a</h3><h4>b</h4></div>');
	});

	it('works with upper-case tag names', function () {
		const root = parse('<H2>a<H5>b</H5>');
		root.toString().should.eql('<H2>a</H2><H5>b</H5>');
	});

	it('keeps a heading nested inside another element of a heading', function () {
		const root = parse('<h1><span>a<h2>b</h2></span></h1>');
		root.toString().should.eql('<h1><span>a<h2>b</h2></span></h1>');
	});
});
