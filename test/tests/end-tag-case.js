const { parse } = require('@test/test-target');

// Tag names are ASCII case-insensitive in HTML, so an end tag closes the open
// element whatever case either of them was written in.
describe('end tags close elements written in another case', function () {
	it('closes an upper-case start tag with a lower-case end tag', function () {
		const root = parse('<SPAN>a</span>b<span>c</span>');
		root.childNodes.length.should.eql(3);
		root.childNodes[0].text.should.eql('a');
		root.childNodes[1].text.should.eql('b');
		root.toString().should.eql('<SPAN>a</SPAN>b<span>c</span>');
	});

	it('closes a mixed-case start tag', function () {
		const root = parse('<dIv>a</DiV>b');
		root.childNodes.length.should.eql(2);
		root.childNodes[0].text.should.eql('a');
		root.childNodes[1].text.should.eql('b');
	});

	it('keeps following siblings out of a nested element', function () {
		const root = parse('<div><p>x</P>y</div>');
		const div = root.firstChild;
		div.childNodes.length.should.eql(2);
		div.childNodes[0].text.should.eql('x');
		div.childNodes[1].text.should.eql('y');
	});

	it('closes every element when closeAllByClosing is set', function () {
		const root = parse('<DIV><span>a</div>b', { closeAllByClosing: true });
		root.childNodes.length.should.eql(2);
		root.childNodes[1].text.should.eql('b');
	});
});
