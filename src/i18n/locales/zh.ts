/**
 * Simplified Chinese strings. This is the default language and the source of
 * truth for the dictionary shape: every other locale must match `Dictionary`.
 */
export const zh = {
  languageName: '中文',
  tabs: {
    guide: '说明',
    dashboard: '视图',
    stock: '表单',
  },
  common: {
    bags: '袋',
    version: (v: string) => `版本 ${v}`,
    devBuild: '开发版',
  },
  dashboard: {
    title: '视图',
    subtitle: '仓库库存一览',
    switchPlaceholder: '顶部滑动开关：统计 | 表格（左右滑动切换）',
    stats: {
      totalBags: '仓库总袋数',
      zeroStockCodes: '零库存色号',
      monthIn: '本月入库',
      monthOut: '本月出库',
    },
    distribution: '库存分布',
    distributionPlaceholder: '柱状图：剩余 0 / 1 / 2 / 3 / 4 / 5+ 袋的色号数量',
  },
  stock: {
    title: '表单',
    subtitle: '查询库存、记录入库与出库',
    query: '查询',
    queryPlaceholder: '选择色号 → 显示剩余袋数和最近流水',
    change: '变更',
    changePlaceholder: '色号 · 入库（进货）/ 出库（上架）· 数量（整袋）· 日期 · 备注',
  },
  guide: {
    title: '说明',
    subtitle: '色系、使用教程与数据管理',
    terms: '术语',
    stockInTerm: '入库（进货）',
    stockInDesc: '：从厂商收到拼豆，存入仓库。',
    stockOutTerm: '出库（上架）',
    stockOutDesc: '：从仓库取出上架供客人使用，属于消耗，计入成本。',
    unitNote: '数量单位为“袋”，只能是正整数。',
    palettes: '支持的色系',
    palettesPlaceholder: 'MARD 221色（按色系分组展示全部色号）',
    tutorial: '使用教程',
    tutorialPlaceholder: '入库、出库、查询、备份的操作步骤',
    data: '数据管理',
    dataPlaceholder: '导出流水、导入流水、上次备份时间',
    language: '语言 / Language',
  },
};

export type Dictionary = typeof zh;
