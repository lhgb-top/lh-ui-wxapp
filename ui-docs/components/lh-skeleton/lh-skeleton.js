Component({
    properties: {
        rows: { type: Array, value: ['title', 'line', 'short'] },
    },
    data: {
        rowList: [],
    },
    observers: {
        rows(rows) {
            const list = Array.isArray(rows) ? rows : [];
            this.setData({
                rowList: list.map((type, index) => ({ type, key: index })),
            });
        },
    },
    lifetimes: {
        attached() {
            const list = this.data.rows || [];
            this.setData({
                rowList: list.map((type, index) => ({ type, key: index })),
            });
        },
    },
});
