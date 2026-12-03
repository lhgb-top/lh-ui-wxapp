const LH_SPACE_PRESETS = {
    micro: 'var(--lh-space-micro)',
    xs: 'var(--lh-space-xs)',
    sm: 'var(--lh-space-sm)',
    md: 'var(--lh-space-md)',
    lg: 'var(--lh-space-lg)',
    xl: 'var(--lh-space-xl)',
    xxl: 'var(--lh-space-xxl)',
};
function resolveGaps(size) {
    if (typeof size === 'number')
        return [`${size}rpx`, `${size}rpx`];
    if (Array.isArray(size) && size.length >= 2) {
        const [h, v] = size;
        return [toGap(h), toGap(v)];
    }
    const preset = LH_SPACE_PRESETS[String(size !== null && size !== void 0 ? size : '')];
    return preset ? [preset, preset] : [LH_SPACE_PRESETS.md, LH_SPACE_PRESETS.md];
}
function toGap(v) {
    var _a;
    if (typeof v === 'number')
        return `${v}rpx`;
    return (_a = LH_SPACE_PRESETS[String(v !== null && v !== void 0 ? v : '')]) !== null && _a !== void 0 ? _a : LH_SPACE_PRESETS.md;
}
function resolveAlign(alignment) {
    const map = {
        start: 'flex-start',
        center: 'center',
        end: 'flex-end',
        baseline: 'baseline',
        stretch: 'stretch',
    };
    return map[alignment] || 'flex-start';
}
Component({
    properties: {
        direction: { type: String, value: 'horizontal' },
        size: { type: null, value: 'md' },
        wrap: { type: Boolean, value: true },
        alignment: { type: String, value: 'start' },
    },
    data: {
        spaceStyle: '',
    },
    observers: {
        'direction, size, wrap, alignment'() {
            this.computeStyle();
        },
    },
    lifetimes: {
        attached() {
            this.computeStyle();
        },
    },
    methods: {
        computeStyle() {
            const { size, alignment, wrap } = this.properties;
            const [col, row] = resolveGaps(size);
            const decls = [`column-gap: ${col}`, `row-gap: ${row}`];
            const align = resolveAlign(alignment);
            if (align !== 'flex-start')
                decls.push(`align-items: ${align}`);
            if (wrap)
                decls.push('flex-wrap: wrap');
            this.setData({ spaceStyle: decls.map((d) => `${d};`).join(' ') });
        },
    },
});
