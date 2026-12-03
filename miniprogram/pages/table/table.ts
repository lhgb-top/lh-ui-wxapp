/**
 * table demo
 */
Page({
  data: {
    columns: [
      { prop: 'name', label: '名称', width: 120 },
      {
        prop: 'info',
        label: '信息组',
        children: [
          { prop: 'age', label: '年龄', width: 100, sortable: true, align: 'center' },
          { prop: 'city', label: '城市', width: 140 },
        ],
      },
    ],
    plainColumns: [
      { prop: 'name', label: '名称', width: 120, filters: [
        { text: '张三', value: '张三' },
        { text: '李四', value: '李四' },
      ] },
      { prop: 'age', label: '年龄', width: 100, sortable: true },
      { prop: 'city', label: '城市', width: 140 },
    ],
    data: Array.from({ length: 60 }, (_, i) => ({
      id: i + 1,
      name: ['张三', '李四', '王五'][i % 3],
      age: 20 + (i % 30),
      city: ['北京', '上海', '广州'][i % 3],
    })),
  },
})
