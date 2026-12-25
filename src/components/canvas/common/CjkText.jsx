import { forwardRef } from 'react';
import { Text } from '@react-three/drei';

/**
 * CjkText
 *
 * Drop-in replacement for drei's <Text>. The hand-drawn fonts (Cabin Sketch,
 * Rubik Scribble, ...) contain Latin glyphs only, so Chinese text rendered with
 * them shows missing glyphs. When the text contains CJK characters this
 * component switches to a small subset of Noto Sans SC (SIL OFL) that only
 * contains the characters used in this project. Text without CJK characters is
 * rendered exactly as before, with the font that was passed in.
 *
 * It forwards the ref to the troika Text object, so existing animation code
 * (fillOpacity, position, rotation) keeps working unchanged.
 *
 * If you add new Chinese characters, regenerate the font subset:
 *   scripts/subset_cjk_font.py
 */
const CJK_FONT = '/fonts/NotoSansSC-Bold-subset.otf';

const CJK_RE = /[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/;

const hasCJK = (value) => typeof value === 'string' && CJK_RE.test(value);

const toPlainText = (children) => {
    if (children == null || typeof children === 'boolean') return '';
    if (Array.isArray(children)) return children.map(toPlainText).join('');
    return typeof children === 'string' || typeof children === 'number'
        ? String(children)
        : '';
};

// Approximate glyph widths in em, rounded up so troika never has to re-wrap a line
const charWidth = (c) => (/[\u2014\u2026\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/.test(c) ? 1 : /[A-Z]/.test(c) ? 0.68 : 0.58);

/**
 * troika only breaks lines at spaces, which leaves Chinese on one endless line.
 * Break between any two Chinese characters instead, keep Latin words whole and
 * never start a line with closing punctuation.
 */
const wrapCjk = (text, maxEm) => text.split('\n').map((paragraph) => {
    const tokens = paragraph.match(/(?:[A-Za-z0-9_.\-+#/%]+|[\s\S])[，。、；：！？）」』”》…]*/g) || [];
    const lines = [];
    let line = '';
    let width = 0;
    tokens.forEach((token) => {
        const tokenWidth = [...token].reduce((sum, c) => sum + charWidth(c), 0);
        if (line && width + tokenWidth > maxEm) {
            lines.push(line.trimEnd());
            line = '';
            width = 0;
        }
        if (!line && token === ' ') return;
        line += token;
        width += tokenWidth;
    });
    if (line) lines.push(line.trimEnd());
    return lines.join('\n');
}).join('\n');

const CjkText = forwardRef(({ font, children, ...rest }, ref) => {
    const plainText = toPlainText(children);
    const isCjk = hasCJK(plainText);
    const { maxWidth, fontSize } = rest;
    const content = isCjk && maxWidth && fontSize ? wrapCjk(plainText, maxWidth / fontSize) : children;
    const resolvedFont = isCjk ? CJK_FONT : font;
    return (
        <Text
            ref={ref}
            font={resolvedFont}
            {...rest}
        >
            {content}
        </Text>
    );
});

CjkText.displayName = 'CjkText';

export default CjkText;
