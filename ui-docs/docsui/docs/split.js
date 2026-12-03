"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.lhSplitMdChunks = lhSplitMdChunks;
const markdown_1 = require("../../../utils/markdown");
function lhSplitMdChunks(md) {
    const lines = md.replace(/\r\n/g, '\n').split('\n');
    const chunks = [];
    let mdBuf = [];
    let codeBuf = [];
    let inCode = false;
    const flushMd = () => {
        if (!mdBuf.length)
            return;
        const html = (0, markdown_1.lhMdToHtml)(mdBuf.join('\n'));
        if (html)
            chunks.push({ idx: chunks.length, kind: 'md', value: html });
        mdBuf = [];
    };
    for (const line of lines) {
        if (/^```/.test(line.trim())) {
            if (inCode) {
                chunks.push({ idx: chunks.length, kind: 'code', value: codeBuf.join('\n') });
                codeBuf = [];
                inCode = false;
            }
            else {
                flushMd();
                inCode = true;
            }
            continue;
        }
        if (inCode)
            codeBuf.push(line);
        else
            mdBuf.push(line);
    }
    if (inCode && codeBuf.length) {
        chunks.push({ idx: chunks.length, kind: 'code', value: codeBuf.join('\n') });
    }
    flushMd();
    return chunks;
}
