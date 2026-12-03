"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.anchorsMixin = exports.LH_TOC_IDS = void 0;
exports.LH_TOC_IDS = ['sec-demo', 'sec-doc', 'sec-props', 'sec-events', 'sec-slots'];
exports.anchorsMixin = {
    onReady() {
        this.scheduleToc();
    },
    onShow() {
        this.scheduleToc();
    },
    onPageScroll(e) {
        if (!this._tocPoints || !this._tocPoints.length) {
            this.measureToc();
            return;
        }
        const st = e.scrollTop;
        const h = this._tocH || 0;
        const fixed = st >= (this._tocTop || 0);
        let active = this._tocPoints[0] ? this._tocPoints[0].key : '';
        for (const p of this._tocPoints) {
            if (st + h + 8 >= p.top)
                active = p.key;
        }
        if (fixed !== this.data.tocFixed || (active && active !== this.data.tocActive)) {
            this.setData({ tocFixed: fixed, tocActive: active || this.data.tocActive });
        }
    },
    onAnchorTap(e) {
        const id = e.currentTarget.dataset.id || '';
        if (!id)
            return;
        const q = wx.createSelectorQuery();
        q.select('#' + id).boundingClientRect();
        q.selectViewport().scrollOffset();
        q.exec((res) => {
            const rect = res[0];
            const vp = res[1];
            if (!rect || !vp)
                return;
            const offset = (this.data.tocFixed ? (this._tocH || 0) : 0) + 12;
            wx.pageScrollTo({ scrollTop: Math.max(0, rect.top + vp.scrollTop - offset), duration: 280 });
        });
    },
    scheduleToc() {
        wx.nextTick(() => this.measureToc());
    },
    measureToc() {
        const q = wx.createSelectorQuery();
        for (const id of exports.LH_TOC_IDS)
            q.select('#' + id).boundingClientRect();
        q.select('#sec-toc').boundingClientRect();
        q.selectViewport().scrollOffset();
        q.exec((res) => {
            const tail = res.length;
            const tocRect = res[tail - 2];
            const vp = res[tail - 1];
            if (!vp)
                return;
            const points = [];
            exports.LH_TOC_IDS.forEach((id, i) => {
                const r = res[i];
                if (r)
                    points.push({ key: id.slice(4), top: r.top + vp.scrollTop });
            });
            this._tocPoints = points;
            this._tocTop = tocRect ? tocRect.top + vp.scrollTop : 0;
            this._tocH = tocRect ? tocRect.height : 0;
        });
    },
};
